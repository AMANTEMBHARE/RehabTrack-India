export default function AuthLayout({ children }) {
  return <>
    <link rel="preload" href="/assets/fonts/rubik-one.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <link rel="preload" href="/assets/fonts/degular-text-700.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
    <link rel="stylesheet" href="/assets/workspace.css" />
    <link rel="stylesheet" href="/assets/workspace-loading.css" />
    <link rel="stylesheet" href="/assets/site-shell.css?v=account-regular-1" />
    <link rel="stylesheet" href="/assets/account-drawer.css" />
    <style>{`
      @font-face {
        font-family: 'RehabTrack Title';
        src: url('/assets/fonts/rubik-one.woff2') format('woff2');
        font-weight: 400;
        font-display: swap;
      }
    `}</style>
    {children}
  </>;
}
