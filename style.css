/* =========================================
   SG — IMMERSIVE EDITORIAL 6.5
   Cream / ink / red visual system
========================================= */

:root {
    --paper: #f3efe7;
    --paper-deep: #e9e2d6;
    --ink: #171715;
    --red: #c83732;
    --muted: #8d877d;
    --line: rgba(23, 23, 21, .17);
    --serif: "Playfair Display", Georgia, serif;
    --sans: "DM Sans", Arial, sans-serif;
    --ease: cubic-bezier(.22, 1, .36, 1);
    --page-pad: clamp(22px, 6.2vw, 104px);
}

:root[data-theme="dark"] {
    --paper: #121210;
    --paper-deep: #1a1916;
    --ink: #f3efe7;
    --muted: #9f988c;
    --line: rgba(243, 239, 231, .16);
}

* { margin: 0; padding: 0; box-sizing: border-box; }
html { background: var(--paper); scroll-behavior: auto; }
body {
    min-width: 320px;
    overflow-x: hidden;
    background: var(--paper);
    color: var(--ink);
    font-family: var(--sans);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
}
body, .biratnagar, .work, .footer, .marquee { transition: background-color .5s var(--ease), color .5s var(--ease); }
body::selection, body *::selection { background: var(--red); color: #fff; }
a { color: inherit; text-decoration: none; }
button { color: inherit; font: inherit; }
img { display: block; max-width: 100%; }

/* Atmosphere layers */
#particle-canvas { position: fixed; inset: 0; z-index: 0; width: 100%; height: 100%; pointer-events: none; opacity: .68; }
.cursor-glow { position: fixed; inset: 0; z-index: 2; pointer-events: none; background: radial-gradient(circle 310px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(200,55,50,.115), rgba(200,55,50,.035) 44%, transparent 76%); mix-blend-mode: multiply; opacity: .9; }
:root[data-theme="dark"] .cursor-glow { mix-blend-mode: screen; background: radial-gradient(circle 310px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(200,55,50,.18), transparent 72%); }
.noise-overlay { position: fixed; inset: 0; z-index: 90; pointer-events: none; opacity: .105; background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.88' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.24'/%3E%3C/svg%3E"); }
.scroll-progress { position: fixed; top: 0; left: 0; z-index: 200000; width: 100%; height: 2px; pointer-events: none; }
.scroll-progress span { display: block; width: 0; height: 100%; background: var(--red); transform-origin: left; }

/* Sticky section HUD + toast */
.section-hud {
    position: fixed;
    left: var(--page-pad);
    bottom: 22px;
    z-index: 150000;
    padding: 6px 11px;
    border: 1px solid var(--line);
    background: color-mix(in srgb, var(--paper) 84%, transparent);
    backdrop-filter: blur(8px);
    color: var(--muted);
    font-size: 8px;
    font-weight: 700;
    letter-spacing: 1.7px;
    pointer-events: none;
}
.toast {
    position: fixed;
    right: var(--page-pad);
    bottom: 64px;
    z-index: 800000;
    padding: 11px 16px;
    background: var(--ink);
    color: var(--paper);
    border-left: 3px solid var(--red);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1.6px;
    opacity: 0;
    transform: translateY(14px);
    pointer-events: none;
    transition: opacity .3s var(--ease), transform .35s var(--ease);
}
.toast.show { opacity: 1; transform: translateY(0); }

/* Smooth red wipe */
.page-wipe { position: fixed; inset: 0; z-index: 999999; display: grid; place-items: center; background: var(--red); color: #f3efe7; font: 600 clamp(40px, 7vw, 72px)/1 var(--serif); pointer-events: none; transform: translateY(102%); transition: transform .55s var(--ease); }
.page-wipe.active { transform: translateY(0%); }
.page-wipe.exit { transform: translateY(-102%); }

/* Custom cursor + label (above drawers, modals, and lightbox) */
.cursor-dot, .cursor-outline { position: fixed; top: 0; left: 0; border-radius: 50%; pointer-events: none; opacity: 0; transform: translate(-50%, -50%); }
.cursor-dot { z-index: 900001; width: 5px; height: 5px; background: var(--red); }
.cursor-outline { z-index: 900000; display: grid; width: 34px; height: 34px; place-items: center; border: 1px solid rgba(23,23,21,.52); transition: width .45s var(--ease), height .45s var(--ease), background .35s ease, border-color .35s ease; }
:root[data-theme="dark"] .cursor-outline { border-color: rgba(243,239,231,.52); }
.cursor-outline.hover { width: 76px; height: 76px; border-color: var(--red); background: rgba(200,55,50,.12); }
.cursor-label { font-size: 7px; font-weight: 700; letter-spacing: 1.5px; color: var(--red); opacity: 0; transition: opacity .2s ease; }
.cursor-outline.has-label .cursor-label { opacity: 1; }
.cursor-outline.has-label { background: var(--paper); border-color: var(--red); }

/* Loader */
.loader { position: fixed; inset: 0; z-index: 1000000; display: grid; place-items: center; overflow: hidden; background: var(--ink); color: var(--paper); transition: transform 1.05s var(--ease), visibility 1.05s; }
.loader.hide { transform: translateY(-101%); visibility: hidden; }
.loader-inner { width: min(310px, 78vw); }
.loader-logo { display: block; margin-bottom: 30px; font: 500 clamp(54px, 9vw, 76px)/1 var(--serif); text-align: center; }
.loader-logo span { color: var(--red); font: 600 23px var(--sans); vertical-align: top; }
.loader-line { height: 1px; overflow: hidden; background: rgba(243,239,231,.2); }
.loader-line span { display: block; width: 100%; height: 100%; background: var(--red); transform: translateX(-101%); animation: loader-fill 1.55s var(--ease) forwards; }
.loader-inner p { margin-top: 16px; color: #aaa49a; font-size: 9px; letter-spacing: 2.8px; text-align: center; }
.loader-index { position: absolute; right: var(--page-pad); bottom: 30px; color: rgba(243,239,231,.42); font-size: 9px; letter-spacing: 2px; }
@keyframes loader-fill { to { transform: translateX(0); } }

/* Shared layout */
.navbar, main, .footer { position: relative; z-index: 1; }
.section { position: relative; z-index: 1; padding: 34px var(--page-pad) 150px; }
.section-label { display: flex; justify-content: space-between; gap: 20px; padding-bottom: 17px; border-bottom: 1px solid var(--line); color: var(--muted); font-size: 9px; font-weight: 600; letter-spacing: 1.8px; }

/* Navigation */
.navbar { position: absolute; top: 0; left: 0; z-index: 20; display: grid; width: 100%; height: 92px; grid-template-columns: 1fr 1fr 1fr auto; align-items: center; padding: 0 var(--page-pad); border-bottom: 1px solid rgba(23,23,21,.09); }
:root[data-theme="dark"] .navbar { border-bottom-color: rgba(243,239,231,.09); }
.brand, .footer-logo { width: fit-content; font: 600 28px/1 var(--serif); letter-spacing: -2px; }
.brand span { color: var(--red); font: 600 11px var(--sans); vertical-align: top; }
.nav-links { display: flex; justify-content: center; gap: clamp(20px, 3vw, 48px); grid-column: 2 / 4; }
.nav-links a, .nav-cta { font-size: 9px; font-weight: 700; letter-spacing: 1.5px; }
.nav-links a { position: relative; padding: 10px 0; }
.nav-links a::after { position: absolute; right: 0; bottom: 4px; left: 0; height: 1px; background: var(--red); content: ""; transform: scaleX(0); transform-origin: right; transition: transform .45s var(--ease); }
.nav-links a:hover::after { transform: scaleX(1); transform-origin: left; }
.nav-actions { display: flex; align-items: center; gap: 10px; justify-self: end; }
.cmd-trigger { padding: 10px 12px; border: 1px solid var(--line); background: transparent; color: var(--muted); font-size: 8px; font-weight: 700; letter-spacing: 1.4px; cursor: pointer; transition: border-color .35s ease, color .35s ease; }
.cmd-trigger:hover { border-color: var(--red); color: var(--red); }
.theme-toggle { display: grid; width: 42px; height: 42px; place-items: center; border: 1px solid var(--line); border-radius: 50%; background: transparent; color: var(--ink); font-size: 16px; cursor: pointer; transition: border-color .35s ease, color .35s ease, transform .5s var(--ease); }
.theme-toggle:hover { border-color: var(--red); color: var(--red); transform: rotate(180deg); }
.nav-cta { display: flex; align-items: center; gap: 22px; padding: 14px 18px; border: 1px solid var(--ink); transition: color .35s ease, background .35s ease, border-color .35s ease; }
.nav-cta span { color: var(--red); font-size: 15px; transition: transform .35s var(--ease); }
.nav-cta:hover { border-color: var(--red); background: var(--red); color: var(--paper); }
.nav-cta:hover span { color: white; transform: translate(3px,-3px); }
.menu-toggle { display: none; }

/* Hero */
.hero { position: relative; z-index: 1; min-height: min(900px, 100svh); padding: 142px var(--page-pad) 38px; overflow: hidden; isolation: isolate; }
.hero-topline, .hero-bottom { display: flex; align-items: center; justify-content: space-between; color: var(--muted); font-size: 9px; font-weight: 600; letter-spacing: 1.7px; }
.hero-topline { position: relative; z-index: 2; }
.hero-grid { position: relative; z-index: 2; display: grid; min-height: 610px; grid-template-columns: 1.12fr .88fr; align-items: center; gap: 4vw; padding: 44px 4.2vw 36px 2.3vw; }
.hero-copy { position: relative; z-index: 3; padding-top: 5px; }
.eyebrow { display: flex; align-items: center; gap: 11px; margin-bottom: 28px; color: var(--muted); font-size: 9px; font-weight: 700; letter-spacing: 2px; }
.eyebrow span { width: 7px; height: 7px; border-radius: 50%; background: var(--red); box-shadow: 0 0 0 5px rgba(200,55,50,.09); }
.hero-title { margin-left: -5px; font: 500 clamp(70px, 9.7vw, 154px)/.91 var(--serif); letter-spacing: -.075em; }
.hero-line { display: block; overflow: hidden; padding: 0 .08em .09em 0; }
.hero-line > span, .hero-line em { display: inline-block; will-change: transform; }
.hero-line-last { color: var(--red); }
.hero-title em, .about-heading em, .work-heading em, .contact-heading em { font-weight: 500; }
.hero-description { max-width: 355px; margin: 30px 0 28px 5px; color: #68635b; font-size: 13px; line-height: 1.9; }
:root[data-theme="dark"] .hero-description { color: #b7b0a4; }
.discover { display: inline-flex; align-items: center; gap: 14px; margin-left: 4px; padding: 10px 0; font-size: 9px; font-weight: 700; letter-spacing: 1.5px; }
.discover-icon { display: grid; width: 34px; height: 34px; place-items: center; border: 1px solid var(--line); border-radius: 50%; color: var(--red); font-size: 17px; transition: color .35s ease, background .35s ease, transform .5s var(--ease); }
.discover:hover .discover-icon { transform: translateY(4px); background: var(--red); color: white; }
.hero-visual { position: relative; width: min(100%, 450px); justify-self: end; perspective: 1100px; transform-style: preserve-3d; }
.portrait-index { margin-bottom: 12px; color: var(--muted); font-size: 8px; font-weight: 600; letter-spacing: 1.8px; text-align: right; }
.portrait-index span { padding: 0 7px; color: var(--red); }
.portrait-frame { position: relative; width: 100%; aspect-ratio: .83; overflow: hidden; background: #d8d0c4; transform-style: preserve-3d; will-change: transform; }
.portrait-image-wrap { position: absolute; inset: 0; overflow: hidden; }
.portrait-frame img { width: 100%; height: 100%; object-fit: cover; object-position: center; filter: saturate(.78) contrast(1.03); transform: scale(1.035); transition: filter .8s ease; }
.portrait-frame:hover img { filter: saturate(.96) contrast(1.06); }
.portrait-frame::after { position: absolute; inset: 0; border: 1px solid rgba(255,255,255,.3); content: ""; pointer-events: none; }
.portrait-shine { position: absolute; inset: -40% -80%; z-index: 2; pointer-events: none; background: linear-gradient(115deg, transparent 42%, rgba(255,255,255,.23) 49%, transparent 56%); transform: translateX(-70%) rotate(0deg); transition: transform 1.1s var(--ease); }
.portrait-frame:hover .portrait-shine { transform: translateX(70%); }
.portrait-crosshair { position: absolute; z-index: 3; width: 21px; height: 21px; opacity: .8; }
.portrait-crosshair::before, .portrait-crosshair::after { position: absolute; background: rgba(243,239,231,.8); content: ""; }
.portrait-crosshair::before { top: 10px; left: 0; width: 21px; height: 1px; }
.portrait-crosshair::after { top: 0; left: 10px; width: 1px; height: 21px; }
.portrait-crosshair-one { top: 17px; left: 17px; }
.portrait-crosshair-two { right: 17px; bottom: 17px; }
.portrait-caption { display: flex; justify-content: space-between; gap: 15px; margin-top: 13px; color: var(--muted); font-size: 8px; font-weight: 600; letter-spacing: 1.6px; }
.portrait-sticker { position: absolute; top: 22%; right: -36px; z-index: 4; display: grid; width: 75px; height: 75px; place-content: center; border-radius: 50%; background: var(--red); color: white; font: 600 20px/.95 var(--serif); text-align: center; transform: rotate(12deg) translateZ(50px); box-shadow: 0 12px 35px rgba(103,39,34,.15); }
.portrait-coordinate { position: absolute; bottom: 44px; left: -48px; color: var(--muted); font-size: 8px; letter-spacing: 1.7px; writing-mode: vertical-rl; transform: rotate(180deg); }
.hero-orbit { position: absolute; z-index: 0; border: 1px solid rgba(200,55,50,.12); border-radius: 50%; pointer-events: none; }
.hero-orbit-one { top: 19%; right: 23%; width: 390px; aspect-ratio: 1; }
.hero-orbit-two { top: 24%; right: 27%; width: 290px; aspect-ratio: 1; border-style: dashed; opacity: .55; }
.hero-side-note { position: absolute; right: 17px; top: 50%; display: flex; gap: 18px; color: var(--muted); font-size: 8px; letter-spacing: 1.5px; writing-mode: vertical-rl; }
.hero-side-note span:first-child { color: var(--red); }
.hero-bottom { position: relative; z-index: 2; gap: 20px; }
.hero-bottom > span { white-space: nowrap; }
.scroll-line { width: min(220px, 24vw); height: 1px; overflow: hidden; background: var(--line); }
.scroll-line span { display: block; width: 35%; height: 100%; background: var(--red); animation: scroll-trace 2s ease-in-out infinite; }
@keyframes scroll-trace { 0% { transform: translateX(-110%); } 100% { transform: translateX(310%); } }

/* Marquee */
.marquee { position: relative; z-index: 1; overflow: hidden; padding: 23px 0 25px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--paper-deep); transform: rotate(-1.1deg) scale(1.02); }
.marquee-track { display: flex; width: max-content; align-items: center; gap: 40px; animation: marquee-run 30s linear infinite; white-space: nowrap; }
.marquee-track span { font: 500 clamp(19px, 2.5vw, 33px)/1 var(--serif); letter-spacing: -.7px; }
.marquee-track i { padding-left: 35px; color: var(--red); font: normal 17px var(--sans); }
.marquee:hover .marquee-track { animation-play-state: paused; }
@keyframes marquee-run { to { transform: translateX(-50%); } }

/* About */
.about { min-height: 850px; padding-top: 105px; overflow: hidden; }
.about-content { position: relative; max-width: 1080px; margin: 105px auto 0; }
.about-small { margin-bottom: 27px; color: var(--red); font-size: 9px; font-weight: 700; letter-spacing: 2px; }
.about-heading { position: relative; z-index: 1; font: 500 clamp(59px, 8.4vw, 125px)/.99 var(--serif); letter-spacing: -.07em; }
.about-heading em { color: var(--red); }
.about-heading span { position: relative; }
.about-heading span::after { position: absolute; right: -5%; bottom: 5%; left: 0; height: 2px; background: var(--red); content: ""; transform: scaleX(0); transform-origin: left; transition: transform 1s var(--ease); }
.about-heading:hover span::after { transform: scaleX(1); }
.about-bottom { display: flex; max-width: 650px; justify-content: space-between; align-items: end; gap: 30px; margin: 60px 0 0 auto; }
.about-bottom p { max-width: 390px; color: #706a61; font-size: 13px; line-height: 1.95; }
:root[data-theme="dark"] .about-bottom p { color: #b7b0a4; }
.about-mark { color: var(--red); font: 500 clamp(40px, 6vw, 76px)/1 var(--serif); letter-spacing: -5px; }
.currently-strip { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 56px; padding-top: 22px; border-top: 1px solid var(--line); }
.currently-strip span { display: block; color: var(--muted); font-size: 8px; font-weight: 700; letter-spacing: 1.6px; margin-bottom: 5px; }
.currently-strip strong { font: 500 16px/1.3 var(--serif); }
.section-watermark { position: absolute; right: 5vw; bottom: -90px; color: rgba(23,23,21,.025); font: 700 390px/.8 var(--serif); pointer-events: none; }
:root[data-theme="dark"] .section-watermark { color: rgba(243,239,231,.03); }

/* Biratnagar Interactive Showcase */
.biratnagar { padding-top: 75px; padding-bottom: 145px; background: var(--paper-deep); overflow: hidden; }
.brt-header { display: flex; justify-content: space-between; align-items: end; flex-wrap: wrap; gap: 28px; margin: 72px 0 28px; }
.brt-eyebrow { margin-bottom: 14px; color: var(--red); font-size: 9px; font-weight: 700; letter-spacing: 2px; }
.brt-heading { font: 500 clamp(53px, 7.6vw, 110px)/.94 var(--serif); letter-spacing: -.07em; }
.brt-heading em { color: var(--red); }
.brt-controls { display: flex; flex-wrap: wrap; gap: 10px; }
.brt-mode-btn, .brt-pin { padding: 10px 14px; border: 1px solid var(--line); background: transparent; color: var(--ink); font-size: 8px; font-weight: 700; letter-spacing: 1.5px; cursor: pointer; transition: background .35s var(--ease), color .35s var(--ease), border-color .35s var(--ease); }
.brt-mode-btn:hover, .brt-mode-btn.active, .brt-pin:hover, .brt-pin.active { border-color: var(--red); background: var(--red); color: #f3efe7; }
.brt-landmarks { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; margin-bottom: 44px; padding: 14px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.brt-note { flex: 1 1 280px; color: var(--muted); font-size: 12px; line-height: 1.6; }

.brt-grid { position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(28px, 4vw, 56px); align-items: start; }
.brt-shutter { position: fixed; inset: 0; z-index: 400000; background: #f3efe7; opacity: 0; pointer-events: none; transition: opacity .14s ease; }
.brt-shutter.flash { opacity: .45; }
.brt-card { cursor: pointer; transform-style: preserve-3d; position: relative; }
.brt-card:nth-child(even) { margin-top: 36px; }
.brt-media { position: relative; aspect-ratio: 4 / 3; overflow: hidden; background: var(--ink); border-radius: 2px; }
.brt-media img { width: 100%; height: 100%; object-fit: cover; object-position: center 45%; transform: scale(1.04); transition: filter .65s var(--ease), transform .85s var(--ease); }
.brt-card:hover .brt-media img { transform: scale(1.12); }

.brt-grid[data-mode="golden"] .brt-media img { filter: saturate(1.05) contrast(1.06) sepia(.18); }
.brt-grid[data-mode="flash"] .brt-media img { filter: contrast(1.28) saturate(1.15) brightness(1.04) sepia(.12); }
.brt-grid[data-mode="noir"] .brt-media img { filter: grayscale(1) contrast(1.25) brightness(.86); }
.brt-grid[data-mode="noir"] .brt-grain { background: radial-gradient(circle, transparent 48%, rgba(10,10,10,.72) 100%); }

.brt-badge { position: absolute; top: 16px; left: 16px; z-index: 3; padding: 6px 10px; background: rgba(23, 23, 21, .78); color: #f3efe7; font-size: 7px; font-weight: 700; letter-spacing: 1.6px; backdrop-filter: blur(6px); }
.brt-grain { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, transparent 55%, rgba(23,23,21,.45)); z-index: 2; }
.brt-meta { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 15px 2px 0; }
.brt-meta h3 { font: 500 22px/1.2 var(--serif); }
.brt-meta span { color: var(--muted); font-size: 8px; font-weight: 600; letter-spacing: 1.4px; white-space: nowrap; }

/* Lightbox */
.brt-lightbox { position: fixed; inset: 0; z-index: 500000; cursor: auto; display: grid; place-items: center; padding: 40px var(--page-pad); background: rgba(23, 23, 21, .94); backdrop-filter: blur(10px); opacity: 0; visibility: hidden; transition: opacity .45s var(--ease), visibility .45s; }
.brt-lightbox.open { opacity: 1; visibility: visible; }
.brt-lightbox img { max-width: min(920px, 86vw); max-height: 76vh; object-fit: cover; border: 1px solid rgba(243,239,231,.2); }
.brt-lightbox-close, .brt-lightbox-nav { position: absolute; width: 44px; height: 44px; border: 1px solid rgba(243,239,231,.35); border-radius: 50%; background: transparent; color: #f3efe7; font-size: 16px; cursor: pointer; }
.brt-lightbox-close { top: 28px; right: var(--page-pad); }
.brt-lightbox-nav.prev { left: var(--page-pad); top: 50%; transform: translateY(-50%); }
.brt-lightbox-nav.next { right: var(--page-pad); top: 50%; transform: translateY(-50%); }
.brt-lightbox-caption { display: flex; justify-content: space-between; width: min(920px, 86vw); margin-top: 16px; color: #f3efe7; font-size: 9px; font-weight: 600; letter-spacing: 1.8px; }

/* Project case-study drawer */
.case-drawer { position: fixed; inset: 0; z-index: 600000; cursor: auto; opacity: 0; visibility: hidden; transition: opacity .35s var(--ease), visibility .35s; }
.case-drawer.open { opacity: 1; visibility: visible; }
.case-drawer-backdrop { position: absolute; inset: 0; background: rgba(12, 12, 10, .65); backdrop-filter: blur(5px); }
.case-drawer-panel { position: absolute; top: 0; right: 0; width: min(460px, 100vw); height: 100%; padding: 48px 32px; background: var(--paper); border-left: 1px solid var(--line); transform: translateX(100%); transition: transform .45s var(--ease); display: flex; flex-direction: column; gap: 18px; overflow-y: auto; }
.case-drawer.open .case-drawer-panel { transform: translateX(0); }
.case-drawer-close { align-self: flex-end; width: 38px; height: 38px; border: 1px solid var(--line); border-radius: 50%; background: transparent; cursor: pointer; }
.case-tag { color: var(--red); font-size: 9px; font-weight: 700; letter-spacing: 2px; }
.case-drawer-panel h3 { font: 500 38px/1.05 var(--serif); }
.case-summary { color: var(--muted); font-size: 14px; line-height: 1.8; }
.case-notes { padding: 14px 16px; border-left: 2px solid var(--red); background: var(--paper-deep); font-size: 12px; line-height: 1.7; }
.case-meta { list-style: none; border-top: 1px solid var(--line); }
.case-meta li { padding: 12px 0; border-bottom: 1px solid var(--line); font-size: 12px; color: var(--ink); }
.case-cta { margin-top: auto; display: inline-flex; justify-content: center; padding: 15px 20px; background: var(--red); color: #f3efe7; font-size: 9px; font-weight: 700; letter-spacing: 1.8px; }

/* Command palette */
.cmd-modal { position: fixed; inset: 0; z-index: 700000; cursor: auto; display: grid; place-items: start center; padding: 14vh var(--page-pad) 24px; background: rgba(12, 12, 10, .68); backdrop-filter: blur(6px); opacity: 0; visibility: hidden; transition: opacity .25s ease, visibility .25s; }
.cmd-modal.open { opacity: 1; visibility: visible; }
.cmd-box { width: min(560px, 100%); background: var(--paper); border: 1px solid var(--line); overflow: hidden; }
#cmd-input { width: 100%; padding: 18px 20px; border: 0; border-bottom: 1px solid var(--line); background: transparent; color: var(--ink); font: 500 14px var(--sans); outline: none; }
.cmd-list { max-height: 300px; overflow-y: auto; }
.cmd-item { display: flex; justify-content: space-between; width: 100%; padding: 14px 20px; border: 0; border-bottom: 1px solid var(--line); background: transparent; color: var(--ink); font-size: 12px; text-align: left; cursor: pointer; }
.cmd-item:hover { background: var(--red); color: #f3efe7; }

/* Floating cursor badge for Interests */
.interest-float { position: fixed; top: 0; left: 0; z-index: 99990; display: grid; width: 84px; height: 84px; place-items: center; border-radius: 50%; background: var(--red); color: #f3efe7; font: 600 18px/1 var(--serif); pointer-events: none; opacity: 0; transform: translate(-50%, -50%) scale(.6); transition: opacity .3s ease, transform .35s var(--ease); }
.interest-float.show { opacity: 1; transform: translate(-50%, -50%) scale(1); }

/* Interests */
.interests { padding-top: 75px; padding-bottom: 145px; }
.interest-list { margin-top: 70px; border-top: 1px solid var(--line); }
.interest-item { position: relative; display: grid; min-height: 112px; grid-template-columns: 70px 1fr 50px; align-items: center; border-bottom: 1px solid var(--line); transition: padding .55s var(--ease), color .35s ease; }
.interest-item::before { position: absolute; inset: 0; z-index: -1; background: var(--red); content: ""; transform: scaleY(0); transform-origin: bottom; transition: transform .55s var(--ease); }
.interest-item:hover { padding: 0 22px; color: #f3efe7; }
.interest-item:hover::before { transform: scaleY(1); transform-origin: top; }
.interest-number { color: var(--red); font-size: 9px; letter-spacing: 1.5px; transition: color .35s ease; }
.interest-item:hover .interest-number, .interest-item:hover .interest-arrow { color: white; }
.interest-item h3 { font: 500 clamp(29px, 4.3vw, 57px)/1.1 var(--serif); letter-spacing: -.045em; transition: transform .55s var(--ease); }
.interest-arrow { justify-self: end; color: var(--red); font-size: 22px; transition: transform .5s var(--ease), color .35s ease; }
.interest-item:hover .interest-arrow { transform: translate(5px,-5px); }
.interest-footnote { display: flex; justify-content: space-between; margin-top: 18px; color: var(--muted); font-size: 8px; font-weight: 600; letter-spacing: 1.7px; }

/* Work */
.work { padding-top: 75px; padding-bottom: 160px; background: #ece6dc; }
:root[data-theme="dark"] .work { background: #171614; }
.work-heading { display: flex; justify-content: space-between; align-items: end; gap: 25px; margin: 82px 0 55px; }
.work-heading h2 { font: 500 clamp(53px, 7.7vw, 112px)/.98 var(--serif); letter-spacing: -.07em; }
.work-heading h2 em { color: var(--red); }
.work-heading > span { padding-bottom: 9px; color: var(--muted); font-size: 8px; font-weight: 600; letter-spacing: 1.6px; }
.project-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 3vw, 44px); }
.project-card { display: block; min-width: 0; color: inherit; cursor: pointer; outline-offset: 7px; }
.project-card:focus-visible { outline: 1px solid var(--red); }
.project-visual { position: relative; display: grid; min-height: 280px; aspect-ratio: 1.15; place-items: center; overflow: hidden; background: #d7cec0; transform-style: preserve-3d; transition: border-radius .6s var(--ease); }
.project-card:hover .project-visual { border-radius: 2px; }
.project-one .project-visual { background: #d8cfc1; }
:root[data-theme="dark"] .project-one .project-visual { background: #23211d; }
.project-two .project-visual { background: #252522; color: #f3efe7; }
.project-three .project-visual { background: #1d1c19; color: #f3efe7; }
.project-number, .project-symbol, .project-arrow { position: absolute; z-index: 3; font-size: 8px; font-weight: 700; letter-spacing: 1.5px; }
.project-number { top: 20px; left: 21px; }
.project-symbol { right: 20px; bottom: 20px; text-align: right; line-height: 1.6; }
.project-arrow { top: 17px; right: 20px; font-size: 21px; transition: transform .45s var(--ease), color .35s ease; }
.project-card:hover .project-arrow { color: var(--red); transform: translate(5px,-5px); }
.project-art { position: relative; display: grid; width: 72%; height: 72%; place-items: center; transform: translateZ(45px); }
.art-ring { position: absolute; width: 210px; max-width: 75%; aspect-ratio: 1; border: 1px solid rgba(200,55,50,.75); border-radius: 50%; transition: transform 1s var(--ease); }
.art-ring-one { transform: scale(.76); }
.art-ring-two { width: 275px; max-width: 98%; border-color: rgba(23,23,21,.28); }
:root[data-theme="dark"] .art-ring-two { border-color: rgba(243,239,231,.25); }
.project-card:hover .art-ring-one { transform: scale(1.08) rotate(35deg); }
.project-card:hover .art-ring-two { transform: scale(.86) rotate(-25deg); }
.art-core { position: relative; z-index: 2; color: var(--red); font: 500 clamp(48px, 7vw, 92px)/1 var(--serif); letter-spacing: -8px; }
.art-core span { font: 600 13px var(--sans); vertical-align: top; }
.project-three .art-core { color: var(--paper); letter-spacing: -2px; }
.project-art-two { overflow: hidden; }
.art-grid-lines { position: absolute; inset: -20%; opacity: .18; background-image: linear-gradient(rgba(243,239,231,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(243,239,231,.35) 1px, transparent 1px); background-size: 34px 34px; transform: perspective(400px) rotateX(56deg) scale(1.4); }
.art-orbit { position: absolute; width: 220px; max-width: 85%; aspect-ratio: 1; border: 1px solid rgba(200,55,50,.8); border-radius: 50%; transform: scaleY(.37) rotate(-30deg); transition: transform .9s var(--ease); }
.project-card:hover .art-orbit { transform: scaleY(.7) rotate(15deg); }
.art-infinity { position: relative; z-index: 2; color: #f3efe7; font: 500 clamp(90px, 12vw, 156px)/1 var(--serif); }
.art-caption { position: absolute; bottom: 6%; left: 50%; color: rgba(243,239,231,.55); font-size: 7px; letter-spacing: 2px; transform: translateX(-50%); white-space: nowrap; }
.project-info { display: flex; justify-content: space-between; gap: 15px; padding: 18px 1px 0; }
.project-info h3 { margin-bottom: 7px; font: 500 23px/1.2 var(--serif); }
.project-info p, .project-info > span { color: var(--muted); font-size: 8px; font-weight: 600; letter-spacing: 1.3px; }
.project-info > span { padding-top: 5px; white-space: nowrap; }

/* Contact */
.contact { min-height: 790px; padding-top: 90px; padding-bottom: 42px; overflow: hidden; background: #171715; color: #f3efe7; isolation: isolate; }
:root[data-theme="dark"] .contact { background: #0b0b0a; }
.contact .section-label { position: relative; z-index: 2; border-color: rgba(243,239,231,.2); color: rgba(243,239,231,.48); }
.contact-glow { position: absolute; z-index: -1; top: 5%; right: -10%; width: 65vw; max-width: 850px; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, rgba(200,55,50,.18), transparent 68%); filter: blur(20px); pointer-events: none; }
.contact-eyebrow { margin: 105px 0 25px; color: var(--red); font-size: 9px; font-weight: 700; letter-spacing: 2px; }
.contact-heading { position: relative; z-index: 1; width: fit-content; font: 500 clamp(76px, 12.4vw, 178px)/.86 var(--serif); letter-spacing: -.075em; }
.contact-heading em { color: var(--red); }
.contact-actions { position: relative; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; gap: 20px; margin-top: 54px; }
.contact-link { display: flex; width: fit-content; align-items: center; gap: 55px; padding: 17px 0; border-bottom: 1px solid rgba(243,239,231,.42); font-size: 9px; font-weight: 700; letter-spacing: 1.8px; transition: color .35s ease, border-color .35s ease; }
.contact-link span { color: var(--red); font-size: 19px; transition: transform .4s var(--ease); }
.contact-link:hover { border-color: var(--red); color: var(--red); }
.contact-link:hover span { transform: translate(5px,-5px); }
.copy-email-btn { padding: 13px 16px; border: 1px solid rgba(243,239,231,.32); background: transparent; color: #f3efe7; font-size: 8px; font-weight: 700; letter-spacing: 1.6px; cursor: pointer; transition: border-color .3s ease, background .3s ease; }
.copy-email-btn:hover, .copy-email-btn.copied { border-color: var(--red); background: var(--red); }
.contact-email-address { margin-top: 14px; color: rgba(243,239,231,.6); font-size: 11px; letter-spacing: .6px; }
.contact-email-address a { text-decoration: underline; text-underline-offset: 3px; }
.contact-bottom { display: flex; justify-content: space-between; gap: 20px; margin-top: 120px; padding-top: 18px; border-top: 1px solid rgba(243,239,231,.2); color: rgba(243,239,231,.48); font-size: 8px; font-weight: 600; letter-spacing: 1.6px; }
.contact-socials { display: flex; align-items: center; gap: 27px; margin-top: 34px; }
.contact-social-label { margin-right: 8px; color: rgba(243,239,231,.42); font-size: 8px; font-weight: 600; letter-spacing: 1.5px; }
.social-link, .footer-social { display: inline-flex; align-items: center; gap: 14px; color: #f3efe7; font-size: 8px; font-weight: 700; letter-spacing: 1.5px; transition: color .3s ease; }
.social-link span { color: var(--red); font-size: 15px; transition: transform .4s var(--ease); }
.social-link:hover, .footer-social:hover { color: var(--red); }
.social-link:hover span { transform: translate(4px, -4px); }
.footer-social { color: var(--red); }

/* Footer */
.footer { display: flex; min-height: 105px; align-items: center; justify-content: space-between; gap: 20px; padding: 20px var(--page-pad); background: var(--paper); }
.footer-logo { color: var(--red); font-size: 26px; }
.footer > span { color: var(--muted); font-size: 8px; font-weight: 600; letter-spacing: 1.5px; }

[data-reveal] { will-change: transform, opacity; }

@media (max-width: 1050px) {
    :root { --page-pad: 5vw; }
    .hero { min-height: auto; padding-top: 130px; }
    .hero-grid { min-height: 570px; grid-template-columns: 1.05fr .95fr; padding-right: 2vw; }
    .hero-title { font-size: clamp(68px, 10vw, 112px); }
    .portrait-sticker { right: -18px; width: 64px; height: 64px; }
    .hero-side-note { right: 8px; }
    .about { min-height: auto; }
    .project-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 760px) {
    :root { --page-pad: 23px; }
    .navbar { position: absolute; height: 75px; grid-template-columns: 1fr auto auto; gap: 10px; }
    .brand { font-size: 26px; }
    .nav-links { position: absolute; top: 74px; right: 0; left: 0; display: flex; flex-direction: column; gap: 0; padding: 0 var(--page-pad); overflow: hidden; background: var(--paper); max-height: 0; opacity: 0; transition: max-height .55s var(--ease), opacity .35s ease, padding .55s var(--ease); }
    .nav-links.mobile-open { max-height: 290px; padding-top: 12px; padding-bottom: 17px; opacity: 1; border-bottom: 1px solid var(--line); }
    .nav-links a { padding: 13px 0; border-top: 1px solid var(--line); }
    .nav-links a::after { display: none; }
    .nav-actions { grid-column: 2; gap: 6px; }
    .cmd-trigger, .section-hud { display: none; }
    .toast { bottom: 18px; right: var(--page-pad); left: var(--page-pad); text-align: center; }
    .theme-toggle { width: 32px; height: 32px; font-size: 13px; }
    .nav-cta { padding: 10px 11px; gap: 8px; font-size: 8px; }
    .menu-toggle { grid-column: 3; display: flex; width: 34px; height: 34px; flex-direction: column; justify-content: center; gap: 6px; align-items: center; border: 1px solid var(--line); background: transparent; cursor: pointer; }
    .menu-toggle span { display: block; width: 13px; height: 1px; background: var(--ink); transition: transform .3s ease; }
    .menu-toggle[aria-expanded="true"] span:first-child { transform: translateY(3.5px) rotate(45deg); }
    .menu-toggle[aria-expanded="true"] span:last-child { transform: translateY(-3.5px) rotate(-45deg); }

    .hero { min-height: auto; padding-top: 111px; padding-bottom: 28px; }
    .hero-topline { font-size: 7px; letter-spacing: 1px; }
    .hero-grid { min-height: auto; grid-template-columns: 1fr; gap: 42px; padding: 58px 0 45px; }
    .hero-copy { padding: 0; }
    .eyebrow { margin-bottom: 22px; font-size: 8px; }
    .hero-title { font-size: clamp(68px, 16vw, 108px); }
    .hero-description { max-width: 310px; margin-top: 23px; font-size: 12px; }
    .discover { font-size: 8px; }
    .hero-visual { width: min(82%, 390px); justify-self: center; margin-right: 10px; }
    .portrait-frame { aspect-ratio: .9; }
    .portrait-sticker { top: 23%; right: -24px; width: 62px; height: 62px; font-size: 17px; }
    .portrait-coordinate { left: -24px; font-size: 7px; }
    .hero-side-note { display: none; }
    .hero-bottom { font-size: 7px; letter-spacing: 1px; }
    .scroll-line { width: 18vw; }
    .hero-orbit-one { top: 38%; right: -28%; width: 270px; }
    .hero-orbit-two { top: 42%; right: -19%; width: 200px; }

    .marquee { padding: 19px 0 20px; }
    .marquee-track { gap: 25px; }
    .marquee-track span { font-size: 20px; }
    .marquee-track i { padding-left: 22px; font-size: 12px; }

    .section { padding: 32px var(--page-pad) 100px; }
    .section-label { font-size: 7px; letter-spacing: 1px; }
    .about { padding-top: 80px; }
    .about-content { margin-top: 75px; }
    .about-small { font-size: 8px; }
    .about-heading { font-size: clamp(54px, 12.8vw, 87px); }
    .about-bottom { margin-top: 40px; }
    .about-bottom p { font-size: 11px; }
    .about-mark { font-size: 45px; }
    .currently-strip { grid-template-columns: 1fr; }
    .section-watermark { right: -30px; bottom: -40px; font-size: 230px; }

    .brt-grid { grid-template-columns: 1fr; }
    .brt-card:nth-child(even) { margin-top: 0; }
    .brt-lightbox-nav { display: none; }
    .interest-float { display: none; }

    .interests { padding-top: 45px; padding-bottom: 105px; }
    .interest-list { margin-top: 48px; }
    .interest-item { min-height: 86px; grid-template-columns: 36px 1fr 28px; }
    .interest-item h3 { font-size: clamp(25px, 7vw, 39px); }
    .interest-number { font-size: 8px; }
    .interest-arrow { font-size: 17px; }
    .interest-item:hover { padding: 0 9px; }

    .work { padding-top: 48px; padding-bottom: 110px; }
    .work-heading { display: block; margin: 65px 0 36px; }
    .work-heading h2 { font-size: clamp(52px, 12vw, 82px); }
    .work-heading > span { display: block; margin-top: 20px; }
    .project-grid { grid-template-columns: 1fr; gap: 37px; }
    .project-visual { min-height: 245px; }
    .art-core { font-size: 85px; }
    .art-infinity { font-size: 145px; }
    .project-info h3 { font-size: 21px; }

    .contact { min-height: 680px; padding-top: 65px; padding-bottom: 27px; }
    .contact-eyebrow { margin-top: 90px; }
    .contact-heading { font-size: clamp(68px, 15vw, 112px); }
    .contact-actions { margin-top: 44px; }
    .contact-socials { flex-wrap: wrap; gap: 18px; margin-top: 30px; }
    .contact-social-label { flex-basis: 100%; }
    .contact-bottom { margin-top: 75px; font-size: 7px; letter-spacing: 1px; }
    .footer { min-height: 90px; flex-wrap: wrap; }
    .footer-social { font-size: 7px; }
    .footer > span { font-size: 7px; letter-spacing: .9px; }
    .footer-logo { font-size: 23px; }
}

@media (max-width: 390px) {
    :root { --page-pad: 18px; }
    .hero-topline { font-size: 6px; }
    .hero-title { font-size: 64px; }
    .section-label { font-size: 6px; }
    .contact-heading { font-size: 64px; }
}

@media (pointer: fine) {
    body { cursor: none; }
    a, button { cursor: none; }
    .case-drawer, .cmd-modal, .brt-lightbox,
    .case-drawer button, .cmd-modal button, .brt-lightbox button,
    .case-drawer a, .cmd-modal a, .brt-lightbox a { cursor: auto; }
    .cursor-dot, .cursor-outline { opacity: 1; }
}
@media (pointer: coarse) {
    .cursor-dot, .cursor-outline, .cursor-glow { display: none; }
    body { cursor: auto; }
    #particle-canvas { opacity: .32; }
}
@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { scroll-behavior: auto !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
    #particle-canvas, .cursor-glow { display: none !important; }
}
