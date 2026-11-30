# RehabTrack India hackathon deployment

GitHub Actions builds the Next.js app and publishes a container to Amazon ECR. Terraform creates CloudFront, an Application Load Balancer across two Availability Zones, and an EC2 Auto Scaling group. Each EC2 instance pulls the same image and reads the same Secrets Manager secret. The app uses a dedicated Neon database with synthetic reporting data.

The default settings use one Linux t3.micro and scale to two. EC2 has outbound internet access through an internet gateway. Its app port accepts traffic from the load balancer, and administration uses Systems Manager instead of SSH. CloudFront supplies a public HTTPS URL. The protected CloudFront-to-ALB origin uses HTTP in this demo setup. Use synthetic accounts and records.

Budget roughly $8–10 for a lightly used week in us-east-1 before credits and taxes. Instance count, storage, traffic, logs, and the selected AWS Region affect what you pay. Keep the app available through the judging window and then remove the stack.

## 1. Copy to your GitHub repository in five commits

Clone your own repo to a new folder and use its main branch. Copy the files from the current working folder, preserving paths. In particular, take the versions on disk because this checkout has staged deletions. Check ownership and permission before publishing TPW materials to a public repo. This list leaves out the archived website and internal documents. Use PowerShell from the new clone.

| Commit message | Copy and stage these paths |
| --- | --- |
| Add RehabTrack India application and assets | app, lib, public, package.json, package-lock.json, next.config.mjs, .gitignore, README.md. Stage the exclusions shown below. |
| Add database setup and application checks | db, lib/tests, .env.example, .github/workflows/tests.yml |
| Containerize Next.js and add a health check | Dockerfile, .dockerignore, app/api/health/route.js |
| Define load-balanced AWS infrastructure | infra/aws, including .terraform.lock.hcl if present |
| Publish release images from GitHub Actions | .github/workflows/publish-aws-image.yml, AWS-DEPLOYMENT.md |

For example, after copying the first batch:

~~~powershell
$source = 'C:\Users\Asus\OneDrive\Desktop\Hackathon\RehabTrack_India'
# Run from your new clone.
Copy-Item -Path "$source\app", "$source\lib", "$source\public" -Destination . -Recurse
Copy-Item -Path "$source\package.json", "$source\package-lock.json", "$source\next.config.mjs", "$source\.gitignore", "$source\README.md" -Destination .
git add -- app lib public package.json package-lock.json next.config.mjs .gitignore README.md ':(exclude)app/api/health/route.js' ':(exclude)lib/tests'
git diff --cached --stat
git commit -m "Add RehabTrack India application and assets"
git push -u origin main
~~~

For each next batch, use git add with the paths in its row, review git diff --cached --stat, commit with the row's message, and run git push. If you copy infra/aws as a folder, leave out its .terraform directory, state, plans, and local variable files. Keep .env.local, .git from the source, node_modules, .next, and AWS credentials out of the copy.

## 2. Prepare AWS and Neon

1. Sign in to the AWS account with an approved CLI profile and run aws sts get-caller-identity. Use us-east-1 unless the hackathon specifies a different region. You need Terraform 1.6 or later and permission to provision the AWS services in this stack.
2. Create a separate Neon database or a new branch from a synthetic-only database. In AWS Secrets Manager in the chosen region, create a secret named rehabtrack-demo/app. Use two plaintext key/value entries inside the secret, DATABASE_URL for the pooled Neon connection string and BETTER_AUTH_SECRET for a generated random value. Use the default Secrets Manager encryption key. Record the secret ARN. Keep the direct Neon connection string for database setup on your machine.
3. Generate an auth secret locally with node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))" if you need a new one. Store it privately and use the same value for the AWS secret and the local setup below.

In your new clone, create infra/aws/terraform.tfvars. Keep this file local.

~~~hcl
github_repository = "YOUR-GITHUB-OWNER/YOUR-REPO"
region            = "us-east-1"
secret_arn        = "arn:aws:secretsmanager:us-east-1:123456789012:secret:rehabtrack-demo/app-EXAMPLE"
~~~

If the AWS account already has the GitHub Actions OIDC provider, add github_oidc_provider_arn to this file with the existing ARN. Terraform will use it without taking ownership. This value usually looks like arn:aws:iam::123456789012:oidc-provider/token.actions.githubusercontent.com.

## 3. Create ECR and publish the first image

From the new clone, initialize Terraform and run this one-time targeted apply. It creates the registry and GitHub publishing role before the image exists.

~~~powershell
terraform -chdir=infra/aws init
terraform -chdir=infra/aws validate
terraform -chdir=infra/aws apply '-target=aws_iam_role_policy.publisher'
terraform -chdir=infra/aws output -raw publisher_role_arn
terraform -chdir=infra/aws output -raw ecr_repository
~~~

In your GitHub repo, open **Settings → Secrets and variables → Actions → Variables** and add these three repository variables.

| Variable | Value |
| --- | --- |
| AWS_REGION | The region in terraform.tfvars |
| AWS_PUBLISHER_ROLE_ARN | The publisher_role_arn output |
| AWS_ECR_REPOSITORY | The ecr_repository output |

Open **Actions → Publish AWS demo image → Run workflow**, with main selected. The workflow builds the image on GitHub, checks the health endpoint in Docker, and pushes the image to ECR. Copy the commit SHA from the successful run summary into terraform.tfvars as image_tag = "FULL-COMMIT-SHA".

## 4. Provision the stack and initialize the demo database

~~~powershell
terraform -chdir=infra/aws plan -out=deploy.tfplan
terraform -chdir=infra/aws apply deploy.tfplan
terraform -chdir=infra/aws output -raw public_url
~~~

Review the plan before applying it. Save the state in a private location you control. Terraform needs the same state for subsequent releases and teardown.

In the new clone, create an ignored .env.local with the following values for database setup. Use the synthetic database and a dedicated judge account. Share the login privately.

~~~dotenv
DATABASE_URL_UNPOOLED=YOUR_DIRECT_NEON_CONNECTION_STRING
BETTER_AUTH_SECRET=THE_SAME_SECRET_AS_AWS
BETTER_AUTH_URL=https://YOUR_DISTRIBUTION.cloudfront.net
TPW_BOOTSTRAP_STAFF_EMAIL=judge@example.com
TPW_BOOTSTRAP_STAFF_PASSWORD=YOUR_UNIQUE_DEMO_PASSWORD
~~~

From the repo root:

~~~powershell
npm.cmd ci
npm.cmd run db:migrate -- --dry-run
npm.cmd run db:migrate
npm.cmd run db:auth-setup
~~~

For an empty synthetic database, optionally run node --env-file=.env.local lib/scripts/seed-demo-data.mjs once. Then sign in as the demo staff account, open **Organizations**, and create a demo organization with an admin invitation. Accept that invitation in a separate browser session using the invited demo email. The new organization admin can submit reports. For a synthetic-only judging deployment with the three pilot accounts already configured, add TPW_ENABLE_JUDGE_DEMO=true and AUTH_PILOT_PASSWORD to the AWS secret and replace the app instances so they reread it. Remove the flag and replace the instances again to disable judge access.

## 5. Verify, submit, and tear down

~~~powershell
$url = terraform -chdir=infra/aws output -raw public_url
$targetGroup = terraform -chdir=infra/aws output -raw target_group_arn
curl.exe --fail "$url/api/health/"
aws elbv2 describe-target-health --region us-east-1 --target-group-arn $targetGroup
~~~

Replace the region in AWS CLI commands if you chose another. From a private browser window, sign in, use a demo member to submit synthetic counts, and verify those counts on the staff dashboard. In the AWS console, check target health and the Auto Scaling group's activity. To test a second instance, temporarily set min_instances = 2 and apply. Verify two healthy targets, then set the minimum back to 1 and apply. The request-based policy manages desired capacity. A manual capacity change demonstrates instance launch and registration. To demonstrate policy-driven scaling, use a controlled load test against this deployment's health URL and capture the scaling activity.

Submit the public_url output and your GitHub repo link. Describe CloudFront, ALB, EC2 Auto Scaling, ECR, and Secrets Manager as AWS components and Neon as the database. For a later release, push the code, rerun the image workflow, change image_tag, and apply the new plan. Check instance refresh progress in the Auto Scaling console before treating the rollout as complete. To roll back, restore the previous image_tag and reapply once the refresh has ended.

If a target stays unhealthy, check the Auto Scaling activity and the CloudWatch log group /rehabtrack/rehabtrack-demo. If the app never started and the instance appears in Systems Manager, open a Session Manager session and check /var/log/cloud-init-output.log for provisioning errors.

After judging, run terraform -chdir=infra/aws plan -destroy, review the resources, then run terraform -chdir=infra/aws destroy. This removes the deployment and its images. The manually created Secrets Manager secret and Neon demo database can be cleaned up separately.
