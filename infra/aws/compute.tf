variable "image_tag" {
  type    = string
  default = ""
  validation {
    condition     = var.image_tag == "" || can(regex("^[a-f0-9]{40}$", var.image_tag))
    error_message = "Use the full 40-character commit SHA."
  }
}

variable "secret_arn" {
  type    = string
  default = ""
}

variable "instance_type" {
  type    = string
  default = "t3.micro"
}

variable "min_instances" {
  type    = number
  default = 1
  validation {
    condition     = contains([1, 2], var.min_instances)
    error_message = "Use 1 for the demo or 2 during judging."
  }
}

variable "requests_per_target" {
  type    = number
  default = 600
}

data "aws_ssm_parameter" "al2023" {
  name = "/aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64"
}

resource "aws_iam_role" "instance" {
  name = "${var.name}-ec2"
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Action    = "sts:AssumeRole"
      Principal = { Service = "ec2.amazonaws.com" }
    }]
  })
}

resource "aws_iam_role_policy" "instance" {
  role = aws_iam_role.instance.id
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = "ecr:GetAuthorizationToken"
        Resource = "*"
      },
      {
        Effect   = "Allow"
        Action   = ["ecr:BatchGetImage", "ecr:GetDownloadUrlForLayer"]
        Resource = aws_ecr_repository.app.arn
      },
      {
        Effect   = "Allow"
        Action   = "secretsmanager:GetSecretValue"
        Resource = var.secret_arn
      },
      {
        Effect   = "Allow"
        Action   = ["logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "${aws_cloudwatch_log_group.app.arn}:*"
      }
    ]
  })
  lifecycle {
    precondition {
      condition     = can(regex("^arn:aws:secretsmanager:${var.region}:[0-9]{12}:secret:[A-Za-z0-9/_+=.@-]+$", var.secret_arn))
      error_message = "Use an existing Secrets Manager secret ARN in the deployment region."
    }
  }
}

resource "aws_iam_role_policy_attachment" "ssm" {
  role       = aws_iam_role.instance.name
  policy_arn = "arn:aws:iam::aws:policy/AmazonSSMManagedInstanceCore"
}

resource "aws_iam_instance_profile" "app" {
  name = "${var.name}-ec2"
  role = aws_iam_role.instance.name
}

resource "aws_cloudwatch_log_group" "app" {
  name              = "/rehabtrack/${var.name}"
  retention_in_days = 7
}

resource "aws_launch_template" "app" {
  name_prefix   = "${var.name}-"
  image_id      = data.aws_ssm_parameter.al2023.value
  instance_type = var.instance_type
  user_data = base64encode(templatefile("${path.module}/bootstrap.sh.tftpl", {
    region     = var.region
    registry   = split("/", aws_ecr_repository.app.repository_url)[0]
    image      = "${aws_ecr_repository.app.repository_url}:${var.image_tag}"
    secret_arn = var.secret_arn
    public_url = "https://${aws_cloudfront_distribution.app.domain_name}"
    log_group  = aws_cloudwatch_log_group.app.name
  }))
  iam_instance_profile {
    name = aws_iam_instance_profile.app.name
  }
  metadata_options {
    http_tokens                 = "required"
    http_put_response_hop_limit = 1
  }
  network_interfaces {
    associate_public_ip_address = true
    security_groups             = [aws_security_group.app.id]
    delete_on_termination       = true
  }
  credit_specification {
    cpu_credits = "standard"
  }
  lifecycle {
    precondition {
      condition     = var.image_tag != ""
      error_message = "Publish a container image and set image_tag to its commit SHA."
    }
  }
}

resource "aws_autoscaling_group" "app" {
  name                      = var.name
  min_size                  = var.min_instances
  max_size                  = 2
  desired_capacity          = var.min_instances
  vpc_zone_identifier       = aws_subnet.public[*].id
  target_group_arns         = [aws_lb_target_group.app.arn]
  health_check_type         = "ELB"
  health_check_grace_period = 900
  default_instance_warmup   = 180
  wait_for_capacity_timeout = "15m"
  min_elb_capacity          = var.min_instances
  launch_template {
    id      = aws_launch_template.app.id
    version = aws_launch_template.app.latest_version
  }
  instance_refresh {
    strategy = "Rolling"
    preferences {
      min_healthy_percentage = 100
      max_healthy_percentage = 200
      skip_matching          = true
    }
  }
  lifecycle {
    ignore_changes = [desired_capacity]
  }
  depends_on = [aws_iam_role_policy.instance, aws_iam_role_policy_attachment.ssm, aws_lb_listener_rule.cloudfront]
}

resource "aws_autoscaling_policy" "requests" {
  name                   = "requests-per-target"
  autoscaling_group_name = aws_autoscaling_group.app.name
  policy_type            = "TargetTrackingScaling"
  target_tracking_configuration {
    target_value = var.requests_per_target
    predefined_metric_specification {
      predefined_metric_type = "ALBRequestCountPerTarget"
      resource_label         = "${aws_lb.app.arn_suffix}/${aws_lb_target_group.app.arn_suffix}"
    }
  }
}

output "autoscaling_group" {
  value = aws_autoscaling_group.app.name
}
