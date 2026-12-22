import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "GitHub - Sirmetrix/sre-operations-hub · GitHub" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "className": "page-responsive", "data-site-import-popup-incomplete": "document-menu-ownership", "style": { overflowWrap: "break-word" } } } },
  component: Index,
});

function Index() {
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const menuRoot0 = useRef<Element | null>(null);
  const menuRoot1 = useRef<Element | null>(null);
  const menuRoot2 = useRef<Element | null>(null);
  const menuRoot3 = useRef<Element | null>(null);
  const menuRoot4 = useRef<Element | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current, menuRoot1.current, menuRoot2.current, menuRoot3.current, menuRoot4.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="page-responsive" style={{ overflowWrap: "break-word" }} data-turbo-body="">
        <div style={{ zIndex: "1000", position: "absolute", width: "100%" }} id="__primerPortalRoot__" />
        <div className="position-relative"><a className="px-2 tmp-py-4 color-bg-accent-emphasis color-fg-on-emphasis show-on-focus" href="#start-of-content">Skip to content</a><span className="progress-pjax-loader Progress position-fixed width-full">{"\n    "}<span className="Progress-item progress-pjax-loader-bar left-0 top-0 color-bg-accent-emphasis" style={{ width: "0%" }} />{"\n"}</span><div data-ce="react-partial" className="loaded" data-catalyst="" {...({ "partial-name": "keyboard-shortcuts-dialog" } as any)}><div><div className="d-none" /></div></div><div data-ce="react-partial" className="loaded" data-catalyst="" {...({ "partial-name": "app-install-banner-partial" } as any)}><div /></div><div data-ce="react-partial" className="loaded" data-catalyst="" {...({ "partial-name": "marketing-header" } as any)}><div><div data-color-mode="dark" data-light-theme="light" data-dark-theme="dark"><header className="root__q6pgdo HeaderMktg header-logged-out fullWidth__R5BAbe" ref={node => { menuRoot0.current = node; }} role="banner" data-marketing-header="true" data-color-mode="dark" data-light-theme="light" data-dark-theme="dark"><h2 className="visuallyHidden__TIbnmb">Navigation Menu</h2><button className="backdrop__rMNFxs" type="button" aria-label="Close navigation menu" /><div className="bar__cF4m1O"><div className="topRow__-dqkhM"><div className="toggleSlot__-ODxSX"><button className="toggle__kPg75-" type="button" aria-label="Toggle navigation" aria-expanded="false"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 2.75Zm0 5A.75.75 0 0 1 1.75 7h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 7.75ZM1.75 12h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5Z" /></svg></button></div><div className="LogoSlot__mHAmXE"><a className="logo__bX9RKh" aria-label="Homepage" href="/"><svg className="octicon octicon-mark-github" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 24 24" width="32" height="32" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" /></svg></a></div><div className="MobileAuthAction__GzTYIn"><a className="Primer_Brand__Button-module__Button___scH9Z Primer_Brand__Button-module__Button--subtle___F7pEE Primer_Brand__Button-module__Button--size-small___zQrEw cta__xkenoh" href="/login?return_to=https%3A%2F%2Fgithub.com%2FSirmetrix%2Fsre-operations-hub"><span className="Primer_Brand__Button-module__Button__text___ED0bX"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--mona-sans___a8XJD Primer_Brand__Text-module__Text--default___GhPh_ Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ Primer_Brand__Button-module__Button--label___qrkyz Primer_Brand__Button-module__Button--label-subtle___8ndWH"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M10.561 8.073a6.005 6.005 0 0 1 3.432 5.142.75.75 0 1 1-1.498.07 4.5 4.5 0 0 0-8.99 0 .75.75 0 0 1-1.498-.07 6.004 6.004 0 0 1 3.431-5.142 3.999 3.999 0 1 1 5.123 0ZM10.5 5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z" /></svg><span className="visually-hidden">Sign in</span></span></span></a></div></div><div className="menu__2EHTkB"><div className="menuWrapper__Vmk5KX"><nav className="Nav__rJ6HZw" aria-label="Global"><ul className="List__Rak7Mk"><li><div className="Container__emC4mW"><button className="Button__wfsCbG" aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" aria-controls="_R_nd_">Products<svg className="octicon ButtonIcon__jioMke" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="m6.427 4.427 3.396 3.396a.25.25 0 0 1 0 .354l-3.396 3.396A.25.25 0 0 1 6 11.396V4.604a.25.25 0 0 1 .427-.177Z" /></svg></button><div className="Dropdown__mIjZVL" hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot1.current = node; }} style={openMenu0 === "observed-0" ? {} : ({ display: "none" })} id="_R_nd_" data-site-import-observed-popup=""><div className="Panel__x1katk featuredFirst__wlyFSS"><ul className="Groups__weN4wF"><li className="GroupCell__3rf5gs featured__8zdr8E"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX visually-hidden" id="_R_5knd_">Platform</span><ul className="LinkList__vQ9yLT IconList__WlH-sM" aria-labelledby="_R_5knd_"><li><a className="Link__Q0qcrF Card__w-iBF7" href="/platform"><span className="Thumbnail__vqvSAN" aria-hidden="true"><img className="LightImage__i9mM_d" src="/site-assets/8b36d7c5fa1317f1.webp" alt="" width="240" height="150" /><img className="DarkImage__B4rswp" src="/site-assets/68ceeae937809aa7.webp" alt="" width="240" height="150" /></span><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M7.122.392a1.75 1.75 0 0 1 1.756 0l5.003 2.902c.83.481.83 1.68 0 2.162L8.878 8.358a1.75 1.75 0 0 1-1.756 0L2.119 5.456a1.251 1.251 0 0 1 0-2.162ZM8.125 1.69a.248.248 0 0 0-.25 0l-4.63 2.685 4.63 2.685a.248.248 0 0 0 .25 0l4.63-2.685ZM1.601 7.789a.75.75 0 0 1 1.025-.273l5.249 3.044a.248.248 0 0 0 .25 0l5.249-3.044a.75.75 0 0 1 .752 1.298l-5.248 3.044a1.75 1.75 0 0 1-1.756 0L1.874 8.814A.75.75 0 0 1 1.6 7.789Zm0 3.5a.75.75 0 0 1 1.025-.273l5.249 3.044a.248.248 0 0 0 .25 0l5.249-3.044a.75.75 0 0 1 .752 1.298l-5.248 3.044a1.75 1.75 0 0 1-1.756 0l-5.248-3.044a.75.75 0 0 1-.273-1.025Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">GitHub</span></span><span className="Subtitle__DzvloX">Repository hosting, code review, and collaboration</span></span></a></li><li><a className="Link__Q0qcrF Card__w-iBF7" href="/features/copilot"><span className="Thumbnail__vqvSAN" aria-hidden="true"><img className="LightImage__i9mM_d" src="/site-assets/c3131eb75e9f659f.webp" alt="" width="240" height="150" /><img className="DarkImage__B4rswp" src="/site-assets/50bd2bc5ff2b7b86.webp" alt="" width="240" height="150" /></span><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M7.998 15.035c-4.562 0-7.873-2.914-7.998-3.749V9.338c.085-.628.677-1.686 1.588-2.065.013-.07.024-.143.036-.218.029-.183.06-.384.126-.612-.201-.508-.254-1.084-.254-1.656 0-.87.128-1.769.693-2.484.579-.733 1.494-1.124 2.724-1.261 1.206-.134 2.262.034 2.944.765.05.053.096.108.139.165.044-.057.094-.112.143-.165.682-.731 1.738-.899 2.944-.765 1.23.137 2.145.528 2.724 1.261.566.715.693 1.614.693 2.484 0 .572-.053 1.148-.254 1.656.066.228.098.429.126.612.012.076.024.148.037.218.924.385 1.522 1.471 1.591 2.095v1.872c0 .766-3.351 3.795-8.002 3.795Zm0-1.485c2.28 0 4.584-1.11 5.002-1.433V7.862l-.023-.116c-.49.21-1.075.291-1.727.291-1.146 0-2.059-.327-2.71-.991A3.222 3.222 0 0 1 8 6.303a3.24 3.24 0 0 1-.544.743c-.65.664-1.563.991-2.71.991-.652 0-1.236-.081-1.727-.291l-.023.116v4.255c.419.323 2.722 1.433 5.002 1.433ZM6.762 2.83c-.193-.206-.637-.413-1.682-.297-1.019.113-1.479.404-1.713.7-.247.312-.369.789-.369 1.554 0 .793.129 1.171.308 1.371.162.181.519.379 1.442.379.853 0 1.339-.235 1.638-.54.315-.322.527-.827.617-1.553.117-.935-.037-1.395-.241-1.614Zm4.155-.297c-1.044-.116-1.488.091-1.681.297-.204.219-.359.679-.242 1.614.091.726.303 1.231.618 1.553.299.305.784.54 1.638.54.922 0 1.28-.198 1.442-.379.179-.2.308-.578.308-1.371 0-.765-.123-1.242-.37-1.554-.233-.296-.693-.587-1.713-.7Z" /><path d="M6.25 9.037a.75.75 0 0 1 .75.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 .75-.75Zm4.25.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 1.5 0Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Copilot</span></span><span className="Subtitle__DzvloX">AI coding agent for tasks, projects, and automated work</span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_9knd_">Build &amp; Ship</span><ul className="LinkList__vQ9yLT IconList__WlH-sM" aria-labelledby="_R_9knd_"><li><a className="Link__Q0qcrF" href="/features/actions"><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M0 1.75C0 .784.784 0 1.75 0h3.5C6.216 0 7 .784 7 1.75v3.5A1.75 1.75 0 0 1 5.25 7H4v4a1 1 0 0 0 1 1h4v-1.25C9 9.784 9.784 9 10.75 9h3.5c.966 0 1.75.784 1.75 1.75v3.5A1.75 1.75 0 0 1 14.25 16h-3.5A1.75 1.75 0 0 1 9 14.25v-.75H5A2.5 2.5 0 0 1 2.5 11V7h-.75A1.75 1.75 0 0 1 0 5.25Zm1.75-.25a.25.25 0 0 0-.25.25v3.5c0 .138.112.25.25.25h3.5a.25.25 0 0 0 .25-.25v-3.5a.25.25 0 0 0-.25-.25Zm9 9a.25.25 0 0 0-.25.25v3.5c0 .138.112.25.25.25h3.5a.25.25 0 0 0 .25-.25v-3.5a.25.25 0 0 0-.25-.25Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Actions</span></span><span className="Subtitle__DzvloX">CI/CD and automation</span></span></a></li><li><a className="Link__Q0qcrF" href="/features/code-quality"><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M5.47 5.22a.75.75 0 1 1 1.06 1.06L5.31 7.5l1.22 1.22a.75.75 0 1 1-1.06 1.06L3.72 8.03a.75.75 0 0 1 0-1.06zm3 0a.75.75 0 0 1 1.06 0l1.75 1.75a.75.75 0 0 1 0 1.06L9.53 9.78a.75.75 0 1 1-1.06-1.06L9.69 7.5 8.47 6.28a.75.75 0 0 1 0-1.06" /><path fillRule="evenodd" d="M7.5 0a7.5 7.5 0 0 1 5.808 12.246l2.472 2.474a.75.75 0 1 1-1.06 1.06l-2.474-2.472A7.5 7.5 0 1 1 7.5 0m0 1.5a6 6 0 1 0 4.094 10.387.75.75 0 0 1 .293-.293A6 6 0 0 0 7.5 1.5" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Code Quality</span></span><span className="Subtitle__DzvloX">Quality analysis, fixes, and enforcement</span></span></a></li><li><a className="Link__Q0qcrF" href="/features/codespaces"><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M0 11.25c0-.966.784-1.75 1.75-1.75h12.5c.966 0 1.75.784 1.75 1.75v3A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25Zm2-9.5C2 .784 2.784 0 3.75 0h8.5C13.216 0 14 .784 14 1.75v5a1.75 1.75 0 0 1-1.75 1.75h-8.5A1.75 1.75 0 0 1 2 6.75Zm1.75-.25a.25.25 0 0 0-.25.25v5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-5a.25.25 0 0 0-.25-.25Zm-2 9.5a.25.25 0 0 0-.25.25v3c0 .138.112.25.25.25h12.5a.25.25 0 0 0 .25-.25v-3a.25.25 0 0 0-.25-.25Z" /><path d="M7 12.75a.75.75 0 0 1 .75-.75h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1-.75-.75Zm-4 0a.75.75 0 0 1 .75-.75h.5a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1-.75-.75Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Codespaces</span></span><span className="Subtitle__DzvloX">Cloud development environments</span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_dknd_">Secure</span><ul className="LinkList__vQ9yLT IconList__WlH-sM" aria-labelledby="_R_dknd_"><li><a className="Link__Q0qcrF" href="/security/advanced-security/code-security"><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M5.97 5.72a.75.75 0 1 1 1.06 1.06L5.81 8l1.22 1.22a.75.75 0 1 1-1.06 1.06L4.22 8.53a.75.75 0 0 1 0-1.06zm3 0a.75.75 0 0 1 1.06 0l1.75 1.75a.75.75 0 0 1 0 1.06l-1.75 1.75a.75.75 0 1 1-1.06-1.06L10.19 8 8.97 6.78a.75.75 0 0 1 0-1.06" /><path fillRule="evenodd" d="M13.25 1c.966 0 1.75.784 1.75 1.75v10.5A1.75 1.75 0 0 1 13.25 15H2.75A1.75 1.75 0 0 1 1 13.25V2.75C1 1.784 1.784 1 2.75 1zM2.75 2.5a.25.25 0 0 0-.25.25v10.5c0 .138.112.25.25.25h10.5a.25.25 0 0 0 .25-.25V2.75a.25.25 0 0 0-.25-.25z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Code Security</span></span><span className="Subtitle__DzvloX">Vulnerability detection and remediation</span></span></a></li><li><a className="Link__Q0qcrF" href="/security/advanced-security/secret-protection"><span className="Icon__xpGsPX"><svg className="octicon octicon-shield-lock" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="m8.533.133 5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667l5.25-1.68a1.748 1.748 0 0 1 1.066 0Zm-.61 1.429.001.001-5.25 1.68a.251.251 0 0 0-.174.237V7c0 1.36.275 2.666 1.057 3.859.784 1.194 2.121 2.342 4.366 3.298a.196.196 0 0 0 .154 0c2.245-.957 3.582-2.103 4.366-3.297C13.225 9.666 13.5 8.358 13.5 7V3.48a.25.25 0 0 0-.174-.238l-5.25-1.68a.25.25 0 0 0-.153 0ZM9.5 6.5c0 .536-.286 1.032-.75 1.3v2.45a.75.75 0 0 1-1.5 0V7.8A1.5 1.5 0 1 1 9.5 6.5Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Secret Protection</span></span><span className="Subtitle__DzvloX">Secret scanning and leak prevention</span></span></a></li></ul></div></li></ul><div className="Footer__yLWpl0"><a className="Link__Q0qcrF" href="/features"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">All Features</span><svg className="octicon octicon-chevron-right Arrow__Um9le0" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z" /></svg></span></span></a></div></div></div></div></li><li><div className="Container__emC4mW"><button className="Button__wfsCbG" aria-expanded={openMenu0 === "observed-1"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-1" ? null : "observed-1"); }} type="button" aria-controls="_R_17d_">Developers<svg className="octicon ButtonIcon__jioMke" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="m6.427 4.427 3.396 3.396a.25.25 0 0 1 0 .354l-3.396 3.396A.25.25 0 0 1 6 11.396V4.604a.25.25 0 0 1 .427-.177Z" /></svg></button><div className="Dropdown__mIjZVL" hidden={openMenu0 === "observed-1" ? undefined : (true)} ref={node => { menuRoot2.current = node; }} style={openMenu0 === "observed-1" ? {} : ({ display: "none" })} id="_R_17d_" data-site-import-observed-popup=""><div className="Panel__x1katk"><ul className="Groups__weN4wF"><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_5l7d_">Learn</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_5l7d_"><li><a className="Link__Q0qcrF" href="https://docs.github.com/en" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Documentation</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li><li><a className="Link__Q0qcrF" href="https://learn.github.com/skills" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Training</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li><li><a className="Link__Q0qcrF" href="https://learn.github.com/credentials" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Certifications</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_9l7d_">Build</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_9l7d_"><li><a className="Link__Q0qcrF" href="/features/ai"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Build with Copilot</span></span></span></a></li><li><a className="Link__Q0qcrF" href="https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-copilot-overview" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Customize Copilot</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li><li><a className="Link__Q0qcrF" href="/marketplace"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Integrations</span></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_dl7d_">Explore</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_dl7d_"><li><a className="Link__Q0qcrF" href="/trending"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Trending repos</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/open-source/sponsors"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">GitHub Sponsors</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/resources/articles"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Developer articles</span></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs featured__8zdr8E"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX visually-hidden" id="_R_hl7d_">Changelog</span><ul className="LinkList__vQ9yLT IconList__WlH-sM" aria-labelledby="_R_hl7d_"><li><a className="Link__Q0qcrF Card__w-iBF7" href="https://github.blog/changelog/" rel="noreferrer" target="_blank"><span className="Thumbnail__vqvSAN" aria-hidden="true"><img className="LightImage__i9mM_d" src="/site-assets/9d7e918840958e82.webp" alt="" width="240" height="150" /><img className="DarkImage__B4rswp" src="/site-assets/e3d7080cc2e96732.webp" alt="" width="240" height="150" /></span><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M3.25 9a.75.75 0 0 1 .75.75c0 2.142.456 3.828.733 4.653a.122.122 0 0 0 .05.064.212.212 0 0 0 .117.033h1.31c.085 0 .18-.042.258-.152a.45.45 0 0 0 .075-.366A16.743 16.743 0 0 1 6 9.75a.75.75 0 0 1 1.5 0c0 1.588.25 2.926.494 3.85.293 1.113-.504 2.4-1.783 2.4H4.9c-.686 0-1.35-.41-1.589-1.12A16.4 16.4 0 0 1 2.5 9.75.75.75 0 0 1 3.25 9Z" /><path d="M0 6a4 4 0 0 1 4-4h2.75a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-.75.75H4a4 4 0 0 1-4-4Zm4-2.5a2.5 2.5 0 1 0 0 5h2v-5Z" /><path d="M15.59.082A.75.75 0 0 1 16 .75v10.5a.75.75 0 0 1-1.189.608l-.002-.001h.001l-.014-.01a5.775 5.775 0 0 0-.422-.25 10.63 10.63 0 0 0-1.469-.64C11.576 10.484 9.536 10 6.75 10a.75.75 0 0 1 0-1.5c2.964 0 5.174.516 6.658 1.043.423.151.787.302 1.092.443V2.014c-.305.14-.669.292-1.092.443C11.924 2.984 9.713 3.5 6.75 3.5a.75.75 0 0 1 0-1.5c2.786 0 4.826-.484 6.155-.957.665-.236 1.154-.47 1.47-.64.144-.077.284-.161.421-.25l.014-.01a.75.75 0 0 1 .78-.061Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Changelog</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span><span className="Subtitle__DzvloX">Your source for the latest features, improvements, and fixes across GitHub products, all in one place.</span></span></a></li></ul></div></li></ul></div></div></div></li><li><div className="Container__emC4mW"><button className="Button__wfsCbG" aria-expanded={openMenu0 === "observed-2"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-2" ? null : "observed-2"); }} type="button" aria-controls="_R_1nd_">Businesses<svg className="octicon ButtonIcon__jioMke" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="m6.427 4.427 3.396 3.396a.25.25 0 0 1 0 .354l-3.396 3.396A.25.25 0 0 1 6 11.396V4.604a.25.25 0 0 1 .427-.177Z" /></svg></button><div className="Dropdown__mIjZVL" hidden={openMenu0 === "observed-2" ? undefined : (true)} ref={node => { menuRoot3.current = node; }} style={openMenu0 === "observed-2" ? {} : ({ display: "none" })} id="_R_1nd_" data-site-import-observed-popup=""><div className="Panel__x1katk"><ul className="Groups__weN4wF"><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_5lnd_">By Stage</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_5lnd_"><li><a className="Link__Q0qcrF" href="/enterprise"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Enterprises</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/team"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Small and medium teams</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/enterprise/startups"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Startups</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/solutions/industry/nonprofits"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Nonprofits</span></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_9lnd_">By Industry</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_9lnd_"><li><a className="Link__Q0qcrF" href="/solutions/industry/healthcare"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Healthcare</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/solutions/industry/financial-services"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Financial services</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/solutions/industry/manufacturing"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Manufacturing</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/solutions/industry/government"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Government</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/solutions/industry"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">See all industries</span><svg className="octicon octicon-chevron-right Arrow__Um9le0" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z" /></svg></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_dlnd_">Evaluate GitHub</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_dlnd_"><li><a className="Link__Q0qcrF" href="/why-github"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Why GitHub</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/customer-stories"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Customer Stories</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/solutions/executive-insights"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Business insights</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/trust-center"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Trust Center</span></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs separated__bzFSt-"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_hlnd_">Add-ons</span><ul className="LinkList__vQ9yLT IconList__WlH-sM" aria-labelledby="_R_hlnd_"><li><a className="Link__Q0qcrF" href="/security/advanced-security"><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="m8.533.133 5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667l5.25-1.68a1.748 1.748 0 0 1 1.066 0Zm-.61 1.429.001.001-5.25 1.68a.251.251 0 0 0-.174.237V7c0 1.36.275 2.666 1.057 3.859.784 1.194 2.121 2.342 4.366 3.298a.196.196 0 0 0 .154 0c2.245-.957 3.582-2.103 4.366-3.297C13.225 9.666 13.5 8.358 13.5 7V3.48a.25.25 0 0 0-.174-.238l-5.25-1.68a.25.25 0 0 0-.153 0ZM11.28 6.28l-3.5 3.5a.75.75 0 0 1-1.06 0l-1.5-1.5a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215l.97.97 2.97-2.97a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">GitHub Advanced Security</span></span><span className="Subtitle__DzvloX">Enterprise-grade code security</span></span></a></li><li><a className="Link__Q0qcrF" href="/features/copilot/copilot-business"><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M7.998 15.035c-4.562 0-7.873-2.914-7.998-3.749V9.338c.085-.628.677-1.686 1.588-2.065.013-.07.024-.143.036-.218.029-.183.06-.384.126-.612-.201-.508-.254-1.084-.254-1.656 0-.87.128-1.769.693-2.484.579-.733 1.494-1.124 2.724-1.261 1.206-.134 2.262.034 2.944.765.05.053.096.108.139.165.044-.057.094-.112.143-.165.682-.731 1.738-.899 2.944-.765 1.23.137 2.145.528 2.724 1.261.566.715.693 1.614.693 2.484 0 .572-.053 1.148-.254 1.656.066.228.098.429.126.612.012.076.024.148.037.218.924.385 1.522 1.471 1.591 2.095v1.872c0 .766-3.351 3.795-8.002 3.795Zm0-1.485c2.28 0 4.584-1.11 5.002-1.433V7.862l-.023-.116c-.49.21-1.075.291-1.727.291-1.146 0-2.059-.327-2.71-.991A3.222 3.222 0 0 1 8 6.303a3.24 3.24 0 0 1-.544.743c-.65.664-1.563.991-2.71.991-.652 0-1.236-.081-1.727-.291l-.023.116v4.255c.419.323 2.722 1.433 5.002 1.433ZM6.762 2.83c-.193-.206-.637-.413-1.682-.297-1.019.113-1.479.404-1.713.7-.247.312-.369.789-.369 1.554 0 .793.129 1.171.308 1.371.162.181.519.379 1.442.379.853 0 1.339-.235 1.638-.54.315-.322.527-.827.617-1.553.117-.935-.037-1.395-.241-1.614Zm4.155-.297c-1.044-.116-1.488.091-1.681.297-.204.219-.359.679-.242 1.614.091.726.303 1.231.618 1.553.299.305.784.54 1.638.54.922 0 1.28-.198 1.442-.379.179-.2.308-.578.308-1.371 0-.765-.123-1.242-.37-1.554-.233-.296-.693-.587-1.713-.7Z" /><path d="M6.25 9.037a.75.75 0 0 1 .75.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 .75-.75Zm4.25.75v1.501a.75.75 0 0 1-1.5 0V9.787a.75.75 0 0 1 1.5 0Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Copilot for business</span></span><span className="Subtitle__DzvloX">Enterprise-grade AI features</span></span></a></li><li><a className="Link__Q0qcrF" href="/enterprise/premium-support"><span className="Icon__xpGsPX"><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M1.75 1h8.5c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 10.25 10H7.061l-2.574 2.573A1.458 1.458 0 0 1 2 11.543V10h-.25A1.75 1.75 0 0 1 0 8.25v-5.5C0 1.784.784 1 1.75 1ZM1.5 2.75v5.5c0 .138.112.25.25.25h1a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h3.5a.25.25 0 0 0 .25-.25v-5.5a.25.25 0 0 0-.25-.25h-8.5a.25.25 0 0 0-.25.25Zm13 2a.25.25 0 0 0-.25-.25h-.5a.75.75 0 0 1 0-1.5h.5c.966 0 1.75.784 1.75 1.75v5.5A1.75 1.75 0 0 1 14.25 12H14v1.543a1.458 1.458 0 0 1-2.487 1.03L9.22 12.28a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215l2.22 2.22v-2.19a.75.75 0 0 1 .75-.75h1a.25.25 0 0 0 .25-.25Z" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Premium Support</span></span><span className="Subtitle__DzvloX">Enterprise-grade 24/7 support</span></span></a></li></ul></div></li></ul></div></div></div></li><li><div className="Container__emC4mW"><button className="Button__wfsCbG" aria-expanded={openMenu0 === "observed-3"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-3" ? null : "observed-3"); }} type="button" aria-controls="_R_27d_">Resources<svg className="octicon ButtonIcon__jioMke" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="m6.427 4.427 3.396 3.396a.25.25 0 0 1 0 .354l-3.396 3.396A.25.25 0 0 1 6 11.396V4.604a.25.25 0 0 1 .427-.177Z" /></svg></button><div className="Dropdown__mIjZVL" hidden={openMenu0 === "observed-3" ? undefined : (true)} ref={node => { menuRoot4.current = node; }} style={openMenu0 === "observed-3" ? {} : ({ display: "none" })} id="_R_27d_" data-site-import-observed-popup=""><div className="Panel__x1katk"><ul className="Groups__weN4wF"><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_5m7d_">Learn &amp; Connect</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_5m7d_"><li><a className="Link__Q0qcrF" href="https://docs.github.com/en" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Documentation</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li><li><a className="Link__Q0qcrF" href="/resources"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Resource center</span></span></span></a></li><li><a className="Link__Q0qcrF" href="https://github.blog/" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Blog</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li><li><a className="Link__Q0qcrF" href="/resources/events"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Events &amp; webinars</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/orgs/community/discussions"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Community Forum</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/customer-stories"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Customer Stories</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/marketplace"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Integrations</span></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_9m7d_">Support</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_9m7d_"><li><a className="Link__Q0qcrF" href="https://help.github.com/" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Customer support</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li><li><a className="Link__Q0qcrF" href="https://learn.github.com/skills" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Training</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li><li><a className="Link__Q0qcrF" href="https://www.githubstatus.com/" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">GitHub Status</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX" id="_R_dm7d_">Company</span><ul className="LinkList__vQ9yLT" aria-labelledby="_R_dm7d_"><li><a className="Link__Q0qcrF" href="/about"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">About</span></span></span></a></li><li><a className="Link__Q0qcrF" href="/partners"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Partners</span></span></span></a></li><li><a className="Link__Q0qcrF" href="https://github.blog/changelog/" rel="noreferrer" target="_blank"><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">Changelog</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span></span></a></li></ul></div></li><li className="GroupCell__3rf5gs featured__8zdr8E"><div className="Group__brYvQ7"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--monospace___QXHDQ Primer_Brand__Text-module__Text--muted___rE6mh Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ GroupTitle__PxvdbX visually-hidden" id="_R_hm7d_">GitHub Universe</span><ul className="LinkList__vQ9yLT IconList__WlH-sM" aria-labelledby="_R_hm7d_"><li><a className="Link__Q0qcrF Card__w-iBF7" href="https://githubuniverse.com/" rel="noreferrer" target="_blank"><span className="Thumbnail__vqvSAN" aria-hidden="true"><img className="LightImage__i9mM_d" src="/site-assets/10257b15ffe807aa.webp" alt="" width="240" height="150" /><img className="DarkImage__B4rswp" src="/site-assets/10257b15ffe807aa.webp" alt="" width="240" height="150" /></span><span className="Icon__xpGsPX"><svg className="octicon octicon-mark-github" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M6.766 11.328c-2.063-.25-3.516-1.734-3.516-3.656 0-.781.281-1.625.75-2.188-.203-.515-.172-1.609.063-2.062.625-.078 1.468.25 1.968.703.594-.187 1.219-.281 1.985-.281.765 0 1.39.094 1.953.265.484-.437 1.344-.765 1.969-.687.218.422.25 1.515.046 2.047.5.593.766 1.39.766 2.203 0 1.922-1.453 3.375-3.547 3.64.531.344.89 1.094.89 1.954v1.625c0 .468.391.734.86.547C13.781 14.359 16 11.53 16 8.03 16 3.61 12.406 0 7.984 0 3.563 0 0 3.61 0 8.031a7.88 7.88 0 0 0 5.172 7.422c.422.156.828-.125.828-.547v-1.25c-.219.094-.5.156-.75.156-1.031 0-1.64-.562-2.078-1.609-.172-.422-.36-.672-.719-.719-.187-.015-.25-.093-.25-.187 0-.188.313-.328.625-.328.453 0 .844.281 1.25.86.313.452.64.655 1.031.655s.641-.14 1-.5c.266-.265.47-.5.657-.656" /></svg></span><span className="Copy__CMyHbK"><span className="LinkTitle__B7iBkM"><span className="LinkText__Lw-n5M">GitHub Universe</span><svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-label="(opens in a new tab)" role="img" viewBox="0 0 16 16" width="12" height="12" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M4.53 4.75A.75.75 0 0 1 5.28 4h6.01a.75.75 0 0 1 .75.75v6.01a.75.75 0 0 1-1.5 0v-4.2l-5.26 5.261a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L9.48 5.5h-4.2a.75.75 0 0 1-.75-.75Z" /></svg></span><span className="Subtitle__DzvloX">The event for developers, by developers — talks, workshops, and what’s next for GitHub.</span></span></a></li></ul></div></li></ul></div></div></div></li><li><a className="NavLink__zcO0BA" href="/pricing">Pricing</a></li></ul></nav><div className="ctaContainer__XiXTge"><div className="searchSlot__PLyIP2"><button className="Primer_Brand__Button-module__Button___scH9Z Primer_Brand__Button-module__Button--subtle___F7pEE Primer_Brand__Button-module__Button--size-small___zQrEw trigger__A07fH5" type="button" aria-haspopup="dialog" aria-expanded="false" aria-label="Search or jump to, type / to search"><span className="Primer_Brand__Button-module__Button__text___ED0bX"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--mona-sans___a8XJD Primer_Brand__Text-module__Text--default___GhPh_ Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ Primer_Brand__Button-module__Button--label___qrkyz Primer_Brand__Button-module__Button--label-subtle___8ndWH"><span className="content__-QV4lC"><svg className="octicon octicon-search icon__dKfd-T" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" /></svg><span className="label__Axw9pp">Search</span><kbd className="kbd__-xAXYz" aria-hidden="true">/</kbd></span></span></span></button><div className="d-none" /></div><div className="AuthActions__J52IGi"><div className="signInWrap___-hg2x"><a className="Primer_Brand__Button-module__Button___scH9Z Primer_Brand__Button-module__Button--subtle___F7pEE Primer_Brand__Button-module__Button--size-small___zQrEw cta__xkenoh desktopActionGap__qkQEsb hiddenBelowLg__f0ML96" href="/login?return_to=https%3A%2F%2Fgithub.com%2FSirmetrix%2Fsre-operations-hub"><span className="Primer_Brand__Button-module__Button__text___ED0bX"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--mona-sans___a8XJD Primer_Brand__Text-module__Text--default___GhPh_ Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ Primer_Brand__Button-module__Button--label___qrkyz Primer_Brand__Button-module__Button--label-subtle___8ndWH">Sign in</span></span></a></div><a className="Primer_Brand__Button-module__Button___scH9Z Primer_Brand__Button-module__Button--primary___MSbnU Primer_Brand__Button-module__Button--size-small___zQrEw cta__xkenoh" href={"/signup?ref_cta=Sign+up&ref_loc=header+logged+out&ref_page=%2F%3Cuser-name%3E%2F%3Crepo-name%3E&source=header-repo&source_repo=Sirmetrix%2Fsre-operations-hub"}><span className="Primer_Brand__Button-module__Button__text___ED0bX"><span className="Primer_Brand__Text-module__Text___XeGJJ Primer_Brand__Text-module__Text-font--mona-sans___a8XJD Primer_Brand__Text-module__Text--default___GhPh_ Primer_Brand__Text-module__Text--100___B2ueX Primer_Brand__Text-module__Text--weight-medium___qJKf_ Primer_Brand__Button-module__Button--label___qrkyz Primer_Brand__Button-module__Button--label-primary___QX1u5">Sign up</span></span></a><button className="Primer_Brand__Button-module__Button___scH9Z Primer_Brand__Button-module__Button--subtle___F7pEE Primer_Brand__Button-module__Button--size-small___zQrEw trigger__VWDtQ2" type="button" aria-haspopup="dialog" aria-labelledby="_R_fbd_"><span className="Primer_Brand__Button-module__Button__leading-visual___jjtTe"><svg className="octicon Primer_Brand__Button-module__Button__icon-visual____qybb" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M15 2.75a.75.75 0 0 1-.75.75h-4a.75.75 0 0 1 0-1.5h4a.75.75 0 0 1 .75.75Zm-8.5.75v1.25a.75.75 0 0 0 1.5 0v-4a.75.75 0 0 0-1.5 0V2H1.75a.75.75 0 0 0 0 1.5H6.5Zm1.25 5.25a.75.75 0 0 0 0-1.5h-6a.75.75 0 0 0 0 1.5h6ZM15 8a.75.75 0 0 1-.75.75H11.5V10a.75.75 0 1 1-1.5 0V6a.75.75 0 0 1 1.5 0v1.25h2.75A.75.75 0 0 1 15 8Zm-9 5.25v-2a.75.75 0 0 0-1.5 0v1.25H1.75a.75.75 0 0 0 0 1.5H4.5v1.25a.75.75 0 0 0 1.5 0v-2Zm9 0a.75.75 0 0 1-.75.75h-6a.75.75 0 0 1 0-1.5h6a.75.75 0 0 1 .75.75Z" /></svg></span></button><div className="Primer_Brand__Tooltip-module__Tooltip___0Eipx" data-direction="s" aria-hidden="true" id="_R_fbd_" {...({ popover: "auto" } as any)}>Appearance settings</div></div></div></div></div></div><div className="bottomBorder__38-D2c" aria-hidden="true" /></header></div></div></div><div className="flash flash-warn flash-full" hidden><svg className="octicon octicon-alert" aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" {...({ version: "1.1" } as any)}>{"\n    "}<path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />{"\n"}</svg><span className="js-stale-session-flash-signed-in" hidden>You signed in with another tab or window. <a className="Link--inTextBlock" href="">Reload</a> to refresh your session.</span><span className="js-stale-session-flash-signed-out" hidden>You signed out in another tab or window. <a className="Link--inTextBlock" href="">Reload</a> to refresh your session.</span><span className="js-stale-session-flash-switched" hidden>You switched accounts on another tab or window. <a className="Link--inTextBlock" href="">Reload</a> to refresh your session.</span><button className={"Button Button--iconOnly Button--invisible Button--medium flash-close [&]:float-right"} id="icon-button-7e2e0a38-c6a3-4562-ba8c-a41a87e9ca48" aria-labelledby="tooltip-75bea765-ca81-4f95-8d0e-38090f7b7309" type="button">{"  "}<svg className="octicon octicon-x Button-visual" aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" {...({ version: "1.1" } as any)}>{"\n    "}<path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z" />{"\n"}</svg>{"\n"}</button><div data-ce="tool-tip" className={"\x73r-only position-absolute lov-shadow-0"} id="tooltip-75bea765-ca81-4f95-8d0e-38090f7b7309" data-direction="s" aria-hidden="true" role="tooltip" {...({ htmlFor: "icon-button-7e2e0a38-c6a3-4562-ba8c-a41a87e9ca48", popover: "manual" } as any)}>Dismiss alert</div></div></div>
        <div className="show-on-focus" id="start-of-content" />
        <div className="flash-container" id="js-flash-container" />
        <div className="application-main">
          <div itemScope itemType="http://schema.org/SoftwareSourceCode" className="">
            <main id="js-repo-pjax-container">
              <div data-ce="react-partial" className="loaded" data-catalyst="" {...({ "partial-name": "global-nav-bar" } as any)}>
                <div>
                  <ImportedHeaderGlobalNavigationMenu />
                </div>
              </div>
              <div data-ce="turbo-frame" id="repo-content-turbo-frame" className="" {...({ target: "_top" } as any)}>
                <div className="repository-content" id="repo-content-pjax-container">
                  <div data-ce="react-app" className="loaded" style={{ display: "block", minHeight: "calc(-64px + 100vh)" }} data-catalyst="" {...({ "app-name": "code-view", "initial-path": "/Sirmetrix/sre-operations-hub" } as any)}>
                    <div data-target="react-app.reactRoot">
                      <a hidden href="#" id="code-view-repo-link" />
                      <div className="d-none" />
                      <div>
                        <div className="prc-PageLayout-PageLayoutRoot--KH-d" style={{ "--spacing": "var(--spacing-none)" } as CSSProperties}>
                          <div className="prc-PageLayout-PageLayoutWrapper-2BhU2" data-width="full">
                            <div className="prc-PageLayout-PageLayoutContent-BneH9">
                              <div className="prc-PageLayout-ContentWrapper-gR9eG">
                                <div className="prc-PageLayout-Content-xWL-A" style={{ "--spacing": "var(--spacing-none)" } as CSSProperties} data-width="full">
                                  <div className="content__cw9d2I" id="repos-split-pane-content" tabIndex={0}>
                                    <div className="prc-PageLayout-PageLayoutRoot--KH-d container-xl" style={{ "--spacing": "var(--spacing-none)" } as CSSProperties}>
                                      <div className="prc-PageLayout-PageLayoutWrapper-2BhU2" data-width="full">
                                        <header className="prc-PageLayout-Header-0of-R tmp-px-3 tmp-px-lg-5" style={{ "--spacing": "var(--spacing-none)" } as CSSProperties}>
                                          <div className="prc-PageLayout-HeaderContent-gdFfN" style={{ "--spacing": "var(--spacing-none)" } as CSSProperties}>
                                            <div className={"tmp-pt-3 tmp-pb-3 \x62order-bottom color-border-muted"}>
                                              <div className={"d-flex flex-wrap \x66lex-items-center gapx-3 gapy-1"}>
                                                <div className="TitleWrapper__4f5JPQ">
                                                  <div id="repo-title-component">
                                                    <div className={"d-flex \x66lex-items-center f3 \x74ext-normal \x6din-width-0"}>
                                                      <img className="mr-2 flex-shrink-0 prc-Avatar-Avatar-0xaUi" style={{ "--avatarSize-regular": "24px" } as CSSProperties} data-component="Avatar" alt="Sirmetrix" width="24" height="24" src="/site-assets/f181867e96c644b8.png" />
                                                      <div className="mr-2 prc-Truncate-Truncate-2G1eo" style={{ "--truncate-max-width": "100%" } as CSSProperties} itemProp="name" data-inline="true" title="sre-operations-hub">
                                                        <strong>
                                                          <a className="color-fg-default prc-Link-Link-9ZwDx" href="#">sre-operations-hub</a>
                                                        </strong>
                                                      </div>
                                                      <span className="mr-1 v-align-middle prc-Label-Label-qG-Zu" data-size="small" data-variant="secondary">Public</span>
                                                    </div>
                                                  </div>
                                                </div>
                                                <div>
                                                  <ul className={"\x6cist-style-none d-flex flex-shrink-0 flex-wrap \x66lex-items-center gap-2 py-1 Actions__zFJ2t2"}>
                                                    <li>
                                                      <a className="prc-Button-ButtonBase-9n-Xk" aria-describedby="_r_0_" aria-label="You must be signed in to change notification settings" data-loading="false" data-size="small" data-variant="default" href="/login?return_to=%2FSirmetrix%2Fsre-operations-hub" rel="nofollow" {...({ type: "button" } as any)}>
                                                        <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                          <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                            <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                              <path d="M8 16a2 2 0 0 0 1.985-1.75c.017-.137-.097-.25-.235-.25h-3.5c-.138 0-.252.113-.235.25A2 2 0 0 0 8 16ZM3 5a5 5 0 0 1 10 0v2.947c0 .05.015.098.042.139l1.703 2.555A1.519 1.519 0 0 1 13.482 13H2.518a1.516 1.516 0 0 1-1.263-2.36l1.703-2.554A.255.255 0 0 0 3 7.947Zm5-3.5A3.5 3.5 0 0 0 4.5 5v2.947c0 .346-.102.683-.294.97l-1.703 2.556a.017.017 0 0 0-.003.01l.001.006c0 .002.002.004.004.006l.006.004.007.001h10.964l.007-.001.006-.004.004-.006.001-.007a.017.017 0 0 0-.003-.01l-1.703-2.554a1.745 1.745 0 0 1-.294-.97V5A3.5 3.5 0 0 0 8 1.5Z" />
                                                            </svg>
                                                          </span>
                                                          <span className="prc-Button-Label-FWkx3" data-component="text">Notifications</span>
                                                        </span>
                                                      </a>
                                                      <span className="prc-TooltipV2-Tooltip-tLeuB" role="tooltip" aria-hidden="true" data-direction="s" id="_r_0_" {...({ popover: "auto" } as any)}>You must be signed in to change notification settings</span>
                                                    </li>
                                                    <li>
                                                      <a className="prc-Button-ButtonBase-9n-Xk" aria-label="You must be signed in to fork a repository" data-loading="false" data-size="small" data-variant="default" href="/login?return_to=%2FSirmetrix%2Fsre-operations-hub" {...({ type: "button" } as any)}>
                                                        <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                          <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                            <svg className="octicon octicon-repo-forked" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                              <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
                                                            </svg>
                                                          </span>
                                                          <span className="prc-Button-Label-FWkx3" data-component="text">Fork<span className="ml-1 prc-CounterLabel-CounterLabel-X-kRU" aria-hidden="true" data-variant="secondary"><span>0</span></span><span className="prc-VisuallyHidden-VisuallyHidden-Q0qSB"> (<span>0</span>)</span></span>
                                                        </span>
                                                      </a>
                                                    </li>
                                                    <li>
                                                      <a className="prc-Button-ButtonBase-9n-Xk IconOnlyWhenNarrow__FbBSx0" aria-describedby="_r_3_" data-loading="false" data-size="small" data-variant="default" href="/login?return_to=%2FSirmetrix%2Fsre-operations-hub" {...({ type: "button" } as any)}>
                                                        <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                          <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                            <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" />
                                                            </svg>
                                                          </span>
                                                          <span className="prc-Button-Label-FWkx3" data-component="text">Star<span className="ml-1 prc-CounterLabel-CounterLabel-X-kRU" aria-hidden="true" data-variant="secondary"><span>0</span></span><span className="prc-VisuallyHidden-VisuallyHidden-Q0qSB"> (<span>0</span>)</span></span>
                                                        </span>
                                                      </a>
                                                      <span className="prc-TooltipV2-Tooltip-tLeuB" role="tooltip" aria-hidden="true" data-direction="s" id="_r_3_" {...({ popover: "auto" } as any)}>You must be signed in to star a repository</span>
                                                    </li>
                                                  </ul>
                                                </div>
                                              </div>
                                            </div>
                                            <div className={"NarrowOnly__KfauzV \x62order-bottom color-border-muted"}>
                                              <div className={"sidebarSection__oqw6Y8 \x62order-0"}>
                                                <h2 className="sectionHeading__4n11uG prc-Heading-Heading-MtWFE" data-variant="small">
                                                  <span>About</span>
                                                </h2>
                                                <div className="noDescription__YdD1TI">
                                                  <span>No description, website, or topics provided.</span>
                                                </div>
                                                <h3 className={"\x73r-only prc-Heading-Heading-MtWFE"}>
                                                  <span>Resources</span>
                                                </h3>
                                                <div className="mt-2">
                                                  <a className="prc-Link-Link-9ZwDx" data-muted="true" href="#readme-ov-file">
                                                    <svg className="octicon mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                      <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z" />
                                                    </svg>
                                                    <span>Readme</span>
                                                  </a>
                                                </div>
                                                <div className="insights__9SON7y">
                                                  <div className="insightLinks__Vv5-fu">
                                                    <div className="mt-2">
                                                      <a className="prc-Link-Link-9ZwDx" data-muted="true" href="/sirmetrix/sre-operations-hub/activity-16d16056f6155958">
                                                        <svg className="octicon mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                          <path d="M6 2c.306 0 .582.187.696.471L10 10.731l1.304-3.26A.751.751 0 0 1 12 7h3.25a.75.75 0 0 1 0 1.5h-2.742l-1.812 4.528a.751.751 0 0 1-1.392 0L6 4.77 4.696 8.03A.75.75 0 0 1 4 8.5H.75a.75.75 0 0 1 0-1.5h2.742l1.812-4.529A.751.751 0 0 1 6 2Z" />
                                                        </svg>
                                                        <span>Activity</span>
                                                      </a>
                                                    </div>
                                                  </div>
                                                  <div className="insightStats__Z3jICr">
                                                    <h3 className={"\x73r-only prc-Heading-Heading-MtWFE"}>
                                                      <span>Stars</span>
                                                    </h3>
                                                    <div className="mt-2 insightItem__0CLkke">
                                                      <span className="socialStat__OaJfGy"><svg className="octicon mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" /></svg><strong>0</strong> stars</span>
                                                    </div>
                                                    <h3 className={"\x73r-only prc-Heading-Heading-MtWFE"}>
                                                      <span>Watchers</span>
                                                    </h3>
                                                    <div className="mt-2 insightItem__0CLkke">
                                                      <span className="socialStat__OaJfGy"><svg className="octicon mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M8 2c1.981 0 3.671.992 4.933 2.078 1.27 1.091 2.187 2.345 2.637 3.023a1.62 1.62 0 0 1 0 1.798c-.45.678-1.367 1.932-2.637 3.023C11.67 13.008 9.981 14 8 14c-1.981 0-3.671-.992-4.933-2.078C1.797 10.83.88 9.576.43 8.898a1.62 1.62 0 0 1 0-1.798c.45-.677 1.367-1.931 2.637-3.022C4.33 2.992 6.019 2 8 2ZM1.679 7.932a.12.12 0 0 0 0 .136c.411.622 1.241 1.75 2.366 2.717C5.176 11.758 6.527 12.5 8 12.5c1.473 0 2.825-.742 3.955-1.715 1.124-.967 1.954-2.096 2.366-2.717a.12.12 0 0 0 0-.136c-.412-.621-1.242-1.75-2.366-2.717C10.824 4.242 9.473 3.5 8 3.5c-1.473 0-2.825.742-3.955 1.715-1.124.967-1.954 2.096-2.366 2.717ZM8 10a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 10Z" /></svg><strong>0</strong> watching</span>
                                                    </div>
                                                    <h3 className={"\x73r-only prc-Heading-Heading-MtWFE"}>
                                                      <span>Forks</span>
                                                    </h3>
                                                    <div className="mt-2 insightItem__0CLkke">
                                                      <a className="prc-Link-Link-9ZwDx" data-muted="true" href="/sirmetrix/sre-operations-hub/forks-2a2035ebff2a1a4f">
                                                        <svg className="octicon octicon-repo-forked mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                          <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
                                                        </svg>
                                                        <span>
                                                          <strong>0</strong>
                                                        </span>
                                                        <span> forks</span>
                                                      </a>
                                                    </div>
                                                  </div>
                                                </div>
                                                <div className="mt-2">
                                                  <a className="prc-Link-Link-9ZwDx" data-muted="true" href={"/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2FSirmetrix%2Fsre-operations-hub&report=Sirmetrix+%28user%29"}>
                                                    <span>Report repository</span>
                                                  </a>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="prc-PageLayout-HorizontalDivider-JLVqp prc-PageLayout-HeaderHorizontalDivider-odAHl" style={{ "--spacing-divider": "var(--spacing-none)", "--spacing": "var(--spacing-none)" } as CSSProperties} data-variant="none" />
                                        </header>
                                        <div className="prc-PageLayout-PageLayoutContent-BneH9">
                                          <div className="prc-PageLayout-ContentWrapper-gR9eG">
                                            <div className="prc-PageLayout-Content-xWL-A" style={{ "--spacing": "var(--spacing-condensed)" } as CSSProperties} data-width="large">
                                              <div className="Box__PalQtd tmp-pl-lg-3 mt-0">
                                                <div className="Box__uA826a" />
                                                <div className="Box_1__424Y1a">
                                                  <div className="Box_2__ya9av3">
                                                    <div className="Box_3__YmizrJ">
                                                      <button className="prc-Button-ButtonBase-9n-Xk overview-ref-selector width-full RefSelectorOverlayBtn__KrS-QJ" style={{ minWidth: "0px", anchorName: "--anchored-overlay-anchor-_r_8_" } as CSSProperties} type="button" aria-haspopup="true" aria-expanded="false" tabIndex={0} aria-label="main branch" data-loading="false" data-size="medium" data-variant="default" id="ref-picker-repos-header-ref-selector">
                                                        <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                          <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                            <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                              <path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z" />
                                                            </svg>
                                                          </span>
                                                          <span className="prc-Button-Label-FWkx3" data-component="text">
                                                            <div className="RefSelectorOverlayContainer__do_QsK">
                                                              <div className="ref-selector-button-text-container RefSelectorBtnTextContainer__U9K7hH">
                                                                <span className="RefSelectorText__DKi677">main</span>
                                                              </div>
                                                            </div>
                                                          </span>
                                                          <span className="prc-Button-Visual-YNt2F prc-Button-VisualWrap-E4cnq" data-component="trailingVisual">
                                                            <svg className="octicon octicon-triangle-down" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                              <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
                                                            </svg>
                                                          </span>
                                                        </span>
                                                      </button>
                                                      <div className="d-none" />
                                                    </div>
                                                    <div className="Box_4__lMmroC">
                                                      <a className="prc-Button-ButtonBase-9n-Xk Button__AyoG5z" data-loading="false" data-size="medium" data-variant="invisible" href="/sirmetrix/sre-operations-hub/branches-3d3ccd0aab8d2dd3" {...({ type: "button" } as any)}>
                                                        <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                          <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                            <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                              <path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z" />
                                                            </svg>
                                                          </span>
                                                          <span className="prc-Button-Label-FWkx3" data-component="text">
                                                            <span><strong className="color-fg-default">1 </strong>Branch</span>
                                                          </span>
                                                        </span>
                                                      </a>
                                                      <a className="prc-Button-ButtonBase-9n-Xk Button__AyoG5z" data-loading="false" data-size="medium" data-variant="invisible" href="/sirmetrix/sre-operations-hub/tags-fc892c3965754e79" {...({ type: "button" } as any)}>
                                                        <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                          <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                            <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                              <path d="M1 7.775V2.75C1 1.784 1.784 1 2.75 1h5.025c.464 0 .91.184 1.238.513l6.25 6.25a1.75 1.75 0 0 1 0 2.474l-5.026 5.026a1.75 1.75 0 0 1-2.474 0l-6.25-6.25A1.752 1.752 0 0 1 1 7.775Zm1.5 0c0 .066.026.13.073.177l6.25 6.25a.25.25 0 0 0 .354 0l5.025-5.025a.25.25 0 0 0 0-.354l-6.25-6.25a.25.25 0 0 0-.177-.073H2.75a.25.25 0 0 0-.25.25ZM6 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
                                                            </svg>
                                                          </span>
                                                          <span className="prc-Button-Label-FWkx3" data-component="text">
                                                            <span><strong className="color-fg-default">0 </strong>Tags</span>
                                                          </span>
                                                        </span>
                                                      </a>
                                                    </div>
                                                    <div className="Box_5__ylF4xv">
                                                      <a className="prc-Button-ButtonBase-9n-Xk Button_1__fgoRfX" aria-label="Go to Branches page" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="invisible" href="/sirmetrix/sre-operations-hub/branches-3d3ccd0aab8d2dd3" {...({ type: "button" } as any)}>
                                                        <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                          <path d="M9.5 3.25a2.25 2.25 0 1 1 3 2.122V6A2.5 2.5 0 0 1 10 8.5H6a1 1 0 0 0-1 1v1.128a2.251 2.251 0 1 1-1.5 0V5.372a2.25 2.25 0 1 1 1.5 0v1.836A2.493 2.493 0 0 1 6 7h4a1 1 0 0 0 1-1v-.628A2.25 2.25 0 0 1 9.5 3.25Zm-6 0a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Zm8.25-.75a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5ZM4.25 12a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Z" />
                                                        </svg>
                                                      </a>
                                                      <a className="prc-Button-ButtonBase-9n-Xk Button_1__fgoRfX" aria-label="Go to Tags page" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="invisible" href="/sirmetrix/sre-operations-hub/tags-fc892c3965754e79" {...({ type: "button" } as any)}>
                                                        <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                          <path d="M1 7.775V2.75C1 1.784 1.784 1 2.75 1h5.025c.464 0 .91.184 1.238.513l6.25 6.25a1.75 1.75 0 0 1 0 2.474l-5.026 5.026a1.75 1.75 0 0 1-2.474 0l-6.25-6.25A1.752 1.752 0 0 1 1 7.775Zm1.5 0c0 .066.026.13.073.177l6.25 6.25a.25.25 0 0 0 .354 0l5.025-5.025a.25.25 0 0 0 0-.354l-6.25-6.25a.25.25 0 0 0-.177-.073H2.75a.25.25 0 0 0-.25.25ZM6 5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />
                                                        </svg>
                                                      </a>
                                                    </div>
                                                  </div>
                                                  <div className="Box_6__yyTyGl">
                                                    <div className="Box_7___EeUQ3">
                                                      <div className="d-none" />
                                                      <div className="Box_8__HUWALD">
                                                        <div className="FileResultsList__pEF5yB">
                                                          <span className="d-flex FilesSearchBox__bU3lGO TextInput-wrapper prc-components-TextInputWrapper-Hpdqi prc-components-TextInputBaseWrapper-wY-n0" data-no-trailing-action="true" data-leading-visual="true" data-trailing-visual="true" aria-busy="false">
                                                            <span className="TextInput-icon" id="_r_g_" aria-hidden="true">
                                                              <svg className="octicon octicon-search" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                <path d="M10.68 11.74a6 6 0 0 1-7.922-8.982 6 6 0 0 1 8.982 7.922l3.04 3.04a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215ZM11.5 7a4.499 4.499 0 1 0-8.997 0A4.499 4.499 0 0 0 11.5 7Z" />
                                                              </svg>
                                                            </span>
                                                            <input className="prc-components-Input-IwWrt" aria-label="Go to file" role="combobox" aria-controls="file-results-list" aria-expanded="false" aria-haspopup="dialog" autoCorrect="off" spellCheck="false" placeholder="Go to file" aria-describedby="_r_g_ _r_h_" type="text" defaultValue="" />
                                                            <span className="TextInput-icon" id="_r_h_" aria-hidden="true" />
                                                          </span>
                                                        </div>
                                                      </div>
                                                      <div className="Box_9__oco6tt">
                                                        <button className="prc-Button-ButtonBase-9n-Xk" type="button" data-loading="false" data-no-visuals="true" data-size="medium" data-variant="default">
                                                          <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                            <span className="prc-Button-Label-FWkx3" data-component="text">Go to file</span>
                                                          </span>
                                                        </button>
                                                      </div>
                                                    </div>
                                                    <button className="prc-Button-ButtonBase-9n-Xk" type="button" aria-haspopup="true" aria-expanded="false" tabIndex={0} data-loading="false" data-size="medium" data-variant="primary" id="_r_o_">
                                                      <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                        <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                          <svg className="octicon hide-sm" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                            <path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L13.94 8l-3.72-3.72a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215Zm-6.56 0a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L2.06 8l3.72 3.72a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L.47 8.53a.75.75 0 0 1 0-1.06Z" />
                                                          </svg>
                                                        </span>
                                                        <span className="prc-Button-Label-FWkx3" data-component="text">Code</span>
                                                        <span className="prc-Button-Visual-YNt2F prc-Button-VisualWrap-E4cnq" data-component="trailingVisual">
                                                          <svg className="octicon octicon-triangle-down" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                            <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
                                                          </svg>
                                                        </span>
                                                      </span>
                                                    </button>
                                                    <div className="Box_10__Oxn5mw">
                                                      <button className="prc-Button-ButtonBase-9n-Xk prc-Button-IconButton-fyge7" data-component="IconButton" type="button" aria-haspopup="true" aria-expanded="false" tabIndex={0} data-loading="false" data-no-visuals="true" data-size="medium" data-variant="default" aria-labelledby="_r_u_" id="_r_r_" data-site-import-responsive="1385">
                                                        <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                          <path d="M8 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm13 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                                                        </svg>
                                                      </button>
                                                      <span className="prc-TooltipV2-Tooltip-tLeuB" aria-hidden="true" data-direction="n" id="_r_u_" {...({ popover: "auto" } as any)}>Open more actions menu</span>
                                                    </div>
                                                  </div>
                                                </div>
                                                <div className="Box_11__e1F7PX">
                                                  <div {...({ containertiming: "hpc" } as any)}>
                                                    <div className="d-none" />
                                                    <div className={"Box_3__eg9tXU bgColor-muted p-1 \x62order \x72ounded-top-2"}>
                                                      <div className="Box__B2eZet">
                                                        <h2 className={"\x73r-only userSelectNone__I6NSfK prc-Heading-Heading-MtWFE"}>Latest commit</h2>
                                                        <div className="Box_1__uz309Z">
                                                          <div className="CommitAttributionContainer__AilSky">
                                                            <span className="prc-AvatarStack-AvatarStack-vkIK2" style={{ "--stackSize-narrow": "20px", "--stackSize-regular": "20px", "--stackSize-wide": "20px" } as CSSProperties} data-variant="cascade" data-shape="circle" data-avatar-count="2" data-responsive="">
                                                              <div className="prc-AvatarStack-AvatarStackBody-JFK4u" tabIndex={0}>
                                                                <img className="prc-AvatarStack-AvatarItem-70eW3 prc-Avatar-Avatar-0xaUi" style={{ "--avatarSize-regular": "20px" } as CSSProperties} data-component="Avatar" alt="lovable-dev[bot]" width="20" height="20" aria-keyshortcuts="Alt+ArrowUp" src="/site-assets/3be7feef29cdc450.png" {...({ "octo-click": "hovercard-link-click", "octo-dimensions": "link_type:self" } as any)} />
                                                                <img className="prc-AvatarStack-AvatarItem-70eW3 prc-Avatar-Avatar-0xaUi" style={{ "--avatarSize-regular": "20px" } as CSSProperties} data-component="Avatar" alt="Sirmetrix" width="20" height="20" aria-keyshortcuts="Alt+ArrowUp" src="/site-assets/f181867e96c644b8.png" {...({ "octo-click": "hovercard-link-click", "octo-dimensions": "link_type:self" } as any)} />
                                                              </div>
                                                            </span>
                                                            <div className="authorLinkContainer__f13xan AuthorLink__yuu1DZ">
                                                              <a className="authorNameLink__RYkc-M prc-Link-Link-9ZwDx" style={{ "--author-font-weight": "var(--base-text-weight-semibold)", "--author-font-color": "var(--fgColor-default)" } as CSSProperties} aria-keyshortcuts="Alt+ArrowUp" aria-label="commits by lovable-dev[bot]" href="/sirmetrix/sre-operations-hub/commits-332f1c424daaa6ce?author=lovable-dev%5Bbot%5D" {...({ "octo-click": "hovercard-link-click", "octo-dimensions": "link_type:self" } as any)}>lovable-dev[bot]</a>
                                                            </div>
                                                            <span className="pl-1">and</span>
                                                            <div className="authorLinkContainer__f13xan AuthorLink__yuu1DZ">
                                                              <a className="authorNameLink__RYkc-M prc-Link-Link-9ZwDx" style={{ "--author-font-weight": "var(--base-text-weight-semibold)", "--author-font-color": "var(--fgColor-default)" } as CSSProperties} aria-keyshortcuts="Alt+ArrowUp" aria-label="commits by Sirmetrix" href="/sirmetrix/sre-operations-hub/commits-332f1c424daaa6ce?author=Sirmetrix" {...({ "octo-click": "hovercard-link-click", "octo-dimensions": "link_type:self" } as any)}>Sirmetrix</a>
                                                            </div>
                                                            <span className="" />
                                                          </div>
                                                          <div className="d-none d-sm-flex Box_2__18B2ZB">
                                                            <div className={"Truncate \x66lex-items-center f5"}>
                                                              <span className="Truncate-text prc-Text-Text-9mHv3">
                                                                <a className="Link--secondary" aria-keyshortcuts="Alt+ArrowUp" href="/sirmetrix/sre-operations-hub/commit/b2bf8ce2ee2c611335cb966cdee9d5881466878d-759b2aebbed313d4">Lovable update</a>
                                                              </span>
                                                            </div>
                                                            <button className="prc-Button-ButtonBase-9n-Xk IconButton__9oMQ5T prc-Button-IconButton-fyge7" data-component="IconButton" type="button" aria-pressed="false" aria-expanded="false" data-loading="false" data-no-visuals="true" data-size="small" data-variant="invisible" aria-labelledby="_r_1f_">
                                                              <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                <path d="M0 5.75C0 4.784.784 4 1.75 4h12.5c.966 0 1.75.784 1.75 1.75v4.5A1.75 1.75 0 0 1 14.25 12H1.75A1.75 1.75 0 0 1 0 10.25ZM12 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM7 8a1 1 0 1 0 2 0 1 1 0 0 0-2 0ZM4 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
                                                              </svg>
                                                            </button>
                                                            <span className="prc-TooltipV2-Tooltip-tLeuB" aria-hidden="true" data-direction="s" id="_r_1f_" {...({ popover: "auto" } as any)}>Open commit details</span>
                                                          </div>
                                                          <span className="d-flex d-sm-none fgColor-muted">
                                                            <div data-ce="relative-time" className="lov-shadow-1" dateTime="2026-12-22T09:32:14.000Z" title="Dec 22, 2026, 1:32 AM PST" {...({ tense: "past" } as any)}>
                                                              <span>14 minutes ago</span>
                                                            </div>
                                                          </span>
                                                        </div>
                                                        <div className="d-flex flex-shrink-0 gap-2">
                                                          <div className={"d-none d-sm-flex \x66lex-items-center"}>
                                                            <span className={"d-flex \x66lex-nowrap fgColor-muted f6"}><a className="Link--secondary prc-Link-Link-9ZwDx" aria-keyshortcuts="Alt+ArrowUp" aria-label="Commit b2bf8ce" href="/sirmetrix/sre-operations-hub/commit/b2bf8ce2ee2c611335cb966cdee9d5881466878d-759b2aebbed313d4" {...({ "octo-click": "hovercard-link-click", "octo-dimensions": "link_type:self" } as any)}>b2bf8ce</a> · <div data-ce="relative-time" className="lov-shadow-2" dateTime="2026-12-22T09:32:14.000Z" title="Dec 22, 2026, 1:32 AM PST" {...({ tense: "past" } as any)}><span>14 minutes ago</span></div></span>
                                                          </div>
                                                          <div className="d-flex gap-2">
                                                            <h2 className={"\x73r-only userSelectNone__I6NSfK prc-Heading-Heading-MtWFE"}>History</h2>
                                                            <a className={"prc-Button-ButtonBase-9n-Xk d-none d-lg-flex linkButton__rBg5F1 \x66lex-items-center fgColor-default"} data-loading="false" data-size="small" data-variant="invisible" href="/sirmetrix/sre-operations-hub/commits/main-737c497d47d473cd">
                                                              <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                                <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                                  <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                    <path d="m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z" />
                                                                  </svg>
                                                                </span>
                                                                <span className="prc-Button-Label-FWkx3" data-component="text">
                                                                  <span className="fgColor-default">124 Commits</span>
                                                                </span>
                                                              </span>
                                                            </a>
                                                            <div className="d-sm-none">
                                                              <button className="prc-Button-ButtonBase-9n-Xk IconButton__9oMQ5T prc-Button-IconButton-fyge7" data-component="IconButton" type="button" aria-pressed="false" aria-expanded="false" data-loading="false" data-no-visuals="true" data-size="small" data-variant="invisible" aria-labelledby="_r_1h_">
                                                                <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M0 5.75C0 4.784.784 4 1.75 4h12.5c.966 0 1.75.784 1.75 1.75v4.5A1.75 1.75 0 0 1 14.25 12H1.75A1.75 1.75 0 0 1 0 10.25ZM12 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM7 8a1 1 0 1 0 2 0 1 1 0 0 0-2 0ZM4 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
                                                                </svg>
                                                              </button>
                                                              <span className="prc-TooltipV2-Tooltip-tLeuB" aria-hidden="true" data-direction="s" id="_r_1h_" {...({ popover: "auto" } as any)}>Open commit details</span>
                                                            </div>
                                                            <div className="d-flex d-lg-none">
                                                              <a className={"prc-Button-ButtonBase-9n-Xk linkButton__rBg5F1 \x66lex-items-center fgColor-default"} aria-describedby="_r_12_" aria-label="View commit history for this file." data-loading="false" data-size="small" data-variant="invisible" href="/sirmetrix/sre-operations-hub/commits/main-737c497d47d473cd">
                                                                <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                                  <span className="prc-Button-Visual-YNt2F prc-Button-LeadingVisual-UySKu prc-Button-VisualWrap-E4cnq" data-component="leadingVisual">
                                                                    <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                      <path d="m.427 1.927 1.215 1.215a8.002 8.002 0 1 1-1.6 5.685.75.75 0 1 1 1.493-.154 6.5 6.5 0 1 0 1.18-4.458l1.358 1.358A.25.25 0 0 1 3.896 6H.25A.25.25 0 0 1 0 5.75V2.104a.25.25 0 0 1 .427-.177ZM7.75 4a.75.75 0 0 1 .75.75v2.992l2.028.812a.75.75 0 0 1-.557 1.392l-2.5-1A.751.751 0 0 1 7 8.25v-3.5A.75.75 0 0 1 7.75 4Z" />
                                                                    </svg>
                                                                  </span>
                                                                </span>
                                                              </a>
                                                              <span className="prc-TooltipV2-Tooltip-tLeuB" role="tooltip" aria-hidden="true" data-direction="s" id="_r_12_" {...({ popover: "auto" } as any)}>124 Commits</span>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <h2 className={"\x73r-only userSelectNone__I6NSfK prc-Heading-Heading-MtWFE"} id="folders-and-files">Folders and files</h2>
                                                    <div className="">
                                                      <table className="Box__0K17vj OverviewTable__rPbUfl table-fixed" aria-labelledby="folders-and-files">
                                                        <thead className="OverviewHeaderRow__Z_ScMh Box_1__wW_V7a">
                                                          <tr className="Box_2__2RzMbJ">
                                                            <th className="Box__l3IzCz" colSpan={2}>
                                                              <span className={"\x74ext-bold"}>Name</span>
                                                            </th>
                                                            <th className="Box_1__vRncVq" colSpan={1}>
                                                              <span className={"\x74ext-bold"}>Name</span>
                                                            </th>
                                                            <th className="hide-sm">
                                                              <div className="width-fit prc-Truncate-Truncate-2G1eo" style={{ "--truncate-max-width": "125px" } as CSSProperties} data-inline="true" title="Last commit message">
                                                                <span className={"\x74ext-bold"}>Last commit message</span>
                                                              </div>
                                                            </th>
                                                            <th className="Box_2__Sojj6x" colSpan={1}>
                                                              <div className="width-fit prc-Truncate-Truncate-2G1eo" style={{ "--truncate-max-width": "125px" } as CSSProperties} data-inline="true" title="Last commit date">
                                                                <span className={"\x74ext-bold"}>Last commit date</span>
                                                              </div>
                                                            </th>
                                                          </tr>
                                                        </thead>
                                                        <tbody className="OverviewTableBody__ZmULK8">
                                                          <tr className="react-directory-row" id="folder-row-0">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".lovable, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/lovable-c18bce0c18233650" title=".lovable">.lovable</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".lovable, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/lovable-c18bce0c18233650" title=".lovable">.lovable</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/0401280247a2778cb2932adc0dba15ef445195eb-120d4122f9af2c79" title={"Changes\n\nCo-authored-by: ch7nces <203494261+ch7nces@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-3" dateTime="2026-12-06T10:15:31.000Z" title="Dec 6, 2026, 2:15 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>2 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-1">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="drizzle, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/drizzle-94096f40b8711e83" title="drizzle">drizzle</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="drizzle, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/drizzle-94096f40b8711e83" title="drizzle">drizzle</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/fa6f2b99191b38fd0adea066c5034f42ef924c31-19389a951d32f812" title={"Changes\n\nCo-authored-by: ch7nces <203494261+ch7nces@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-4" dateTime="2026-12-06T09:58:35.000Z" title="Dec 6, 2026, 1:58 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>2 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-2">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="public, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/public-29014b8f4b46c6b8" title="public">public</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="public, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/public-29014b8f4b46c6b8" title="public">public</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/14e5e36ab3e6f2850504dd95d4517de9c9fe2f97-8bc6e94093e80d5f" title={"Changes\n\nCo-authored-by: Sirmetrix <137791331+Sirmetrix@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-5" dateTime="2026-12-22T09:29:58.000Z" title="Dec 22, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>17 minutes ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-3">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="src, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/src-a324304230fabba6" title="src">src</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="src, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/src-a324304230fabba6" title="src">src</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/42ef065353cebf24abfff16578c37cf946ba873a-28e19846cca9bcef" title={"Changes\n\nCo-authored-by: Sirmetrix <137791331+Sirmetrix@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-6" dateTime="2026-12-22T09:31:01.000Z" title="Dec 22, 2026, 1:31 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>16 minutes ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-4">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="supabase, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/supabase-f1959bafa02b3f57" title="supabase">supabase</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon icon-directory" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M1.75 1A1.75 1.75 0 0 0 0 2.75v10.5C0 14.216.784 15 1.75 15h12.5A1.75 1.75 0 0 0 16 13.25v-8.5A1.75 1.75 0 0 0 14.25 3H7.5a.25.25 0 0 1-.2-.1l-.9-1.2C6.07 1.26 5.55 1 5 1H1.75Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="supabase, (Directory)" href="/sirmetrix/sre-operations-hub/tree/main/supabase-f1959bafa02b3f57" title="supabase">supabase</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/7bfa63890e83d38cb9f46299ff13c2268eeacdd0-cec0b49d581e5968" title={"Changes\n\nCo-authored-by: Sirmetrix <137791331+Sirmetrix@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-7" dateTime="2026-12-08T08:24:19.000Z" title="Dec 8, 2026, 12:24 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>2 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-5">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".env, (File)" href="/sirmetrix/sre-operations-hub/blob/main/env-d95015ea784e710b" title=".env">.env</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".env, (File)" href="/sirmetrix/sre-operations-hub/blob/main/env-d95015ea784e710b" title=".env">.env</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/dc90e182e605a19fe19f1b16482f8a1a1ee9e08d-d1c66d70554901fb" title="Work in progress">Work in progress</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-8" dateTime="2026-12-06T10:36:33.000Z" title="Dec 6, 2026, 2:36 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>2 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-6">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".gitignore, (File)" href="/sirmetrix/sre-operations-hub/blob/main/gitignore-9f16fa6eab5a7825" title=".gitignore">.gitignore</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".gitignore, (File)" href="/sirmetrix/sre-operations-hub/blob/main/gitignore-9f16fa6eab5a7825" title=".gitignore">.gitignore</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-9" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-7">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".prettierignore, (File)" href="/sirmetrix/sre-operations-hub/blob/main/prettierignore-34839bc318932797" title=".prettierignore">.prettierignore</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".prettierignore, (File)" href="/sirmetrix/sre-operations-hub/blob/main/prettierignore-34839bc318932797" title=".prettierignore">.prettierignore</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-10" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-8">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".prettierrc, (File)" href="/sirmetrix/sre-operations-hub/blob/main/prettierrc-cfc24ccfcd64101e" title=".prettierrc">.prettierrc</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label=".prettierrc, (File)" href="/sirmetrix/sre-operations-hub/blob/main/prettierrc-cfc24ccfcd64101e" title=".prettierrc">.prettierrc</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-11" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="react-directory-row" id="folder-row-9">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="AGENTS.md, (File)" href="/sirmetrix/sre-operations-hub/blob/main/agentsmd-28cae383cf1f37a3" title="AGENTS.md">AGENTS.md</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="AGENTS.md, (File)" href="/sirmetrix/sre-operations-hub/blob/main/agentsmd-28cae383cf1f37a3" title="AGENTS.md">AGENTS.md</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/c6719042a0e43eabd3b2befd6e7f9682ad158b0a-0792fe285d5fd1e8" title={"Changes\n\nCo-authored-by: Sirmetrix <137791331+Sirmetrix@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-12" dateTime="2026-12-13T08:41:12.000Z" title="Dec 13, 2026, 12:41 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>last week</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-10">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="README.md, (File)" href="/sirmetrix/sre-operations-hub/blob/main/readmemd-53c06bc257b2ed9c" title="README.md">README.md</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="README.md, (File)" href="/sirmetrix/sre-operations-hub/blob/main/readmemd-53c06bc257b2ed9c" title="README.md">README.md</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/3bb00611443a29ed111431245171da1965460104-ae042c7fb6a4aa84" title="Add project README">Add project README</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-13" dateTime="2026-12-06T10:59:14.000Z" title="Dec 6, 2026, 2:59 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>2 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-11">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="bun.lock, (File)" href="/sirmetrix/sre-operations-hub/blob/main/bunlock-20224a24aa226dd1" title="bun.lock">bun.lock</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="bun.lock, (File)" href="/sirmetrix/sre-operations-hub/blob/main/bunlock-20224a24aa226dd1" title="bun.lock">bun.lock</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/2de71bffd99d3d107ab64ea1de1061340042dd06-eb8b65ea8612bd15" title={"Changes\n\nCo-authored-by: ch7nces <203494261+ch7nces@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-14" dateTime="2026-12-06T10:00:01.000Z" title="Dec 6, 2026, 2:00 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>2 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-12">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="bunfig.toml, (File)" href="/sirmetrix/sre-operations-hub/blob/main/bunfigtoml-33c8ffb55015c45b" title="bunfig.toml">bunfig.toml</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="bunfig.toml, (File)" href="/sirmetrix/sre-operations-hub/blob/main/bunfigtoml-33c8ffb55015c45b" title="bunfig.toml">bunfig.toml</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-15" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-13">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="components.json, (File)" href="/Sirmetrix/sre-operations-hub/blob/main/components.json" title="components.json">components.json</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="components.json, (File)" href="/Sirmetrix/sre-operations-hub/blob/main/components.json" title="components.json">components.json</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-16" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-14">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="eslint.config.js, (File)" href="/Sirmetrix/sre-operations-hub/blob/main/eslint.config.js" title="eslint.config.js">eslint.config.js</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="eslint.config.js, (File)" href="/Sirmetrix/sre-operations-hub/blob/main/eslint.config.js" title="eslint.config.js">eslint.config.js</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-17" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-15">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="package.json, (File)" href="/Sirmetrix/sre-operations-hub/blob/main/package.json" title="package.json">package.json</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="package.json, (File)" href="/Sirmetrix/sre-operations-hub/blob/main/package.json" title="package.json">package.json</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/2de71bffd99d3d107ab64ea1de1061340042dd06-eb8b65ea8612bd15" title={"Changes\n\nCo-authored-by: ch7nces <203494261+ch7nces@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-18" dateTime="2026-12-06T10:00:01.000Z" title="Dec 6, 2026, 2:00 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>2 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-16">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="roadmap.md, (File)" href="/sirmetrix/sre-operations-hub/blob/main/roadmapmd-d9827da0eef5cc23" title="roadmap.md">roadmap.md</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="roadmap.md, (File)" href="/sirmetrix/sre-operations-hub/blob/main/roadmapmd-d9827da0eef5cc23" title="roadmap.md">roadmap.md</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/eec6d9004a061571252caadc4a20e409a5163531-60cb725f692566ae" title={"Changes\n\nCo-authored-by: Sirmetrix <137791331+Sirmetrix@users.noreply.github.com>"}>Changes</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-19" dateTime="2026-12-21T13:23:46.000Z" title="Dec 21, 2026, 5:23 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>20 hours ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-17">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="tsconfig.json, (File)" href="/Sirmetrix/sre-operations-hub/blob/main/tsconfig.json" title="tsconfig.json">tsconfig.json</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="tsconfig.json, (File)" href="/Sirmetrix/sre-operations-hub/blob/main/tsconfig.json" title="tsconfig.json">tsconfig.json</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-20" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-18">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="vite.config.ts, (File)" href="/sirmetrix/sre-operations-hub/blob/main/viteconfigts-1308058a4a122c4b" title="vite.config.ts">vite.config.ts</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="vite.config.ts, (File)" href="/sirmetrix/sre-operations-hub/blob/main/viteconfigts-1308058a4a122c4b" title="vite.config.ts">vite.config.ts</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-21" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className={"react-directory-row \x74runcate-for-mobile"} id="folder-row-19">
                                                            <td className="react-directory-row-name-cell-small-screen" colSpan={2}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="vitest.config.ts, (File)" href="/sirmetrix/sre-operations-hub/blob/main/vitestconfigts-21dcf17deceb11f5" title="vitest.config.ts">vitest.config.ts</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-name-cell-large-screen" colSpan={1}>
                                                              <div className="react-directory-filename-column">
                                                                <svg className="octicon octicon-file color-fg-muted" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="M2 1.75C2 .784 2.784 0 3.75 0h6.586c.464 0 .909.184 1.237.513l2.914 2.914c.329.328.513.773.513 1.237v9.586A1.75 1.75 0 0 1 13.25 16h-9.5A1.75 1.75 0 0 1 2 14.25Zm1.75-.25a.25.25 0 0 0-.25.25v12.5c0 .138.112.25.25.25h9.5a.25.25 0 0 0 .25-.25V6h-2.75A1.75 1.75 0 0 1 9 4.25V1.5Zm6.75.062V4.25c0 .138.112.25.25.25h2.688l-.011-.013-2.914-2.914-.013-.011Z" />
                                                                </svg>
                                                                <div className="overflow-hidden">
                                                                  <div className="react-directory-filename-cell">
                                                                    <div className="react-directory-truncate">
                                                                      <a className="Link--primary" aria-label="vitest.config.ts, (File)" href="/sirmetrix/sre-operations-hub/blob/main/vitestconfigts-21dcf17deceb11f5" title="vitest.config.ts">vitest.config.ts</a>
                                                                    </div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td className="react-directory-row-commit-cell">
                                                              <div>
                                                                <div className="react-directory-commit-message">
                                                                  <a className="Link--secondary" href="/sirmetrix/sre-operations-hub/commit/5f535adc1f898fea1b0f7fd2c4d0865b87566f40-27560d5bd8d9c83f" title="template: tanstack_start_ts_current-b8b54c32cabf">template: tanstack_start_ts_current-b8b54c32cabf</a>
                                                                </div>
                                                              </div>
                                                            </td>
                                                            <td>
                                                              <div className="react-directory-commit-age">
                                                                <div data-ce="relative-time" className="lov-shadow-22" dateTime="2026-12-01T09:29:15.000Z" title="Dec 1, 2026, 1:29 AM PST" {...({ tense: "past" } as any)}>
                                                                  <span>3 weeks ago</span>
                                                                </div>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                          <tr className="show-for-mobile Box_4__B4qtNd">
                                                            <td className="Box_5__pr2sgM" colSpan={3}>
                                                              <div>
                                                                <button className="prc-Link-Link-9ZwDx">View all files</button>
                                                              </div>
                                                            </td>
                                                          </tr>
                                                        </tbody>
                                                      </table>
                                                    </div>
                                                  </div>
                                                  <div className="Box_1__CzsAnb">
                                                    <div className="Box_2__zaRucd">
                                                      <div className="Box_3__Na7qEQ" itemScope itemType="https://schema.org/abstract">
                                                        <h2 className="prc-src-InternalVisuallyHidden-2YaI6">Repository files navigation</h2>
                                                        <nav className="prc-components-UnderlineWrapper-eT-Yj prc-UnderlineNav-UnderlineWrapper-GWONT UnderlineNav__9sm8Cc" aria-label="Repository files" data-variant="inset" data-overflow-mode="wrap" data-hide-icons-breakpoint="medium">
                                                          <ul className="prc-UnderlineNav-ItemsList-oj8gN prc-components-UnderlineItemList-xKlKC" role="list">
                                                            <li className="prc-UnderlineNav-WrapSpacer--aLgz" role="presentation" aria-hidden="true" />
                                                            <li className="prc-UnderlineNav-UnderlineNavItem-syRjR">
                                                              <a className="prc-components-UnderlineItem-7fP-n" aria-current="page" href="#">
                                                                <span data-component="icon">
                                                                  <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                    <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z" />
                                                                  </svg>
                                                                </span>
                                                                <span data-component="text" data-content="README">README</span>
                                                              </a>
                                                            </li>
                                                          </ul>
                                                          <div className="prc-UnderlineNav-MoreButtonContainer-Dnrq6">
                                                            <div className="prc-UnderlineNav-MoreButtonDivider-dN0a-" />
                                                            <button className="prc-Button-ButtonBase-9n-Xk prc-UnderlineNav-MoreButton-Y8soj" style={{ anchorName: "--anchored-overlay-anchor-_r_17_" } as CSSProperties} type="button" aria-haspopup="true" aria-expanded="false" tabIndex={0} data-loading="false" data-size="medium" data-variant="invisible" id="_r_15_">
                                                              <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
                                                                <span className="prc-Button-Label-FWkx3" data-component="text">
                                                                  <span>More<span className="prc-src-InternalVisuallyHidden-2YaI6"> items</span></span>
                                                                </span>
                                                              </span>
                                                              <span className="prc-Button-Visual-YNt2F prc-Button-VisualWrap-E4cnq" data-component="trailingAction">
                                                                <svg className="octicon octicon-triangle-down" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                                  <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
                                                                </svg>
                                                              </span>
                                                            </button>
                                                          </div>
                                                        </nav>
                                                        <div className="readmeHeaderSlot__EGBTUW" />
                                                        <button className="prc-Button-ButtonBase-9n-Xk ActionMenu_Button__Q94vxS" type="button" aria-label="Outline" aria-haspopup="true" aria-expanded="false" tabIndex={0} data-loading="false" data-size="medium" data-variant="invisible" id="_r_19_" data-site-import-responsive="652">
                                                          <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                            <path d="M5.75 2.5h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5Zm0 5h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5Zm0 5h8.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5ZM2 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm1-6a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM2 4a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z" />
                                                          </svg>
                                                        </button>
                                                      </div>
                                                      <div className="js-snippet-clipboard-copy-unpositioned SharedMarkdownContent__JRRdYK" {...({ containertiming: "hpc" } as any)}>
                                                        <article className="markdown-body entry-content container-lg" itemProp="text">
                                                          <div className="markdown-heading" dir="auto">
                                                            <h1 className="heading-element" tabIndex={-1} dir="auto">SRE Operations Hub</h1>
                                                            <a className={"anchor [&]:float-left"} aria-label="Permalink: SRE Operations Hub" href="#sre-operations-hub" id="user-content-sre-operations-hub">
                                                              <svg className="octicon octicon-link" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" {...({ version: "1.1" } as any)}>
                                                                <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" />
                                                              </svg>
                                                            </a>
                                                          </div>
                                                          <p dir="auto">Imported website: <a href="/ch7nces/sre-main-4d6bd19399ceb3ae">https://github.com/ch7nces/SRE-MAIN</a></p>
                                                          <p dir="auto">This project was built with <a href="https://lovable.dev" rel="nofollow">Lovable</a>.</p>
                                                          <div className="markdown-heading" dir="auto">
                                                            <h2 className="heading-element [@media_print]:[break-after:avoid]" tabIndex={-1} dir="auto">Build with Lovable</h2>
                                                            <a className={"anchor [&]:float-left"} aria-label="Permalink: Build with Lovable" href="#build-with-lovable" id="user-content-build-with-lovable">
                                                              <svg className="octicon octicon-link" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" {...({ version: "1.1" } as any)}>
                                                                <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" />
                                                              </svg>
                                                            </a>
                                                          </div>
                                                          <p dir="auto">Continue developing this project in the <a href="https://lovable.dev/projects/098b2bb7-c1bc-4294-b397-3f49bc9031f1" rel="nofollow">Lovable editor</a>.</p>
                                                          <ul dir="auto">
                                                            <li><strong>Ship faster</strong>: describe what you want to build and Lovable handles the code.</li>
                                                            <li><strong>Stay in sync</strong>: every change made in Lovable is committed straight to this repository.</li>
                                                            <li><strong>Full ownership</strong>: this code is yours. Push to <code>main</code> on GitHub and your changes sync back into Lovable, ready for your next prompt.</li>
                                                          </ul>
                                                          <div className="markdown-heading" dir="auto">
                                                            <h2 className="heading-element [@media_print]:[break-after:avoid]" tabIndex={-1} dir="auto">Development</h2>
                                                            <a className={"anchor [&]:float-left"} aria-label="Permalink: Development" href="#development" id="user-content-development">
                                                              <svg className="octicon octicon-link" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" {...({ version: "1.1" } as any)}>
                                                                <path d="m7.775 3.275 1.25-1.25a3.5 3.5 0 1 1 4.95 4.95l-2.5 2.5a3.5 3.5 0 0 1-4.95 0 .751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018 1.998 1.998 0 0 0 2.83 0l2.5-2.5a2.002 2.002 0 0 0-2.83-2.83l-1.25 1.25a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042Zm-4.69 9.64a1.998 1.998 0 0 0 2.83 0l1.25-1.25a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042l-1.25 1.25a3.5 3.5 0 1 1-4.95-4.95l2.5-2.5a3.5 3.5 0 0 1 4.95 0 .751.751 0 0 1-.018 1.042.751.751 0 0 1-1.042.018 1.998 1.998 0 0 0-2.83 0l-2.5 2.5a1.998 1.998 0 0 0 0 2.83Z" />
                                                              </svg>
                                                            </a>
                                                          </div>
                                                          <p dir="auto">Prefer working locally? You need Node.js and npm — <a href="/nvm-sh/nvm#installing-and-updating">install with nvm</a>.</p>
                                                          <div className="highlight position-relative overflow-auto" dir="auto">
                                                            <pre>git clone <span className={"\x70l-k"}>&lt;</span>this-repository-url<span className={"\x70l-k"}>&gt;</span><span className={"\x70l-c1"}>cd</span> <span className={"\x70l-k"}>&lt;</span>repository-name<span className={"\x70l-k"}>&gt;</span>
      npm i
      npm run dev</pre>
                                                            <div className="zeroclipboard-container">
                                                              <div data-ce="clipboard-copy" className={"ClipboardButton btn btn-invisible m-2 p-0 d-flex \x66lex-justify-center \x66lex-items-center"} aria-label="Copy code to clipboard" tabIndex={0} role="button" {...({ value: "git clone <this-repository-url>\ncd <repository-name>\nnpm i\nnpm run dev" } as any)}><svg className="octicon octicon-copy" aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" {...({ version: "1.1" } as any)}>{"\n    "}<path d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z" /><path d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z" />{"\n"}</svg><svg className="octicon octicon-check color-fg-success d-none" aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" {...({ version: "1.1" } as any)}>{"\n    "}<path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z" />{"\n"}</svg></div>
                                                            </div>
                                                          </div>
                                                        </article>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="prc-PageLayout-PaneWrapper-pHPop pr-2" style={{ "--offset-header": "0px", "--spacing-row": "var(--spacing-none)", "--spacing-column": "var(--spacing-none)" } as CSSProperties} data-position="end">
                                            <div className="prc-PageLayout-HorizontalDivider-JLVqp prc-PageLayout-PaneHorizontalDivider-9tbnE" style={{ "--spacing-divider": "var(--spacing-none)", "--spacing": "var(--spacing-none)" } as CSSProperties} data-variant-narrow="none" data-variant-regular="none" data-position="end" />
                                            <div className="prc-PageLayout-Pane-AyzHK" style={{ "--spacing": "var(--spacing-normal)", "--pane-min-width": "256px", "--pane-max-width": "calc(100vw - var(--pane-max-width-diff))", "--pane-width-size": "var(--pane-width-large)", "--pane-width": "320px" } as CSSProperties}>
                                              <div className="borderGrid__VCnF9i">
                                                <div className={"sidebarSection__oqw6Y8 HideWhenNarrow__nfGOuR \x62order-0"}>
                                                  <h2 className="sectionHeading__4n11uG prc-Heading-Heading-MtWFE" data-variant="small">
                                                    <span>About</span>
                                                  </h2>
                                                  <div className="noDescription__YdD1TI">
                                                    <span>No description, website, or topics provided.</span>
                                                  </div>
                                                  <h3 className={"\x73r-only prc-Heading-Heading-MtWFE"}>
                                                    <span>Resources</span>
                                                  </h3>
                                                  <div className="mt-2">
                                                    <a className="prc-Link-Link-9ZwDx" data-muted="true" href="#readme-ov-file">
                                                      <svg className="octicon mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                        <path d="M0 1.75A.75.75 0 0 1 .75 1h4.253c1.227 0 2.317.59 3 1.501A3.743 3.743 0 0 1 11.006 1h4.245a.75.75 0 0 1 .75.75v10.5a.75.75 0 0 1-.75.75h-4.507a2.25 2.25 0 0 0-1.591.659l-.622.621a.75.75 0 0 1-1.06 0l-.622-.621A2.25 2.25 0 0 0 5.258 13H.75a.75.75 0 0 1-.75-.75Zm7.251 10.324.004-5.073-.002-2.253A2.25 2.25 0 0 0 5.003 2.5H1.5v9h3.757a3.75 3.75 0 0 1 1.994.574ZM8.755 4.75l-.004 7.322a3.752 3.752 0 0 1 1.992-.572H14.5v-9h-3.495a2.25 2.25 0 0 0-2.25 2.25Z" />
                                                      </svg>
                                                      <span>Readme</span>
                                                    </a>
                                                  </div>
                                                  <div className="insights__9SON7y">
                                                    <div className="insightLinks__Vv5-fu">
                                                      <div className="mt-2">
                                                        <a className="prc-Link-Link-9ZwDx" data-muted="true" href="/sirmetrix/sre-operations-hub/activity-16d16056f6155958">
                                                          <svg className="octicon mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                            <path d="M6 2c.306 0 .582.187.696.471L10 10.731l1.304-3.26A.751.751 0 0 1 12 7h3.25a.75.75 0 0 1 0 1.5h-2.742l-1.812 4.528a.751.751 0 0 1-1.392 0L6 4.77 4.696 8.03A.75.75 0 0 1 4 8.5H.75a.75.75 0 0 1 0-1.5h2.742l1.812-4.529A.751.751 0 0 1 6 2Z" />
                                                          </svg>
                                                          <span>Activity</span>
                                                        </a>
                                                      </div>
                                                    </div>
                                                    <div className="insightStats__Z3jICr">
                                                      <h3 className={"\x73r-only prc-Heading-Heading-MtWFE"}>
                                                        <span>Stars</span>
                                                      </h3>
                                                      <div className="mt-2 insightItem__0CLkke">
                                                        <span className="socialStat__OaJfGy"><svg className="octicon mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" /></svg><strong>0</strong> stars</span>
                                                      </div>
                                                      <h3 className={"\x73r-only prc-Heading-Heading-MtWFE"}>
                                                        <span>Watchers</span>
                                                      </h3>
                                                      <div className="mt-2 insightItem__0CLkke">
                                                        <span className="socialStat__OaJfGy"><svg className="octicon mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}><path d="M8 2c1.981 0 3.671.992 4.933 2.078 1.27 1.091 2.187 2.345 2.637 3.023a1.62 1.62 0 0 1 0 1.798c-.45.678-1.367 1.932-2.637 3.023C11.67 13.008 9.981 14 8 14c-1.981 0-3.671-.992-4.933-2.078C1.797 10.83.88 9.576.43 8.898a1.62 1.62 0 0 1 0-1.798c.45-.677 1.367-1.931 2.637-3.022C4.33 2.992 6.019 2 8 2ZM1.679 7.932a.12.12 0 0 0 0 .136c.411.622 1.241 1.75 2.366 2.717C5.176 11.758 6.527 12.5 8 12.5c1.473 0 2.825-.742 3.955-1.715 1.124-.967 1.954-2.096 2.366-2.717a.12.12 0 0 0 0-.136c-.412-.621-1.242-1.75-2.366-2.717C10.824 4.242 9.473 3.5 8 3.5c-1.473 0-2.825.742-3.955 1.715-1.124.967-1.954 2.096-2.366 2.717ZM8 10a2 2 0 1 1-.001-3.999A2 2 0 0 1 8 10Z" /></svg><strong>0</strong> watching</span>
                                                      </div>
                                                      <h3 className={"\x73r-only prc-Heading-Heading-MtWFE"}>
                                                        <span>Forks</span>
                                                      </h3>
                                                      <div className="mt-2 insightItem__0CLkke">
                                                        <a className="prc-Link-Link-9ZwDx" data-muted="true" href="/sirmetrix/sre-operations-hub/forks-2a2035ebff2a1a4f">
                                                          <svg className="octicon octicon-repo-forked mr-2" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                                                            <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
                                                          </svg>
                                                          <span>
                                                            <strong>0</strong>
                                                          </span>
                                                          <span> forks</span>
                                                        </a>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div className="mt-2">
                                                    <a className="prc-Link-Link-9ZwDx" data-muted="true" href={"/contact/report-content?content_url=https%3A%2F%2Fgithub.com%2FSirmetrix%2Fsre-operations-hub&report=Sirmetrix+%28user%29"}>
                                                      <span>Report repository</span>
                                                    </a>
                                                  </div>
                                                </div>
                                                <div className="sidebarSection__oqw6Y8">
                                                  <h2 className="sectionHeading__4n11uG prc-Heading-Heading-MtWFE" data-variant="small">
                                                    <span className="headingLinkWrapper__p09IkX">
                                                      <a className="headingLink__JrGf-v prc-Link-Link-9ZwDx" data-muted="true" href="/sirmetrix/sre-operations-hub/releases-d1d0cece60f294f3">
                                                        <span>Releases</span>
                                                      </a>
                                                    </span>
                                                  </h2>
                                                  <div className="emptyState__8cgPdc">
                                                    <span>No releases published</span>
                                                  </div>
                                                </div>
                                                <div className="sidebarSection__oqw6Y8">
                                                  <h2 className="sectionHeading__4n11uG prc-Heading-Heading-MtWFE" data-variant="small">
                                                    <span className="headingLinkWrapper__p09IkX">
                                                      <a className="headingLink__JrGf-v prc-Link-Link-9ZwDx" data-muted="true" href="/sirmetrix/sre-operations-hub/graphs/contributors-8dd6f55bad492237">
                                                        <span>Contributors</span>
                                                      </a>
                                                      <span className="ml-1 prc-CounterLabel-CounterLabel-X-kRU" aria-hidden="true" data-variant="secondary">2</span>
                                                      <span className="prc-VisuallyHidden-VisuallyHidden-Q0qSB"> (2)</span>
                                                    </span>
                                                  </h2>
                                                  <ul className="avatarList__ETdWjN">
                                                    <li className="avatarListItem__miG8ah">
                                                      <a className="avatarLink__STss1l prc-Link-Link-9ZwDx" href="/apps/lovable-dev">
                                                        <img className="prc-Avatar-Avatar-0xaUi" style={{ "--avatarSize-regular": "32px" } as CSSProperties} data-component="Avatar" alt="@lovable-dev[bot]" width="32" height="32" src="/site-assets/a5b766f6f77015e6.png" />
                                                      </a>
                                                      <span className="contributorName__g0E5_T prc-Truncate-Truncate-2G1eo" style={{ "--truncate-max-width": "none" } as CSSProperties} title="lovable-dev[bot]">
                                                        <a className="nameLink__WgUePC prc-Link-Link-9ZwDx" href="/apps/lovable-dev">
                                                          <strong>lovable-dev[bot]</strong>
                                                        </a>
                                                      </span>
                                                    </li>
                                                    <li className="avatarListItem__miG8ah">
                                                      <a className="avatarLink__STss1l prc-Link-Link-9ZwDx" aria-keyshortcuts="Alt+ArrowUp" href="/sirmetrix-f3b73440dc00581a" {...({ "octo-click": "hovercard-link-click", "octo-dimensions": "link_type:self" } as any)}>
                                                        <img className="prc-Avatar-Avatar-0xaUi" style={{ "--avatarSize-regular": "32px" } as CSSProperties} data-component="Avatar" alt="@Sirmetrix" width="32" height="32" src="/site-assets/f181867e96c644b8.png" />
                                                      </a>
                                                      <span className="contributorName__g0E5_T prc-Truncate-Truncate-2G1eo" style={{ "--truncate-max-width": "none" } as CSSProperties} title="Sirmetrix">
                                                        <a className="nameLink__WgUePC prc-Link-Link-9ZwDx" aria-keyshortcuts="Alt+ArrowUp" href="/sirmetrix-f3b73440dc00581a" {...({ "octo-click": "hovercard-link-click", "octo-dimensions": "link_type:self" } as any)}>
                                                          <strong>Sirmetrix</strong>
                                                        </a>
                                                      </span>
                                                    </li>
                                                  </ul>
                                                </div>
                                                <div className="sidebarSection__oqw6Y8">
                                                  <h2 className="sectionHeading__4n11uG prc-Heading-Heading-MtWFE" data-variant="small">
                                                    <span>Languages</span>
                                                  </h2>
                                                  <div className="mb-2">
                                                    <span className="prc-ProgressBar-ProgressBarContainer-tCYE2" data-progress-bar-size="default">
                                                      <span className="prc-ProgressBar-ProgressBarItem-mDIlB" style={{ "--progress-width": "97.8%", "--progress-bg": "var(--bgColor-success-emphasis)", backgroundColor: "rgb(49, 120, 198)" } as CSSProperties} role="progressbar" aria-label="TypeScript: 97.8%" aria-valuenow={98} aria-valuemin={0} aria-valuemax={100} />
                                                      <span className="prc-ProgressBar-ProgressBarItem-mDIlB" style={{ "--progress-width": "1.1%", "--progress-bg": "var(--bgColor-success-emphasis)", backgroundColor: "rgb(102, 51, 153)" } as CSSProperties} role="progressbar" aria-label="CSS: 1.1%" aria-valuenow={1} aria-valuemin={0} aria-valuemax={100} />
                                                      <span className="prc-ProgressBar-ProgressBarItem-mDIlB" style={{ "--progress-width": "1.1%", "--progress-bg": "var(--bgColor-success-emphasis)", backgroundColor: "rgb(237, 237, 237)" } as CSSProperties} role="progressbar" aria-label="Other: 1.1%" aria-valuenow={1} aria-valuemin={0} aria-valuemax={100} />
                                                    </span>
                                                  </div>
                                                  <ul className="languageList__0mbjU5">
                                                    <li className="languageListItem__Y9dtVH">
                                                      <a className="languageLink__V8hWIO prc-Link-Link-9ZwDx" href="/sirmetrix/sre-operations-hub/search-5fcb765607e81815?l=typescript">
                                                        <span className="languageDot__gECl8O" style={{ backgroundColor: "rgb(49, 120, 198)" }} />
                                                        <span className="languageName__OweiHW" itemProp="keywords">TypeScript</span>
                                                        <span>97.8%</span>
                                                      </a>
                                                    </li>
                                                    <li className="languageListItem__Y9dtVH">
                                                      <a className="languageLink__V8hWIO prc-Link-Link-9ZwDx" href="/sirmetrix/sre-operations-hub/search-5fcb765607e81815?l=css">
                                                        <span className="languageDot__gECl8O" style={{ backgroundColor: "rgb(102, 51, 153)" }} />
                                                        <span className="languageName__OweiHW" itemProp="keywords">CSS</span>
                                                        <span>1.1%</span>
                                                      </a>
                                                    </li>
                                                    <li className="languageListItem__Y9dtVH">
                                                      <a className="languageLink__V8hWIO prc-Link-Link-9ZwDx" href="/sirmetrix/sre-operations-hub/search-5fcb765607e81815?l=Other">
                                                        <span className="languageDot__gECl8O" style={{ backgroundColor: "rgb(237, 237, 237)" }} />
                                                        <span className="languageName__OweiHW" itemProp="keywords">Other</span>
                                                        <span>1.1%</span>
                                                      </a>
                                                    </li>
                                                  </ul>
                                                </div>
                                              </div>
                                            </div>
                                            <div className="prc-PageLayout-VerticalDivider-9QRmK prc-PageLayout-PaneVerticalDivider-le57g" style={{ "--spacing": "var(--spacing-none)" } as CSSProperties} data-variant-narrow="none" data-variant-regular="none" data-position="end" />
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="scrollMarksContainer__STmjRv" id="find-result-marks-container" />
                        <div className="d-none" />
                        <div className="d-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <ImportedFooterFooter />
        <div data-ce="ghcc-consent" className="position-fixed bottom-0 left-0" style={{ zIndex: "999999" }} id="ghcc" data-catalyst="" />
        <div className="ajax-error-message flash flash-error" id="ajax-error-message" hidden><svg className="octicon octicon-alert" aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" {...({ version: "1.1" } as any)}>{"\n    "}<path d="M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />{"\n"}</svg><button className={"flash-close [&]:float-right"} type="button" aria-label="Dismiss error">{"\n      "}<svg className="octicon octicon-x" aria-hidden="true" height="16" viewBox="0 0 16 16" width="16" {...({ version: "1.1" } as any)}>{"\n    "}<path d="M3.72 3.72a.75.75 0 0 1 1.06 0L8 6.94l3.22-3.22a.749.749 0 0 1 1.275.326.749.749 0 0 1-.215.734L9.06 8l3.22 3.22a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L8 9.06l-3.22 3.22a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042L6.94 8 3.72 4.78a.75.75 0 0 1 0-1.06Z" />{"\n"}</svg>{"\n    "}</button>
          You can’t perform that action at this time.
        </div>
        <div className="Popover position-absolute" style={{ display: "none", outline: "none" }}>
          <div className="Popover-message Popover-message--bottom-left Popover-message--large Box color-shadow-large" style={{ width: "360px" }} />
        </div>
      </div>
      <div className={"\x73r-only mt-n1"} id="js-global-screen-reader-notice" aria-live="polite" aria-atomic="true" />
      <div className={"\x73r-only mt-n1"} id="js-global-screen-reader-notice-assertive" aria-live="assertive" aria-atomic="true" />
      <div className="PortalRoot__W2cBoj" />
    </>
  );
}

function ImportedHeaderGlobalNavigationMenu() {
  return (
    <header className="GlobalNav appHeader__6OmbvL prc-Stack-Stack-UQ9k6" aria-label="Global navigation menu" data-gap="none" data-direction="vertical" data-align="stretch" data-wrap="nowrap" data-justify="start" data-padding="none">
      <div className="prc-Stack-Stack-UQ9k6" data-direction="horizontal" data-align="center" data-wrap="nowrap" data-justify="center" data-padding="none">
        <div className="center__f1ujjY withLocalNavigation__FzpnU6 loggedOut__--dPuC prc-Stack-Stack-UQ9k6" data-gap="condensed" data-direction="horizontal" data-align="stretch" data-wrap="nowrap" data-justify="start" data-padding="normal">
          <span hidden data-crumbs-take-phone-room="" />
          <nav className="contextRegion__Wb1-GR prc-Breadcrumbs-BreadcrumbsBase-3Gb-B" aria-label="Breadcrumbs" data-overflow="menu" data-variant="normal" data-hydrated="">
            <ol className="prc-Breadcrumbs-BreadcrumbsList-BKjpe">
              <li className="prc-Breadcrumbs-ItemWrapper-k0NLn">
                <a className="contextCrumb__Q8nET8 prc-Breadcrumbs-Item-jcraJ" href="/sirmetrix-f3b73440dc00581a">
                  <span className="">Sirmetrix</span>
                </a>
              </li>
              <li className="prc-Breadcrumbs-ItemWrapper-k0NLn">
                <a className="contextCrumb__Q8nET8 prc-Breadcrumbs-Item-jcraJ" href="#">
                  <span className="contextCrumbLast__l2P28s">sre-operations-hub</span>
                </a>
              </li>
            </ol>
          </nav>
        </div>
        <div className="right__5m36ST withLocalNavigation__FzpnU6 rightWithResponsiveCreateButton__JePGAt prc-Stack-Stack-UQ9k6" data-gap="condensed" data-direction="horizontal" data-align="center" data-wrap="nowrap" data-justify="start" data-padding="normal" />
      </div>
      <h2 className="prc-src-InternalVisuallyHidden-2YaI6">Repository navigation</h2>
      <nav className="prc-components-UnderlineWrapper-eT-Yj prc-UnderlineNav-UnderlineWrapper-GWONT LocalNavigation__QHRW7C" aria-label="Repository" data-variant="inset" data-overflow-mode="wrap" data-hide-icons-breakpoint="medium">
        <ul className="prc-UnderlineNav-ItemsList-oj8gN prc-components-UnderlineItemList-xKlKC" role="list">
          <li className="prc-UnderlineNav-WrapSpacer--aLgz" role="presentation" aria-hidden="true" />
          <li className="prc-UnderlineNav-UnderlineNavItem-syRjR">
            <a className="prc-components-UnderlineItem-7fP-n" aria-current="page" href="#">
              <span data-component="icon">
                <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                  <path d="m11.28 3.22 4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.275-.326.749.749 0 0 1 .215-.734L13.94 8l-3.72-3.72a.749.749 0 0 1 .326-1.275.749.749 0 0 1 .734.215Zm-6.56 0a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042L2.06 8l3.72 3.72a.749.749 0 0 1-.326 1.275.749.749 0 0 1-.734-.215L.47 8.53a.75.75 0 0 1 0-1.06Z" />
                </svg>
              </span>
              <span data-component="text" data-content="Code">Code</span>
            </a>
          </li>
          <li className="prc-UnderlineNav-UnderlineNavItem-syRjR">
            <a className="prc-components-UnderlineItem-7fP-n" href="/sirmetrix/sre-operations-hub/issues-e99a84eba3bb1cd8">
              <span data-component="icon">
                <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                  <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
                  <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z" />
                </svg>
              </span>
              <span data-component="text" data-content="Issues">Issues</span>
            </a>
          </li>
          <li className="prc-UnderlineNav-UnderlineNavItem-syRjR">
            <a className="prc-components-UnderlineItem-7fP-n" href="/sirmetrix/sre-operations-hub/pulls-f0bdf27c76caea95">
              <span data-component="icon">
                <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                  <path d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z" />
                </svg>
              </span>
              <span data-component="text" data-content="Pull requests">Pull requests</span>
            </a>
          </li>
          <li className="prc-UnderlineNav-UnderlineNavItem-syRjR">
            <a className="prc-components-UnderlineItem-7fP-n" href="/sirmetrix/sre-operations-hub/actions-1d24052402f38cec">
              <span data-component="icon">
                <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                  <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Zm4.879-2.773 4.264 2.559a.25.25 0 0 1 0 .428l-4.264 2.559A.25.25 0 0 1 6 10.559V5.442a.25.25 0 0 1 .379-.215Z" />
                </svg>
              </span>
              <span data-component="text" data-content="Actions">Actions</span>
            </a>
          </li>
          <li className="prc-UnderlineNav-UnderlineNavItem-syRjR">
            <a className="prc-components-UnderlineItem-7fP-n" href="/sirmetrix/sre-operations-hub/projects-54b9a2f263a4d6a4">
              <span data-component="icon">
                <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                  <path d="M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v12.5A1.75 1.75 0 0 1 14.25 16H1.75A1.75 1.75 0 0 1 0 14.25ZM6.5 6.5v8h7.75a.25.25 0 0 0 .25-.25V6.5Zm8-1.5V1.75a.25.25 0 0 0-.25-.25H6.5V5Zm-13 1.5v7.75c0 .138.112.25.25.25H5v-8ZM5 5V1.5H1.75a.25.25 0 0 0-.25.25V5Z" />
                </svg>
              </span>
              <span data-component="text" data-content="Projects">Projects</span>
            </a>
          </li>
          <li className="prc-UnderlineNav-UnderlineNavItem-syRjR">
            <a className="prc-components-UnderlineItem-7fP-n" href="/sirmetrix/sre-operations-hub/security-562e43b76bf4931c">
              <span data-component="icon">
                <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                  <path d="M7.467.133a1.748 1.748 0 0 1 1.066 0l5.25 1.68A1.75 1.75 0 0 1 15 3.48V7c0 1.566-.32 3.182-1.303 4.682-.983 1.498-2.585 2.813-5.032 3.855a1.697 1.697 0 0 1-1.33 0c-2.447-1.042-4.049-2.357-5.032-3.855C1.32 10.182 1 8.566 1 7V3.48a1.75 1.75 0 0 1 1.217-1.667Zm.61 1.429a.25.25 0 0 0-.153 0l-5.25 1.68a.25.25 0 0 0-.174.238V7c0 1.358.275 2.666 1.057 3.86.784 1.194 2.121 2.34 4.366 3.297a.196.196 0 0 0 .154 0c2.245-.956 3.582-2.104 4.366-3.298C13.225 9.666 13.5 8.36 13.5 7V3.48a.251.251 0 0 0-.174-.237l-5.25-1.68ZM8.75 4.75v3a.75.75 0 0 1-1.5 0v-3a.75.75 0 0 1 1.5 0ZM9 10.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" />
                </svg>
              </span>
              <span data-component="text" data-content="Security and quality">Security and quality</span>
            </a>
          </li>
          <li className="prc-UnderlineNav-UnderlineNavItem-syRjR">
            <a className="prc-components-UnderlineItem-7fP-n" href="/sirmetrix/sre-operations-hub/pulse-b593a23d5184c24d">
              <span data-component="icon">
                <svg className="octicon" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                  <path d="M1.5 1.75V13.5h13.75a.75.75 0 0 1 0 1.5H.75a.75.75 0 0 1-.75-.75V1.75a.75.75 0 0 1 1.5 0Zm14.28 2.53-5.25 5.25a.75.75 0 0 1-1.06 0L7 7.06 4.28 9.78a.751.751 0 0 1-1.042-.018.751.751 0 0 1-.018-1.042l3.25-3.25a.75.75 0 0 1 1.06 0L10 7.94l4.72-4.72a.751.751 0 0 1 1.042.018.751.751 0 0 1 .018 1.042Z" />
                </svg>
              </span>
              <span data-component="text" data-content="Insights">Insights</span>
            </a>
          </li>
        </ul>
        <div className="prc-UnderlineNav-MoreButtonContainer-Dnrq6">
          <div className="prc-UnderlineNav-MoreButtonDivider-dN0a-" />
          <button className="prc-Button-ButtonBase-9n-Xk prc-UnderlineNav-MoreButton-Y8soj" style={{ anchorName: "--anchored-overlay-anchor-_R_ektpH1_" } as CSSProperties} type="button" aria-haspopup="true" aria-expanded="false" tabIndex={0} data-loading="false" data-size="medium" data-variant="invisible" id="_R_2ktp_">
            <span className="prc-Button-ButtonContent-Iohp5" data-component="buttonContent" data-align="center">
              <span className="prc-Button-Label-FWkx3" data-component="text">
                <span>More<span className="prc-src-InternalVisuallyHidden-2YaI6"> items</span></span>
              </span>
            </span>
            <span className="prc-Button-Visual-YNt2F prc-Button-VisualWrap-E4cnq" data-component="trailingAction">
              <svg className="octicon octicon-triangle-down" style={{ verticalAlign: "text-bottom" }} aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="currentColor" {...({ focusable: "false", display: "inline-block", overflow: "visible" } as any)}>
                <path d="m4.427 7.427 3.396 3.396a.25.25 0 0 0 .354 0l3.396-3.396A.25.25 0 0 0 11.396 7H4.604a.25.25 0 0 0-.177.427Z" />
              </svg>
            </span>
          </button>
        </div>
      </nav>
      <div className="d-none" />
    </header>
  );
}

function ImportedFooterFooter() {
  return (
    <footer className={"footer f6 color-fg-muted color-border-subtle tmp-pt-7 tmp-pb-6 \x70-responsive"} role="contentinfo">
      <h2 className={"\x73r-only"}>Footer</h2>
      <div className={"d-flex \x66lex-justify-center \x66lex-items-center \x66lex-column-reverse \x66lex-lg-row flex-wrap \x66lex-lg-nowrap"}>
        <div className={"d-flex \x66lex-items-center flex-shrink-0 mx-2"}><a className="footer-octicon mr-2 [offset:2px_center]" aria-label="GitHub Homepage" href="/">{"\n        "}<svg className="octicon octicon-mark-github" aria-hidden="true" height="24" viewBox="0 0 24 24" width="24" {...({ version: "1.1" } as any)}>{"\n    "}<path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943" />{"\n"}</svg>{"\n"}</a><span>
            © 2026 GitHub, Inc.
          </span></div>
        <nav aria-label="Footer">
          <h3 className={"\x73r-only"} id="sr-footer-heading">Footer navigation</h3>
          <ul className={"\x6cist-style-none d-flex \x66lex-justify-center flex-wrap mb-2 \x6db-lg-0"} aria-labelledby="sr-footer-heading">
            <li className="mx-2">
              <a className="Link--secondary Link" href="https://docs.github.com/site-policy/github-terms/github-terms-of-service">Terms</a>
            </li>
            <li className="mx-2">
              <a className="Link--secondary Link" href="https://docs.github.com/site-policy/privacy-policies/github-privacy-statement">Privacy</a>
            </li>
            <li className="mx-2">
              <a className="Link--secondary Link" href="/security">Security</a>
            </li>
            <li className="mx-2">
              <a className="Link--secondary Link" href="https://www.githubstatus.com/">Status</a>
            </li>
            <li className="mx-2">
              <a className="Link--secondary Link" href="https://github.community/">Community</a>
            </li>
            <li className="mx-2">
              <a className="Link--secondary Link" href="https://docs.github.com/">Docs</a>
            </li>
            <li className="mx-2">
              <a className="Link--secondary Link" href="https://support.github.com?tags=dotcom-footer">Contact</a>
            </li>
            <li className="mx-2">
              <div data-ce="cookie-consent-link" data-catalyst="">
                <button className={"Link--secondary \x75nderline-on-hover \x62order-0 p-0 color-bg-transparent"} type="button" data-action="click:cookie-consent-link#showConsentManagement">
          Manage cookies
        </button>
              </div>
            </li>
            <li className="mx-2">
              <div data-ce="cookie-consent-link" data-catalyst="">
                <button className={"Link--secondary \x75nderline-on-hover \x62order-0 p-0 color-bg-transparent \x74ext-left"} type="button" data-action="click:cookie-consent-link#showConsentManagement">
            Do not share my personal information
          </button>
              </div>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
