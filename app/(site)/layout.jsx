export default function SiteLayout({ children }) {
  return <>
    <link rel="stylesheet" href="/assets/site-shell.css?v=account-regular-1" />
    <link rel="stylesheet" href="/assets/site-pages.css" />
    {children}
  </>;
}
