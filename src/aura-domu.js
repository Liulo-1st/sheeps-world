// Aura domu — karta Home Assistanta · v0.19.3
// https://github.com/krystianokris/aura-domu · licencja MIT
// Instalacja: HACS (wyszukaj „Aura domu”, kategoria Dashboard) albo ręcznie:
//   1) skopiuj dist/aura-domu.js do /config/www/aura-domu.js
//   2) Ustawienia → Pulpity → ⋮ → Zasoby → /local/aura-domu.js?v=0.19.3 (Moduł JavaScript)
//   3) pulpit z widokiem „Panel” i kartą `type: custom:aura-domu`
// Pełny przykład konfiguracji: examples/aura-domu.yaml i README.
const AURA_CSS = `


/* Ustawienia i skrót dostępny obok przełącznika motywu. */
.settings-shortcut{display:grid;place-items:center;width:42px;height:42px;padding:0;flex:none;border-radius:50%}
.settings-shortcut svg{width:18px;height:18px}
.settings-shortcut[aria-current=page]{background:var(--concave);box-shadow:var(--sunken-sm);color:var(--accent)}
.settings-links{display:flex;gap:8px;flex-wrap:wrap}
.settings-links button{white-space:nowrap}
.cards.settings-layout{grid-template-columns:minmax(0,1fr);gap:16px}
.settings-top{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);gap:16px;align-items:start}
.settings-side{display:grid;gap:16px}
.settings-top .tile{min-height:0}
.settings-layout [data-settings-section]{scroll-margin-block-start:calc(var(--header-height,0px) + 80px)}
.settings-layout [data-settings-section]:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
@media(max-width:700px){.settings-top{grid-template-columns:minmax(0,1fr)}.settings-links{gap:6px}}
@media(max-width:600px){
  .aura[data-nav=top][data-stuck] .top>.top-right{display:flex;order:3;margin-inline-start:6px}
  .aura[data-nav=top][data-stuck] .top-right>:not(.settings-shortcut){display:none}
  .aura[data-nav=top][data-stuck] .nav{flex:1;min-width:0;margin-top:0}
  .aura[data-nav=top][data-stuck] .settings-shortcut{width:38px;height:38px}
}

:host{display:block;font:400 14px/1.45 'Inter Tight',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;-webkit-tap-highlight-color:transparent}
*{box-sizing:border-box}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer;border:0;background:none;padding:0;text-align:inherit}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
button:disabled{opacity:.45;cursor:default}
h1,h2,h3,p{margin:0}
svg{display:block}
button svg{flex:none}
[hidden]{display:none!important}

/* ---------- zakładka Osoby: telefon z aplikacją HA (bateria, adres) i opcjonalne czujniki zdrowia ---------- */
.cards.person-cards{grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
.person-card .card-body{gap:12px}
.person-head{display:flex;align-items:center;gap:14px;width:100%;text-align:left;min-width:0}
.person-head .entity-icon{width:58px;height:58px;border-radius:18px;font-size:22px}
.person-head .person-txt{display:flex;flex-direction:column;min-width:0;gap:2px}
.person-head .person-name{font-size:24px;font-weight:480;letter-spacing:-.03em;line-height:1.1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.person-head small{color:var(--muted);font-size:12px}
.person-card[data-away=true] .person-ava{filter:grayscale(.6);opacity:.85}
.person-lines{display:grid;gap:7px;width:100%}
.person-line{display:flex;align-items:center;gap:11px;width:100%;min-height:50px;border-radius:15px;padding:8px 12px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);text-align:left;min-width:0}
.person-line:active{box-shadow:var(--sunken-sm)}
.person-line>svg,.person-line>ha-icon{width:18px;height:18px;--mdc-icon-size:18px;color:var(--symbol);flex:none}
.person-line[data-warn=true]>svg{color:var(--bad)}
.person-line .pl-txt{display:flex;flex-direction:column;min-width:0;flex:1}
.person-line b{font-weight:550;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.person-line small{color:var(--muted);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.person-line .pl-val{font-weight:550;font-variant-numeric:tabular-nums;white-space:nowrap}
.person-bar{display:block;width:100%;height:5px;border-radius:9px;background:var(--concave);box-shadow:var(--sunken-sm);overflow:hidden;margin-top:5px}
.person-bar i{display:block;height:100%;border-radius:inherit;background:var(--good)}
.person-bar[data-level=mid] i{background:var(--warn)}.person-bar[data-level=low] i{background:var(--bad)}
.person-health{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:7px;width:100%}
.person-health .person-line{min-height:46px}
.state-chip.away{opacity:.72}.state-chip.away svg{color:var(--warn)}

/* ---------- materiał: jedna paleta, jedno światło ---------- */
.aura{
  --base:#e8ebef;--high:#f6f8fa;--low:#e2e6eb;--edge:#ffffffb2;--glint:#ffffffba;--lift:#ffffffd9;--drop:#21314935;--inset:#26384e24;--tint:#f5cdb7;
  --ink:#20252a;--muted:#59636b;--symbol:#8e989b;--accent:#9d4935;--hot:#e68768;--wash:#fbe6dc;--aqua:#4f8a78;--good:#2f7f55;--warn:#a2670f;--bad:#b33c35;
  --convex:linear-gradient(145deg,var(--high),var(--low));--concave:linear-gradient(145deg,var(--low),var(--high));
  --raised:-7px -7px 15px var(--lift),8px 10px 18px var(--drop),inset 0 1px 0 var(--edge);
  --raised-sm:-4px -4px 9px var(--lift),5px 6px 12px var(--drop),inset 0 1px 0 var(--edge);
  --raised-xs:-2px -2px 5px var(--lift),3px 3px 6px var(--drop);
  --sunken:inset 6px 7px 14px var(--inset),inset -5px -5px 12px var(--lift);
  --sunken-sm:inset 3px 4px 8px var(--inset),inset -3px -3px 7px var(--lift);
  color-scheme:light;zoom:var(--aura-zoom,1);min-height:calc(100vh / var(--aura-zoom,1));background:var(--base);color:var(--ink);padding:0 max(20px,calc((100% - 1192px)/2)) 48px;transition:background .4s,color .4s}
.aura[data-theme=dark]{color-scheme:dark;
  --base:#15181e;--high:#242932;--low:#191d24;--edge:#ffffff13;--glint:#ffffff1c;--lift:#ffffff0c;--drop:#0009;--inset:#0008;--tint:#7d4638;
  --ink:#eef0f2;--muted:#a8b1b5;--symbol:#7b878d;--accent:#f6ab8e;--hot:#f29a7c;--wash:#412e2c;--aqua:#a1c6b8;--good:#6fcf9b;--warn:#e9b45a;--bad:#ff9a90}
.tile,.entity,.quiet,.theme,.state-chip,.preset,.round,.mini,.toggle,.activity button,.arrow,.label svg,.entity-icon{background:var(--convex);border:1px solid var(--edge)}
.tile{box-shadow:var(--raised)}
.entity,.activity button{box-shadow:var(--raised-sm)}
.quiet,.theme,.state-chip,.preset,.round,.mini,.toggle,.arrow,.label svg,.entity-icon{box-shadow:var(--raised-xs)}
.quiet:active,.theme:active,.preset:active,.round:active,.mini:active,.toggle:active,.arrow:active,.activity button:active{box-shadow:var(--sunken-sm)}
.preset[aria-pressed=true],.toggle[aria-pressed=true]{background:var(--concave);border-color:transparent;color:var(--accent);box-shadow:var(--sunken-sm),inset 0 0 0 1px color-mix(in srgb,var(--hot) 32%,transparent)}
.search,.filter{border:1px solid transparent;background:var(--concave);box-shadow:var(--sunken-sm);border-radius:14px;min-height:44px;padding:0 14px}

/* ---------- góra ---------- */
.top{min-height:75px;display:flex;align-items:center;justify-content:space-between;gap:18px;margin-bottom:12px}
/* górne menu przyklejone pod nagłówkiem HA; po przewinięciu robi się niższe, z przezroczystym tłem i cieniem */
.top-sentinel{height:1px;margin-bottom:-1px}
.aura[data-nav=top] .top{position:sticky;top:var(--aura-top,var(--header-height,0px));z-index:25;transition:min-height .25s,padding .25s,background .25s,box-shadow .25s}
.aura[data-nav=top][data-stuck] .top{min-height:54px;margin-left:-14px;margin-right:-14px;padding:6px 14px;border-radius:0 0 24px 24px;background:color-mix(in srgb,var(--base) 86%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:0 10px 24px -18px rgba(0,0,0,.45),0 1px 0 var(--edge)}
.aura[data-nav=top][data-stuck] .nav button{min-height:34px;padding:6px 15px}
@media(max-width:600px){.aura[data-nav=top][data-stuck] .top > :not(.nav){display:none}.aura[data-nav=top][data-stuck] .top{min-height:0;padding:6px 10px}}
.brand{display:flex;align-items:center;gap:10px;white-space:nowrap;font-weight:600;letter-spacing:-.025em;font-size:18px}
.brand-mark{width:27px;height:27px;border:1px solid var(--symbol);border-radius:50%;position:relative;transform:rotate(-33deg)}
.brand-mark::before{content:'';position:absolute;inset:6px -3px;border:1px solid var(--symbol);border-radius:50%;transform:rotate(-12deg)}
.brand-mark::after{content:'';position:absolute;left:19px;top:5px;width:8px;height:8px;border-radius:50%;background:var(--hot);border:2px solid var(--base)}
.nav{display:flex;gap:4px;padding:4px;border-radius:999px;background:var(--low);box-shadow:var(--sunken-sm)}.nav-ico{display:none}.nav-more{display:none}.aura:not([data-nav=bottom]) .nav .nav-more{display:none}.aura[data-nav=bottom]{padding-bottom:calc(112px + env(safe-area-inset-bottom,0px))}.aura[data-nav=bottom] .nav{position:fixed;z-index:30;left:max(10px,calc(50% - 290px));right:max(10px,calc(50% - 290px));bottom:calc(10px + env(safe-area-inset-bottom,0px));display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;padding:6px;border-radius:26px;background:color-mix(in srgb,var(--base) 90%,transparent);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:var(--raised),0 0 0 1px var(--edge);overflow:visible;-webkit-mask-image:none;mask-image:none;transition:border-radius .25s}.aura[data-nav=bottom] .nav button{display:grid;justify-items:center;align-content:center;gap:3px;min-width:0;min-height:54px;padding:7px 2px 6px;border-radius:19px;font-size:10px;line-height:1.1;white-space:nowrap}.aura[data-nav=bottom] .nav-txt{max-width:100%;overflow:hidden;text-overflow:ellipsis}.aura[data-nav=bottom] .nav-ico{display:block;line-height:0}.aura[data-nav=bottom] .nav-ico svg{width:21px;height:21px}.aura[data-nav=bottom] .nav [data-slot=more]{display:none}.aura[data-nav=bottom] .nav-more{display:grid}.aura[data-nav=bottom] .nav.open{grid-template-columns:repeat(4,minmax(0,1fr));row-gap:4px;border-radius:28px;padding:10px 6px 6px;max-height:calc((100vh - var(--header-height,0px)) / var(--aura-zoom,1) - 28px - env(safe-area-inset-bottom,0px));overflow-y:auto;overscroll-behavior:contain}.aura[data-nav=bottom] .nav.open [data-slot=more]:not([hidden]){display:grid}.aura[data-nav=bottom] .nav [aria-current=page]{background:var(--concave);box-shadow:var(--sunken-sm);border-color:transparent;color:var(--accent)}.aura[data-nav=bottom] .top{flex-wrap:nowrap;min-height:58px}.nav-scrim{position:fixed;inset:0;z-index:29;background:color-mix(in srgb,#10141a 22%,transparent);-webkit-tap-highlight-color:transparent;animation:rise .2s ease both}.nav-scrim[hidden]{display:none}
.nav button{padding:8px 17px;border-radius:999px;color:var(--muted);min-height:38px;border:1px solid transparent;transition:color .2s,background .2s,box-shadow .2s}
.nav button:hover{color:var(--ink)}
.nav [aria-current=page]{color:var(--ink);background:var(--convex);border-color:var(--edge);box-shadow:var(--raised-xs)}
.top-right{display:flex;align-items:center;gap:12px}
.connection{color:var(--muted);white-space:nowrap;font-size:12px}
.led{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--hot);margin-right:6px}
.connection[data-offline] .led{background:var(--symbol)}
.theme{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;color:var(--muted)}
.theme svg{width:17px;height:17px}
.quiet{border-radius:999px;padding:7px 13px;min-height:34px;font-size:12px;color:var(--ink);white-space:nowrap}
.quiet:hover,.theme:hover{color:var(--accent)}
.reset{color:var(--muted);padding:8px 12px;border-radius:999px}
.reset:hover{color:var(--ink)}

/* ---------- scena ---------- */
.stage{--signal:#a43e2c;--signal-glow:#f9bb952d;--orb-hue:30;--orb-tempo:6s;position:relative;isolation:isolate;display:grid;grid-template-columns:.87fr 1.13fr;min-height:379px;border-radius:33px;overflow:hidden;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift)}
.aura[data-theme=dark] .stage{--signal:#ffd0b8;--signal-glow:#f9bb9526}
.stage[data-kind=laundry]{--signal:#227a63;--signal-glow:#7acdb73d}
.stage[data-kind=energy]{--signal:#925915;--signal-glow:#e7aa5343}
.stage[data-kind=alert]{--signal:#b33c35;--signal-glow:#ee6a6040}
.aura[data-theme=dark] .stage[data-kind=laundry]{--signal:#b7efdc}
.aura[data-theme=dark] .stage[data-kind=energy]{--signal:#fadcaa}
.aura[data-theme=dark] .stage[data-kind=alert]{--signal:#ffb1a9}
.stage::before{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 75% 53%,var(--signal-glow),transparent 54%)}
.stage-copy{position:relative;z-index:2;padding:34px 0 68px 41px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-width:0}
.stage-copy.is-event{animation:rise .45s ease both}
.date{font-size:11px;color:var(--muted);letter-spacing:.12em;text-transform:uppercase;display:flex;align-items:center;gap:9px}
.date::before{content:'';width:21px;height:1px;background:var(--signal);box-shadow:0 0 12px var(--signal)}
.clock{font-size:clamp(65px,9.3vw,109px);font-weight:300;letter-spacing:-.09em;line-height:1.04;font-variant-numeric:tabular-nums;margin:5px 0 4px}
.stage-copy.is-event .clock{display:none}
.headline{font-size:clamp(27px,4vw,50px);font-weight:420;letter-spacing:-.06em;line-height:1.1;max-width:17ch;overflow-wrap:anywhere}
.stage-copy:not(.is-event) .headline{font-size:clamp(23px,3vw,33px);letter-spacing:-.04em}
.stage-copy.is-event .headline{margin-top:12px}
#summary{display:flex;flex-wrap:wrap;gap:7px;margin-top:13px;color:var(--muted);min-height:1.45em}
.state-chip{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:5px 9px;font-size:11px;color:var(--ink)}
.state-chip svg{width:13px;height:13px;color:var(--signal)}
.stage-foot{position:absolute;inset:auto 20px 0 41px;min-height:45px;display:flex;align-items:center;gap:10px;z-index:3;color:var(--muted);font-size:12px;border-top:1px solid color-mix(in srgb,var(--muted) 19%,transparent);pointer-events:none}
.stage-foot button{pointer-events:auto;margin-left:auto;min-height:31px;padding:5px 11px}
.weather{display:flex;align-items:center;gap:8px}
.weather svg{width:16px;height:16px;color:var(--signal)}
.weather:empty{display:none}
.orb-zone{position:relative;display:grid;place-items:center;min-height:377px;margin-right:10px;isolation:isolate}
.orbit{position:absolute;width:min(93%,424px);aspect-ratio:1;pointer-events:none;overflow:visible;color:var(--muted);opacity:.59;transform:rotate(-14deg);transition:transform .8s cubic-bezier(.2,.75,.2,1),opacity .55s}
.stage[data-awake=true] .orbit{transform:rotate(19deg) scale(1.07);opacity:.28}
.orbit .track{stroke-dasharray:3 5;opacity:.62}
.orbit .trace{stroke:var(--signal);stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .9s .15s}
.stage[data-awake=true] .trace{stroke-dashoffset:0}
.orbit .point{fill:var(--hot);stroke:none;transform-origin:180px 180px;animation:orbit 28s linear infinite;filter:drop-shadow(0 0 4px var(--hot))}
.orbit .point.secondary{animation-direction:reverse;animation-duration:45s}
.ring-calibration{transform-origin:180px 180px;animation:orbit 88s linear infinite}
.room-signal{fill:var(--muted);stroke:none;opacity:.55;transition:fill .5s,opacity .5s}
.room-signal.active{fill:var(--hot);opacity:1;filter:drop-shadow(0 0 3px var(--hot))}
.orbit-halo{position:absolute;width:min(93%,424px);aspect-ratio:1;border-radius:50%;pointer-events:none;z-index:-1;background:radial-gradient(ellipse,hsl(var(--orb-hue) 78% 63% / .3) 0,transparent 64%);animation:halo var(--orb-tempo) ease-in-out infinite;transition:background 1.2s}
.orb-contact{position:absolute;left:50%;top:74%;width:clamp(66px,12vw,145px);height:21px;transform:translateX(-50%);background:radial-gradient(closest-side,var(--drop),transparent);filter:blur(4px);animation:contact var(--orb-tempo) ease-in-out infinite;pointer-events:none;transition:opacity .4s}
.stage[data-awake=true] .orb-contact{opacity:0;animation:none}
.orb{--orb-x:0;--orb-y:0;--orb-size:1;position:relative;z-index:2;width:clamp(115px,18vw,207px);aspect-ratio:1;border-radius:50%;
  background:radial-gradient(ellipse at 32% 21%,#fffffff5,transparent 30%),radial-gradient(ellipse at 71% 78%,hsl(var(--orb-hue) 80% 72% / .5),transparent 40%),radial-gradient(circle at 35% 28%,hsl(var(--orb-hue) 47% 96%),hsl(var(--orb-hue) 23% 85%) 46%,hsl(var(--orb-hue) 22% 63%) 90%);
  box-shadow:inset -13px -16px 30px #4b566348,inset 8px 11px 20px #fff9,inset 0 0 0 1px #fff8,0 23px 34px -22px var(--drop);
  transform:translate(var(--orb-x),var(--orb-y)) scale(var(--orb-size));transition:transform .9s cubic-bezier(.19,1,.22,1),filter .5s,background 1.2s;animation:float var(--orb-tempo) ease-in-out infinite}
.aura[data-theme=dark] .orb{background:radial-gradient(ellipse at 34% 23%,#f7f8ffe8,transparent 28%),radial-gradient(ellipse at 73% 78%,hsl(var(--orb-hue) 75% 70% / .5),transparent 41%),radial-gradient(circle at 35% 29%,hsl(var(--orb-hue) 29% 83%),hsl(var(--orb-hue) 18% 49%) 54%,hsl(var(--orb-hue) 19% 28%) 88%);box-shadow:inset -13px -15px 30px #070c17a8,inset 9px 10px 15px #fff4,0 28px 38px -21px #000}
.orb::before,.orb::after{content:'';position:absolute;border-radius:50%;pointer-events:none;border:1px solid transparent}
.orb::before{inset:6% 10% 16% 6%;border-top-color:#fff9;border-left-color:#fff4;transform:rotate(-14deg)}
.orb::after{inset:8% 4% 2% 20%;border-bottom-color:#ffead777;border-right-color:#e8e5d850;transform:rotate(15deg)}
.orb:hover{--orb-size:1.05;filter:brightness(1.06)}
.stage[data-mood=alert] .orb{outline:1px solid var(--bad);outline-offset:12px}
.stage[data-mood=night] .orb{filter:brightness(.82) saturate(.7)}
.stage[data-awake=true] .orb{--orb-x:-83%;--orb-y:38%;--orb-size:.24;animation:glow 2s ease-in-out infinite;outline:1px solid var(--signal);outline-offset:12px}
.orb-caption{position:absolute;bottom:55px;left:0;right:0;text-align:center;color:var(--muted);font-size:11px;letter-spacing:.06em;pointer-events:none;transition:opacity .3s}
.stage[data-mood=alert] .orb-caption{color:var(--bad);font-weight:600}
.stage[data-awake=true] .orb-caption{opacity:0}
.scene{position:absolute;inset:7% 8% 12%;display:grid;place-items:center;color:var(--signal);z-index:1;pointer-events:none}
.scene svg{grid-area:1/1;width:min(100%,340px);height:auto;visibility:hidden;opacity:0;transform:scale(.78) translateX(12px);overflow:visible}
.scene :is(path,circle,rect,line,polyline){vector-effect:non-scaling-stroke}
.stage[data-kind=bell] .scene-bell,.stage[data-kind=laundry] .scene-laundry,.stage[data-kind=energy] .scene-energy,.stage[data-kind=alert] .scene-alert,.stage[data-kind=status] .scene-status{visibility:visible;animation:reveal .55s .14s cubic-bezier(.2,.7,.3,1) both}
.scene .beam{stroke-dasharray:1;stroke-dashoffset:1}
.stage[data-awake=true] .scene .beam{animation:ink .9s .32s ease-out both}
.stage[data-kind=bell] .bell-wave{transform-origin:170px 108px;animation:wave 2.4s .35s ease-out infinite}
.stage[data-kind=alert] .bell-wave{transform-origin:170px 108px;animation:wave 1.65s ease-out infinite}
.stage[data-kind=laundry] .drum{transform-origin:170px 110px;animation:orbit 6s .2s linear infinite}
.stage[data-kind=energy] .current{stroke-dasharray:5 7;animation:current 1.25s linear infinite}
.stage[data-kind=status] .status-dot{animation:glow 2.1s ease-in-out infinite}
.close-x{display:none;position:absolute;top:8px;right:8px;z-index:5;width:44px;height:44px;place-items:center;font-size:20px;line-height:1;color:var(--ink)}
.close-x::before{content:'';position:absolute;inset:6px;border-radius:50%;z-index:-1;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs)}
.close-x:active::before{box-shadow:var(--sunken-sm)}
.signal-progress{position:absolute;inset:auto 0 0;height:2px;background:var(--signal);z-index:4;transform-origin:left;opacity:.7;pointer-events:none}
.signal-progress.run{animation:shrink 12s linear both}

/* ---------- sceny HA ---------- */
.presets{display:flex;flex-wrap:wrap;gap:12px;margin-top:22px}
.preset{display:inline-flex;align-items:center;gap:9px;padding:11px 17px 11px 13px;border-radius:17px;font-weight:500;color:var(--ink);transition:box-shadow .25s,background .25s,color .25s}
.preset svg{width:18px;height:18px;color:var(--muted);transition:color .25s}
.preset[aria-pressed=true] svg{color:var(--accent)}

/* ---------- kafle ---------- */
.section{margin-top:26px}
#security{position:relative}
.sec-tools{position:absolute;top:13px;right:0;z-index:2}
#security .page-title{padding-right:130px}
.sec-edit{margin-bottom:16px}
.energy-key{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:start;padding:10px 0;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent)}
.energy-key:first-child{border-top:0}
.energy-key > svg{width:20px;height:20px;margin-top:2px;color:var(--symbol)}
.energy-key b{display:block;font-weight:500;font-size:14px;margin-bottom:4px}
.energy-key > div > small{color:var(--muted)}
.cost-sensors{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:0 12px}
.energy-cost-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px;align-items:end;margin:12px 0}
.energy-cost-form label{display:grid;gap:5px;min-width:0}
.energy-cost-form input{width:100%;box-sizing:border-box}
#energy-cost-settings{margin:14px 0}
#energy-cost-results .device-rows b{overflow-wrap:anywhere}
.energy-pick{display:flex;align-items:center;gap:8px;font-size:13px;padding:3px 0}
.energy-pick > span{flex:1 1 auto;min-width:0;overflow-wrap:anywhere}
.energy-pick small{display:block;color:var(--muted)}
.energy-pick .round{width:32px;height:32px;font-size:14px}
.energy-pick .round[aria-pressed=true]{color:var(--accent)}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px}
.section-head h2{font-weight:500;font-size:29px;letter-spacing:-.055em}
.overview,.rooms{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:17px;padding:3px 0 10px}
.tile{--tilt-x:0deg;--tilt-y:0deg;position:relative;isolation:isolate;overflow:hidden;text-align:left;min-width:0;border-radius:24px;padding:17px 19px 19px;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:10px;color:var(--ink);transition:transform .24s ease,box-shadow .24s ease,background .3s}
.overview .tile{min-height:206px}
.card[data-card]{cursor:pointer}
.tile::after{content:'';position:absolute;inset:0;z-index:-2;pointer-events:none;background:radial-gradient(ellipse at var(--light-x,20%) var(--light-y,8%),var(--glint),transparent 56%);opacity:0;transition:opacity .27s}
@media(hover:hover) and (pointer:fine){.tile:hover{transform:perspective(780px) translateY(-2px) rotateX(var(--tilt-x)) rotateY(var(--tilt-y))}.tile:hover::after{opacity:1}}
button.tile:active,.tile:has(> .room-hit:active){transform:scale(.982)}
.label{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:550;letter-spacing:.015em;position:relative;z-index:1;pointer-events:none;max-width:calc(100% - 34px)}
.label svg{width:29px;height:29px;padding:6px;border-radius:50%;color:var(--muted);transition:color .3s,box-shadow .3s}
.tile.active .label svg{color:var(--accent)}
.arrow{position:absolute;top:13px;right:13px;z-index:2;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;color:var(--symbol);transition:transform .25s,color .25s}
.arrow svg{width:13px;height:13px}
.tile:hover .arrow{transform:rotate(-25deg);color:var(--accent)}
.value{display:block;font-weight:450;font-size:clamp(24px,2.9vw,36px);letter-spacing:-.065em;line-height:1.05;font-variant-numeric:tabular-nums}
.tile small{display:block;color:var(--muted);font-size:11px;margin-top:5px}
.tile-art{position:absolute;right:0;bottom:0;width:134px;height:94px;color:var(--symbol);opacity:.48;z-index:-1;mask-image:linear-gradient(120deg,transparent 3%,#000 53%);transition:transform .45s,opacity .25s;pointer-events:none}
.tile:hover .tile-art{transform:translate(-3px,-3px) scale(1.06);opacity:.75}
.tile:hover .drawing{stroke-dasharray:1;animation:ink .7s ease both}
.tile.active .tile-art{color:var(--hot);opacity:.8}
.tile[data-card="bins"] .tile-art{width:112px;opacity:.38}
.tile[data-card="bins"].active .tile-art{opacity:.55}
.active-mark{fill:transparent;stroke:currentColor}.tile.active .active-mark{fill:var(--hot);stroke:none}
.card-body{position:relative;z-index:1;width:100%;display:flex;flex-direction:column;align-items:flex-start;gap:9px;flex:1;justify-content:flex-end}
.tags{display:flex;flex-wrap:wrap;gap:5px}
.tag{font-size:11px;padding:3px 9px;border-radius:999px;background:var(--wash);color:var(--accent)}
.mini{display:inline-flex;align-items:center;gap:6px;min-height:34px;padding:0 13px;border-radius:13px;font-size:12px;font-weight:500;color:var(--ink)}
.mini svg{width:14px;height:14px}
.climate-row{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%}
.dial{position:relative;width:118px;height:100px;flex:none}
.cost-reset{margin-top:12px;padding-top:10px;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent)}.cost-since{color:var(--accent)!important}
.cost-stat{display:grid;gap:6px;margin:6px 0}.cost-stat > span{font-size:13px;color:var(--muted)}.cost-stat .preset{padding:6px 10px;font-size:12px;min-height:34px}
.hvac-modes{margin-top:10px;gap:6px}.hvac-modes .preset{padding:6px 10px;font-size:12px;min-height:34px}.hvac-modes .preset:disabled[aria-pressed=true]{opacity:1}
.dial svg{width:100%;height:100%;overflow:visible}
.dial .trk{stroke:color-mix(in srgb,var(--muted) 24%,transparent)}
.dial .val{transition:stroke-dashoffset .6s cubic-bezier(.3,1.2,.5,1)}
.dial .knob{fill:var(--high);stroke:var(--hot);stroke-width:2;transform-box:view-box;transform-origin:59px 59px;transition:transform .5s cubic-bezier(.3,1.3,.5,1);filter:drop-shadow(0 2px 3px var(--drop))}
.dial .mid{position:absolute;inset:31px 0 auto;text-align:center;line-height:1.15}
.dial .mid b{display:block;font-size:26px;font-weight:420;letter-spacing:-.06em;font-variant-numeric:tabular-nums}
.dial .mid span{font-size:10.5px;color:var(--muted)}
.round{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;font-size:18px;line-height:1;color:var(--ink);flex:none}
.spark{width:100%;height:56px;overflow:visible}
.price-chart{padding:20px 22px 18px;display:block}.price-chart>*{width:100%;box-sizing:border-box}
.price-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.price-top .label{margin:0}
.price-days{display:flex;gap:4px}
.price-days .preset{padding:5px 12px;min-height:30px;font-size:13px}
.price-day-name{color:var(--muted);font-size:13px}
.price-now-label{margin-top:14px;font-size:13px;color:var(--muted)}
.price-now{font-size:clamp(30px,3.6vw,40px);font-weight:450;letter-spacing:-.04em;color:var(--hot);line-height:1.1}
.price-plot{position:relative;height:190px;margin-top:26px}
.price-cols{position:absolute;inset:0;display:flex}
.price-col{position:relative;flex:1;height:100%}
.price-bar{position:absolute;left:14%;right:14%;border-radius:7px;min-height:3px}
.price-bar.cheap{background:#8aab9b}.price-bar.normal{background:#d1ad8a}.price-bar.dear{background:#c98a84}
.price-col:hover .price-bar{filter:brightness(1.06)}
.price-base{position:absolute;left:0;right:0;border-top:1.5px solid var(--edge,rgba(128,128,128,.35))}
.price-now-line{position:absolute;top:-8px;bottom:0;border-left:2px dashed var(--ink);opacity:.75}
.price-now-tag{position:absolute;top:-30px;transform:translateX(-50%);font-size:15px;color:var(--ink);white-space:nowrap}
.price-axis{position:relative;height:20px;margin-top:10px;font-size:13px;color:var(--muted)}
.price-axis span{position:absolute;transform:translateX(-50%);white-space:nowrap}
.price-axis span:first-child{transform:none}.price-axis span:last-child{transform:translateX(-100%)}
.price-legend{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px;margin-top:14px;font-size:12px;color:var(--muted)}
.price-legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px;vertical-align:0}
.price-minmax{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:16px;padding-top:14px;border-top:1px solid var(--edge,rgba(128,128,128,.25))}
.price-minmax small{display:block;color:var(--muted);font-size:12px}.price-minmax b{display:block;font-size:22px;font-weight:600;margin-top:6px}.price-minmax span{color:var(--muted);font-size:12px}
.price-note{margin-top:10px;font-size:12px;color:var(--muted)}
@media (max-width:600px){.price-plot{height:150px}.price-axis{font-size:11px}.price-now-tag{font-size:13px}}
.spark .line{fill:none;stroke:var(--hot);stroke-width:1.6;vector-effect:non-scaling-stroke}
.price{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:500}
.price i{width:7px;height:7px;border-radius:50%;background:currentColor;box-shadow:0 0 8px currentColor}

/* ---------- pokoje ---------- */
.room{min-height:116px;padding:15px 16px}
.room > span:not(.arrow){position:relative;z-index:1;pointer-events:none}
.room .value{font-size:15px;letter-spacing:-.025em;font-weight:500}
.room .room-target{font-size:12px;font-weight:400;letter-spacing:0;color:var(--muted)}
@media(max-width:480px){.room .room-target{display:block;margin-top:2px}.room .room-target .sep{display:none}}
.room .tile-art{width:115px;height:85px;mask-image:linear-gradient(115deg,transparent 3%,#000 48%)}
.room .architect{opacity:.45}
.room-glow{fill:currentColor;stroke:none;opacity:0}
.room.active{background:radial-gradient(ellipse at 97% 100%,color-mix(in srgb,var(--tint) 55%,transparent),transparent 65%),var(--concave);border-color:transparent;box-shadow:var(--sunken),inset 0 0 0 1px color-mix(in srgb,var(--hot) 26%,transparent)}
.room.active .label svg{color:var(--accent)}
.room.active .room-glow{opacity:.85;animation:room-glow 5.5s ease-in-out infinite}
.room.active .value{color:var(--accent)}
.room-hit{position:absolute;inset:0;border-radius:inherit;z-index:0}
.room .label{max-width:calc(100% - 54px)}
.bulb{position:absolute;top:9px;right:9px;z-index:2;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;color:var(--muted);background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);transition:color .25s,box-shadow .25s,background .25s}
.bulb svg{width:19px;height:19px}
.bulb:hover{color:var(--accent)}
.bulb:active{box-shadow:var(--sunken-sm)}
.bulb[aria-pressed=true]{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm),0 0 16px -2px color-mix(in srgb,var(--hot) 55%,transparent)}
.tile small.warn{color:var(--warn);font-weight:500}
.room-hit:focus-visible{outline-offset:-4px}
.ignite::before{content:'';position:absolute;left:var(--cx,50%);top:var(--cy,50%);width:12px;height:12px;margin:-6px;border-radius:50%;background:var(--hot);opacity:.42;animation:ignite .8s ease-out forwards;pointer-events:none;z-index:-1}

/* ---------- podstrony ---------- */
.activity{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.activity button{display:flex;align-items:center;gap:9px;padding:9px 13px;border-radius:15px;min-height:46px}
.entry{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.activity time{color:var(--muted);font-size:11px;white-space:nowrap}
.inner{animation:rise .3s ease both}
.page-title{font-size:clamp(31px,5vw,51px);font-weight:400;letter-spacing:-.075em;line-height:1.05;margin:12px 0 10px}
.intro{color:var(--muted);margin-bottom:17px}
.room-banner{position:relative;isolation:isolate;overflow:hidden;border-radius:26px;background:var(--concave);box-shadow:var(--sunken);min-height:136px;padding:20px 200px 20px 24px;margin:12px 0 16px}
.room-banner .page-title{margin:6px 0 8px}
.room-banner p{color:var(--muted);font-size:13px}
.room-banner .tile-art{width:184px;height:136px;right:12px;opacity:.7;color:var(--aqua);mask-image:none}
.room-banner .drawing{stroke-dasharray:1;animation:ink .85s ease both}
.room-banner .room-glow,.room-banner .active-mark{display:none}
.filters{display:flex;align-items:center;flex-wrap:wrap;gap:10px;margin:16px 0}
.search{flex:1 0 220px;max-width:100%}
.result-count{color:var(--muted);font-size:12px;margin:0 0 12px}
.entity-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:13px}.cams{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:15px}.tile.cam{padding:0;aspect-ratio:16/9;min-height:0;justify-content:flex-end;cursor:pointer;font:inherit}.cam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0}.cam-off{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:8px;color:var(--muted);font-size:13px}.cam-off svg{width:26px;height:26px;opacity:.6}.cam-label{position:relative;z-index:1;width:100%;display:flex;align-items:center;gap:8px;padding:28px 16px 13px;color:#fff;font-weight:600;font-size:14px;background:linear-gradient(transparent,#000a)}.cam-label svg{width:16px;height:16px;flex:none}.cam-label small{margin-left:auto;font-weight:500;font-size:12px;color:#fff;opacity:.9}.cam[data-alert=true] .cam-label small{color:#ffb39b;opacity:1}.cam:not(:has(img)) .cam-label,.cam:not(:has(img)) .cam-label small{color:var(--ink);background:none}
.entity{min-height:72px;border-radius:18px;display:flex;align-items:center;min-width:0;overflow:hidden;transition:background .3s,box-shadow .3s}
.entity[data-on=true]{background:linear-gradient(90deg,var(--wash),transparent 60%),var(--convex)}
.entity-main{display:flex;align-items:center;gap:11px;text-align:left;padding:9px 11px;flex:1;min-width:0;min-height:70px}
.entity-main:focus-visible,.toggle:focus-visible{outline-offset:-3px}
.entity-icon{display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:11px;color:var(--muted)}
.entity-icon svg{width:17px;height:17px}
.entity[data-on=true] .entity-icon{color:var(--accent)}
.entity-text{min-width:0;flex:1}
.entity-name,.entity-state{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.entity-name{font-weight:550;font-size:13px}
.entity-state{color:var(--muted);font-size:12px;margin-top:3px}
.toggle{display:grid;place-items:center;width:41px;height:41px;margin-right:12px;flex:none;border-radius:50%;color:var(--muted)}
.toggle svg{width:17px;height:17px}
.more{margin-top:16px}
.empty{border:1px dashed color-mix(in srgb,var(--muted) 35%,transparent);border-radius:16px;padding:20px;color:var(--muted)}
.toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:20;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised);border-radius:14px;padding:11px 16px;width:max-content;max-width:90vw;animation:rise .3s ease both}
.demo-dialog{max-width:min(440px,calc(100vw - 30px));border:1px solid var(--edge);border-radius:22px;background:var(--convex);box-shadow:var(--raised);color:var(--ink);padding:20px}
.demo-dialog::backdrop{background:#16192470}
.flow-wrap{margin:0 0 14px;padding:10px 8px 4px;border-radius:24px;background:var(--concave);box-shadow:var(--sunken-sm)}
.flow-svg{display:block;width:100%;max-width:520px;height:auto;margin:0 auto;overflow:visible}
.flow-svg .ln{stroke:currentColor;stroke-opacity:.18;stroke-width:2.2;fill:none;stroke-linecap:round}
.flow-svg .ln.off{stroke-dasharray:2 6}
.flow-svg .nd{fill:var(--base);stroke:var(--edge);stroke-width:1.2}
.flow-svg .ic{fill:none;stroke:currentColor;stroke-width:1.45;stroke-linecap:round;stroke-linejoin:round}
.flow-svg .lb{font-size:12.5px;font-weight:500;fill:currentColor;text-anchor:middle}
.flow-svg .sub{font-size:10.5px;font-weight:400;fill:var(--muted);text-anchor:middle}
.aura-dialog{border:1px solid var(--edge);border-radius:22px;background:var(--convex);box-shadow:var(--raised);color:var(--ink);padding:20px;width:min(470px,calc(100vw / var(--aura-zoom,1) - 30px));max-height:calc(100vh / var(--aura-zoom,1) - 40px);overflow:auto;box-sizing:border-box}
.aura-dialog::backdrop{background:#16192470}
.aura-dialog h2{margin:0 0 3px;font-size:19px;font-weight:500}
.aura-dialog .ed-sub{color:var(--muted);font-size:12px;margin:0 0 6px;word-break:break-all}
.aura-dialog .note-line{margin:16px 0 8px}
.ed-input{width:100%;box-sizing:border-box;padding:10px 14px;border-radius:14px;border:1px solid var(--edge);background:var(--concave);box-shadow:var(--sunken-sm);color:var(--ink);font:inherit;font-size:13.5px}
.ed-need{margin:8px 0;font-size:12.5px;line-height:1.45;color:var(--ink)}
.pick{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:46px;padding:10px 14px 10px 16px;border-radius:17px;border:1px solid var(--edge);background:var(--convex);box-shadow:var(--raised-xs);color:var(--ink);font-weight:500;text-align:left;transition:box-shadow .25s,background .25s}
.pick:active{box-shadow:var(--sunken-sm)}
.pick span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lock-btns{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.pick svg{width:16px;height:16px;flex:none;color:var(--accent)}
.pick.need{outline:2px solid var(--accent);outline-offset:1px}
.pick-dialog{border:1px solid var(--edge);border-radius:26px;background:var(--convex);box-shadow:var(--raised);color:var(--ink);padding:0;width:min(370px,calc(100vw / var(--aura-zoom,1) - 30px));max-height:calc(100vh / var(--aura-zoom,1) - 40px);overflow:hidden;box-sizing:border-box}
.pick-dialog[open]{display:flex;flex-direction:column;animation:rise .25s ease both}
.pick-dialog::backdrop{background:#16192470}
.pick-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 18px 12px 22px}
.pick-head h2{font-size:19px;font-weight:500;letter-spacing:-.02em;margin:0}
.pick-head .round{width:40px;height:40px}
.pick-list{display:grid;gap:9px;padding:4px 18px 20px;overflow-y:auto;overscroll-behavior:contain}
.pick-note{margin:-8px 22px 18px!important}
.pick-opt{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;padding:11px 16px;border-radius:17px;border:1px solid var(--edge);background:var(--convex);box-shadow:var(--raised-xs);color:var(--ink);font-weight:500;text-align:left;overflow-wrap:anywhere;transition:box-shadow .2s,background .2s,color .2s}
.pick-opt:active{box-shadow:var(--sunken-sm)}
.pick-opt svg{width:18px;height:18px;flex:none;visibility:hidden}
.pick-opt[aria-pressed=true]{background:var(--concave);border-color:transparent;color:var(--accent);box-shadow:var(--sunken-sm),inset 0 0 0 1px color-mix(in srgb,var(--hot) 32%,transparent)}
.pick-opt[aria-pressed=true] svg{visibility:visible}
.media-chip{min-height:28px;cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.media-chip-state{display:grid;place-items:center;margin-left:1px}
.media-chip-state svg{width:11px;height:11px}
.media-chip[data-playing=true]{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm),0 0 0 1px color-mix(in srgb,var(--hot) 45%,transparent)}
.media-chip[data-playing=true] svg{color:var(--accent)}
.media-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.media-card{display:grid;gap:10px;min-width:0;padding:14px 14px 12px;border-radius:22px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm)}
.media-card[data-playing=true]{background:linear-gradient(90deg,var(--wash),transparent 70%),var(--convex)}
.media-card[data-playing=true] .entity-icon{color:var(--accent)}
.media-head{display:flex;align-items:flex-start;gap:10px;min-width:0}
.media-text{flex:1;min-width:0;display:grid;justify-items:start}
.media-text .entity-state{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.media-kind{margin-top:4px;padding:3px 9px;border-radius:999px;font-size:11px;color:var(--muted);background:var(--concave);box-shadow:var(--sunken-sm)}
.media-kind b{font-weight:500;color:var(--ink)}
.media-pin{flex:none}
.media-pin[aria-pressed=true]{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm)}
.media-ctl{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.media-ctl .round{width:38px;height:38px}
.media-ctl .round svg{width:16px;height:16px}
.media-gap{flex:1}
.media-vol{min-width:38px;text-align:center;font-size:12px;color:var(--muted);font-variant-numeric:tabular-nums}
.media-hidden{display:grid;gap:8px}
.media-hidden-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:16px;background:var(--concave);box-shadow:var(--sunken-sm);color:var(--muted);font-size:13px}
.media-hidden-row svg{width:16px;height:16px;flex:none}
.media-hidden-row span{flex:1;min-width:0}
.media-hidden-row b{color:var(--ink);font-weight:500}
.ring-strip{position:relative;z-index:1;align-self:flex-end;display:flex;max-width:100%;border-radius:999px;background:var(--concave);box-shadow:var(--sunken-sm)}
.ring-strip button{flex:0 1 auto;width:44px;min-width:0;height:44px;border-radius:999px;display:grid;place-items:center;color:var(--muted)}
.room.has-ring .tile-art{bottom:62px;opacity:.28}
.ring-strip svg{width:18px;height:18px}
.ring-strip button[data-on=true]{color:var(--accent)}
[data-ring]{user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
[data-ring].holding{animation:ring-hold .42s ease-in both}
@keyframes ring-hold{to{transform:scale(.86);color:var(--accent);box-shadow:var(--sunken-sm),0 0 0 4px color-mix(in srgb,var(--hot) 45%,transparent)}}
.ring-dialog{position:fixed;inset:0;box-sizing:border-box;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;overflow:hidden;background:transparent;color:var(--ink);overscroll-behavior:contain;touch-action:none;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}
.ring-dialog::backdrop{background:transparent}
.ring-dialog[open]{background:color-mix(in srgb,var(--base) 84%,transparent);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);animation:ring-veil .18s ease both}
@keyframes ring-veil{from{background:transparent}}
.ring-hub{position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;padding:0 8px;border-radius:50%;display:grid;justify-items:center;align-content:center;gap:2px;text-align:center;background:var(--concave);box-shadow:var(--sunken)}
.ring-hub small{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:11px;line-height:1.2;color:var(--muted)}
.ring-hub strong{font-size:13.5px;font-weight:500;line-height:1.15;color:var(--accent);font-variant-numeric:tabular-nums}
.ring-hub svg{width:15px;height:15px;color:var(--muted)}
.ring-item{position:absolute;width:86px;height:94px;margin:-47px 0 0 -43px;display:grid;justify-items:center;align-content:start;gap:5px;border-radius:18px;text-align:center;animation:ring-out .26s cubic-bezier(.2,.8,.3,1) both;animation-delay:calc(var(--i)*18ms)}
@keyframes ring-out{from{opacity:0;transform:translate(var(--fx),var(--fy)) scale(.4)}}
.ring-face{width:58px;height:58px;border-radius:50%;display:grid;place-items:center;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);font-size:15px;font-weight:500;font-variant-numeric:tabular-nums}
.ring-face svg{width:22px;height:22px}
.ring-cap{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;max-width:100%;overflow:hidden;overflow-wrap:anywhere;font-size:12px;line-height:1.25;font-weight:500}
.ring-item:active .ring-face{box-shadow:var(--sunken-sm)}
.ring-item[aria-pressed=true] .ring-face{color:var(--accent);background:var(--concave);border-color:transparent;box-shadow:var(--sunken-sm),0 0 16px -2px color-mix(in srgb,var(--hot) 60%,transparent),inset 0 0 0 1px color-mix(in srgb,var(--hot) 32%,transparent)}
.ring-item[aria-pressed=true] .ring-cap{color:var(--accent)}
.ed-input.need{outline:2px solid var(--accent);outline-offset:1px}
.ed-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
.aura[data-edit] #room-body .entity,.aura[data-edit] #room-body .tile{outline:1.5px dashed color-mix(in srgb,var(--accent) 70%,transparent);outline-offset:3px}
.edit-tools{margin:0 0 16px}
.edit-tools .mini span,.aura-dialog .preset span{min-width:0;text-align:left}
.edit-tools .mini small,.aura-dialog .preset small{display:block;font-size:11px;font-weight:400;color:var(--muted);overflow-wrap:anywhere}
.edit-hint{font-size:12.5px;color:var(--muted);margin:0 0 10px}
.dev-tools{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin:4px 0 12px;width:100%}
.dev-list{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;width:100%}
.dev-row{display:grid;gap:2px;text-align:left;width:100%;padding:9px 13px;border-radius:14px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);color:var(--ink);cursor:pointer}
.dev-row b{font-weight:500}
.dev-row small{color:var(--muted);font-size:11px;word-break:break-all}
.badge{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;font-size:10px;font-weight:500;background:var(--concave);color:var(--accent);vertical-align:1px}
.demo-dialog p{color:var(--muted);margin:8px 0 17px}

/* ---------- v7: widok pokoju i zakładki ---------- */
.room .note{display:block;color:var(--muted);font-size:11px;margin-top:5px;max-width:24ch}
.room-banner .chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.room-banner .back{margin-bottom:6px}
.room-banner .room-edit{position:absolute;top:16px;right:16px;z-index:2}
.room-banner:has(.room-edit) .page-title{padding-right:8px}
.block{margin-top:22px}
.block-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
.block-head h2{display:flex;align-items:center;gap:9px;font-weight:500;font-size:21px;letter-spacing:-.04em}
.block-head h2 svg{width:20px;height:20px;color:var(--accent)}
.block-head .count{color:var(--muted);font-size:12px;font-weight:400;letter-spacing:0}
.entity-extra{display:flex;align-items:center;gap:6px;margin-right:12px;flex:none}
.entity-extra .round{width:34px;height:34px;font-size:13px}
.entity-extra .round svg{width:14px;height:14px}
.entity.has-dim{flex-wrap:wrap}
.dim{flex:1 0 calc(100% - 28px);min-width:0;box-sizing:border-box;margin:0 14px 12px;accent-color:var(--hot);height:22px}
.entity[data-warn=true]{background:linear-gradient(90deg,color-mix(in srgb,var(--bad) 16%,transparent),transparent 60%),var(--convex)}
.entity[data-warn=true] .entity-state{color:var(--bad);font-weight:500}
.entity[data-warn=true] .entity-icon{color:var(--bad)}
.entity[data-off=true] .entity-state{color:var(--muted);font-style:italic}
.entity[data-off=true] .entity-icon{color:var(--symbol);opacity:.7}
.note-line{color:var(--muted);font-size:11px;margin-top:8px;max-width:40ch}
.energy-hint{max-width:60ch;margin:0 0 12px;font-size:12.5px}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}
.cards.blind-cards{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}
.blind .label > span{display:flex;flex-direction:column;min-width:0}.blind .label small{font-size:11px;color:var(--muted);font-weight:400}
.cards .tile{min-height:180px;justify-content:flex-start}
.cards .card-body{justify-content:flex-start}
.device-rows{display:grid;gap:5px;width:100%;position:relative;z-index:1;margin-top:4px}
.device-rows div{display:flex;justify-content:space-between;gap:10px;font-size:12px;border-bottom:1px solid color-mix(in srgb,var(--muted) 14%,transparent);padding-bottom:4px}
.device-rows span{color:var(--muted)}
.device-rows b{font-weight:500;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:60%}
.device-actions{display:flex;flex-wrap:wrap;gap:7px;position:relative;z-index:1}
.mini[aria-pressed=true]{background:var(--concave);color:var(--accent);box-shadow:var(--sunken-sm)}
.room-strip{position:sticky;bottom:12px;z-index:5;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin-top:28px;padding:6px;border-radius:999px;background:color-mix(in srgb,var(--base) 86%,transparent);backdrop-filter:blur(10px);box-shadow:var(--raised-sm);border:1px solid var(--edge)}
.room-strip::-webkit-scrollbar{display:none}
.room-strip button{flex:none;display:inline-flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;color:var(--muted);border:1px solid transparent;font-size:13px}
.room-strip button svg{width:15px;height:15px}
.room-strip [aria-current=page]{color:var(--ink);background:var(--convex);border-color:var(--edge);box-shadow:var(--raised-xs)}
.room-strip button[data-on=true] svg{color:var(--accent)}
.sec-hero{margin:12px 0 18px}
.sec-scene{--security-color:var(--good)}
.sec-scene[data-state=warn]{--security-color:var(--warn)}
.sec-scene[data-state=bad]{--security-color:var(--bad)}
.sec-scene .security-glow{stroke:none;opacity:.72}
.aura[data-theme=dark] .sec-scene .security-glow{opacity:.48}
.sec-scene .camera-mount{fill:var(--high)}
.sec-scene .entry-lamp{fill:var(--wash);stroke:var(--symbol)}
.sec-hero .sec-big{font-size:clamp(34px,4.6vw,56px);font-weight:300;letter-spacing:-.06em;line-height:1.05}
.sec-hero[data-bad=true] .sec-big{color:var(--bad)}.sec-hero[data-warn=true] .sec-big{color:var(--warn)}
.sec-hero .note-line{margin:2px 0 0;max-width:34ch}
.sec-hero .state-chip{cursor:pointer;border:0;font:inherit;font-size:12px}
.sec-hero .state-chip.hot{color:var(--warn)}
.sec-scene [data-jump]{cursor:pointer}
.sec-scene .sw .glass{fill:transparent;transition:fill .5s}
.sec-scene .sw.open .glass{fill:color-mix(in srgb,var(--warn) 55%,transparent);stroke:var(--warn)}
.sec-scene .sw.open .sash{stroke:var(--warn)}
.sec-scene .sw.off{opacity:.4}
.sec-scene .sdoor.locked .pad{stroke:var(--good)}
.sec-scene .sdoor.unlocked .leaf,.sec-scene .sdoor.unlocked .pad{stroke:var(--warn)}
.sec-scene .sdoor.open .leaf{fill:color-mix(in srgb,var(--warn) 35%,transparent);stroke:var(--warn)}.sec-scene .sdoor.open .ajar{stroke:var(--warn)}
.sec-scene .sdoor.off,.sec-scene .sgarage.off{opacity:.4}
.sec-scene .sgarage.open .gate,.sec-scene .sgarage.open .gap{stroke:var(--warn)}.sec-scene .sgarage.open .gap{fill:color-mix(in srgb,var(--warn) 18%,transparent)}
.sec-scene .sperson{stroke:var(--accent)}
.sec-scene .scam .dot{fill:var(--muted);stroke:none}.sec-scene .scam.rec .dot{fill:var(--bad);animation:twinkle 1.2s ease-in-out infinite}
.sec-scene .sshield .disc{fill:color-mix(in srgb,var(--high) 58%,transparent);stroke:var(--security-color)}
.sec-scene .sshield path{stroke:var(--security-color);stroke-width:1.4}
.sec-scene .pulse{stroke:var(--bad);transform-box:fill-box;transform-origin:center;animation:sec-pulse 2s ease-out infinite}.sec-scene .pulse.late{animation-delay:1s}
@keyframes sec-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(2.6);opacity:0}}
.sec-scene .sc-more{fill:var(--muted);stroke:none;font-size:14px}
.sec-hero[data-size=small]{min-height:0;grid-template-columns:1fr 280px}
.sec-hero[data-size=small] .wx-copy{padding:16px 0 16px 22px}
.sec-hero[data-size=small] .sec-big{font-size:28px}
.sec-hero[data-size=small] .chips{margin-top:6px}
.sec-hero[data-size=small] .sec-scene{max-height:150px}
.status-banner{display:flex;align-items:center;gap:14px;border-radius:22px;padding:18px 20px;background:var(--concave);box-shadow:var(--sunken-sm);margin:6px 0 4px}
.status-banner svg{width:30px;height:30px;color:var(--good);flex:none}
.status-banner[data-bad=true] svg{color:var(--bad)}.status-banner[data-warn=true] svg{color:var(--warn)}
.status-banner b{display:block;font-size:18px;font-weight:500;letter-spacing:-.03em}
.status-banner span{color:var(--muted);font-size:12px}
.modes{display:flex;flex-wrap:wrap;gap:10px}
.modes .preset small{display:block;color:var(--muted);font-size:11px;font-weight:400}
.big-value{font-size:clamp(28px,3.4vw,40px);font-weight:420;letter-spacing:-.06em;line-height:1.05}

/* ---------- górny pasek: przy wielu zakładkach przewija się, przycisk motywu zawsze widoczny ---------- */
.top{min-width:0}
.brand,.top-right{flex:none}
.nav{flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none;scroll-behavior:smooth;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%)}
.nav::-webkit-scrollbar{display:none}
.nav button{flex:none;white-space:nowrap}
/* komputer: strzałki przy przewijanym pasku (myszka nie ma poziomego przewijania); telefon przewija palcem jak dotąd */
.nav-arrow{display:none;flex:none;width:30px;height:30px;border-radius:50%;color:var(--muted);background:var(--convex);box-shadow:var(--raised-xs);font-size:15px;line-height:1;align-self:center}
.nav-arrow:hover{color:var(--ink)}
@media (hover:hover) and (pointer:fine){.aura:not([data-nav=bottom]):not([data-nav=side]) .top[data-scroll-left] .nav-arrow.left,.aura:not([data-nav=bottom]):not([data-nav=side]) .top[data-scroll-right] .nav-arrow.right{display:grid;place-items:center}}
@media(max-width:1180px){.connection{display:none}.nav button{padding:8px 12px}.top{gap:12px}}

/* ---------- zakładka Pogoda: rysowana scena ---------- */
.weather-hero{position:relative;isolation:isolate;overflow:hidden;border-radius:33px;min-height:300px;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift);display:grid;grid-template-columns:minmax(230px,.75fr) 1.7fr;align-items:center}
.weather-hero[data-night=true]{background:radial-gradient(ellipse at 70% 0%,color-mix(in srgb,#5d6ea8 34%,transparent),transparent 70%),linear-gradient(180deg,color-mix(in srgb,#3b4a7a 14%,transparent),transparent 75%),var(--concave)}
.wx-copy{position:relative;z-index:2;padding:30px 0 30px 38px;display:flex;flex-direction:column;align-items:flex-start;gap:4px}
.wx-temp{font-size:clamp(64px,8.5vw,104px);font-weight:300;letter-spacing:-.08em;line-height:1;font-variant-numeric:tabular-nums}
.wx-cond{font-size:clamp(20px,2.4vw,27px);letter-spacing:-.04em}
.wx-copy .chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}
.wx-scene{width:100%;height:auto;display:block;color:var(--symbol);overflow:visible;margin-right:10px}
.wx-scene .ground{stroke:currentColor;opacity:.75}
.wx-scene .far{opacity:.35}
/* Each illustrated tab places its colour and highlight around its own subject. */
:is(.illustrated-hero,.sec-hero){margin:12px 0 18px;--scene-accent:var(--accent);--scene-light:#ed986c;--scene-sky:#acb8cf;--scene-sky-opacity:38%;background:radial-gradient(ellipse at 83% 3%,color-mix(in srgb,var(--scene-sky) var(--scene-sky-opacity),transparent),transparent 73%),var(--concave)}
.illustrated-hero:is([data-scene=climate],[data-scene=covers],[data-scene=bins],[data-scene=settings]){--scene-accent:var(--aqua);--scene-light:var(--aqua)}
.illustrated-hero[data-scene=climate]{--scene-sky:#9ebec6}
:is(.illustrated-hero[data-scene=security],.sec-hero){--scene-sky:#9cb5bc}
.illustrated-hero:is([data-scene=heating],[data-scene=calendar]){--scene-sky:#d1b9b1}
.illustrated-hero[data-scene=bins]{--scene-sky:#adc8bd}
.aura[data-theme=dark] :is(.illustrated-hero,.sec-hero){--scene-sky:#597192;--scene-sky-opacity:26%}
:is(.illustrated-hero,.sec-hero) .wx-copy{min-width:0;padding-right:18px}
.page-scene .page-scene-value{font-size:clamp(34px,5.2vw,62px);font-weight:300;line-height:1.06;letter-spacing:-.065em;overflow-wrap:anywhere}
.page-scene .note-line{margin:2px 0 0;overflow-wrap:anywhere}
.page-scene .state-chip{font-size:12px}
:is(.illustrated-hero,.sec-hero) .illustration{overflow:hidden;width:100%;max-height:320px;align-self:end;margin:0}
.illustration .scene-cloud{fill:var(--high);stroke-width:1;filter:drop-shadow(1px 3px 2px #27314429)}
.aura[data-theme=dark] .illustration .scene-cloud{fill:color-mix(in srgb,var(--high) 74%,var(--symbol))}
.illustration .surface{fill:color-mix(in srgb,var(--high) 52%,transparent)}
.illustration .focus-line{stroke:color-mix(in srgb,currentColor 85%,var(--ink));stroke-width:1.55}
.illustration .grid-line{opacity:.55}
.illustration .plane{fill:color-mix(in srgb,var(--symbol) 10%,transparent)}
.illustration .glow{opacity:.28;stroke:none}
.illustrated-hero:has([data-active=true],[data-electric=true],[data-gas=true]) .glow{opacity:1}
.aura[data-theme=dark] .illustrated-hero:has([data-active=true],[data-electric=true],[data-gas=true]) .glow{opacity:.7}
.illustration .tint{fill:currentColor;fill-opacity:.065}
.illustrated-hero:has([data-active=true]) .tint,.illustrated-hero[data-scene=settings] .tint{color:var(--scene-accent);fill-opacity:.20}
.page-scene.compact{min-height:146px;grid-template-columns:minmax(220px,1fr) 1fr}
.page-scene.compact .illustration{max-height:176px}
.page-scene.compact .page-scene-value{font-size:clamp(32px,4.4vw,49px)}
@media(max-width:950px){:is(.illustrated-hero,.sec-hero){min-height:0}:is(.illustrated-hero,.sec-hero) .wx-copy{padding:24px 24px 0}.page-scene.compact{grid-template-columns:minmax(0,1fr) minmax(112px,40%)}.page-scene.compact .wx-copy{padding:18px 0 18px 20px}}
.energy-hero .energy-main{font-weight:300;font-size:clamp(34px,4.6vw,56px);letter-spacing:-.06em;line-height:1.08;overflow-wrap:anywhere}
.energy-hero .energy-main small{font-size:.57em;font-weight:400;letter-spacing:-.045em;white-space:nowrap}
.energy-hero .note-line{margin:2px 0 0}
.energy-hero .state-chip{font-size:12px}
.energy-scene .meter{fill:var(--high)}
.energy-scene .utility{opacity:.55}
.energy-hero:has([data-electric=true]) .electric{opacity:1;color:var(--accent)}
.energy-hero:has([data-gas=true]) .gas{opacity:1;color:var(--aqua)}
.energy-scene .caption{fill:var(--muted);stroke:none;font-size:12px;text-anchor:middle}
.energy-scene .pulse{display:none;stroke:var(--hot);stroke-width:2.2;stroke-dasharray:5 155;animation:energy-house-flow 2.9s linear infinite}
.energy-hero:has([data-flow=true]) .pulse{display:inline}
.aura[data-still] .energy-scene .pulse{display:none}
@keyframes energy-house-flow{to{stroke-dashoffset:-160}}
@media(prefers-reduced-motion:reduce){.energy-scene .pulse{display:none!important}}
.wx-scene .sun-core{fill:#f6c27a;stroke:#dc9550}
.wx-scene .rays{stroke:#dc9550;transform-box:fill-box;transform-origin:center;animation:orbit 50s linear infinite}
.wx-scene .halo{transform-box:fill-box;transform-origin:center;animation:halo 6s ease-in-out infinite}
.wx-scene .moon{fill:#ece6d3;stroke:var(--symbol)}
.wx-scene .star{fill:var(--ink);stroke:none;animation:twinkle 3.2s ease-in-out infinite;animation-delay:var(--dl,0s)}
.wx-scene .cloud{fill:var(--high);stroke:currentColor;stroke-width:1.2;animation:drift var(--dur,24s) ease-in-out infinite alternate}
.wx-scene .cloud.dark{fill:color-mix(in srgb,var(--low) 72%,var(--symbol))}
.wx-scene .drop{stroke:var(--aqua);stroke-width:1.5;stroke-linecap:round;opacity:0;animation:fall var(--t,.9s) linear infinite;animation-delay:var(--dl,0s)}
.wx-scene .flake{fill:var(--high);stroke:var(--symbol);stroke-width:.7;opacity:0;animation:snowfall var(--t,6s) linear infinite;animation-delay:var(--dl,0s)}
.wx-scene .fogline{stroke:currentColor;opacity:.55;animation:drift var(--dur,10s) ease-in-out infinite alternate}
.wx-scene .gust{stroke:currentColor;stroke-dasharray:1;stroke-dashoffset:1;animation:gust 3.4s ease-in-out infinite;animation-delay:var(--dl,0s)}
.wx-scene .bolt{fill:#f7d36b;stroke:#c99430;opacity:0;animation:bolt 5.5s infinite}
.wx-scene .flash{fill:#fff;stroke:none;opacity:0;animation:flash 5.5s infinite}
.wx-scene .window{fill:transparent;transition:fill .6s}
.weather-hero[data-night=true] .wx-scene .window{fill:var(--hot);filter:drop-shadow(0 0 6px var(--hot))}
.wx-scene .smoke{stroke:currentColor;stroke-dasharray:1;animation:smoke 4.5s ease-in-out infinite}
.wx-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}
.wx-stats .tile{min-height:150px;justify-content:flex-start}
.wx-stats .card-body{justify-content:flex-start}
.wx-stats .device-rows b{white-space:normal;overflow-wrap:anywhere;text-overflow:clip}
.compass{width:52px;height:52px;position:absolute;right:16px;top:44px;color:var(--symbol)}
.compass .needle{fill:var(--hot);stroke:none;transform-origin:26px 26px;transition:transform .8s cubic-bezier(.3,1.3,.5,1)}
.hours{overflow-x:auto;padding:2px 3px 14px;scrollbar-width:thin}
.hours-track{position:relative}
.temp-curve{display:block;height:64px;overflow:visible}
.temp-curve .line{fill:none;stroke:var(--hot);stroke-width:1.8;stroke-linecap:round}
.temp-curve circle{fill:var(--base);stroke:var(--hot);stroke-width:1.5}
.hour-row{display:flex;gap:10px}
.hour{flex:none;width:74px;border-radius:20px;padding:11px 6px 12px;display:flex;flex-direction:column;align-items:center;gap:5px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.hour time{font-size:11px;color:var(--muted)}
.hour svg{width:22px;height:22px;color:var(--accent)}
.hour b{font-weight:500;font-size:16px;letter-spacing:-.03em}
.hour small{font-size:10px;color:var(--aqua);min-height:1.2em}
.hour.now{background:var(--concave);box-shadow:var(--sunken-sm);border-color:transparent}
.days{display:grid;gap:10px}
.day{display:grid;grid-template-columns:minmax(80px,1fr) 30px minmax(110px,1.4fr) 58px 40px minmax(110px,2.2fr) 40px;align-items:center;gap:12px;border-radius:18px;padding:10px 16px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.day > b{font-weight:550}
.day svg{width:22px;height:22px;color:var(--accent)}
.day .muted{color:var(--muted);font-size:12px}
.day .rain{color:var(--aqua);font-size:12px}
.day .lo{color:var(--muted);text-align:right}
.range{height:6px;border-radius:6px;background:color-mix(in srgb,var(--muted) 18%,transparent);position:relative}
.range i{position:absolute;top:0;bottom:0;border-radius:6px;background:linear-gradient(90deg,#7aa7e0,#e9a56b,#e9643f)}
@keyframes drift{to{transform:translateX(var(--dx,40px))}}
@keyframes fall{0%{transform:translate(0,-26px);opacity:0}12%{opacity:1}100%{transform:translate(-16px,150px);opacity:0}}
@keyframes snowfall{0%{transform:translate(0,-20px);opacity:0}10%{opacity:1}50%{transform:translate(13px,68px)}100%{transform:translate(-7px,150px);opacity:0}}
@keyframes gust{0%{stroke-dashoffset:1}55%{stroke-dashoffset:0}100%{stroke-dashoffset:-1}}
@keyframes bolt{0%,86%,100%{opacity:0}88%,93%{opacity:1}90%{opacity:.25}}
@keyframes flash{0%,86%,100%{opacity:0}88%{opacity:.3}93%{opacity:.12}}
@keyframes twinkle{50%{opacity:.2}}
@keyframes smoke{0%{stroke-dashoffset:1;opacity:.65;transform:translateY(0)}100%{stroke-dashoffset:0;opacity:0;transform:translateY(-16px)}}
@media(max-width:950px){.sec-hero[data-size=small]{grid-template-columns:1fr 150px}.sec-hero[data-size=small] .sec-scene{max-height:110px}.sec-hero[data-size=small] .note-line{display:none}.weather-hero{grid-template-columns:1fr}.wx-copy{padding:24px 24px 0}.wx-stats{grid-template-columns:repeat(2,minmax(0,1fr))}.day{grid-template-columns:minmax(70px,1fr) 26px 50px 36px minmax(80px,2fr) 36px}.day .label-col{display:none}}
/* telefon (do 480 px): węższe kolumny prognozy dni, żeby wiersz mieścił się w ekranie */
@media(max-width:480px){.day{grid-template-columns:minmax(52px,1fr) 22px 40px 30px minmax(44px,1.6fr) 30px;gap:8px;padding:10px 12px}.day .rain,.day .muted{font-size:11px}.day svg{width:19px;height:19px}}

/* ---------- zakładka Piłka nożna ---------- */
.fb-hero .f1-copy{gap:14px;padding-top:24px}
.f1-hero.fb-hero{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
.fb-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
.fb-grid > .wide{grid-column:1 / -1}
.fb-hero-label{font-size:14px}
.fb-hero .fb-title{display:none}
.fb-vs{display:grid;grid-template-columns:1fr auto 1fr;align-items:start;gap:16px;width:100%;max-width:440px}
.fb-vs.one{grid-template-columns:auto;justify-items:start}
.fb-team{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:15px;text-align:center;min-width:0;overflow-wrap:break-word;hyphens:auto}
.fb-mid{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px;align-self:center}.fb-mid small{color:var(--muted);font-size:13px}
.fb-big{font-size:clamp(32px,4.6vw,48px);font-weight:500;letter-spacing:-.05em;font-variant-numeric:tabular-nums;white-space:nowrap}
.fb-cd{margin-top:0}.fb-cd b{font-weight:550}
.fb-shield{flex:none;color:var(--hot);fill:none;stroke:currentColor;stroke-width:1.5;stroke-linejoin:round;filter:drop-shadow(0 0 7px color-mix(in srgb,var(--hot) 38%,transparent))}
.fb-shield .in{stroke-width:.9;opacity:.55}
.fb-shield text{font:650 10.5px 'Inter Tight',sans-serif;fill:currentColor;stroke:none;letter-spacing:.03em}
.fb-logo{object-fit:contain;flex:none}
.fb-scene{width:100%;height:auto;display:block;color:color-mix(in srgb,var(--hot) 78%,var(--symbol));overflow:visible;filter:drop-shadow(0 0 6px color-mix(in srgb,var(--hot) 22%,transparent))}
.fb-scene .beam{stroke:none;fill:url(#fb-beam);opacity:.55}
.fb-scene .lamp{stroke:var(--hot);filter:drop-shadow(0 0 5px var(--hot))}
.fb-scene .pitch{stroke:var(--hot);opacity:.95}
.fb-scene .glow{stroke:none;opacity:1}
.fb-scene .tree{opacity:.75}
.fb-scene.live .beam,.fb-scene.live .glow{animation:fb-pulse 2.4s ease-in-out infinite}
@keyframes fb-pulse{50%{opacity:.6}}
.fb-card .label{width:100%;max-width:none}.fb-card .fb-meta{margin-left:auto;font-weight:400;color:var(--muted);font-size:13px}
.fb-card .card-body{width:100%}
.fb-pair{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:start;gap:8px;width:100%}.fb-pair-mid{align-self:center}.fb-pair .fb-team{font-size:14px}
.fb-pair-mid{font-size:clamp(24px,3vw,32px);font-weight:500;letter-spacing:-.04em;white-space:nowrap}
.fb-form{display:flex;gap:8px;width:100%}.fb-form div{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;border-radius:14px;padding:10px 0;background:var(--concave);box-shadow:var(--sunken-sm)}
.fb-form b{font-size:15px;font-weight:600}.fb-form small{font-size:12px;color:var(--muted)}
.fb-form .w{background:linear-gradient(160deg,color-mix(in srgb,var(--good) 20%,transparent),transparent 85%),var(--concave)}.fb-form .w b{color:var(--good)}
.fb-form .l{background:linear-gradient(160deg,color-mix(in srgb,var(--bad) 18%,transparent),transparent 85%),var(--concave)}.fb-form .l b{color:var(--hot)}
.fb-form .d b{color:var(--muted)}
.fb-table{display:grid;width:100%}
.fb-row{display:grid;grid-template-columns:20px 28px minmax(0,1fr) minmax(50px,1.4fr) 28px 34px;align-items:center;gap:10px;padding:8px 0;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent);font-size:14px}
.fb-row.head{border-top:0;padding:0 0 4px;color:var(--muted);font-size:12px}.fb-row.head b{font-weight:400;color:var(--muted)}
.fb-row.head + .fb-row{border-top:0}.fb-row.me .nm{color:var(--ink);font-weight:600}.fb-row .n,.fb-row .pl{color:var(--muted);font-variant-numeric:tabular-nums}.fb-row b{text-align:right;font-variant-numeric:tabular-nums;font-weight:600}
.fb-row .bar{height:5px;border-radius:5px;background:color-mix(in srgb,var(--muted) 20%,transparent);overflow:hidden}.fb-row .bar i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,color-mix(in srgb,var(--hot) 70%,transparent),var(--hot))}
.fb-row .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fb-fix{display:grid;grid-template-columns:46px 28px minmax(0,1fr) 20px;gap:10px;align-items:center;width:100%;font-size:14px;padding:6px 0;border-top:1px solid color-mix(in srgb,var(--muted) 14%,transparent)}.fb-fix:first-child{border-top:0}.fb-fix small{color:var(--muted)}
.fb-where svg{width:17px;height:17px;color:var(--muted)}
[data-hero-size="hidden"] .sizeable-hero .fb-vs,[data-hero-size="hidden"] .sizeable-hero .fb-hero-label{display:none}[data-hero-size="hidden"] .sizeable-hero .fb-title{display:block}
[data-hero-size="small"] .sizeable-hero .fb-vs{max-width:320px}[data-hero-size="small"] .sizeable-hero .fb-shield{width:44px}
 @media(max-width:950px){.f1-hero.fb-hero{grid-template-columns:minmax(0,1fr) minmax(0,.8fr)}.fb-hero .f1-art{align-self:start;padding:34px 10px 0 0}}
@media(max-width:480px){.f1-hero.fb-hero{grid-template-columns:minmax(0,1fr) 44%}.fb-hero .f1-copy{padding:18px 0 18px 16px;gap:12px}.fb-hero .f1-art{padding:38px 4px 0 0;margin-left:-14px}
  .fb-vs{gap:6px}.fb-team{font-size:13px;gap:6px}.fb-team .fb-shield{width:46px}.fb-big{font-size:30px}.fb-mid small{font-size:12px}
  .fb-cd{gap:6px}.fb-cd div{min-width:48px;padding:6px 4px}.fb-cd b{font-size:20px}
  .fb-grid{gap:10px}.fb-card{padding:13px 12px 14px}.fb-card .label{font-size:12px;gap:6px}.fb-card .label svg{width:15px;height:15px}.fb-card .fb-meta{font-size:11px}
  .fb-pair{gap:3px}.fb-pair .fb-team{font-size:11px;gap:5px}.fb-pair .fb-shield{width:32px}.fb-pair-mid{font-size:19px}
  .fb-form{gap:5px}.fb-form div{padding:8px 0;border-radius:11px}.fb-form b{font-size:13px}.fb-form small{font-size:10.5px}
  .fb-fix{grid-template-columns:36px 22px minmax(0,1fr) 16px;gap:6px;font-size:12px}.fb-fix .fb-shield{width:22px}
  .fb-hero .f1-sub{font-size:12px}}
@media(max-width:480px){.fb-hero .f1-copy{padding:20px 18px 0}.fb-row{grid-template-columns:16px 24px minmax(0,1fr) minmax(36px,1fr) 22px 28px;gap:7px;font-size:13px}.fb-fix{grid-template-columns:42px 24px minmax(0,1fr) 18px}}
/* ---------- zakładka F1 ---------- */
.f1-hero{position:relative;isolation:isolate;overflow:hidden;border-radius:33px;min-height:300px;background:var(--concave);box-shadow:inset 8px 10px 23px var(--inset),inset -8px -9px 22px var(--lift);display:grid;grid-template-columns:minmax(260px,.95fr) 1.3fr;align-items:center}
.f1-copy{position:relative;z-index:2;padding:28px 0 28px 36px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0}
.f1-badge{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:999px;background:var(--wash);color:var(--accent);font-size:12px;font-weight:550}
.f1-badge i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:glow 1.6s ease-in-out infinite}
.f1-eye{display:flex;align-items:center;gap:8px;color:var(--muted);font-size:12px;letter-spacing:.04em}
.f1-eye img{width:24px;height:auto;border-radius:3px;box-shadow:0 0 0 1px var(--edge)}
.f1-name{font-size:clamp(30px,4.2vw,50px);font-weight:420;letter-spacing:-.06em;line-height:1.02}
.f1-sub{color:var(--muted);font-size:13px}
.f1-cd{display:flex;gap:10px;margin-top:10px}
.f1-cd div{min-width:66px;padding:9px 10px;border-radius:16px;text-align:center;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs)}
.f1-cd b{display:block;font-size:26px;font-weight:450;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.f1-cd small{font-size:10.5px;color:var(--muted)}
.f1-art{position:relative;align-self:stretch;display:grid;place-items:center;padding:8px 14px 8px 0;min-width:0}
.f1-art img{display:block;width:100%;max-width:640px;height:auto;user-select:none;mix-blend-mode:multiply;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 16%,#000 84%,transparent);-webkit-mask-composite:source-in;
  mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent),linear-gradient(transparent,#000 16%,#000 84%,transparent);mask-composite:intersect}
.aura[data-theme=dark] .f1-art img{filter:invert(1) hue-rotate(180deg) brightness(.92) contrast(1.05);mix-blend-mode:screen}
.f1-scene{width:100%;height:auto;display:block;color:var(--symbol);overflow:visible}
.f1-scene .car-body{fill:var(--high);stroke:var(--ink);stroke-width:1.4}
.f1-scene .livery{stroke:var(--hot);stroke-width:3}
.f1-scene .helmet{fill:var(--hot);stroke:none}
.f1-scene .wheel{transform-box:fill-box;transform-origin:center;animation:orbit .45s linear infinite}
.f1-scene .tyre{fill:var(--ink);stroke:none}
.aura[data-theme=dark] .f1-scene .tyre{fill:#0b0d11;stroke:var(--symbol)}
.f1-scene .streak{stroke:var(--symbol);opacity:0;animation:streak 1.1s linear infinite;animation-delay:var(--dl,0s)}
.f1-scene .kerb{stroke:var(--bad);stroke-width:5;stroke-dasharray:14 14;animation:kerb .5s linear infinite}
.f1-scene .kerb-w{stroke:var(--high);stroke-width:5;stroke-dasharray:14 14;stroke-dashoffset:14;animation:kerb .5s linear infinite}
.f1-scene .lane{stroke:var(--symbol);stroke-dasharray:22 18;opacity:.6;animation:lane .5s linear infinite}
.f1-scene .car{animation:shake .18s ease-in-out infinite alternate}
.f1-scene .light{fill:#c0392b;fill-opacity:0;stroke:var(--symbol)}
.f1-scene .light:nth-child(1){animation:l1 6s infinite}.f1-scene .light:nth-child(2){animation:l2 6s infinite}.f1-scene .light:nth-child(3){animation:l3 6s infinite}.f1-scene .light:nth-child(4){animation:l4 6s infinite}.f1-scene .light:nth-child(5){animation:l5 6s infinite}
@keyframes l1{0%,8%{fill-opacity:0}9%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l2{0%,17%{fill-opacity:0}18%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l3{0%,26%{fill-opacity:0}27%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l4{0%,35%{fill-opacity:0}36%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes l5{0%,44%{fill-opacity:0}45%,62%{fill-opacity:1;filter:drop-shadow(0 0 5px #ff4b3a)}63%,100%{fill-opacity:0}}
@keyframes streak{0%{transform:translateX(40px);opacity:0}20%{opacity:.8}100%{transform:translateX(-120px);opacity:0}}
@keyframes kerb{to{stroke-dashoffset:-28}}
@keyframes lane{to{stroke-dashoffset:40}}
@keyframes shake{to{transform:translateY(-1px)}}
.f1-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:17px}
.f1-grid > .wide,.cards > .wide-tile{grid-column:1 / -1}
.gen-yaml{width:100%;max-height:360px;overflow:auto;margin:6px 0 0;padding:14px 16px;border-radius:16px;background:var(--concave);box-shadow:var(--sunken-sm);font:12px/1.5 ui-monospace,SFMono-Regular,Consolas,monospace;color:var(--ink);white-space:pre;user-select:text}
.mini.arm{outline:2px dashed var(--accent);outline-offset:2px}
.tab-toggles{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;width:100%}
.tab-toggles .toggle{margin-right:0;width:38px;height:38px}
.tab-toggles .f1-row.done{opacity:.6}
@media(max-width:700px){.tab-toggles{grid-template-columns:1fr}}
.f1-grid .tile{justify-content:flex-start;min-height:0}
.f1-grid .card-body{justify-content:flex-start;gap:7px}
.f1-row{display:flex;align-items:center;gap:12px;width:100%;padding:9px 12px;border-radius:15px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-xs);position:relative}
.f1-row svg{width:18px;height:18px;color:var(--muted);flex:none}
.f1-row > div{flex:1;min-width:0}
.f1-row b{display:block;font-size:13px;font-weight:550}
.f1-row small{display:block;color:var(--muted);font-size:11.5px}
.f1-row .t{text-align:right;font-variant-numeric:tabular-nums;font-weight:550;font-size:13px}
.f1-row.done{opacity:.5}
.f1-row.next{background:linear-gradient(90deg,var(--wash),transparent 70%),var(--convex)}
.f1-row.next svg,.f1-row.now svg{color:var(--accent)}
.f1-row.now{box-shadow:var(--raised-xs),inset 0 0 0 1px var(--hot)}
.podium{display:grid;grid-template-columns:1fr 1fr 1fr;align-items:end;gap:10px;width:100%;margin-top:6px}
.podium div{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}
.podium b{font-size:20px;font-weight:500;letter-spacing:-.03em}
.podium small{font-size:11px;color:var(--muted)}
.podium em{font-style:normal;font-size:11px;color:var(--accent);font-variant-numeric:tabular-nums}
.podium span.step{display:grid;place-items:center;width:100%;border-radius:12px 12px 4px 4px;background:var(--concave);box-shadow:var(--sunken-sm);font-weight:600;color:var(--muted);margin-top:6px}
.podium .p1 span.step{height:74px;color:var(--accent)}.podium .p2 span.step{height:54px}.podium .p3 span.step{height:40px}
.std{display:grid;gap:7px;width:100%}
.std-row{display:grid;grid-template-columns:22px 44px 1fr 46px;align-items:center;gap:9px;font-size:13px}
.std-row .p{color:var(--muted);text-align:right;font-variant-numeric:tabular-nums}
.std-row .cd{font-weight:650;letter-spacing:.03em;border-left:3px solid var(--tc,var(--hot));padding-left:6px}
.std-row .n small{display:block;color:var(--muted);font-size:11px}
.std-row .bar{display:block;height:4px;border-radius:4px;background:color-mix(in srgb,var(--muted) 16%,transparent);margin-top:4px}
.std-row .bar i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,var(--hot),var(--accent))}
.std-row .pt{text-align:right;font-weight:550;font-variant-numeric:tabular-nums}
.track-about{display:grid;grid-template-columns:minmax(140px,220px) 1fr;gap:18px;align-items:center;width:100%}
.track-about img{width:100%;height:auto;filter:brightness(0) saturate(0) opacity(.75)}.track-svg{width:100%;height:auto;overflow:visible;color:var(--ink)}.track-svg .ribbon{stroke:currentColor;stroke-opacity:.09;stroke-linejoin:round}.track-svg .line{stroke:currentColor;stroke-linejoin:round;stroke-linecap:round;fill:none}.track-svg .car{fill:var(--hot);stroke:var(--base);filter:drop-shadow(0 0 4px var(--hot))}.track-wait{aspect-ratio:3/2;border-radius:16px;background:var(--concave);box-shadow:var(--sunken-sm)}.aura[data-still] *:not(.enter *),.aura[data-still] *:not(.enter *)::before,.aura[data-still] *:not(.enter *)::after{animation-play-state:paused!important}
/* bez animacji (wyłączone, spoczynek, „ogranicz ruch” w systemie): jednorazowe animacje wejścia startują od niewidocznej
   klatki, więc wstrzymane zostawiłyby zakładkę, komunikat czy rysunek niewidoczne — wyłączamy je, element jest od razu w stanie końcowym */
.aura[data-still] :is(.ring-dialog,.ring-item,.holding,.pick-dialog,.inner,.stage-copy.is-event,.toast,.nav-scrim,.room-banner .drawing,.tile .drawing){animation:none!important}
.aura[data-theme=dark] .track-about img{filter:none;opacity:.85}
.facts{display:grid;gap:9px}
.facts div small{display:block;color:var(--muted);font-size:11px}
.facts div b{font-weight:550}
.wins{display:flex;flex-wrap:wrap;gap:5px;margin-top:3px}
.wins span{font-size:11px;padding:2px 8px;border-radius:999px;background:var(--wash);color:var(--accent)}
.flag-ring{position:relative;display:grid;place-items:center;width:min(240px,100%);aspect-ratio:1;margin:0 auto}
.flag-ring svg{position:absolute;inset:0;width:100%;height:100%}
.flag-ring .r1{fill:none;stroke:var(--fc);stroke-width:10;stroke-dasharray:30 8;transform-origin:center;animation:orbit 12s linear infinite;filter:drop-shadow(0 0 6px var(--fc))}
.flag-ring .r0{fill:none;stroke:color-mix(in srgb,var(--muted) 25%,transparent);stroke-width:1}
.flag-ring div{text-align:center;max-width:62%}
.flag-ring small{display:block;color:var(--muted);font-size:11px}
.flag-ring b{display:block;font-size:20px;font-weight:500;letter-spacing:-.03em;color:var(--fc)}
.rc{display:grid;gap:6px;width:100%}
.rc div{display:flex;gap:9px;font-size:12px}
.rc time{color:var(--muted);font-variant-numeric:tabular-nums}
@media(max-width:950px){.f1-hero{grid-template-columns:1fr}.f1-copy{padding:24px 24px 0}.f1-grid{grid-template-columns:1fr}.track-about{grid-template-columns:1fr}}

/* ---------- zakładka Kosze ---------- */
.bins-next{display:grid;grid-template-columns:auto 1fr;gap:26px;align-items:center;min-height:220px}
.bins-next .card-body{justify-content:center}
.bin-art{display:flex;align-items:flex-end;gap:10px;padding:6px 6px 0 10px}
.bin-art svg{width:86px;height:auto;overflow:visible;color:var(--ink)}
.bins-next .bin-art svg{animation:bob 3.2s ease-in-out infinite}
.bins-next .bin-art svg:nth-child(2){animation-delay:-1.1s}
.bins-next .bin-art svg:nth-child(3){animation-delay:-2.2s}
.bin-art .lid{transform-box:fill-box;transform-origin:100% 100%;transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
.bins-next:hover .bin-art .lid{transform:rotate(-14deg)}
.bin-body{fill:var(--bin);fill-opacity:.85;stroke:currentColor}
.bin-dot{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;flex:none;background:var(--bin);box-shadow:inset 0 -3px 6px #0004,0 0 0 2px color-mix(in srgb,var(--bin) 35%,transparent)}
.bin-dot svg{width:17px;height:17px;color:#fff}
.bin-dots{display:inline-flex;gap:4px}
.overview .bin-dots{flex-wrap:wrap;max-width:100%;gap:6px}
.bin-type{color:var(--accent);font-weight:500}
.bin-tip{display:inline-flex;align-items:center;gap:7px;margin-top:10px;padding:7px 12px;border-radius:999px;background:var(--wash);color:var(--accent);font-size:12.5px;font-weight:500}
.bin-tip svg{width:15px;height:15px}
.bin-rows{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
.bin-row{display:flex;align-items:center;gap:13px;min-height:72px;border-radius:18px;padding:10px 16px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm);position:relative}
.bin-row.soon{background:linear-gradient(90deg,var(--wash),transparent 60%),var(--convex)}
.bin-row > div{flex:1;min-width:0}
.bin-row b{display:block;font-weight:550;font-size:13.5px}
.bin-row small{display:block;color:var(--muted);font-size:12px;margin-top:2px}
.cal-time{display:grid;justify-items:end;min-width:52px;flex:none}.cal-time b{font-size:15px;font-weight:500;letter-spacing:-.02em}.cal-time small{margin:0}.cal-dot{width:9px;height:9px;border-radius:50%;flex:none;background:var(--c);box-shadow:0 0 0 3px color-mix(in srgb,var(--c) 20%,transparent)}.bin-row .when{font-size:12.5px;font-weight:550;color:var(--accent);white-space:nowrap}
.bin-date{display:grid;place-items:center;width:46px;flex:none;line-height:1.05}
.bin-date b{font-size:21px;font-weight:450;letter-spacing:-.04em}
.bin-date small{font-size:11px;color:var(--muted);text-transform:uppercase;margin:0}
@keyframes bob{50%{transform:translateY(-4px)}}
@media(max-width:950px){.bin-rows{grid-template-columns:1fr}.bins-next{grid-template-columns:1fr}}

/* ---------- zakładka Ogrzewanie ---------- */
.heat-top{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.heat-grid{display:grid;grid-template-columns:minmax(250px,.85fr) 1.7fr;gap:17px;align-items:start}
.boiler{justify-content:flex-start}
.boiler .card-body{justify-content:flex-start}
.boiler-art{width:100%;max-width:210px;height:auto;color:var(--symbol);margin:4px auto 2px;overflow:visible}
.boiler-art .flame{fill:transparent;stroke:var(--symbol);transform-box:fill-box;transform-origin:50% 100%}
.boiler.heating .boiler-art .flame{fill:var(--hot);stroke:var(--hot);animation:flame 1.1s ease-in-out infinite alternate;filter:drop-shadow(0 0 6px var(--hot))}
.boiler-art .flow{stroke-dasharray:4 7;opacity:.4}
.boiler.heating .boiler-art .flow{stroke:var(--hot);opacity:1;animation:current 1s linear infinite}
.boiler.heating .boiler-art .pump{animation:orbit 1.4s linear infinite;transform-box:fill-box;transform-origin:center}
@keyframes flame{to{transform:scale(1.1,.86)}}
.heat-rooms{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:15px}
.heat-room{min-height:196px;justify-content:flex-start;padding-left:24px}
.heat-room .label small{font-weight:400;color:var(--muted);margin-left:4px}
.heat-room .heat-note{font-size:11.5px;color:var(--muted)}
.heat-room.flow .heat-note{color:var(--accent);font-weight:500}
.heat-room.wait .heat-note{color:var(--warn);font-weight:500}
.heat-room .floor{display:flex;align-items:center;gap:6px;font-size:11px;color:var(--muted)}
.heat-room .floor.on{color:var(--accent)}
.heat-room .floor svg{width:14px;height:14px}
.heat-room::before{content:'';position:absolute;left:10px;top:20px;bottom:20px;width:3px;border-radius:3px;background:color-mix(in srgb,var(--muted) 22%,transparent)}
.heat-room.flow::before{background:linear-gradient(var(--hot),transparent 45%,var(--hot));background-size:100% 200%;animation:pipe 1.5s linear infinite;box-shadow:0 0 8px color-mix(in srgb,var(--hot) 60%,transparent)}
.heat-room.wait::before{background:var(--warn)}
.heat-room.has-valve::before{display:none}
/* na telefonie kafelek ma mniejszy odstęp: linia zaworu nie może dotykać tekstu */
.heat-rooms .heat-room{padding-left:26px}
.valve-bar{position:absolute;left:10px;top:20px;bottom:20px;width:4px;border-radius:4px;overflow:hidden;background:color-mix(in srgb,var(--muted) 22%,transparent)}
.valve-bar i{position:absolute;left:0;right:0;bottom:0;height:calc(var(--valve) * 100%);border-radius:4px;background:var(--muted);transition:height .6s ease}
.heat-room.wait .valve-bar i{background:var(--warn)}
.heat-room.flow .valve-bar i{background:linear-gradient(0deg,var(--warn),var(--hot));box-shadow:0 0 8px color-mix(in srgb,var(--hot) 60%,transparent)}
@keyframes pipe{to{background-position:0 -200%}}
.heat-foot{display:grid;grid-template-columns:1fr 1.6fr 1fr;gap:17px;margin-top:17px}
.heat-foot .tile{min-height:130px;justify-content:flex-start}
.preset.arm{outline:2px dashed var(--accent);outline-offset:2px}.person-ava{overflow:hidden;font-weight:600;font-size:14px;color:var(--accent)}.person-ava img{width:100%;height:100%;object-fit:cover;border-radius:inherit}.entity[data-away=true] .person-ava{opacity:.55;filter:grayscale(1)}.rooms-head{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:0 0 14px}.floor-sum{font-size:12px;color:var(--muted);font-weight:450}.tile.ac-tile{grid-column:span 2}.ac-panel{display:grid;gap:12px;width:100%;margin-top:4px}.ac-modes{display:flex;flex-wrap:wrap;gap:8px}.ac-modes .preset{padding:8px 12px;font-size:12.5px}.ac-row{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12.5px;color:var(--muted)}.ac-step{display:flex;align-items:center;gap:8px}.ac-step b{min-width:104px;text-align:center;color:var(--ink);font-weight:550}.ac-step .round{width:32px;height:32px}.ac-presets{display:flex;flex-wrap:wrap;gap:6px}.ac-head{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%}.overview[data-n='5'],.overview[data-n='6']{grid-template-columns:repeat(3,minmax(0,1fr))}.blind-art{width:100%;max-width:220px;align-self:center;color:var(--ink)}.blind-art .shade{fill:color-mix(in srgb,var(--ink) 9%,transparent)}.blind-art .slat{stroke-opacity:.45}.blind-art .glass{fill:color-mix(in srgb,#7aa7e0 14%,transparent)}.tile.blind.moving .slat{stroke-dasharray:3 3;animation:pipe 1.2s linear infinite}.blind-ctl{display:flex;align-items:center;gap:8px;width:100%}.air{display:grid;grid-template-columns:minmax(200px,1fr) 2fr;gap:15px}.air-hero{justify-content:center;gap:8px}.air-hero .label{white-space:nowrap}.air-dot{display:inline-block;width:12px;height:12px;border-radius:50%;background:var(--aq);box-shadow:0 0 0 5px color-mix(in srgb,var(--aq) 18%,transparent);margin-right:10px;vertical-align:middle}.air-rows{display:grid;gap:10px;align-content:center}.air-row{display:grid;grid-template-columns:64px 1fr 92px;align-items:center;gap:12px;font-size:12.5px}.air-row b{font-weight:550}.air-row small{color:var(--muted);text-align:right}.air-bar{height:6px;border-radius:6px;background:var(--low);box-shadow:var(--sunken-sm);overflow:hidden}.air-bar i{display:block;height:100%;border-radius:inherit;background:var(--aq)}@media(max-width:700px){.air{grid-template-columns:1fr}}.blind-art .slat.unsure{stroke-dasharray:4 4}.tile.blind.off .blind-art{opacity:.4}.cover-pos{flex:1;min-width:0;accent-color:var(--hot)}@media(max-width:950px){.overview[data-n]{grid-template-columns:repeat(2,minmax(0,1fr))}.tile.ac-tile{grid-column:1 / -1}}@media(min-width:760px){.aura[data-nav=side]{display:grid;grid-template-columns:78px minmax(0,1fr);column-gap:26px;padding-left:14px;padding-right:26px;padding-top:14px}.aura[data-nav=side]>*{grid-column:2;min-width:0;width:100%;max-width:1192px;justify-self:center}.aura[data-nav=side]>.top{grid-column:1;grid-row:1 / span 40;position:sticky;top:calc(var(--header-height,0px) / var(--aura-zoom,1) + 14px);align-self:start;justify-self:stretch;max-width:none;box-sizing:border-box;height:calc((100vh - var(--header-height,0px)) / var(--aura-zoom,1) - 28px);min-height:0;margin:0;padding:14px 0 10px;flex-direction:column;flex-wrap:nowrap;justify-content:flex-start;gap:10px;border-radius:30px;background:var(--low);box-shadow:var(--sunken-sm)}.aura[data-nav=side] .brand{justify-content:center;flex:none}.aura[data-nav=side] #brand{display:none}.aura[data-nav=side] .nav{flex:1 1 auto;width:100%;flex-direction:column;align-items:center;gap:2px;padding:4px 0;background:none;box-shadow:none;border-radius:0;overflow-x:hidden;overflow-y:auto;-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 10px,#000 calc(100% - 10px),transparent 100%)}.aura[data-nav=side] .nav button{display:grid;justify-items:center;gap:3px;width:62px;min-height:0;padding:7px 2px 6px;border-radius:18px;font-size:10px;line-height:1.1;white-space:normal;text-align:center}.aura[data-nav=side] .nav-ico{display:block;line-height:0}.aura[data-nav=side] .nav-ico svg{width:20px;height:20px}.aura[data-nav=side] .nav [aria-current=page]{background:var(--concave);box-shadow:var(--sunken-sm);border-color:transparent;color:var(--accent)}.aura[data-nav=side] .top-right{flex-direction:column;gap:8px;flex:none}.aura[data-nav=side] .connection{display:inline-flex;font-size:0;gap:0}}@media(min-width:760px) and (max-height:860px){.aura[data-nav=side] .nav{gap:0}.aura[data-nav=side] .nav button{padding:5px 2px 4px;gap:2px;font-size:9.5px}.aura[data-nav=side] .nav-ico svg{width:19px;height:19px}.aura[data-nav=side]>.top{gap:6px;padding:10px 0 8px}}
@media(max-width:950px){.heat-grid,.heat-foot{grid-template-columns:1fr}}
@media(max-width:600px){.heat-rooms{grid-template-columns:1fr}}

/* ---------- wejście do pokoju: kafelki wyrastają z wklęsłego kółka ---------- */
/* ten sam efekt na każdej zakładce z górnego menu (sekcje .inner) */
.inner.enter :is(.room-banner,.status-banner,.weather-hero){animation:dimple .85s cubic-bezier(.2,.8,.25,1) both}
.inner.enter :is(.block-head,.heat-top,.page-title,.intro){animation:rise .5s ease both;animation-delay:calc(var(--i,0) * 55ms)}
.entity{position:relative}
.bin-row{position:relative}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row){--d:calc(var(--i,0) * 60ms + 100ms);animation:emerge .95s cubic-bezier(.45,.05,.2,1) backwards;animation-delay:var(--d)}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row)::before{content:'';position:absolute;left:50%;top:50%;width:50px;height:50px;margin:-25px;border-radius:50%;z-index:4;pointer-events:none;background:var(--concave);box-shadow:var(--sunken-sm),inset 0 0 0 1px color-mix(in srgb,var(--hot) 18%,transparent);animation:pit .95s cubic-bezier(.3,.7,.3,1) both;animation-delay:var(--d)}
.inner.enter :is(.entity,.tile,.hour,.day,.bin-row) > *{animation:emerge-in .5s ease-out backwards;animation-delay:calc(var(--d) + 520ms)}
.inner.enter .room-strip{animation:rise .5s .35s ease both}
@keyframes emerge{
  0%{clip-path:circle(0 at 50% 50%)}
  28%,46%{clip-path:circle(27px at 50% 50%)}
  100%{clip-path:circle(140% at 50% 50%)}
}
@keyframes pit{0%{transform:scale(0)}28%,46%{transform:scale(1);opacity:1}72%{transform:scale(2.6);opacity:0}100%{opacity:0}}
@keyframes emerge-in{from{opacity:0;transform:translateY(5px) scale(.96)}}
@keyframes dimple{from{clip-path:circle(0% at 50% 50%);box-shadow:var(--sunken)}to{clip-path:circle(150% at 50% 50%)}}

@keyframes float{50%{translate:0 -7px}}
@keyframes contact{50%{scale:.82;opacity:.6}}
@keyframes halo{50%{scale:1.07;opacity:.73}}
@keyframes glow{50%{filter:brightness(1.12)}}
@keyframes orbit{to{transform:rotate(360deg)}}
@keyframes ink{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes reveal{to{opacity:1;transform:scale(1) translateX(0)}}
@keyframes wave{0%,12%{opacity:.25;transform:scale(.8)}50%{opacity:.9}100%{opacity:.13;transform:scale(1.13)}}
@keyframes current{to{stroke-dashoffset:-24}}
@keyframes shrink{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@keyframes room-glow{50%{opacity:.45}}
@keyframes rise{from{transform:translateY(6px);opacity:0}}
@keyframes ignite{to{transform:scale(70);opacity:0}}

@media(max-width:950px){.entity-grid,.overview,.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.connection{display:none}.nav button{padding-inline:11px}}
@media(max-width:480px){.cards{grid-template-columns:1fr}.cards.blind-cards{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.blind-cards .blind{padding:12px}.blind-cards .blind-art{max-width:112px}.blind-cards .value{font-size:17px}.blind-cards .blind-ctl{flex-wrap:wrap;justify-content:space-between;gap:6px}.blind-cards .cover-pos{flex:1 1 100%}.blind-cards .blind-ctl .round{width:36px;height:36px}.nav{overflow-x:auto;scrollbar-width:none}.nav button{flex:none!important}}
@media(max-width:730px){.rooms{grid-template-columns:repeat(2,minmax(0,1fr))}.activity{grid-template-columns:1fr}.stage{min-height:300px}.orb-zone{min-height:298px}.stage-copy{padding-left:24px}.stage-foot{left:24px}.clock{font-size:clamp(54px,12vw,78px)}}
@media(max-width:480px){
  .aura{padding-inline:13px}.top{flex-wrap:wrap;gap:0;padding:10px 0 6px;min-height:0;margin-bottom:12px}.top-right{order:1}.nav{order:2;width:100%;margin-top:8px}.nav button{flex:1;padding-inline:8px}
  .stage{border-radius:22px;grid-template-columns:1fr 112px;min-height:0}.orb-zone{min-height:132px;margin-right:4px}.stage-copy{padding:14px 0 14px 15px}.clock{font-size:44px;margin:2px 0 1px}.stage-foot{display:none!important}.orbit{opacity:.45}.date{font-size:9px;gap:5px;letter-spacing:.07em}.date::before{width:10px}
  .stage-copy:not(.is-event) .headline{font-size:20px}.headline{font-size:clamp(22px,6vw,30px)}#summary{gap:5px;margin-top:9px}.state-chip{padding:3px 7px;font-size:10px}.state-chip svg{width:11px;height:11px}
  .stage-foot{left:14px;right:11px;min-height:36px;font-size:10px}.stage-foot button{min-height:27px;font-size:10px;padding:4px 9px}.weather svg{width:12px;height:12px}
  .orb{width:64px}.orbit,.orbit-halo{width:150px}.orb-caption{display:none}.orb-contact{top:76%;width:52px;height:10px}.scene{inset:6% -6%}.stage[data-awake=true] .orb{--orb-x:-60%;--orb-y:55%;--orb-size:.4}.stage-copy.is-event .headline{font-size:22px;margin-top:6px}
  .presets{flex-wrap:nowrap;overflow-x:auto;gap:8px;margin:10px -13px 0;padding:6px 13px 12px;scrollbar-width:none}.presets::-webkit-scrollbar{display:none}.preset{flex:none}.preset{padding:8px 12px 8px 10px;font-size:12.5px;border-radius:14px}.preset svg{width:15px;height:15px}
  .overview,.rooms{gap:12px}.tile{border-radius:19px;padding:12px 12px 14px}.overview .tile{min-height:178px}.label{font-size:12px}.label svg{width:24px;height:24px;padding:4px}.arrow{top:9px;right:9px;width:24px;height:24px}.arrow svg{width:11px;height:11px}
  .dial{width:84px;height:72px}.dial .mid{inset:21px 0 auto}.dial .mid b{font-size:19px}.dial .mid span{font-size:9px}.round{width:30px;height:30px;font-size:15px}.climate-row{gap:0}
  .section-head h2{font-size:24px}.room{min-height:104px}.bulb{top:6px;right:6px;width:42px;height:42px}.bulb::after{content:'';position:absolute;inset:-1px;border-radius:50%}.stage[data-awake=true] .close-x{display:grid}.room .label{max-width:calc(100% - 46px)}.room .tile-art{width:88px;height:65px}.entity-grid{grid-template-columns:1fr}.room-banner{padding:14px 110px 14px 16px}.room-banner .tile-art{width:125px;height:100px;right:0}}
/* ---------- Dom na niskich, szerokich ekranach (tablet na ścianie) ---------- */
.aura[data-header=hidden] .stage:not([data-awake=true]):not([data-mood=alert]){display:none}
@media(min-width:481px){
  .aura[data-fit] .stage{min-height:var(--stage-h)}
  .aura[data-fit] .orb-zone{min-height:calc(var(--stage-h) - 2px)}
  .aura[data-fit] .orb{width:min(clamp(80px,18vw,207px),calc(var(--stage-h) * .52))}
  .aura[data-fit] :is(.orbit,.orbit-halo){width:min(93%,424px,calc(var(--stage-h) * 1.08))}
  .aura[data-fit] .clock{font-size:clamp(46px,min(9.3vw,calc(var(--stage-h) * .27)),109px)}
  .aura[data-short] .stage{grid-template-columns:1.5fr .7fr;border-radius:27px}
  .aura[data-short] .stage-copy{padding:14px 0 52px 32px}
  .aura[data-short] .clock{margin:1px 0}
  .aura[data-short] .stage-copy:not(.is-event) .headline{font-size:clamp(19px,2vw,24px)}
  .aura[data-short] .stage-copy.is-event .headline{font-size:clamp(22px,2.6vw,30px);margin-top:6px;max-width:30ch}
  .aura[data-short] #summary{margin-top:8px}
  .aura[data-short] .stage-foot{left:32px;min-height:40px}
  .aura[data-short] .orb-caption{display:none}
  .aura[data-short] .orb-contact{display:none}
  .aura[data-mini] .stage{grid-template-columns:1fr 190px;border-radius:24px}
  .aura[data-mini] .orb{width:min(84px,calc(var(--stage-h) * .46))}
  .aura[data-mini] .stage-copy{padding:12px 0 46px 26px}
  .aura[data-mini] .stage-copy:not(.is-event){display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:22px;align-content:center;align-items:center}
  .aura[data-mini] .stage-copy:not(.is-event) .clock{grid-row:1 / span 2;grid-column:1;font-size:58px;padding-right:.09em}
  .aura[data-mini] .stage-copy:not(.is-event) .date{grid-column:2;grid-row:1;align-self:end}
  .aura[data-mini] .stage-copy:not(.is-event) .headline{grid-column:2;grid-row:2;align-self:start;max-width:none}
  .aura[data-mini] .stage-copy:not(.is-event) #summary{grid-column:1 / -1;margin-top:6px}
  .aura[data-mini] .stage-foot{left:26px;min-height:38px}
}
@media(min-width:951px) and (max-height:900px) and (orientation:landscape){
  .aura:not([data-header=full]) :is(.top){margin-bottom:6px}
  .aura:not([data-header=full]) .presets{margin-top:14px}
  .aura:not([data-header=full]) #home > .section{margin-top:16px}
  .aura:not([data-header=full]) #home > .section > .section-head{margin-bottom:8px}
  .aura:not([data-header=full]) #home > .section > .section-head h2{font-size:23px}
  .aura:not([data-header=full]) .overview{gap:14px;padding-bottom:6px}
  .aura:not([data-header=full]) .overview .tile{min-height:170px;padding:13px 15px 14px}
}
.aura[data-row5] .overview[data-n='5']{grid-template-columns:repeat(5,minmax(0,1fr))}
.aura[data-row5] .overview[data-n='5'] .dial{width:94px;height:80px}
.aura[data-row5] .overview[data-n='5'] .dial .mid{inset:24px 0 auto}
.aura[data-row5] .overview[data-n='5'] .dial .mid b{font-size:21px}
.aura[data-row5] .overview[data-n='5'] .round{width:34px;height:34px}
.aura[data-row5] .overview[data-n='5'] .value{font-size:clamp(22px,2.3vw,30px)}
.card-list{display:grid;gap:9px;width:100%}
.card-list .f1-row.done b{opacity:.6}
.card-list .round{width:38px;height:38px;font-size:13px}
.card-list .round:disabled{opacity:.35}
.tab-toggles .round{width:38px;height:38px;font-size:13px;flex:none}
.tab-toggles .round:disabled{opacity:.35}
.card-list .toggle{margin-right:0;width:38px;height:38px}

/* Rozmiar ilustracji jest ustawieniem widoku na tym urządzeniu. */
.page-hero-head{position:relative;z-index:3;display:flex;justify-content:space-between;align-items:center;gap:10px}
.page-hero-head .page-title{min-width:0}
.page-hero-tools{position:relative;flex:none}
.inner:not(:has(.sizeable-hero)) .page-hero-tools{display:none}
.page-hero-tools summary{display:grid;place-items:center;width:40px;height:40px;padding:0;cursor:pointer;list-style:none}
.page-hero-tools summary svg{width:17px;height:17px}
.page-hero-tools summary::-webkit-details-marker{display:none}
.page-hero-tools summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.page-hero-tools[open] summary{color:var(--accent)}
.page-hero-options{position:absolute;z-index:2;right:0;top:calc(100% + 8px);min-width:max-content;padding:8px;border-radius:19px;background:var(--convex);border:1px solid var(--edge);box-shadow:var(--raised-sm)}
.page-hero-options .preset{min-height:40px}
[data-hero-size="small"] .sizeable-hero{min-height:0;grid-template-columns:minmax(0,1fr) clamp(104px,39%,365px);border-radius:26px}
[data-hero-size="small"] .sizeable-hero :is(.wx-copy,.f1-copy){padding:18px 0 18px 24px;min-width:0}
[data-hero-size="small"] .sizeable-hero :is(.page-scene-value,.energy-main,.wx-temp,.f1-name){font-size:clamp(24px,4vw,38px);overflow-wrap:anywhere}
[data-hero-size="small"] .sizeable-hero .wx-cond{font-size:clamp(14px,2.8vw,21px)}
[data-hero-size="small"] .sizeable-hero .chips{margin-top:7px}
[data-hero-size="small"] .sizeable-hero > :is(.wx-scene,.f1-art){width:100%;height:clamp(86px,17vw,156px);max-height:156px;align-self:center;margin:0;padding:4px}
[data-hero-size="small"] .sizeable-hero .f1-cd{gap:6px;margin-top:3px}
[data-hero-size="small"] .sizeable-hero .f1-cd div{min-width:0;padding:4px 9px}
[data-hero-size="small"] .sizeable-hero .f1-cd b{font-size:19px}
[data-hero-size="hidden"] .sizeable-hero{display:block;min-height:0;margin:7px 0 16px;border-radius:19px;box-shadow:var(--sunken-sm)}
[data-hero-size="hidden"] .sizeable-hero :is(.wx-copy,.f1-copy){display:flex;flex-direction:row;align-items:baseline;flex-wrap:wrap;gap:4px 12px;padding:11px 16px}
[data-hero-size="hidden"] .sizeable-hero > :is(.wx-scene,.f1-art),
[data-hero-size="hidden"] .sizeable-hero :is(.chips,.note-line,.f1-cd,.f1-badge,.f1-eye){display:none}
[data-hero-size="hidden"] .sizeable-hero :is(.page-scene-value,.energy-main,.wx-temp,.f1-name){font-size:clamp(16px,3.8vw,21px);line-height:1.2;letter-spacing:-.035em}
[data-hero-size="hidden"] .sizeable-hero .wx-cond{font-size:14px;letter-spacing:normal;color:var(--muted)}
@media(max-width:540px){
  [data-hero-size="small"] .sizeable-hero :is(.wx-copy,.f1-copy){padding:14px 0 14px 16px}
  [data-hero-size="small"] .sizeable-hero .state-chip{font-size:10.5px;white-space:normal}
  [data-hero-size="small"] .sizeable-hero .f1-cd{flex-wrap:wrap}
  .page-hero-options{min-width:0;width:max-content;max-width:calc(100vw - 32px);flex-wrap:wrap}
}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.scene svg{opacity:1;transform:none}.scene .beam,.room-banner .drawing{stroke-dashoffset:0}.signal-progress{display:none}}
`;

const glyphs = {
  bullets:'M9 6h11 M9 12h11 M9 18h11 M4.5 6h.01 M4.5 12h.01 M4.5 18h.01',
  plane:'M21 15.5 13.5 11V5.5a1.5 1.5 0 0 0-3 0V11L3 15.5v2l7.5-2.3V19L8.5 20.5V22l3.5-1 3.5 1v-1.5L13.5 19v-3.8l7.5 2.3z',
  chart:'M5 19V13 M10 19V9 M15 19v-4 M20 19V5',
  star:'m12 4 2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z',
  ball:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z M12 7.6l3.6 2.6-1.4 4.2H9.8L8.4 10.2z M12 7.6V3.2 M15.6 10.2l4.2-1.4 M14.2 14.4l2.6 3.6 M9.8 14.4l-2.6 3.6 M8.4 10.2 4.2 8.8',
  plug:'M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4',
  tv:'M3 6h18v12H3z M8 21h8 M12 18v3', speaker:'M7 3h10v18H7z M12 15.5a2.5 2.5 0 1 0 0 .1 M12 7.5h.01', soundbar:'M2 10h20v5H2z M6 12.5h.01 M10 12.5h.01 M14 12.5h.01 M18 12.5h.01 M5 17h2 M17 17h2',
  radio:'M4 9h16v11H4z M8 9l9-5 M8 14.5a2 2 0 1 0 0 .1 M14 13h3 M14 16h3', receiver:'M3 8h18v9H3z M7.5 12.5a2 2 0 1 0 0 .1 M12 11h6 M12 14h4 M5 17v2 M19 17v2', mediaOther:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M10 9v6l5-3z',
  play:'M8 5.5v13l11-6.5z', pause:'M8 5h3v14H8z M13 5h3v14h-3z', stop:'M7 7h10v10H7z', prev:'M7 5v14 M18 6l-9 6 9 6z', next:'M17 5v14 M6 6l9 6-9 6z', minus:'M6 12h12', plus:'M6 12h12 M12 6v12',
  pin:'M9 3h6l-1 6 3 3v2H7v-2l3-3z M12 14v7', eye:'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z M12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  tune:'M4 7h9 M17 7h3 M15 5v4 M4 12h3 M11 12h9 M9 10v4 M4 17h11 M19 17h1 M17 15v4', pylon:'M12 3 7.5 21 M12 3l4.5 18 M9 8h6 M6 6h12 M8.4 13h7.2 M8.4 13l8.1 8 M15.6 13l-8.1 8',
  chevUp:'M6 14l6-6 6 6', chevDown:'M6 10l6 6 6-6', square:'M7.5 7.5h9v9h-9z', cross:'M7 7l10 10 M17 7 7 17',
  car:'M5 14.5l1.6-4.3A2 2 0 0 1 8.5 9h7a2 2 0 0 1 1.9 1.2L19 14.5 M4 14.5h16v3.5a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1V17H7v1a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z M7.5 15.8h.01 M16.5 15.8h.01',
  battery:'M4 8h13a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z M20 10.5v3 M6.5 11v2 M9.5 11v2',
  more:'M6.6 12a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z M13.4 12a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z M20.2 12a1.4 1.4 0 1 1-2.8 0 1.4 1.4 0 0 1 2.8 0z',
  blinds:'M4 4.5h16 M5.5 4.5v15h13v-15 M5.5 8.5h13 M5.5 12.5h13 M5.5 16.5h13 M12 19.5v2',
  lock:'M7.5 11V8a4.5 4.5 0 0 1 9 0v3 M5.5 11h13v9.5h-13z M12 14.5v2.5',
  person:'M12 11.5a3.8 3.8 0 1 0 0-7.6 3.8 3.8 0 0 0 0 7.6z M4.5 20.5a7.5 7.5 0 0 1 15 0',
  heart:'M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z',
  steps:'M8.5 3.5c1.8 0 2.6 2 2.3 4.4-.3 2-1 3.2-2.3 3.2s-2-1.2-2.3-3.2C5.9 5.5 6.7 3.5 8.5 3.5z M6.6 13.5h3.8l-.3 2.6a1.6 1.6 0 0 1-3.2 0z M15.5 8c1.8 0 2.6 2 2.3 4.4-.3 2-1 3.2-2.3 3.2s-2-1.2-2.3-3.2c-.3-2.4.5-4.4 2.3-4.4z M13.6 18h3.8l-.3 1.6a1.6 1.6 0 0 1-3.2 0z',
  calendar:'M4 6.5h16v13.5H4z M4 10.5h16 M8.5 4v4.5m7-4.5v4.5 M8 14h2m3 0h2m-7 3h2',
  vacuum:'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z M7.5 9.5h9 M12 14.5h.01 M12 4v2.5',
  home:'M3 11 12 3l9 8v9H3z M9 20v-6h6v6', rooms:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  light:'M8 16c0-2-3-3-3-7a7 7 0 0 1 14 0c0 4-3 5-3 7 M8 17h8 M9 21h6', thermo:'M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z M12 10v7',
  bolt:'m13 2-9 12h7l-1 8 10-12h-8z', shield:'M12 3 20 6v6c0 5-4 8-8 10-4-2-8-5-8-10V6z M9 12l2 2 4-4',
  sofa:'M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3 M5 11a2 2 0 0 0-3 2v5h20v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-1-2 M5 18v2m14-2v2',
  kitchen:'M4 3v7a3 3 0 0 0 6 0V3 M7 3v18 M17 3c-2 2-3 6-3 10h4V3z M18 13v8', bed:'M3 6v14m18-7v7 M3 13h18v5H3 M6 13V9h5v4 M11 9h7a3 3 0 0 1 3 3v1',
  bath:'M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z M5 12V5a2 2 0 0 1 4 0 M7 19l-1 2m11-2 1 2', wash:'M4 3h16v18H4z M4 8h16 M7 5.5h1m3 0h1 M16 14.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
  door:'M3 21h18 M6 21V4h12v17 M10 13h1', weather:'M5 17a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z',
  moon:'M20 15A8.5 8.5 0 0 1 9 4a8.5 8.5 0 1 0 11 11z', sun:'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M12 2v2m0 16v2M2 12h2m16 0h2 M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2',
  power:'M12 2v9 M7 5a8 8 0 1 0 10 0', arrow:'M5 12h14m-6-6 6 6-6 6', sensor:'M3 12h4l3-7 4 14 3-7h4', device:'M4 5h16v12H4z M8 21h8m-4-4v4',
  fan:'M12 12c-6 0-8-5-4-7 3-1 5 2 4 7 4-4 9-3 8 1-1 4-5 3-8-1-1 6-5 8-7 4-1-3 2-5 7-4z', water:'M12 3c2 4 6 7 6 12a6 6 0 0 1-12 0c0-5 4-8 6-12z',
  bell:'M4 18h16l-2-4V9a6 6 0 0 0-12 0v5z M10 21h4', spark:'M12 3v4m0 10v4M3 12h4m10 0h4 M6 6l2.5 2.5m7 7L18 18M6 18l2.5-2.5m7-7L18 6',
  tree:'M12 3 6 10h3l-5 6h16l-5-6h3z M12 16v5', sunrise:'M3 18h18 M7 18a5 5 0 0 1 10 0 M12 4v4 M5 9l2 2m12-2-2 2',
  settings:'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15l1.6 1.2-2 3.5-1.9-.8a7 7 0 0 1-1.6.9L15.2 22h-4l-.3-2.2a7 7 0 0 1-1.6-.9l-1.9.8-2-3.5L7 15a7 7 0 0 1 0-1.9L5.4 12l2-3.5 1.9.8a7 7 0 0 1 1.6-.9L11.2 6h4l.3 2.2a7 7 0 0 1 1.6.9l1.9-.8 2 3.5-1.6 1.2a7 7 0 0 1 0 2z',
  fire:'M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 1 1 2 2 3 4 0-3 0-5 0-7z',
  flag:'M5 21V3.5 M5 4h14v9H5 M5 4h3.5v3H5zM12 4h3.5v3H12zM8.5 7H12v3H8.5zM15.5 7H19v3h-3.5zM5 10h3.5v3H5zM12 10h3.5v3H12z', trophy:'M8 4h8v5a4 4 0 0 1-8 0z M8 6H5a3 3 0 0 0 3 4 M16 6h3a3 3 0 0 1-3 4 M12 13v4 M8 21h8 M9 17h6v4H9z',
  bin:'M6.6 8h10.8l-1 11.9a1.8 1.8 0 0 1-1.8 1.6H9.4a1.8 1.8 0 0 1-1.8-1.6z M4.6 8h14.8 M9.6 8V5.6c0-.7.5-1.2 1.2-1.2h2.4c.7 0 1.2.5 1.2 1.2V8 M10.4 11.4v6.4M13.6 11.4v6.4',
  rain:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M8 16l-1 4m5-4-1 4m5-4-1 4', snow:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M8 17.5h.01M12 19.5h.01M16 17.5h.01M10 21.5h.01M14 21.5h.01',
  storm:'M5 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M12 14l-2 4h4l-2 4', fog:'M4 8h16M3 12h18M5 16h14M7 20h10', wind:'M3 8h11a3 3 0 1 0-3-3 M3 12h16a3 3 0 1 1-3 3 M3 16h8',
  partly:'M8 3v1.5M3.5 5.5l1 1M2 10h1.5 M12.5 9.5A4 4 0 0 0 5 11.5 M9 20a4 4 0 1 1 1-8 5 5 0 0 1 9 2 3 3 0 0 1 0 6z', clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 7v5l3 2',
  film:'M4 5h16v14H4z M8 5v14m8-14v14 M4 9h4m8 0h4M4 15h4m8 0h4', out:'M14 4h5v16h-5 M10 8l-4 4 4 4 M6 12h10',
};
const art = {
  bins:'M61 44h29l4 5H57z M68 44v-4h15v4 M61 49l3 24h23l3-24 M70 54v14m9-14v14 M65 76a3 3 0 1 0 6 0a3 3 0 1 0-6 0'
    + ' M101 31h33l4 6H97z M109 31v-5h16v5 M101 37l4 36h25l4-36 M111 43v25m12-25v25 M123 77a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M54 81h85',
  blinds:'M34 8h80v64H34z M34 16h80 M38 24h72 M38 31h72 M38 38h72 M38 45h72 M74 72v6 M20 78h108 M26 8h96',
  light:'M18 5h104 M50 5v23 M94 5v31 M38 39q12-17 24 0z M82 47q12-17 24 0z M47 39a3 3 0 0 0 6 0 M91 47a3 3 0 0 0 6 0 M42 46l-5 9 M50 48v11 M58 46l5 9 M86 54l-5 9 M94 56v11 M102 54l5 9 M133 81V38 M124 37h18l-3-10h-12z M126 81h14 M10 81h112',
  shield:'M74 5l34 11v24c0 22-13 34-34 42-21-8-34-20-34-42V16z M74 13l26 8v19c0 17-10 26-26 33-16-7-26-16-26-33V21z M63 42h22v17H63z M67 42v-5a7 7 0 0 1 14 0v5 M74 48v5 M18 81h30m52 0h30',
  rooms:'M10 82V38h33V11h49v26h48v45 M43 38h49v44 M92 60h48 M10 62h33',
  // piłka przed bramką z siatką (kafelek Piłki na Domu)
  ball:'M66 78V24h74v54 M66 24l10 8h54l10-8 M76 32v46 M130 32v46 M89 32v46 M103 32v46 M117 32v46 M76 45h54 M76 58h54 M76 70h54'
    + ' M24 64a14 14 0 1 0 28 0a14 14 0 1 0-28 0 M38 58l5 4-2 6h-6l-2-6z M38 58v-8 M43 62l7-3 M41 68l4 6 M35 68l-4 6 M33 62l-7-3 M8 81h136',
};
const roomArt = {
  printer3d:['M12 78h124 M34 70h82v8H34z M46 70V18h58v52 M46 24h58 M51 39h48 M70 34h14v13H70z M75 47h4l-2 5z M58 64h38v5H58z M67 64l3-9h14l4 9 M104 28h11v13h-11 M39 73h12'],
  catCorner:['M12 78h124 M49 77c-7-3-9-9-9-15 0-7 4-14 10-19 M50 43l-1-17 12 8q7-3 14 0l11-8-1 16q5 12-7 17l5 18H49 M61 75v-9 M50 75c-17 3-26-4-23-14 M58 43h3m13 0h3 M65 49l3 2 3-2 M51 49l-9-2m41 2 9-2 M96 66h29l-4 11h-21z'],
  stairs:['M12 78h124 M25 19l89 50 M34 29v9h16v9h16v9h16v9h16v13 M112 78V59h19v19 M112 68h19'],
  garage:['M12 78h125 M26 78V37l49-28 49 28v41 M41 78V45h69v33 M41 53h69m-69 8h69m-69 8h69 M71 74h9'],
  wc:['M15 78h123 M45 51h45v5H45z M47 56q6 15 22 15h17v7H63l3-7 M90 54V20h22v34z M97 19v-3h9v3'],
  yard:['M12 78h126 M105 78V54 M105 55a14 14 0 1 0 0-28 14 14 0 0 0 0 28 M24 77V57l5-5 5 5v20m8 0V57l5-5 5 5v20m8 0V57l5-5 5 5v20 M22 63h51m-51 8h51 M76 78a9 9 0 0 1 18 0'],
  dining:['M12 78h126 M43 47h65m-58 0v31m51-31v31 M28 35v43m0-23h13v23m81-43v43m0-23h-13v23 M75 6v14m-12 8q12-16 24 0z M72 46v-7q3-7 6 0v7'],
  entry:['M12 78h126 M22 18h56 M34 18v5 M52 18v5 M70 18v5 M34 24l-11 7v27h22V31z M29 27l5 7 5-7 M34 34v24 M52 24l-6 16h12z M48 33h8 M63 33h14 M65 33q5-10 10 0 M94 32a12 16 0 1 0 24 0 12 16 0 1 0-24 0 M86 56h42v5H86z M90 61v17m34-17v17 M26 78q1-7 9-7h4q3 0 3 7 M50 78q1-7 9-7h4q3 0 3 7','M97 32a9 13 0 1 0 18 0 9 13 0 1 0-18 0z'],
  office:['M12 78h126 M26 52h96 M32 52v26m84-26v26 M90 52v14h26 M90 59h26 M50 18h44v28H50z M72 46v6 M64 52h16 M56 49h18 M110 52V36l8-8 M114 24l9 4-3 6-9-4z','M53 21h38v22H53z'],
  kids:['M12 78h126 M20 78V54h54v24 M20 64h54 M20 54V42q0-6 6-6h4v18 M30 46h18v8H30z M88 78V66h13v12z M101 78V66h13v12z M94 66V54h13v12z M54 6v12 M44 18h20 M47 18v8 M61 18v6 M114 12l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z','M114 12l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'],
  balcony:['M12 78h126 M16 48h116 M16 52h116 M16 78V48m116 30V48 M32 52v26m16-26v26m16-26v26m16-26v26m16-26v26m16-26v26 M38 48l2-9h14l2 9 M47 39q-8-10 0-18 8 8 0 18 M47 39q-11-3-12-12 M47 39q11-3 12-12 M118 18a7 7 0 1 0-14 0 7 7 0 0 0 14 0','M118 18a7 7 0 1 0-14 0 7 7 0 0 0 14 0z'],
  boiler:['M12 78h126 M50 10h44v54H50z M58 20h28v11H58z M62 64v14m10-14v14m10-14v14 M94 28h22v50 M94 40h12v38 M28 78V44h12v34 M28 52h12 M58 40h28','M72 58q-7-6 0-14 7 8 0 14z'],
  attic:['M10 78 74 12l64 66 M74 12v8 M44 42h60 M30 58h88 M66 34a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M34 78V64h20v14 M38 64v-8h14v8 M104 78V66h18v12','M74 26a8 8 0 1 0 0 16 8 8 0 0 0 0-16z'],
  gym:['M12 78h126 M20 38h108 M36 26v24m-7-20v16 M112 26v24m7-20v16 M60 78a12 12 0 0 1 24 0z M64 69q8-16 16 0 M92 78V74h40v4','M60 78a12 12 0 0 1 24 0z'],
  front:['M12 78h126 M45 78V28h57v50 M38 25l36-13 36 13 M54 78V35h39v43 M60 43h27v16H60z M60 64h27v10H60z M57 61h4 M111 32v6m-3 0h6v8h-6z'],
  sofa:['M8 79h132 M22 73V60h102v13 M27 58V43q0-9 9-9h74q9 0 9 9v15 M27 52h-8v20m100-20h8v20 M53 34v26m41-26v26 M87 29V9h36v20z M95 15h20 M95 21h17','M34 45h12v10H34z M55 45h15v10H55z'],
  kitchen:['M12 78h126 M19 72V37h107v35 M19 51h107 M42 52v19m32-19v19m27-19v19 M31 59h6m16 0h9m21 0h9 M20 29V12h48v17z M76 29V12h50v17z M70 38h27m-16-2v-8q0-5 6-5','M20 30h48v5H20z M77 30h49v5H77z'],
  bed:['M10 79h130 M20 72V44h15V30h75v14h15v28 M20 62h105 M20 69h105 M34 47h77l14 15H20z M40 45v-9h27v9m10 0v-9h27v9 M33 23V9h82v14 M74 10v12','M37 52h72l7 8H31z'],
  bath:['M15 78h126 M18 60h113m-106 0 4 11h91l5-11 M29 71v5m91-5v5 M30 58V31q0-8 9-8h8v7 M41 32h13 M41 37v5m5-5v8m6-8v5 M82 55V13h40v42 M82 42h40m-20-29v29','M85 16h34v23H85z'],
  wash:['M14 79h124 M27 72V19h42v53z M81 72V19h42v53z M27 31h42m12 0h42 M32 25h9m45 0h9 M63 51a15 15 0 1 1-30 0 15 15 0 0 1 30 0m54 0a15 15 0 1 1-30 0 15 15 0 0 1 30 0 M34 53q6-5 13 0t14 0m28 0q6-5 13 0t14 0','M41 50a7 7 0 1 0 14 0 7 7 0 1 0-14 0z'],
  door:['M10 79h130 M44 76V18h60v58 M55 76V24l40 6v46 M84 50h5 M31 17l42-13 43 13 M27 74h15m64 0h17 M16 64l12-12m92 0 12 12','M58 31l30 5v11l-30-2z'],
  tree:['M15 76h124 M31 74V41m-13 0 13-23 13 23z M60 74V30m-17 1 17-27 17 27z M107 74V46m-18 0 18-22 18 22z M37 61l16-7m68 8 10-4 M19 66l12 5','M69 60a6 6 0 1 0 12 0 6 6 0 1 0-12 0z'],
};
const signalScenes = `
  <svg class="scene-bell" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle class="bell-wave" cx="170" cy="108" r="92" stroke-width=".7" opacity=".33"/><circle class="bell-wave" cx="170" cy="108" r="74" stroke-width=".9" opacity=".56"/><circle cx="170" cy="108" r="58" stroke-width=".6" opacity=".65"/><path class="beam" pathLength="1" d="M138 128h64l-10-14V99a22 22 0 0 0-44 0v15z M160 139q10 13 20 0 M170 70v7" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 108h18m204 0h18M170 11v11m0 172v13" opacity=".5"/></g><circle cx="246" cy="55" r="3.3" fill="currentColor"/></svg>
  <svg class="scene-laundry" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><path class="beam" pathLength="1" d="M101 187V34q0-10 10-10h118q10 0 10 10v153q0 10-10 10H111q-10 0-10-10z M101 53h138 M115 39h27 m58 0h25" stroke-width="1"/><circle cx="170" cy="110" r="47" stroke-width="1.4"/><circle cx="170" cy="110" r="37" stroke-width=".65" opacity=".5"/><g class="drum" opacity=".63"><path d="M141 121q14-19 29-8t29-9" stroke-width="1.1"/><path d="M141 128q16-17 29-7t29-10" stroke-width=".7" opacity=".65"/></g><path class="beam" pathLength="1" d="m157 171 8 8 18-18" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/><path d="M58 73h19m186 0h19m-224 74h19m186 0h19" opacity=".5"/></g></svg>
  <svg class="scene-energy" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle cx="170" cy="110" r="64" opacity=".55" stroke-width=".75"/><path class="beam" pathLength="1" d="m177 71-29 42h21l-6 35 32-48h-22z" stroke-width="1.5" stroke-linejoin="round"/><path class="current" d="M27 110h79m128 0h79M111 58l-20-21m138 21 20-21M111 162l-20 21m138-21 20 21" stroke-width=".8"/><circle cx="27" cy="110" r="4"/><circle cx="313" cy="110" r="4"/></g></svg>
  <svg class="scene-alert" viewBox="0 0 340 220"><g fill="none" stroke="currentColor"><circle class="bell-wave" cx="170" cy="108" r="94" stroke-width=".7"/><circle cx="170" cy="108" r="64" stroke-width=".7" opacity=".6"/><path class="beam" pathLength="1" d="m170 72 34 64h-68z M170 94v20" stroke-width="1.5" stroke-linejoin="round"/></g><circle cx="170" cy="125" r="1.9" fill="currentColor"/></svg>
  <svg class="scene-status" viewBox="0 0 340 220"><g fill="none" stroke="currentColor" stroke-linejoin="round"><path class="beam" pathLength="1" d="M90 98v55l80 40 80-40V98 M170 138v55 M90 98l80 40 40-66-80-40z M170 138l80-40-40-26 M130 32l40 24" stroke-width="1.1"/><path d="M198 178v-30l16-8v30 M112 126l24 12v20l-24-12z M124 132v20 M112 136l24 12" stroke-width=".9" opacity=".8"/><circle cx="210" cy="104" r="6" stroke-width=".8" opacity=".7"/><path d="M170 16v10M40 152h17m226 0h17m-130 50v10" stroke-width=".7" opacity=".65"/></g><circle class="status-dot" cx="210" cy="160" r="3.4" fill="currentColor"/><circle class="status-dot" cx="124" cy="142" r="2.6" fill="currentColor"/></svg>`;
/* ---------- język: polski (teksty w kodzie) albo angielski (słownik EN, klucz = polski tekst) ---------- */
let LANG = 'pl';
const EN = {
  'Widoczny':'Visible','Adres na zakładce Osoby':'Address on the People tab','Ulica i miasto z aplikacji HA na telefonie. Domyślnie ukryte, bo pulpit mogą widzieć goście.':'Street and town from the HA app on the phone. Hidden by default, because guests may see the dashboard.',
  'Osoby':'People','osoba':'person','osób':'people','Bateria telefonu':'Phone battery','Ładuje się':'Charging','od {t}':'since {t}','Brak czujnika lokalizacji':'No location sensor','W domu: {n}':'At home: {n}','Poza domem: {n}':'Away: {n}','Włącz w aplikacji HA: {s}':'Enable in the HA app: {s}','Brak osób w Home Assistant.':'No people in Home Assistant.',
  'Wybierz czujnik zbiorczy albo jego składowe, żeby nie liczyć poboru dwa razy.':'Select the total sensor or its components to avoid counting power twice.',
  'Wybrane czujniki mocy':'Selected power sensors',
  'Zapisz':'Save','Miesiąc':'Month',
  'Koszt poboru z sieci. Średnia obejmuje dni od początku miesiąca, w tym dzisiejszy dzień.':'Grid import cost. The average covers the elapsed calendar days this month, including today.',
  'Koszty energii':'Energy costs',
  'Średni dzienny koszt w miesiącu':'Average daily cost this month',
  'Koszt prądu w miesiącu':'Electricity cost this month',
  'Koszt prądu dziś':'Electricity cost today',
  'Całkowite zużycie domu w miesiącu':'Total home consumption this month',
  'Całkowite zużycie domu dziś':'Total home consumption today',
  'Koszty urządzeń':'Device costs',
  'Szacunek':'Estimate',
  'Stała cena daje szacunek. Do taryf dynamicznych użyj statystyki kosztu z HA.':'A fixed rate gives an estimate. For dynamic tariffs use a Home Assistant cost statistic.',
  'Statystyka narastającego kosztu':'Cumulative cost statistic',
  'Statystyka zużycia domu':'Home consumption statistic',
  'Statystyka poboru z sieci':'Grid import statistic',
  'Kod waluty (np. EUR)':'Currency code (e.g. EUR)',
  'Stała cena za kWh':'Fixed price per kWh',
  'Ustawienia kosztów energii':'Energy cost settings',
  'Zapisano ustawienia kosztów.':'Cost settings saved.',
  'Nie udało się zapisać ustawień kosztów.':'Could not save cost settings.',
  'Sprawdź stawkę, walutę i identyfikatory statystyk.':'Check the rate, currency and statistic IDs.',
  // menu i ekran główny
  'Widoki dashboardu':'Dashboard views','Dom':'Home','Pokoje':'Rooms','Klimat':'Climate','Ogrzewanie':'Heating','Pogoda':'Weather','Energia':'Energy','Ochrona':'Security','Kosze':'Bins','Ustawienia':'Settings','Formuła 1':'Formula 1',
  'Status domu':'Home status','Aktualny czas':'Current time','Pokaż zdarzenie lub stan domu':'Show event or home status','Pobór prądu':'Power draw','Zamknij podgląd':'Close preview','Zamknij podgląd zdarzenia':'Close event preview',
  'Sceny':'Scenes','Teraz':'Now','Wszystkie pokoje':'All rooms','Ostatnie zdarzenia':'Recent events','Przełącz pokój':'Switch room','Zamknij':'Close',
  'Spokojnej nocy':'Good night','Dzień dobry':'Good morning','Miłego popołudnia':'Good afternoon','Dobry wieczór':'Good evening','Bez pokoju':'No room',
  'Wykryto alarm':'Alarm detected','wł.':'on','grzeje':'heating','Kosze dziś':'Bins today','Kosze jutro':'Bins tomorrow','Światła':'Lights','Ogrzewanie pracuje':'Heating is on','Stan urządzeń i pomieszczeń':'Devices and rooms',
  'Uwaga':'Attention','Dom odpoczywa':'Home is resting','Dom pracuje':'Home is busy','Spokojnie':'All calm',
  '{n} w pokojach':'{n} in rooms','światło':'light','światła':'lights','świateł':'lights','Zgaś wszystkie':'Turn all off','Zapal wszystkie':'Turn all on','tanio':'cheap','średnio':'average','drogo':'expensive','Brak czujnika mocy':'No power sensor',
  'czujnik':'sensor','czujniki':'sensors','czujników':'sensors','Okna zamknięte':'Windows closed','Pozostałe okna zamknięte':'Other windows closed','Brak odczytu okien':'No window readings','Brak odczytu':'No reading','i {n} więcej':'and {n} more',
  'Pokaż':'Show','Brak termostatu':'No thermostat','wyłączone':'off','cel':'target','Obniż temperaturę':'Lower temperature','Podwyższ temperaturę':'Raise temperature',
  'Zgaszone':'All off','Brak urządzeń':'No devices','encja':'entity','encje':'entities','encji':'entities','Otwórz':'Open','Zgaś światła':'Turn off lights','Zapal światła':'Turn on lights',
  'Brak pomieszczeń. Dodaj listę „rooms” w konfiguracji karty.':'No rooms. Add a “rooms” list to the card configuration.',
  'Dane demonstracyjne':'Demo data','Połączono z HA':'Connected to HA','Brak połączenia':'Offline','Włącz jasny motyw':'Switch to light theme','Włącz ciemny motyw':'Switch to dark theme',
  'pomieszczenie':'room','pomieszczenia':'rooms','pomieszczeń':'rooms','pomieszczeniu':'room','pomieszczeniach':'rooms','{n} wł. świateł':'{n} lights on','wszystkie światła zgaszone':'all lights off',
  'Brak połączenia z Home Assistantem':'No connection to Home Assistant','Zdarzenie':'Event','Energia · na żywo':'Energy · live','Stan domu':'Home status','Chwilowy pobór mocy domu':'Current power draw of the house',
  // stany encji
  'Brak encji':'No entity','Brak encji w HA':'Entity not found in HA','O':'At','Ostatnio':'Last','Wykryto':'Detected','Wykryto obecność':'Presence detected','Brak wykrycia':'Clear','Brak stanu':'No state',
  'Niedostępne':'Unavailable','Nieznany stan':'Unknown','Wł.':'On','Wył.':'Off','Grzanie':'Heat','Chłodzenie':'Cool','Grzanie i chłodzenie':'Heat/cool','Bezczynne':'Idle','Grzeje':'Heating','Chłodzi':'Cooling','Osuszanie':'Dry','Nawiew':'Fan only',
  'Otwarte':'Open','Zamknięte':'Closed','Zamknięty':'Locked','Odblokowany':'Unlocked','Rozbrojony':'Disarmed','Uzbrojony w domu':'Armed home','Uzbrojony poza domem':'Armed away','Tryb nocny':'Armed night','Odtwarzanie':'Playing','Wstrzymane':'Paused',
  'W domu':'Home','Poza domem':'Away','W stacji':'Docked','Sprząta':'Cleaning','Wraca':'Returning','Aktywne':'Active','Zakończone':'Finished','Czuwanie':'Standby','Doskonała':'Excellent','Dobra':'Good','Umiarkowana':'Moderate','Słaba':'Poor','Bardzo słaba':'Very poor',
  'Zakończony':'Finished','Błąd':'Error','Pracuje':'Running','Drukuje':'Printing','Przygotowanie':'Preparing','Pauza':'Paused','Gotowe':'Ready',
  'Noc':'Night','Urlop':'Vacation','Uzbrojony':'Armed','Uzbrajanie':'Arming','Oczekuje':'Pending',
  'Pochmurno':'Cloudy','Częściowe zachmurzenie':'Partly cloudy','Deszcz':'Rain','Ulewa':'Pouring','Słonecznie':'Sunny','Pogodna noc':'Clear night','Śnieg':'Snow','Mgła':'Fog','Wietrznie':'Windy',
  'Wyjątkowe warunki':'Exceptional','Grad':'Hail','Burza':'Thunderstorm','Burza z deszczem':'Thunderstorm with rain','Deszcz ze śniegiem':'Sleet','Wietrznie, chmury':'Windy and cloudy',
  // pokój i urządzenia
  'Zasilanie':'Power','Jasność':'Brightness','{on} z {n} wł.':'{on} of {n} on','Multimedia':'Media','Czujniki':'Sensors','Urządzenia':'Devices','Urządzenie':'Device',
  'Ten pokój nie ma jeszcze przypisanych urządzeń w konfiguracji karty.':'This room has no devices assigned in the card configuration yet.',
  'Dodaj listę „rooms” w konfiguracji karty, aby wybrać urządzenia tego pokoju.':'Add a “rooms” list to the card configuration to choose this room’s devices.',
  'Odtwórz / pauza':'Play / pause','Ciszej':'Volume down','Głośniej':'Volume up','Pełny':'Full','Tak':'Yes','Nie':'No',
  'Stan':'Status','Etap':'Stage','Pozostało':'Remaining','Postęp':'Progress','Koniec':'Ends','Warstwa':'Layer','Warstw':'Layers','Zadanie':'Job','Dysza':'Nozzle','Dysza · cel':'Nozzle · target','Stół':'Bed','Stół · cel':'Bed · target',
  'Filtr':'Filter','Porcje':'Portions','Wizyty dziś':'Visits today','Waga kota':'Cat weight','Czas wizyty':'Visit length','Użycia':'Uses','Ostatnia porcja':'Last portion','Bateria':'Battery','Pojemnik':'Bin','Zbiornik wody':'Water tank','Temperatura':'Temperature',
  'Czyszczenie':'Clean','Sprzątaj':'Clean','Do stacji':'Dock','Moc ssania':'Suction','Odkurzacz nie przyjął polecenia.':'The vacuum rejected the command.','Pralka':'Washer','Suszarka':'Dryer','Zmywarka':'Dishwasher','Zmywanie zakończone':'Dishes done','Nakarm':'Feed','Wstrzymaj':'Pause','Wznów':'Resume','Zatrzymaj':'Stop','Światło':'Light',
  // klimat i energia
  'wilgotność':'humidity','okno otwarte':'window open','Średnio {t} w {n}':'Average {t} across {n}','Brak odczytów temperatury':'No temperature readings','Na zewnątrz':'Outside','Pomieszczenia':'Rooms','Termostaty i klimatyzacja':'Thermostats and air conditioning',
  'Prąd':'Electricity','Gaz':'Gas','Moc teraz':'Power now','Prąd dziś':'Electricity today','Koszt':'Cost','Wczoraj':'Yesterday','Opłata stała':'Standing charge','Cena prądu':'Electricity price','Następna':'Next','Tanie grzanie':'Cheap heating','Gaz dziś':'Gas today','Objętość':'Volume','Stawka':'Rate',
  'Wszystkie światła zgaszone':'All lights off',
  'Średnia temperatura':'Average temperature',
  'Nic nie gra':'Nothing playing',
  'Gra: {n}':'Playing: {n}',
  'Następne wydarzenie':'Next event',
  'Brak kolejnych wydarzeń':'No upcoming events',
  'Najbliższy odbiór':'Next collection',
  'Brak nadchodzących odbiorów':'No upcoming collections',
  'Wygląd Aury':'Aura appearance',
  'Woda wczoraj':'Water yesterday','Woda':'Water','Ścieki':'Sewerage','Odczyt':'Reading','dziś':'today','Dom pobiera teraz {p}':'The house is drawing {p}','Zużycie i koszty z liczników':'Usage and costs from your meters','Liczniki':'Meters',
  'Nie znalazłem w Home Assistant encji wpisanych w „energy_page”.':'None of the entities in “energy_page” were found in Home Assistant.','Dodaj sekcję „energy_page” w konfiguracji karty.':'Add an “energy_page” section to the card configuration.',
  // ochrona
  'Brak skonfigurowanych czujników ochrony':'No security sensors configured','Nieznane odczyty: {n}':'Unknown readings: {n}','Niedostępne odczyty: {n}':'Unavailable readings: {n}',
  'Wszystko w porządku':'All good','brak odczytu':'no reading','Niepełne dane':'Incomplete data','Alarm!':'Alarm!','{n} bez odczytu':'{n} without a reading','słaba bateria':'low battery','słabe baterie':'low batteries','słabych baterii':'low batteries','Czujniki działają, nie ma alarmów':'Sensors are working, no alarms','Tryb ochrony':'Security mode','Okna':'Windows','Wycieki i czad':'Leaks and CO','Ruch i obecność':'Motion and presence',
  'Dzwonek':'Doorbell','Osoba':'Person','Ruch':'Motion','Kamera wyłączona':'Camera off','Spokój':'Quiet','Kamery':'Cameras','Grzej/chłodź':'Heat/cool','Grzej':'Heat','Chłodź':'Cool','Osusz':'Dry','Wentylator':'Fan','Niski':'Low','Średni':'Medium','Wysoki':'High','Średnio-niski':'Medium-low','Średnio-wysoki':'Medium-high','Cichy':'Quiet','Turbo':'Turbo','Mocny':'Strong','Domyślnie':'Default','Pełny ruch':'Full swing','Oba kierunki':'Both','Góra–dół':'Up–down','Lewo–prawo':'Left–right','Stały: góra':'Fixed: top','Stały: wyżej':'Fixed: upper','Stały: środek':'Fixed: middle','Stały: niżej':'Fixed: lower','Stały: dół':'Fixed: bottom','Ruch: góra':'Swing: top','Ruch: wyżej':'Swing: upper','Ruch: środek':'Swing: middle','Ruch: niżej':'Swing: lower','Ruch: dół':'Swing: bottom','Lewo':'Left','Lewo-środek':'Left-centre','Środek':'Centre','Prawo-środek':'Right-centre','Prawo':'Right','Normalny':'Normal','Sen':'Sleep','Aktywność':'Activity','Siła nawiewu':'Fan speed','Kierunek góra–dół':'Vertical swing','Kierunek lewo–prawo':'Horizontal swing','Tryb pracy':'Preset','Poprzedni':'Previous','Następny':'Next','Klimatyzacja nie przyjęła polecenia.':'The air conditioner rejected the command.','Brama nie przyjęła polecenia.':'The gate rejected the command.','Pozycja':'Position','roleta':'blind','rolety':'blinds','rolet':'blinds','Brak rolet w konfiguracji pokoi.':'No blinds in the room configuration.','{x} z {n}':'{x} of {n}','Otwórz':'Open','Rolety i bramy':'Blinds and gates','Rolety':'Blinds','zamknięte':'closed','otwarta':'open','otwarte':'open','otwartych':'open','Otwórz wszystkie':'Open all','Zamknij wszystkie':'Close all','Zamknij':'Close','Zatrzymaj':'Stop','Roleta nie przyjęła polecenia.':'The blind rejected the command.','Rolety nie przyjęły polecenia.':'The blinds rejected the command.','Zamki i bramy':'Locks and gates','Stuknij ponownie':'Tap again','Zamek nie przyjął polecenia.':'The lock rejected the command.','Odryglowane':'Unlocked','Domownicy':'Household','W domu {n}/{m}':'At home {n}/{m}','Pozostałe':'Other','Otwiera się':'Opening','Zamyka się':'Closing','Zamykanie':'Locking','Otwieranie':'Unlocking','Zacięty':'Jammed','{n} wł.':'{n} on','Brak podglądu':'No preview','Nagrywa':'Recording','Baterie czujników':'Sensor batteries','Dodaj sekcję „security_page” w konfiguracji karty.':'Add a “security_page” section to the card configuration.',
  // F1
  'stan toru':'track status','za {x}':'in {x}','dzień':'day','dni':'days','za {n} godz.':'in {n} h','za {n} min':'in {n} min','Sesja':'Session','Na żywo':'Live','{s} trwa':'{s} is on','Runda':'Round','z':'of','Tydzień wyścigowy':'Race week',
  'Pierwszy trening już blisko':'First practice is close','Pierwszy trening za {x}':'First practice in {x}','Lider {n} +{p} pkt':'Leader {n} +{p} pts','Brak danych':'No data','czekam na stan toru':'waiting for track status','lider':'leader',
  'Stan toru':'Track status','Okrążenie':'Lap','Do końca':'Remaining','Na torze':'At the track','tor':'track','Automatyzacja F1':'F1 automation','automatyzacja włączona':'automation on','automatyzacja wyłączona':'automation off','otwórz pokój z telewizorem':'open the TV room',
  'Sesja zaraz się zacznie':'Session about to start','trwa':'now','najbliżej':'next','godz.':'hrs','Do wyścigu':'Until the race','Wyścig {d} o {h}':'Race {d} at {h}','{n} okrążeń':'{n} laps','weekend ze sprintem':'sprint weekend','Następny wyścig':'Next race','zakończona':'finished',
  'runda':'round','po {x}':'after {x}','rundzie':'round','rundach':'rounds','Broni zwycięstwa':'Defending winner','start z':'started','Ostatni zwycięzcy':'Recent winners','Pole position → zwycięstwo':'Pole position → win','w ostatnich wyścigach tutaj':'in recent races here',
  'Nie dojeżdża do mety':'Did not finish','kierowców w ostatnich latach':'of drivers in recent years','Obrys toru':'Track outline','deszcz':'rain','wiatr':'wind','Kwalifikacje':'Qualifying','Wyścig':'Race','Okrążenia':'Laps','Tryb bez spoilerów':'No-spoiler mode','włączony':'on','wyłączony':'off',
  'wyścig':'race','wyścigi':'races','wyścigów':'races','Trening 1':'Practice 1','Trening 2':'Practice 2','Trening 3':'Practice 3','Kwalifikacje do sprintu':'Sprint qualifying',
  'Stan na torze':'On track','Pozycje':'Positions','Dyrekcja wyścigu':'Race control','Dom w trakcie wyścigu':'Home during the race','tylko podgląd':'view only','Plan weekendu':'Weekend schedule','Twój czas':'your time','Ostatni wyścig':'Last race','Kierowcy':'Drivers','Zespoły':'Teams',
  'O torze':'About the circuit','Pogoda na wyścig':'Race weather','Szybko':'At a glance',
  'Pozycje pojawią się, gdy sesja ruszy.':'Positions appear once the session starts.','Brak komunikatów.':'No messages.','Brak planu sesji.':'No session schedule.','Brak wyników.':'No results.','Wyniki ukryte, bo tryb bez spoilerów jest włączony.':'Results hidden: no-spoiler mode is on.',
  'Brak klasyfikacji.':'No standings.','Klasyfikacja ukryta, bo tryb bez spoilerów jest włączony.':'Standings hidden: no-spoiler mode is on.','Brak danych o torze.':'No circuit data.','Prognoza pojawi się bliżej wyścigu.':'The forecast appears closer to the race.',
  'Nie widzę integracji F1 Sensor w Home Assistant.':'The F1 Sensor integration was not found in Home Assistant.',
  'Zielona flaga':'Green flag','tor czysty, ścigamy się':'track clear, racing','Żółta flaga':'Yellow flag','uwaga, zdarzenie na torze':'caution, incident on track','Podwójna żółta':'Double yellow','niebezpieczeństwo na torze':'danger on track','Wirtualny SC':'Virtual SC',
  'neutralizacja na całym torze':'neutralised on the whole track','Koniec VSC':'VSC ending','zaraz wracamy do ścigania':'racing resumes shortly','stawka jedzie za samochodem bezpieczeństwa':'the field is behind the safety car','Czerwona flaga':'Red flag','sesja przerwana':'session stopped',
  'bezchmurnie':'clear','małe zachmurzenie':'mostly clear','pochmurno':'cloudy','mgła':'fog','mżawka':'drizzle','śnieg':'snow','przelotny deszcz':'showers','burza':'thunderstorm',
  // kosze
  'czarny':'black','brązowy':'brown','żółty':'yellow','metale i tworzywa':'metals and plastics','Własny harmonogram':'Your own schedule','zielony':'green','niebieski':'blue','szary':'grey','fioletowy':'purple','czerwony':'red','{c} kosz':'{c} bin',
  'recykling':'recycling','odpady ogrodowe':'garden waste','odpady spożywcze':'food waste','szkło':'glass','papier':'paper','odpady zmieszane':'general waste',
  'jutro':'tomorrow','za {n} dni':'in {n} days','Najbliższy odbiór {r}':'Next collection {r}','Wczytuję harmonogram odbiorów…':'Loading the collection schedule…','Kalendarz nie ma żadnych przyszłych odbiorów.':'The calendar has no upcoming collections.',
  'Odbiór jest dziś. Kosze powinny już stać przy drodze.':'Collection is today. The bins should already be out.','Wystaw dziś wieczorem.':'Put them out this evening.','Co wystawić jako następne':'What goes out next',
  'Kolejne terminy pojawią się, gdy rada je opublikuje.':'More dates will appear once the council publishes them.','Najbliższe terminy dla każdego kosza':'Next date for each bin','Nadchodzące odbiory':'Upcoming collections','Źródło':'Source',
  // pogoda
  'z kierunku {d}':'from {d}','wg prognozy na tę godzinę':'from the forecast for this hour','Wiatr':'Wind','Kierunek':'Direction','Wilgotność':'Humidity','Punkt rosy':'Dew point','Ciśnienie':'Pressure','Zachmurzenie':'Cloud cover','Indeks UV':'UV index','Widoczność':'Visibility',
  'Słońce':'Sun','wschód':'sunrise','zachód':'sunset','Wschód':'Sunrise','Zachód':'Sunset','Dziś':'Today','Jutro':'Tomorrow','Kalendarz':'Calendar','cały dzień':'all day','teraz':'now','wydarzenie':'event','wydarzenia':'events','wydarzeń':'events','{x} w najbliższych {d} dniach':'{x} in the next {d} days','Brak wydarzeń w najbliższych {d} dniach.':'No events in the next {d} days.','Ukryj szczegóły wydarzeń':'Hide event details','Wczytuję kalendarz…':'Loading the calendar…','Brak odczytu: {n} z {m} kalendarzy':'No reading: {n} of {m} calendars','Brak odczytu kalendarza z Home Assistant.':'Could not read the calendar from Home Assistant.','Czekam na prognozę z Home Assistant…':'Waiting for the forecast from Home Assistant…','Prognoza niedostępna w Home Assistant.':'Forecast unavailable in Home Assistant.','Najbliższe godziny':'Next hours','Kolejne dni':'Next days',
  'Brak encji pogody w Home Assistant.':'No weather entity in Home Assistant.',
  // ogrzewanie
  'brak połączenia':'offline','grzeje – kocioł pracuje':'heating – boiler on','temperatura osiągnięta':'temperature reached','zawór {v}otwarty – grzeje':'valve {v}open – heating','zawór {v}otwarty – czeka na kocioł':'valve {v}open – waiting for the boiler','zawór zamknięty':'valve closed',
  'Komfort':'Comfort','termostat główny':'main thermostat','Auto: {s} wraca do swojego harmonogramu. Pokoje bez zmian.':'Auto: {s} returns to its own schedule. Rooms unchanged.','Komfort: {s} {a}°, pozostałe pokoje {b}°.':'Comfort: {s} {a}°, other rooms {b}°.',
  'Eco: {s} oszczędnie, pozostałe pokoje {b}°.':'Eco: {s} economy, other rooms {b}°.','Boost: wszystkie pokoje +{b}° od obecnej zadanej, bez automatycznego powrotu.':'Boost: all rooms +{b}° above their current target, no automatic return.',
  '{m} ustawiony':'{m} set','Termostat nie przyjął zmiany.':'The thermostat rejected the change.','Termostat':'Thermostat','Wyłączone':'Off','instalacja na żywo':'live system','Kocioł':'Boiler','Czuwa':'Standby','Żądanie ciepła':'Heat demand','TAK – grzeje':'YES – heating','Nie – czuwa':'No – standby',
  'Aktywne obiegi':'Active circuits','Pompa obiegowa':'Circulation pump','pracuje':'running','stop':'stopped','grzejnik':'radiator','Podłogówka':'Floor heating','włączona':'on','wył.':'off','Dodaj pokoje w „heating_page → rooms”.':'Add rooms under “heating_page → rooms”.',
  'Stuknij ponownie, aby ustawić.':'Tap again to apply.','Tryb zmienia termostaty dopiero po drugim stuknięciu.':'A mode changes the thermostats only on the second tap.','koszt':'cost','Tryb ogrzewania':'Heating mode','Praca kotła dziś':'Boiler runtime today','według kotła':'from the boiler',
  'według żądań termostatu':'from thermostat demand','pokoje proszą o ciepło':'rooms calling for heat','Pokoje proszą o ciepło':'Rooms calling for heat','stan wg: {s}':'status from: {s}','Tryb systemu':'System mode','czuwa':'standby',
  // ustawienia
  'Jasny':'Light','Ciemny':'Dark','Jak w systemie':'System','Ten ekran':'This screen','Te ustawienia zapamiętuje to urządzenie. Inne ekrany mają własny wybór.':'These settings are remembered on this device. Other screens keep their own choice.','Język':'Language','Jakość powietrza':'Air quality','jakość powietrza':'air quality','Bardzo dobra':'Very good','Dobra':'Good','Umiarkowana':'Moderate','Dostateczna':'Sufficient','Zła':'Poor','Bardzo zła':'Very poor','Indeks':'Index','Menu':'Menu','Górne':'Top','Boczne':'Side','Dolne':'Bottom','Więcej':'More','Zwiń':'Close','Animacje':'Animations','Zawsze':'Always','Stop po {n} min bez dotyku':'Stop after {n} min without touch','Stop po {n} s bez dotyku':'Stop after {n} s without touch','Wyłączone':'Off','Jak w Home Assistant':'Same as Home Assistant','Pulpit':'Dashboard',
  'Pokoje i urządzenia zmieniasz w konfiguracji karty (lista „rooms”).':'Rooms and devices are set in the card configuration (the “rooms” list).','Pulpit może zmieniać tylko administrator.':'Only an administrator can change the dashboard.','Edytuj pulpit':'Edit dashboard','Pokaż menu HA':'Show HA menu',
  'Konto':'Account','administrator':'administrator','użytkownik':'user','Połączenie':'Connection','Połączono':'Connected','Wersja HA':'HA version','Urządzenia, integracje, użytkownicy i pozostałe pulpity ustawia się w Home Assistant.':'Devices, integrations, users and other dashboards are managed in Home Assistant.',
  'Otwórz ustawienia Home Assistant':'Open Home Assistant settings','widoczna w menu':'shown in the menu','ukryta':'hidden','brak danych w Home Assistant':'no data in Home Assistant','Ukryj zakładkę {n}':'Hide the {n} tab','Pokaż zakładkę {n}':'Show the {n} tab','Zakładki w menu':'Menu tabs',
  'Wybierz, które zakładki mają być widoczne na tym urządzeniu. Wybór zapamiętuje przeglądarka, jak motyw. Dla wszystkich urządzeń ustawisz to w konfiguracji karty (<code>hidden_tabs</code>). Dom i Ustawienia są zawsze widoczne.':'Choose which tabs are shown on this device. The browser remembers the choice, like the theme. To set it for every device, use <code>hidden_tabs</code> in the card configuration. Home and Settings are always shown.',
  'pokoje':'rooms','ochrona':'security','ogrzewanie':'heating','pokój':'room','pokoi':'rooms','Gotowa konfiguracja':'Ready-made configuration',
  'Karta sama dobrała z obszarów Home Assistanta: {parts} ({rooms}, {ents}). Skopiuj YAML, wklej go w edytorze pulpitu (⋮ → Edytuj pulpit → ⋮ → Edytor kodu) w miejsce tej karty, popraw nazwy i dopisz urządzenia.':'The card picked these from your Home Assistant areas: {parts} ({rooms}, {ents}). Copy the YAML and paste it in the dashboard editor (⋮ → Edit dashboard → ⋮ → Raw configuration editor) in place of this card, then rename things and add devices.',
  'Pulpit używa Twojej konfiguracji. Poniżej to, co karta z niej odczytała.':'The dashboard uses your configuration. Below is what the card read from it.','Ukryj YAML':'Hide YAML','Pokaż YAML':'Show YAML','Kopiuj':'Copy','Skopiowano YAML do schowka':'YAML copied to the clipboard',
  'Ustawienia Aura domu':'Aura domu settings',
  'Górna część Domu (zegar i kula)':'Top of the Home screen (clock and orb)','Dopasuj do ekranu':'Fit to screen','Duża':'Large','Mała':'Compact','Ukryta':'Hidden',
  'Po ukryciu pokazuje się tylko przy zdarzeniu lub alarmie.':'When hidden, it only appears for an event or an alarm.','Wielkość wszystkiego na ekranie':'Size of everything on the screen',
  'Karty na Domu':'Home screen cards','Wybierz karty w części „Teraz” i ich kolejność. Wybór zapamiętuje to urządzenie.':'Choose the cards under Now and their order. Your choice is remembered on this device.',
  'Brak danych, karta się nie pokaże':'No data, so this card will not appear','Przesuń wyżej: {n}':'Move up: {n}','Przesuń niżej: {n}':'Move down: {n}','Ukryj kartę: {n}':'Hide card: {n}','Pokaż kartę: {n}':'Show card: {n}',
  'Dla bezpieczeństwa Aura nadal chroni to urządzenie jak bramę lub drzwi. Wskazuje na to Home Assistant albo konfiguracja karty. Jeśli to na pewno roleta, popraw klasę w Home Assistant, listę „locks” albo „type”.':'For safety, Aura still protects this device like a gate or door because Home Assistant or the card configuration says it is one. If you are sure it is a blind, correct its class in Home Assistant, the “locks” list or its “type”.',
  'Części samochodu są zawsze chronione. Jeśli to nie jest część samochodu, wybierz „To nie jest samochód”.':'Car parts are always protected. If this is not part of a car, choose “Not a car”.',
  'Wybierz pokój…':'Choose a room…','Wybierz pokój. Bez niego to urządzenie nie pojawi się na pulpicie.':'Choose a room. Without one, this device will not appear on the dashboard.',
  'Aura nie wie, czym jest to urządzenie. Wybierz kategorię „Światło” albo „Wentylator”, żeby pokazać je w pokoju.':'Aura cannot tell what this device is. Choose the Light or Fan category to show it in the room.',
  'Przepływ energii':'Energy flow','Wystaw {d} wieczorem.':'Put them out on {d} evening.','Przywróć domyślne':'Restore defaults','Gdy ekran wygląda źle, a Ustawień nie widać: dopisz #reset na końcu adresu pulpitu.':'If the screen looks wrong and Settings can’t be reached, add #reset to the end of the dashboard address.',
  'Stuknij ponownie, aby przywrócić domyślne ustawienia tego ekranu.':'Tap again to restore the default settings of this screen.','Przywrócono domyślne ustawienia tego ekranu.':'This screen’s settings are back to defaults.','ładuje':'charging','Kopia nie zawiera poprawnych ustawień.':'The backup has no valid settings.','Kopia jest pusta. Stuknij „Wczytaj” ponownie, aby usunąć {n}.':'The backup is empty. Tap “Restore” again to remove {n}.',
  'Wczytano {n}, pominięto błędne: {m}.':'Restored {n}, skipped invalid: {m}.','Cofnij wczytanie':'Undo restore','Przywrócono ustawienia sprzed wczytania kopii.':'Settings from before the restore are back.',
  'ustawienie':'setting','ustawienia':'settings','ustawień':'settings','Kopia ustawień jest za duża.':'The settings backup is too large.','podłączony':'plugged in','podłączony, nie ładuje':'plugged in, not charging','nie ładuje':'not charging','Ładowarka':'Charger','Zasięg':'Range','auto':'car','Sieć':'Grid','Fotowoltaika':'Solar','Magazyn energii':'Home battery','Magazyn {n}':'Battery {n}',
  'pobór z sieci':'importing','oddawanie do sieci':'exporting','Pobrano dziś':'Imported today','Oddano dziś':'Exported today','Instalacje':'Arrays','Moc':'Power',
  'rozładowanie':'discharging','ładowanie':'charging','Naładowano dziś':'Charged today','Oddano z magazynu dziś':'Discharged today','PV':'Solar','magazyn':'battery','Pobór domu':'Home use',
  'Dostosuj':'Customise','Zakończ':'Done','Stuknij urządzenie, aby je ukryć, zmienić nazwę, kategorię albo pokój. Zmiany działają tylko w Aura domu.':'Tap a device to hide it or change its name, category or room. Changes only apply in Aura domu.',
  'Czujnik temperatury':'Temperature sensor','Czujnik wilgotności':'Humidity sensor','Automatycznie':'Automatic','Ukryte w tym pokoju':'Hidden in this room',
  'Ukryj w Aura domu':'Hide in Aura domu','Pokaż w Aura domu':'Show in Aura domu','Nazwa w Aura domu':'Name in Aura domu','Kategoria':'Category','Pokój':'Room',
  'Roleta / zasłona':'Blind / curtain','Markiza':'Awning','Okno':'Window','Brama':'Gate','Drzwi':'Door','Przepustnica':'Damper','Inne':'Other','Samochód':'Car',
  'To nie jest samochód':'Not a car','To jest samochód':'This is a car','Strumień kamery':'Camera stream','Przywróć automat':'Reset to automatic','Szczegóły w Home Assistant':'Details in Home Assistant',
  'Rozpoznane: {k}':'Detected: {k}','Przywrócono ustawienia automatyczne.':'Automatic settings restored.',
  'Urządzenia w Aura':'Devices in Aura','Wyszukaj urządzenie, aby je ukryć, zmienić nazwę, kategorię albo pokój. W pokoju to samo zrobisz przyciskiem „Dostosuj”.':'Search for a device to hide it or change its name, category or room. In a room, use the Customise button.',
  'Szukaj urządzenia…':'Search devices…','Zmienione':'Changed','Ukryte':'Hidden','Do sprawdzenia':'To check',
  'ukryte':'hidden','nazwa':'name','kategoria':'category','samochód':'car',
  'Nic tu jeszcze nie zmieniono.':'Nothing changed yet.','Brak ukrytych urządzeń.':'No hidden devices.','Nic do sprawdzenia.':'Nothing to check.','{n} więcej — zawęź wyszukiwanie':'{n} more — refine the search','Zapis':'Saved in','Twoje konto HA · wszystkie Twoje urządzenia':'Your HA account · all your devices','Tylko ta przeglądarka':'This browser only','Twoje zmiany':'Your changes','Domyślne dla domu':'Home defaults',
  'Ukryte, przemianowane i ręcznie wybrane urządzenia zapisują się na Twoim koncie Home Assistanta i działają na każdym Twoim urządzeniu. Kopia przenosi je na inne konto, np. tabletu na ścianie. Karta nie zmienia niczego w Home Assistant.':'Hidden, renamed and manually chosen devices are saved on your Home Assistant account and apply on all your devices. A backup copy moves them to another account, such as a wall tablet. The card never changes anything in Home Assistant.',
  'Kopia ustawień':'Back up settings','Wczytaj kopię':'Restore backup','Wklej kopię ustawień':'Paste the settings backup','Wczytaj':'Restore','Skopiowano kopię ustawień do schowka':'Settings backup copied to the clipboard',
  'To nie jest kopia ustawień Aura domu.':'This is not an Aura domu settings backup.','Ustawienia wczytane.':'Settings restored.','Nie udało się zapisać ustawień w Home Assistant. Zostały w tej przeglądarce.':'Could not save settings to Home Assistant. They are kept in this browser.',
  'Przeglądarka nie pozwala na schowek. Zaznacz tekst poniżej i skopiuj ręcznie.':'The browser blocks the clipboard. Select the text below and copy it manually.',
  'Przeglądarka nie pozwala na schowek. Zaznacz YAML poniżej i skopiuj ręcznie.':'The browser blocks the clipboard. Select the YAML below and copy it manually.',
  // komunikaty i zdarzenia
  'Urządzenie nie przyjęło polecenia.':'The device rejected the command.','Odtwarzacz nie przyjął polecenia.':'The player rejected the command.','Nie udało się zmienić trybu.':'Could not change the mode.','Home Assistant nie przyjął polecenia.':'Home Assistant rejected the command.',
  'Nie udało się zmienić jasności.':'Could not change the brightness.','Nie udało się zapalić świateł':'Could not turn on the lights','Nie udało się zgasić świateł':'Could not turn off the lights','Nie udało się zgasić świateł.':'Could not turn off the lights.','Zgaszono {n}':'Turned off {n}',
  'Termostat nie przyjął temperatury.':'The thermostat rejected the temperature.','Nie udało się włączyć sceny.':'Could not activate the scene.','Suszenie zakończone':'Drying finished','Pranie zakończone':'Washing finished','Dzwonek do drzwi':'Doorbell',
  'Czujnik wykrył zdarzenie alarmowe':'A sensor detected an alarm event','Zarejestrowano naciśnięcie dzwonka':'The doorbell was pressed','Program dobiegł końca':'The program has finished',
  'Szybkie menu w pokojach':'Quick menu in rooms','Szybkie menu':'Quick menu','Włączone':'On','Dodaje ikony na kafelkach pokoi. Stuknij ikonę albo przytrzymaj żarówkę, aby otworzyć menu.':'Adds icons to room tiles. Tap an icon or hold the bulb to open the menu.','Słabo':'Dim','Średnio':'Medium','Jasno':'Bright','Do połowy':'Halfway','Cieplej':'Warmer','Chłodniej':'Cooler',
  'Odblokuj':'Unlock','Zablokuj':'Lock','Dodaj czujnik mocy sieci w panelu Energia w Home Assistant, aby zobaczyć bieżące zużycie domu.':'Add a grid power sensor in the Home Assistant Energy dashboard to see your home\'s current consumption.',
  'Telewizor':'TV','Soundbar':'Soundbar','Głośnik':'Speaker','Radio':'Radio','Amplituner':'Receiver','Wybrano':'Chosen','Schowane':'Hidden','Rodzaj urządzenia':'Device type','Schowaj w Aura domu':'Hide in Aura domu','Przypnij do Domu':'Pin to Home','Przypięte':'Pinned','Przypięte do Domu: {n} z {m}':'Pinned to Home: {n} of {m}','Nie są pokazywane w Aura domu.':'They aren\'t shown in Aura domu.','schowane ręcznie':'hidden by you','aplikacja w telefonie, nie urządzenie':'a phone app, not a device','integracja, nie urządzenie':'an integration, not a device','niedostępne od ponad doby':'unavailable for more than a day','Nie znalazłem odtwarzaczy w Home Assistant.':'No media players found in Home Assistant.','Graj':'Play','Stop':'Stop','Włącz':'Turn on','Wyłącz':'Turn off','Stuknij':'Tap','Przytrzymaj: menu':'Hold: menu',
  'Otwarcie zaworu {v}%':'Valve {v}% open',
  'Zaryglowane':'Locked',
  'Alarm':'Alarm',
  'Pokaż wszystkie ({n})':'Show all ({n})',
  'Pokaż tylko słabe':'Show only low',
  'Wszystkie baterie są naładowane.':'All batteries are fine.',
  'Sekcje ochrony':'Security sections',
  'Wybierz sekcje i ich kolejność. Wybór zapamiętuje to urządzenie.':'Choose the sections and their order. This device remembers your choice.',
  'Kamery na żywo':'Live cameras',
  'Obraz na żywo zużywa więcej danych. Działa tylko, gdy ta zakładka jest otwarta.':'Live video uses more data. It only runs while this tab is open.',
  'Ukryj sekcję: {n}':'Hide section: {n}',
  'Pokaż sekcję: {n}':'Show section: {n}',
  'Czujniki energii':'Energy sensors',
  'Sieć – moc':'Grid power',
  'Panele – moc':'Solar power',
  'Magazyn – moc':'Battery power',
  'Magazyn – naładowanie':'Battery charge',
  'Dodaj':'Add',
  'Usuń: {n}':'Remove: {n}',
  'Odwróć kierunek: {n}':'Flip direction: {n}',
  'z panelu Energia HA':'from the HA Energy dashboard',
  'Wybierz czujnik':'Choose a sensor',
  'Brak pasujących czujników':'No matching sensors',
  'Wybierz czujniki mocy, gdy panel Energia w HA ich nie ma. Możesz dodać kilka instalacji PV i magazynów. Zapis: Twoje konto HA.':'Choose power sensors when the HA Energy dashboard doesn’t have them. You can add several solar systems and batteries. Saved to your HA account.',
  'Magazyn: plus to rozładowanie. Sieć: plus to pobór. Gdy czujnik liczy odwrotnie, stuknij ⇅.':'Battery: plus means discharging. Grid: plus means power from the grid. If a sensor counts the other way, tap ⇅.',
  'Kolejność pokoi':'Room order',
  'Ustaw kolejność pokoi na każdym piętrze. Zapis: Twoje konto HA.':'Set the order of rooms on each floor. Saved to your HA account.',
  'Otwórz drzwi':'Open door',
  'Obrazek na górze':'Picture at the top',
  'Duży':'Large',
  'Mały':'Small',
  'Ukryty':'Hidden',
  'kamera':'camera',
  'kamery':'cameras',
  'kamer':'cameras',
  'Ta sekcja jest ukryta. Pokażesz ją w „Dostosuj”.':'This section is hidden. You can show it in “Customise”.',
  'Pokaż: {n}':'Show: {n}',
  'Ukryj: {n}':'Hide: {n}',
  'Piętro':'Floor',
  'Pokoje i piętra':'Rooms and floors',
  'Ustaw kolejność pokoi i ukryj pokoje albo całe piętra, których nie potrzebujesz. Zapis: Twoje konto HA.':'Set the room order and hide rooms or whole floors you don’t need. Saved to your HA account.',
  'Ukryj żarówki z grup świateł':'Hide bulbs that belong to light groups',
  'Grupa zostaje, znikają jej pojedyncze żarówki.':'The group stays, its single bulbs are hidden.',
  'Z panelu Energia HA':'From the HA Energy dashboard',
  'Brak':'None',
  'Aktualizacja Aura domu zachowuje ustawienia z tej karty i konfigurację YAML pulpitu. Nadpisuje tylko plik aura-domu.js, więc nie zmieniaj go ręcznie.':'Updating Aura domu keeps the settings from this card and your dashboard YAML. It only replaces the aura-domu.js file, so don’t edit that file by hand.',
  'Piłka nożna':'Football',
  'Piłka':'Football',
  'Do meczu':'Until the match',
  'min':'min',
  'Mecz zakończony':'Full time',
  'Brak zaplanowanego meczu':'No match scheduled',
  'Nie widzę integracji Team Tracker z drużyną piłkarską w Home Assistant.':'I can’t find the Team Tracker integration with a football team in Home Assistant.',
  '{n}. miejsce':'{n}th place',
  'Ulubiona: {n}':'Favourite: {n}',
  'wynik ukryty':'score hidden',
  'Najbliższy mecz':'Next match',
  'u siebie':'home',
  'na wyjeździe':'away',
  'W':'W',
  'R':'D',
  'P':'L',
  'Ostatni wynik':'Last result',
  'Wynik ukryty, bo tryb bez spoilerów jest włączony.':'Score hidden because spoiler-free mode is on.',
  'Forma – {n}':'Form – {n}',
  'Tabela – {n}':'Table – {n}',
  'liga':'league',
  'Tabela ukryta, bo tryb bez spoilerów jest włączony.':'Table hidden because spoiler-free mode is on.',
  'Pokaż mniej':'Show less',
  'Cała tabela':'Full table',
  'Terminarz':'Fixtures',
  'następne {n}':'next {n}',
  'dom':'home',
  'wyjazd':'away',
  'Tabela i terminarz pojawią się, gdy w Home Assistant jest integracja, która je podaje (np. Soccer Live), albo po wskazaniu encji w „football”.':'The table and fixtures appear when a Home Assistant integration provides them (for example Soccer Live), or when you set the entities in “football”.',
  'Sport':'Sport',
  'Co śledzić':'What to follow',
  'F1 i piłka nożna':'F1 and football',
  'Ukryj sport':'Hide sport',
  'F1 wymaga integracji F1 Sensor.':'F1 needs the F1 Sensor integration.',
  'Piłka nożna wymaga integracji Team Tracker (HACS, za darmo) z drużyną piłkarską.':'Football needs the Team Tracker integration (HACS, free) with a football team.',
  'Ulubiona drużyna':'Favourite team',
  'Wyniki piłkarskie':'Football scores',
  'Pokazuj wyniki':'Show scores',
  'Bez spoilerów':'No spoilers',
  'Herby drużyn':'Team badges',
  'Tarcze Aury':'Aura shields',
  'Logo z integracji':'Logos from the integration',
  'Wybór zapamiętuje to urządzenie.':'This device remembers your choice.',
  'Temperatura domu':'House temperature',
  'Co pokazuje kafelek Klimat na Domu, pigułka pod powitaniem i nagłówek zakładki Klimat.':'What the Climate tile on Home, the pill under the greeting and the Climate tab header show.',
  'Jedno pomieszczenie':'One room',
  'Średnia wszystkich':'Average of all rooms',
  'Średnia wybranych':'Average of selected rooms',
  'Nie ma termostatu, więc Aura pokazuje średnią temperaturę pomieszczeń.':'There is no thermostat, so Aura shows the average room temperature.',
  'Wybierz pomieszczenie.':'Choose a room.',
  'Pomieszczenie pominięte w średniej zostaje widoczne w Pokojach i w Klimacie.':'A room left out of the average still shows in Rooms and Climate.',
  'Pomiń w średniej: {n}':'Leave out of the average: {n}',
  'Licz w średniej: {n}':'Count in the average: {n}',
  'Zapis: Twoje konto HA.':'Saved to your HA account.',
  'średnia':'average',
  'Temperatura: {n}':'Temperature: {n}',
  'Edytuj':'Edit',
  'Wczytuję kalendarz.':'Loading the calendar.',
  'Dzisiaj':'Today',
  'sek.':'s',
  'Kolejka {n}':'Matchday {n}',
  'Ulubione: {n}':'Favourite: {n}',
  'Mecz trwa':'Match in progress',
  'Kolejny mecz':'Next match',
  'M':'P',
  'Pkt':'Pts',
  'Ostatnie mecze – {n}':'Recent matches – {n}',
  'Liga':'League',
  'Ligi i drużyny dodajesz w integracji Team Tracker, np. Ekstraklasa, Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Liga Portugal.':'Add leagues and teams in the Team Tracker integration, for example Ekstraklasa, Premier League, La Liga, Bundesliga, Serie A, Ligue 1 or Liga Portugal.',
  'Najwyżej {n} czujników.':'At most {n} sensors.',
  'Zakończ wybór':'Done',
  'Koszty liczone od teraz.':'Costs are counted from now.',
  'Przywrócono pełne okresy kosztów.':'Full cost periods are back.',
  'Liczone od: {d}':'Counted from: {d}',
  'Liczone od początku dnia i miesiąca.':'Counted from the start of the day and month.',
  'Reset zaczyna liczenie kosztów i zużycia od teraz. Ceny, czujniki i historia w Home Assistant zostają.':'A reset starts counting costs and usage from now. Prices, sensors and the history in Home Assistant stay.',
  'Stuknij ponownie, aby wyzerować':'Tap again to reset',
  'Zeruj naliczanie':'Reset counting',
  'Przywróć pełne okresy':'Restore full periods',
  'Zużycie na karcie Energia':'Usage on the Energy card','w tym tygodniu':'this week','w tym miesiącu':'this month','w tym okresie':'this period','w tym kwartale':'this quarter','w tym roku':'this year','od {d}':'since {d}','automatycznie':'automatic','Razem':'Total','pominięte (inny okres albo podwójne liczenie): {n}':'left out (other period or counted twice): {n}','Bez wyboru Aura szuka liczników miesięcznych (np. z taryfami) i je sumuje.':'With nothing chosen, Aura looks for monthly meters (for example with tariffs) and adds them up.','Gniazdka':'Sockets','Gniazdko':'Socket','Ceny prądu':'Electricity prices','Wykres cen prądu':'Electricity price chart','nie znaleziono':'not found','Ukryj wykres':'Hide the chart','Min.':'Min','Maks.':'Max','normalnie':'normal','Ceny na jutro jeszcze niedostępne.':'Prices for tomorrow are not available yet.','Ceny na dziś i jutro z Nord Pool, Octopus Energy, Energi Data Service, ENTSO-e, Amber i podobnych integracji. Wykres pojawia się na zakładce Energia.':'Prices for today and tomorrow from Nord Pool, Octopus Energy, Energi Data Service, ENTSO-e, Amber and similar integrations. The chart shows on the Energy tab.',
  'Przewiń zakładki w lewo':'Scroll tabs left','Przewiń zakładki w prawo':'Scroll tabs right',
  'Kalendarz koszy':'Bin calendar','Temperatura na zewnątrz':'Outdoor temperature','z prognozy pogody':'from the weather forecast','Dom i domownicy':'Home and household','Zamiast YAML. Zapis: Twoje konto HA, wszystkie urządzenia.':'Instead of YAML. Saved to your HA account, all devices.','Przyciski pod kulą na Domu: sceny, skrypty, światła, przełączniki. Nazwę zmienisz w oknie urządzenia.':'Buttons under the orb on Home: scenes, scripts, lights, switches. Change the name in the device window.','Teraz: wszystkie pokoje. Zakładka Pokoje zawsze pokazuje wszystkie.':'Now: all rooms. The Rooms tab always shows all of them.','Wybierz pokoje':'Choose rooms','Wybierz osoby':'Choose people','Wybierz kalendarze':'Choose calendars','To urządzenie jest w Aurze tylko do podglądu.':'This device is view-only in Aura.','Kalendarze':'Calendars','Szybkie akcje':'Quick actions','Pokoje na Domu':'Rooms on Home','Najwyżej {n} pozycji.':'At most {n} items.','Pozwól sterować':'Allow control','Tylko podgląd':'View only','Licz w ocenie Ochrony':'Count in Security status','Nie licz w ocenie Ochrony':'Don’t count in Security status','Wszystkie osoby z Home Assistant':'All people from Home Assistant','Wszystkie kalendarze':'All calendars',
  'Ikona':'Icon','Np. urodziny, spotkanie. Oddziel przecinkami. Wydarzenie z którymkolwiek słowem w nazwie nie pokaże się w Aurze.':'For example birthday, meeting. Separate with commas. An event with any of these words in its name won’t show in Aura.','Ukryj wydarzenia ze słowami':'Hide events with these words','Zapisano':'Saved','Scena':'Scene','Relaks':'Relax','Film':'Movie','Dzień':'Day','Wyjście':'Leaving','Ciepło':'Warmth','Ogród':'Garden','Start':'Start',
  'Najprościej: wskaż czujniki kosztu z Home Assistant, np. koszt miesiąca z opustem albo prognozę rachunku. Zapis: Twoje konto HA.':'Easiest: choose cost sensors from Home Assistant, for example the month’s cost with a discount or a bill forecast. Saved to your HA account.','Bez czujników Aura liczy koszt sama: z ceny za kWh albo ze statystyk Home Assistant.':'Without sensors, Aura works out the cost itself: from the price per kWh or from Home Assistant statistics.','Prognoza rachunku':'Bill forecast','Liczone przez Aurę':'Worked out by Aura','Waluta (puste = z Home Assistant)':'Currency (empty = from Home Assistant)',
  'Aktualna cena':'Current price','Najniższa cena':'Lowest price','Najwyższa cena':'Highest price',
  'Czujnik mocy':'Power sensor',
  'Zegar':'Clock','24 h':'24 h','12 h (AM/PM)':'12 h (AM/PM)',
  'Czujnik':'Sensor','Zamek':'Lock','Ogień':'Fire','Gotowanie':'Cooking','Kąpiel':'Bath','Pranie':'Laundry',
};
// języki spoza kodu (i18n/<kod>.json): przy budowaniu w to miejsce trafiają słowniki {nazwa, locale, and, wind, plural,
// countries, strings}; w src zostaje pusty obiekt. Tekst bez tłumaczenia w danym języku pokazuje się po angielsku.
const I18N = {/*I18N*/};
const LANG_LOCALE = {pl:'pl-PL',en:'en-GB'};
const langCodes = () => ['pl','en',...Object.keys(I18N)];
const langName = code => ({pl:'Polski',en:'English'})[code] || I18N[code]?.name || code;
const T = (text, vars) => {
  const own = LANG !== 'pl' && LANG !== 'en' ? I18N[LANG]?.strings : null;
  let out = LANG === 'pl' ? text : own && Object.prototype.hasOwnProperty.call(own,text) && own[text] ? own[text] : Object.prototype.hasOwnProperty.call(EN,text) ? EN[text] : text;
  if (vars) out = String(out).replace(/\{(\w+)\}/g,(m,k)=>k in vars ? String(vars[k]) : m);
  return out;
};
const loc = () => I18N[LANG]?.locale || LANG_LOCALE[LANG] || 'en-GB';
const setLang = lang => { if (lang === LANG) return; LANG = lang; number = new Intl.NumberFormat(loc(),{maximumFractionDigits:1}); rateNumber = new Intl.NumberFormat(loc(),{maximumFractionDigits:4}); };
const labels = {light:'Światła',switch:'Przełączniki',climate:'Termostaty i klima',sensor:'Czujniki',binary_sensor:'Czujniki dwustanowe',weather:'Pogoda',media_player:'Multimedia',cover:'Rolety i bramy',fan:'Wentylatory',vacuum:'Odkurzacze',camera:'Kamery',lock:'Zamki',alarm_control_panel:'Alarmy',automation:'Automatyzacje',script:'Skrypty',scene:'Sceny',person:'Osoby',device_tracker:'Lokalizacja',update:'Aktualizacje',button:'Przyciski',event:'Zdarzenia',input_boolean:'Przełączniki pomocnicze',number:'Pola liczbowe',select:'Listy wyboru',humidifier:'Nawilżacze',water_heater:'Podgrzewacze wody',calendar:'Kalendarze',timer:'Minutniki',sun:'Słońce',counter:'Liczniki'};
const glyphFor = {light:'light',switch:'power',climate:'thermo',sensor:'sensor',binary_sensor:'sensor',weather:'weather',fan:'fan',lock:'door',cover:'door',camera:'shield',alarm_control_panel:'shield',automation:'bolt',event:'bell',input_boolean:'power',humidifier:'water',water_heater:'water',update:'arrow',button:'power',sun:'sun',scene:'spark'};
const stateLabels = {unavailable:'Niedostępne',unknown:'Nieznany stan',on:'Wł.',off:'Wył.',heat:'Grzanie',cool:'Chłodzenie',heat_cool:'Grzanie i chłodzenie',auto:'Auto',idle:'Bezczynne',heating:'Grzeje',cooling:'Chłodzi',dry:'Osuszanie',fan_only:'Nawiew',open:'Otwarte',closed:'Zamknięte',locked:'Zamknięty',unlocked:'Odblokowany',disarmed:'Rozbrojony',armed_home:'Uzbrojony w domu',armed_away:'Uzbrojony poza domem',armed_night:'Tryb nocny',triggered:'Alarm',playing:'Odtwarzanie',paused:'Wstrzymane',home:'W domu',not_home:'Poza domem',cloudy:'Pochmurno',partlycloudy:'Częściowe zachmurzenie',rainy:'Deszcz',pouring:'Ulewa',sunny:'Słonecznie','clear-night':'Pogodna noc',snowy:'Śnieg',fog:'Mgła',windy:'Wietrznie',docked:'W stacji',cleaning:'Sprząta',returning:'Wraca',active:'Aktywne',finished:'Zakończone',standby:'Czuwanie',online:'Online',offline:'Offline',excellent:'Doskonała',good:'Dobra',moderate:'Umiarkowana',fair:'Umiarkowana',poor:'Słaba',very_poor:'Bardzo słaba',finish:'Zakończony',failed:'Błąd',running:'Pracuje',printing:'Drukuje',prepare:'Przygotowanie',pause:'Pauza',ready:'Gotowe',error:'Błąd',opening:'Otwiera się',closing:'Zamyka się',locking:'Zamykanie',unlocking:'Otwieranie',jammed:'Zacięty',recording:'Nagrywa',streaming:'Na żywo'};
const alarmShort = {disarmed:'Rozbrojony',armed_home:'W domu',armed_away:'Poza domem',armed_night:'Noc',armed_vacation:'Urlop',armed_custom_bypass:'Uzbrojony',arming:'Uzbrajanie',pending:'Oczekuje',triggered:'Alarm!'};
// jakość powietrza na zewnątrz: integracje stacji i czujników (nie oczyszczacze w domu)
const AQ_PLATFORMS = /^(gios|airly|nam|sensor_community|luftdaten|waqi|airvisual|airvisual_pro|openweathermap|accuweather|syngeos|looko2|google_air_quality|airnow|purpleair|iqair|smogtok)$/;
const AQ_KEYS = [['aqi','Indeks'],['pm25','PM2.5'],['pm10','PM10'],['pm1','PM1'],['nitrogen_dioxide','NO₂'],['ozone','O₃'],['sulphur_dioxide','SO₂'],['carbon_monoxide','CO']];
// progi indeksu jakości powietrza GIOŚ (µg/m³): bardzo dobry | dobry | umiarkowany | dostateczny | zły | bardzo zły
const AQ_SCALE = {pm25:[13,35,55,75,110],pm10:[20,50,80,110,150],nitrogen_dioxide:[40,100,150,230,400],ozone:[70,120,150,180,240],sulphur_dioxide:[50,100,200,350,500]};
const AQ_LEVELS = ['Bardzo dobra','Dobra','Umiarkowana','Dostateczna','Zła','Bardzo zła'];
const AQ_COLORS = ['#3fae7a','#86b84a','#d4a72c','#e0883a','#cf4a3c','#8d2c4f'];
const AQ_ENUM = {very_good:0,good:1,moderate:2,sufficient:3,bad:4,very_bad:5};
const acModeLabels = {auto:'Auto',heat_cool:'Grzej/chłodź',heat:'Grzej',cool:'Chłodź',dry:'Osusz',fan_only:'Wentylator'};
const acModeGlyph = {auto:'spark',heat_cool:'thermo',heat:'fire',cool:'snow',dry:'water',fan_only:'fan'};
const acValueLabels = {auto:'Auto',low:'Niski',medium:'Średni',high:'Wysoki','medium low':'Średnio-niski','medium high':'Średnio-wysoki',middle:'Średni',quiet:'Cichy',turbo:'Turbo',strong:'Mocny',
  on:'Wł.',off:'Wył.',default:'Domyślnie',full_swing:'Pełny ruch',both:'Oba kierunki',vertical:'Góra–dół',horizontal:'Lewo–prawo',
  fixed_upper:'Stały: góra',fixed_upper_middle:'Stały: wyżej',fixed_middle:'Stały: środek',fixed_lower_middle:'Stały: niżej',fixed_lower:'Stały: dół',
  swing_upper:'Ruch: góra',swing_upper_middle:'Ruch: wyżej',swing_middle:'Ruch: środek',swing_lower_middle:'Ruch: niżej',swing_lower:'Ruch: dół',
  left:'Lewo',left_center:'Lewo-środek',center:'Środek',right_center:'Prawo-środek',right:'Prawo',
  boost:'Turbo',eco:'Eco',comfort:'Komfort',away:'Poza domem',none:'Normalny',sleep:'Sen',home:'W domu',activity:'Aktywność'};
const groups = {lights:{label:'Światła',glyph:'light'},covers:{label:'Rolety',glyph:'blinds'}, climate:{label:'Klimat',glyph:'thermo'}, energy:{label:'Energia',glyph:'bolt'}, security:{label:'Ochrona',glyph:'shield'}, bins:{label:'Kosze',glyph:'bin'}, football:{label:'Piłka nożna',glyph:'ball'}};
const securityClasses = new Set(['door','window','opening','garage_door','lock','moisture','smoke','gas','carbon_monoxide','safety','tamper','motion','occupancy']);
// słowa wykryć kamery (UniFi Protect, Reolink, Nest, Frigate, Dahua): takie encje nie są naciśnięciem dzwonka
const DOORBELL_NOT = ['motion','person','people','human','vehicle','car','animal','pet','dog','cat','package','parcel','face','license','licence','plate','smart','sound','audio','noise','speaking','speech','baby','cry','crossline','intrusion','linger','loitering','fence','object','occupancy','presence','detection','detected','detect','glass','ruch','osoba','osoby','pojazd','samochod','zwierze','paczka','dzwiek'];
const criticalClasses = new Set(['moisture','smoke','gas','carbon_monoxide','safety','tamper']);
const openingClasses = new Set(['door','window','opening','garage_door']);
// drzwi AGD (pralka, ekspres) nie są drzwiami domu. Pewność daje integracja wyłącznie do AGD albo nazwa AGD razem z danymi
// programu lub cyklu z tego samego urządzenia. W razie wątpliwości czujnik zostaje w Ochronie.
const APPLIANCE_PLATFORMS = /^(miele|home_connect|home_connect_alt|whirlpool|hon|smartthinq_sensors|lg_thinq)$/;
const APPLIANCE_NAME = /washing machine|(^|[\s_.-])(dish)?washer([\s_.-]|$)|(^|[\s_.-])(tumble )?dryer([\s_.-]|$)|coffee (maker|machine)|espresso|(^|[\s_.-])oven([\s_.-]|$)|microwave|fridge|refrigerator|freezer|pralka|suszarka|zmywarka|ekspres do kawy|piekarnik|mikrofal|lodowka|zamrazarka|waschmaschine|trockner|geschirrspuler|backofen|kuhlschrank/;
const APPLIANCE_PLACE = /room|pokoj|pomieszczen|laundry|pralnia|utility|garage|garaz|gate|brama|entry|entrance|front|wejsci|cellar|piwnic|basement|keller|raum/;
const APPLIANCE_DATA = /(^|_)(operation_state|machine_state|job_state|program|cycle|remaining_time|time_remaining|completion_time|spin_speed)(_|$)/;
const toggleDomains = new Set(['light','switch','fan','input_boolean']);
const oid = row => row.id.split('.').slice(1).join('.');
const isLightName = row => { const t = fold(`${row.name} ${oid(row)}`); return /light|swiatl|oswietl|lamp|(^|[\s_.\-])led([\s_.\-]|$)|sufit|kinkiet|zarowk|bulb|ceiling|zyrandol/.test(t) && !/standby|status|indicator|wskaznik|kontrolk|do not disturb|child lock/.test(t) && !notLight(row); };
// gniazdko: klasa „outlet” w HA albo nazwa (plug, socket, gniazdko…), ale nie przełącznik ustawień urządzenia
// (wskaźnik, LED, blokada, ochrona, sieć) – inne przełączniki nie są gniazdkami
const SOCKET_WORD = /plug|socket|outlet|gniazd|wtyczk|steckdose|stopcontact|prise|zasuvk|presa|uttag|ts011f|ts0121/;
const SOCKET_NOT = /indicator|wskaznik|kontrolk|(^|[\s_.\-])led([\s_.\-]|$)|status|lock|blokad|protect|ochron|network|siec|child|mute|power[\s_.\-]?on[\s_.\-]?(behavio|state)|restore|overload|przeciaz/;
// `device`: urządzenie HA tej encji – gniazdko nazwane od sprzętu („Lodówka”) rozpoznajemy po modelu („Zigbee smart plug”)
const isSocketName = (row,device) => { const t = fold(`${row.name} ${oid(row)}`), d = fold(`${device?.model || ''} ${device?.name || ''} ${device?.name_by_user || ''}`); return (row.attrs?.device_class === 'outlet' || SOCKET_WORD.test(t) || SOCKET_WORD.test(d)) && !SOCKET_NOT.test(t); };
// włącznik światła nazwany od pomieszczenia („Kuchnia”): rozpoznany po modelu / nazwie urządzenia w HA
const LIGHT_DEVICE = /light[\s_-]?switch|wall[\s_-]?switch|lichtschalter|wandschalter|wlacznik[\s_-]?swiatla|lacznik[\s_-]?swiatla|lichtschakelaar|dimmer|sciemniacz|dimmschalter/;
const isLightDevice = (row,device) => Boolean(device) && LIGHT_DEVICE.test(fold(`${device.model || ''} ${device.name || ''} ${device.name_by_user || ''}`)) && !notLight(row) && !SOCKET_NOT.test(fold(`${row.name} ${oid(row)}`));
const isFanName = row => /(^|[\s_.])fan|wentyl/.test(fold(`${row.name} ${oid(row)}`));
// ustawienia Aura w Home Assistant (dane użytkownika HA, wspólne dla jego urządzeń):
// {v:1, entities:{<entity_id>:{…}}, rooms:{<id>:{…}}, cameras:{…}, energy:{…}}; nieznane pola zostają nietknięte
const PREF_SECTIONS = ['entities','rooms','cameras','energy','ui'];
const isObj = v => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
// sprawdzanie zawartości: znane pola muszą mieć właściwy typ (złe są odrzucane), nieznane pola zostają tylko jako proste
// wartości (zgodność z przyszłymi wersjami), identyfikatory encji w formacie HA, limity długości i liczby pozycji
const ENTITY_REF = /^[a-z0-9_]+\.[a-z0-9_]+(#[a-z0-9_]+)?$/;
const prim = v => typeof v === 'boolean' || typeof v === 'number' && Number.isFinite(v) || typeof v === 'string' && v.length <= 200;
const PREF_FIELD = {
  hidden:v=>typeof v === 'boolean',vehicle:v=>typeof v === 'boolean',readonly:v=>typeof v === 'boolean',nosec:v=>typeof v === 'boolean',power:v=>typeof v === 'string' && ENTITY_REF.test(v),icon:v=>typeof v === 'string' && DEVICE_ICONS.some(([g])=>g === v),name:v=>typeof v === 'string' && v.trim().length > 0 && v.length <= 60,
  kind:v=>['shade','awning','window','gate','door','damper','other','light','fan','socket','tv','soundbar','speaker','radio','receiver'].includes(v),room:v=>typeof v === 'string' && v.length > 0 && v.length <= 64,
  temperature:v=>typeof v === 'string' && ENTITY_REF.test(v),humidity:v=>typeof v === 'string' && ENTITY_REF.test(v),
  pos:v=>Number.isInteger(v) && v >= 0 && v < 1000,
};
const cleanFields = (o,keys) => {
  if (!isObj(o)) return undefined;
  const out = {};
  for (const [k,v] of Object.entries(o)) if (keys.includes(k) ? PREF_FIELD[k](v) : prim(v)) out[k] = v;
  return Object.keys(out).length ? out : undefined;
};
const refList = v => (Array.isArray(v) ? v : [v]).every(x=>typeof x === 'string' && ENTITY_REF.test(x)) && (!Array.isArray(v) || v.length <= 10);
const PREF_CLEAN = {
  entities:(id,v)=>/^[a-z0-9_]+\.[a-z0-9_]+$/.test(id) ? cleanFields(v,['hidden','vehicle','name','kind','room','readonly','nosec','power','icon']) : undefined,
  rooms:(id,v)=>id.length <= 64 ? cleanFields(v,['temperature','humidity','pos','hidden']) : undefined,
  cameras:(id,v)=>id.length <= 300 && typeof v === 'string' && /^camera\.[a-z0-9_]+$/.test(v) ? v : undefined,
  energy:(id,v)=>['grid_power','solar_power','battery_power','battery_soc','home_power','usage_energy','invert'].includes(id) ? (refList(v) ? v : undefined)
    : id === 'ev' ? (v === false ? v : Array.isArray(v) && v.length <= 10 && v.every(x=>isObj(x) && ['soc','power','range','charging'].every(k=>x[k] == null || typeof x[k] === 'string' && ENTITY_REF.test(x[k])) && (x.name == null || typeof x.name === 'string' && x.name.length <= 60)) ? v : undefined)
    : prim(v) ? v : undefined,
  // ustawienia z menu zamiast YAML: domownicy, kalendarze, kosze, czujnik na zewnątrz, pokoje na Domu, szybkie akcje
  ui:(id,v)=>['people','calendars','quick'].includes(id) ? (Array.isArray(v) && v.length <= 30 && v.every(x=>typeof x === 'string' && ENTITY_REF.test(x)) ? v : undefined)
    : id === 'home_rooms' ? (Array.isArray(v) && v.length <= 60 && v.every(x=>typeof x === 'string' && x.length <= 64) ? v : undefined)
    : ['bins_calendar','outdoor_temp'].includes(id) ? (typeof v === 'string' && ENTITY_REF.test(v) ? v : undefined)
    : id === 'quick_icons' ? (isObj(v) && Object.keys(v).length <= 30 && Object.entries(v).every(([k,g])=>ENTITY_REF.test(k) && QUICK_ICONS.some(([x])=>x === g)) ? v : undefined)
    : id === 'cal_hide' ? (typeof v === 'string' && v.length <= 200 ? v : undefined)
    : prim(v) ? v : undefined,
};
const normPrefs = value => {
  const out = isObj(value) ? {...value} : {};
  out.v = Number(out.v) > 1 ? Number(out.v) : 1;
  for (const k of PREF_SECTIONS) {
    const src = isObj(out[k]) ? out[k] : {}, sec = {};
    for (const [id,v] of Object.entries(src).slice(0,5000)) { const c = PREF_CLEAN[k](id,v); if (c !== undefined) sec[id] = c; }
    out[k] = sec;
  }
  return out;
};
// domyślne dla domu (dane systemowe, zapis tylko admin) + własne użytkownika; przy tym samym kluczu wygrywa użytkownik
const mergePrefs = (base,own) => {
  const a = normPrefs(base), b = normPrefs(own), out = normPrefs({...a,...b});
  for (const s of PREF_SECTIONS) {
    out[s] = {...a[s]};
    for (const [id,v] of Object.entries(b[s])) out[s][id] = isObj(v) && isObj(a[s][id]) ? {...a[s][id],...v} : v;
  }
  return out;
};
const ROOM_LISTS = ['lights','sockets','climate','media','sensors','cameras','covers'];
// lista pokoju dla encji przeniesionej albo dodanej ręcznie (Entity Manager)
const ROOM_KEY = {light:'lights',switch:'lights',fan:'lights',input_boolean:'lights',climate:'climate',media_player:'media',camera:'cameras',cover:'covers'};
const KIND_LABEL = {shade:'Roleta / zasłona',awning:'Markiza',window:'Okno',gate:'Brama',door:'Drzwi',damper:'Przepustnica',other:'Inne',vehicle:'Samochód',light:'Światło',fan:'Wentylator',socket:'Gniazdko'};
// moc w W (W, kW, MW), energia w kWh (Wh, kWh, MWh); null, gdy jednostka nie pasuje albo brak wartości
const POWER_UNIT = {w:1,kw:1e3,mw:1e6}, ENERGY_UNIT = {wh:1e-3,kwh:1,mwh:1e3};
const fmtW = w => w == null ? '—' : Math.abs(w) >= 1000 ? format(w / 1000,'kW') : format(Math.round(w),'W');
// wartość czujnika w zakresie pokoju (temperatura −30…45 °C, wilgotność 0…100 %); brak liczby = bez oceny (stabilnie)
const roomRange = (state,attrs) => {
  const raw = Number(state);
  if (state === '' || state == null || !Number.isFinite(raw)) return 'none';
  const v = attrs?.device_class === 'temperature' && /F/.test(String(attrs?.unit_of_measurement || '')) ? (raw - 32) * 5 / 9 : raw;
  return (attrs?.device_class === 'temperature' ? v > -30 && v < 45 : v >= 0 && v <= 100) ? 'ok' : 'out';
};
// adres obrazka z HA (entity_picture): tylko ścieżka względna HA albo http(s); inne schematy (javascript:, data:…) — bez obrazka
const safePic = url => { const u = String(url || '').trim(); return /^\/(?!\/)/.test(u) || /^https?:\/\//i.test(u) ? u : ''; };
// sekcje, których wpisy są obiektami: zmiany śledzone pole po polu (nazwa i ukrycie z dwóch urządzeń nie kolidują)
const FIELD_SECTIONS = ['entities','rooms'];
const prefsCount = p => PREF_SECTIONS.reduce((n,k)=>n + Object.keys(p?.[k] || {}).length,0);
// pojazdy: integracje samochodowe i producenci aut; encje auta nie trafiają do pokoi, rolet, ochrony ani temperatury domu
const VEHICLE_PLATFORMS = /^(tesla_fleet|teslemetry|tessie|tesla_custom|bmw_connected_drive|mercedes_me|mbapi2020|volvo|volvooncall|kia_uvo|hyundai_kia_connect|renault|myskoda|skodaconnect|volkswagencarnet|volkswagen_we_connect_id|audiconnect|polestar_api|fordpass|toyota|nissan_leaf|psa_car_controller|stellantis_vehicles|mg_saic|byd|rivian|smartcar|porscheconnect|jlrincontrol|subaru|mazda)$/;
const CAR_MAKERS = /^(tesla|bmw|mini|mercedes|volvo|kia|hyundai|renault|dacia|skoda|volkswagen|vw|audi|seat|cupra|porsche|polestar|ford|toyota|lexus|nissan|peugeot|citroen|opel|fiat|jeep|mg|byd|rivian|lucid|subaru|mazda|honda|jaguar|land rover|genesis|zeekr|xpeng|nio)\b/;
// temperatura i wilgotność pokoju: integracje systemowe i słowa w nazwie encji lub urządzenia (nie pokoju!), które oznaczają
// elektronikę, wodę, podłogę, zewnątrz albo wartość zadaną
const SYSTEM_PLATFORMS = /^(systemmonitor|synology_dsm|unifi|unifiprotect|glances|nut|apcupsd|proxmoxve|hassio|unraid|opnsense|pfsense|fritz|fritzbox_callmonitor|asuswrt|netgear|tplink_omada|qnap|ipmi|snmp|octoprint|prusalink|bambu_lab|roborock|ecovacs|androidtv|androidtv_remote|webostv|samsungtv|braviatv|denonavr|sonos|plex|nvidia|hddtemp|rpi_power|raspberry_pi|cpuspeed|mobile_app)$/;
const NOT_ROOM = /battery|bateri|cpu|mcu|gpu|(^|[\s_.])soc([\s_.]|$)|process|nozzle|dysz|bed temp|chamber|komor|fridge|lodow|freezer|zamraz|oven|piekarn|water|(^|[\s_.])wod[ay]|boiler|bojler|kociol|outdoor|outside|zewn|exterior|external|floor|podlog|radiator|grzejnik|pipe|(^|[\s_.])rur|(^|[\s_.])flow|return|powrot|zasilani|inlet|outlet|_in_|_out_|setpoint|target|zadan|forecast|prognoz|(^|[\s_.])ema([\s_.]|$)|slope|offset|calibrat|kalibr|correction|korekt|internal|device temp|(^|[\s_.])chip|board|(^|[\s_.])nas([\s_.]|$)|router|(^|[\s_.])ups([\s_.]|$)|inverter|falownik|charger|ladowar|wall_connector|wall connector|(^|[\s_.])handle|pcba?([\s_.]|$)|printer|drukar|(^|[\s_.])ams([\s_.]|$)|(^|[\s_.])plug|socket|gniazd|relay|przekaz|(^|[\s_.])fan([\s_.]|$)|wentyl|(^|[\s_.])tv([\s_.]|$)|telewiz|konsol|console|amplitun|amplifier|receiver/;
// rodzaje coverów: tylko „shade” (roleta, zasłona, żaluzja, okiennica) trafia do zakładki Rolety i „otwórz wszystkie”
const CHARGER_PLATFORMS = /^(easee|wallbox|myenergi|ohme|goecharger|go_e|tesla_wall_connector|openevse|ocpp|zaptec|pod_point|alfen_wallbox|keba|evse_wifi|peblar|blue_current|nrgkick|smappee|chargepoint|webasto)$/;
const COVER_KINDS = ['shade','awning','window','gate','door','damper','other'];
let number = new Intl.NumberFormat('pl-PL',{maximumFractionDigits:1});
let rateNumber = new Intl.NumberFormat('pl-PL',{maximumFractionDigits:4});
const collator = new Intl.Collator('pl',{numeric:true,sensitivity:'base'});
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[key] || glyphs.device}"/></svg>`;
function drawing(key,room=false) {
  const design = room && roomArt[key];
  const accent = room ? design?.[1] && `<path class="room-glow" d="${design[1]}"/>` : '<circle class="active-mark" cx="116" cy="28" r="2.7"/>';
  return `<svg class="tile-art" viewBox="0 0 148 82" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${room ? '<path class="architect" d="M8 78h132m-6-57h6m-3-3v6M13 27h7m-3.5-3.5v7"/>' : ''}${accent || ''}<path pathLength="1" class="drawing" d="${design?.[0] || art[key] || art.rooms}"/></svg>`;
}
const fold = value => String(value ?? '').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ł/g,'l');
const available = row => row && !['unknown','unavailable'].includes(row.state);
const securityReading = (row, closed, opened) => !row || row.state === 'unavailable' ? 'unavailable'
  : row.state === closed ? 'closed' : opened.includes(row.state) ? 'open' : 'unknown';
const openingReading = row => securityReading(row,'off',['on']);
const entranceReading = row => row?.domain === 'lock' ? securityReading(row,'locked',['unlocked','open','opening','jammed'])
  : row?.domain === 'binary_sensor' ? openingReading(row) : securityReading(row,'closed',['open','opening']);
// liczba z jednostką; jednostka pochodzi z atrybutów HA, więc usuwamy z niej znaki HTML
// (wynik i tak trafia do HTML przez escapeHTML — to dodatkowe zabezpieczenie)
const format = (value, unit = '') => { const u = String(unit ?? '').replace(/[<>&"'`]/g,''); return value == null || value === '' || !Number.isFinite(Number(value)) ? '—' : `${number.format(Number(value))}${u ? (u === '°' ? '' : ' ') + u : ''}`; };
const roomTileArtStyles = [
  [/drukark.*3d|3d[ _-]+print|bambu/,'printer3d'],
  [/koci|kocia|kuwet|cat[ _-]+(?:corner|zone|room)|litter/,'catCorner'],
  [/garaz|garage/,'garage'],
  [/toalet|toilet|\bwc\b/,'wc'],
  [/jadal|dining/,'dining'],
  [/front[ _-]+door|drzwi wejsci|wejscie/,'front'],
  [/biur|gabinet|office|study|arbeitszimmer|kantoor|ufficio|bureau/,'office'],
  [/dziec|kid|child|nursery|kinder|bawialn|playroom/,'kids'],
  [/balkon|balcon|taras|terrace|patio|loggia/,'balcony'],
  [/kotlown|boiler|heizungsraum|techniczn|maszynown/,'boiler'],
  [/strych|poddasz|attic|loft|dachboden|zolder/,'attic'],
  [/silown|gym|fitness/,'gym'],
  [/przedpok|korytarz|\b(?:entry|hall|hallway)\b/,'entry'],
  [/piwnic|basement|cellar/,'stairs'],
  [/ogrod|garden|backyard|outside/,'yard'],
];
function roomTileArt(name,glyph) {
  const plain = fold(name);
  return roomTileArtStyles.find(([match]) => match.test(plain))?.[1] || glyph;
}
function roomIcon(name) {
  const plain = fold(name);
  const styles = [[/salon|living|lounge|family/,'sofa'],[/kuch|kitchen|dining|jadal/,'kitchen'],[/sypial|bed|dziec|kid|child/,'bed'],[/lazien|bath|toilet|(^| )wc( |$)/,'bath'],[/pral|laundry|utility/,'wash'],[/hall|korytar|przedpok/,'door'],[/ogrod|garden|outside/,'tree'],[/garaz|garage/,'home']];
  return styles.find(([match]) => match.test(plain))?.[1] || 'rooms';
}
function presetIcon(name) {
  const plain = fold(name);
  const styles = [[/rano|poran|morning|wake/,'sunrise'],[/wiecz|evening|relax/,'sofa'],[/film|movie|kino|tv/,'film'],[/noc|night|sleep|spa/,'moon'],[/wyj|away|leave|poza/,'out']];
  return styles.find(([match]) => match.test(plain))?.[1] || 'spark';
}

// Przełącznik, którego sama nazwa („LED”, „lampa”, „sufit”) nie wystarcza, żeby sterować nim razem ze światłami:
// HA oznacza go jako gniazdko albo nazwa wskazuje inne urządzenie (czajnik, gniazdko, wentylator, grzejnik…).
// Wpis w `light_switches`, `lights` w pokoju i encje `light.*` nie przechodzą przez ten filtr.
// Rolety i bramy. Każdy wiarygodny znak bramy ma pierwszeństwo, a przy braku pewności urządzenie jest traktowane jak brama:
// otwarcie po drugim stuknięciu i nigdy razem z roletami.
const GATE_CLASSES = new Set(['garage','gate','door']);
// mocne słowa chronią nawet wtedy, gdy integracja podaje klasę rolety; „drzwi” przy klasie rolety to zwykle roleta na drzwiach
const GATE_STRONG = /garag|garaj|(?:^|[^a-z])gates?(?![a-z])|gateway|brama|bramy|bramk|furtk|wjazd|szlaban|barrier|barier|driveway|einfahrt|oprit|(?:roll|sektional|schiebe|hof|garagen|schwing|flugel|dreh|einfahrts)tor|poort|(?:schuif|draai|tuin|inrij)hek|poarta|portail|(?:^|[^a-z])(?:tor|hek)(?![a-z])/;
const GATE_NAME = new RegExp(`${GATE_STRONG.source}|door|drzwi|(?:^|[^a-z])(?:tur|deur|usa)(?![a-z])`);
const SHADE_NAME = /rolet|roll?laden|blind|shade|shutter|curtain|zaslon|zaluz|jalousie|rollo|plise|okiennic|gordijn|rolluik|perdea|jaluzel|draperi/;
const coverText = t => fold(t).replace(/(?:in|out)doors?/g,' ');
// „Roller shutter” bywa bramą garażową i domyślną nazwą sterownika, więc samo nie oznacza rolety
const shadeNamed = name => SHADE_NAME.test(coverText(name).replace(/roll(?:er|ing)?[\s_.-]*shutters?/g,' '));
// modele, które są tylko roletami; zwykły sterownik („Roller Shutter”) napędza też bramy, więc jego model roletą nie czyni
const SHADE_MODEL = /fyrtur|kadrilj|praktlysing|tredansen/;
// Włączniki funkcji urządzenia (mikrofon, dźwięk, wyświetlacz…) to nie światła, nawet gdy mają w nazwie „LED” albo „light”
const FUNCTION_SWITCH = /standby|indicator|wskaznik|kontrolk|do not disturb|child lock|pir[\s_.-]+led|led[\s_.-]+pir|mikrofon|microphone|microfoon|microfon|glosnik|speaker|dzwiek|muzyk|musik|muziek|muzic|geluid|sunet|wyswietlacz|dzwonek|doorbell|klingel|deurbel|sonerie|wykryw|detekc|detect|bewegung|beweging|miscare|synchroniz|reactive|buzzer|harmonogram|display(?![\s_.-]*(?:cabinet|case))|auto[\s_.-]?(?:on|off)(?![a-z])|(?:^|[^a-z])(?:ac|a\/c|rhythm|automation|mics?|sounds?|audio|music|sync|beep|motion|enabled?|mode|tryb|timer|schedule)(?![a-z])/;
// Przełącznik na tym samym urządzeniu co klimatyzacja, kamera itp. to jego funkcja (np. podświetlenie panelu)
const HOST_DOMAINS = new Set(['climate','camera','media_player','vacuum','lawn_mower','water_heater','humidifier','lock','alarm_control_panel','siren']);
// Dym, czad, gaz i zalanie to zawsze alarm, także gdy czujnika nie ma w sekcji Ochrona
const LIFE_CLASSES = new Set(['smoke','carbon_monoxide','gas','moisture']);
const NOT_LIGHT = new RegExp([
  // polski
  'czajnik|gniazd|wentyl|wiatrak|grzejn|grzalk|grzewcz|ogrzew|podgrzew|kaloryfer|bojler|kociol|pomp|lodowk|zamrazar|pralk|suszark|zmywark|piekarnik|kuchenk|mikrofal|ekspres|zelazk|toster|frytkownic|odkurzacz|klimatyz|nawilzacz|osuszacz|oczyszczacz|zawor|syren|ladowark',
  // angielski
  'kettle|socket|outlet|plug|radiator|boiler|pump|fridge|freezer|refrigerat|washer|washing|dryer|dishwash|microwave|toaster|fryer|coffee(?![\\s_.-]*table)|vacuum|humidifier|purifier|air[\\s_.-]?con|immersion|siren|valve|sprinkler|irrigation|router|modem|server|charger|cpap|alarm|sauna|blanket',
  // niemiecki, niderlandzki, rumuński
  'steckdose|wasserkocher|heizung|heizluft|heizkorper|lufter|ventil|kuhlschrank|waschmaschin|trockner|stopcontact|waterkoker|verwarming|koelkast|vriezer|wasmachine|droger|vaatwasser|priza|fierbator|incalzi|calorifer|frigider|congelator|uscator|cuptor',
  // krótkie słowa tylko jako całe wyrazy (nie „fantasy”, „Slovenia”, „environment”)
  '(?:^|[^a-z])(?:fans?|heat|heat(?:er|ers|ing)|ovens?|stove|cooker|iron|grill|piec|piecyk)(?![a-z])',
].join('|'));
const notLight = row => {
  if (row.attrs?.device_class === 'outlet' || row.hosted) return true;
  // nazwa pomieszczenia to nie urządzenie („Boiler room light”)
  // a lampa z czujnikiem ruchu to nadal lampa; samo „Panel light” to podświetlenie urządzenia
  const t = fold(`${row.name} ${row.id.split('.').slice(1).join('.')}`).replace(/(?:boiler|server|pump|washing|music)[\s_.-]+(?:room|studio)/g,' ').replace(/motion[\s_.-]+sensor[\s_.-]+(?=light|lamp)/g,' ');
  if (/^(?:[0-9a-f]{8,}[\s_.-]+)?panel[\s_.-]?light$/.test(fold(row.name))) return true;
  return NOT_LIGHT.test(t) || FUNCTION_SWITCH.test(t);
};
// lista samych identyfikatorów encji (bez zamiany na obiekty)
const strList = v => (Array.isArray(v) ? v : v ? [v] : []).filter(x=>typeof x === 'string');
const listOf = value => (Array.isArray(value) ? value : value ? [value] : []).map(item=>typeof item === 'string' ? {entity:item} : item).filter(item=>item && typeof item.entity === 'string');
const pages = {home:'', rooms:'pokoje', climate:'klimat', heating:'ogrzewanie', covers:'rolety', media:'multimedia', weather:'pogoda', calendar:'kalendarz', energy:'energia', security:'ochrona', persons:'osoby', bins:'kosze', f1:'f1', football:'pilka', settings:'ustawienia'};
const resizableHeroTabs = ['rooms','climate','covers','heating','media','weather','calendar','energy','persons','bins','f1','football','settings'];
const heroSizes = {large:['Duży','sun'], small:['Mały','more'], hidden:['Ukryty','power']};

const tabNames = {rooms:'Pokoje',climate:'Klimat',heating:'Ogrzewanie',covers:'Rolety',media:'Multimedia',weather:'Pogoda',calendar:'Kalendarz',energy:'Energia',security:'Ochrona',persons:'Osoby',bins:'Kosze',f1:'F1',football:'Piłka nożna'};
/* F1: encje integracji F1 Sensor (jak w Home Pulse); nadpisywane przez `f1: {...}` w konfiguracji karty */
const F1_DEF = {next:'sensor.f1_next_race',drivers:'sensor.f1_driver_standings',teams:'sensor.f1_constructor_standings',last:'sensor.f1_last_race_results',
  weather:'sensor.f1_weather',season:'sensor.f1_current_season',week:'binary_sensor.f1_race_week',nospoil:'switch.f1_no_spoiler_mode',
  track:'sensor.f1_track_status',status:'sensor.f1_session_status',session:'sensor.f1_current_session',laps:'sensor.f1_race_lap_count',
  remain:'sensor.f1_session_session_time_remaining',positions:'sensor.f1_drivers_driver_positions',list:'sensor.f1_drivers_driver_list',
  rc:'sensor.f1_officials_race_control',tw:'sensor.f1_track_weather',led:''};
const F1_SES = [['first_practice_start','Trening 1','clock',60],['second_practice_start','Trening 2','clock',60],['third_practice_start','Trening 3','clock',60],
  ['sprint_qualifying_start','Kwalifikacje do sprintu','bolt',45],['sprint_start','Sprint','flag',60],['qualifying_start','Kwalifikacje','bolt',60],['race_start','Wyścig','flag',120]];
const F1_SNAME = {race:'Wyścig',qualifying:'Kwalifikacje',sprint:'Sprint','sprint qualifying':'Kwalifikacje do sprintu','sprint shootout':'Kwalifikacje do sprintu','practice 1':'Trening 1','practice 2':'Trening 2','practice 3':'Trening 3'};
const F1_TRACK = {CLEAR:['ok','Zielona flaga','tor czysty, ścigamy się'],GREEN:['ok','Zielona flaga','tor czysty, ścigamy się'],YELLOW:['warn','Żółta flaga','uwaga, zdarzenie na torze'],DOUBLE_YELLOW:['warn','Podwójna żółta','niebezpieczeństwo na torze'],
  VSC:['warn','Wirtualny SC','neutralizacja na całym torze'],VSC_ENDING:['warn','Koniec VSC','zaraz wracamy do ścigania'],SC:['warn','Safety car','stawka jedzie za samochodem bezpieczeństwa'],RED:['bad','Czerwona flaga','sesja przerwana']};
const F1_COUNTRY = {Australia:'Australia',China:'Chiny',Japan:'Japonia',Bahrain:'Bahrajn','Saudi Arabia':'Arabia Saudyjska',USA:'USA','United States':'USA',Italy:'Włochy',Monaco:'Monako',Spain:'Hiszpania',Canada:'Kanada',Austria:'Austria',UK:'Wielka Brytania','United Kingdom':'Wielka Brytania',Belgium:'Belgia',Hungary:'Węgry',Netherlands:'Holandia',Azerbaijan:'Azerbejdżan',Singapore:'Singapur',Mexico:'Meksyk',Brazil:'Brazylia',Qatar:'Katar',UAE:'ZEA','Abu Dhabi':'Abu Zabi'};
const F1_TEAM = {mercedes:'MER',ferrari:'FER',red_bull:'RBR',mclaren:'MCL',rb:'RB',aston_martin:'AMR',alpine:'ALP',williams:'WIL',haas:'HAA',sauber:'SAU',audi:'AUD',cadillac:'CAD'};
const F1_TEAM_COL = {mercedes:'#27f4d2',ferrari:'#e8002d',red_bull:'#3671c6',mclaren:'#ff8000',rb:'#6692ff',aston_martin:'#229971',alpine:'#ff87bc',williams:'#64c4ff',haas:'#b6babd',sauber:'#52e252',audi:'#c0c0c0',cadillac:'#d4af37'};
const plN = (n,a,b,c) => LANG === 'pl' ? `${n} ${n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c}`
  : I18N[LANG]?.plural === 'ro' ? `${n} ${n >= 20 && (n % 100 === 0 || n % 100 >= 20) && ownText(I18N[LANG].strings,c) ? 'de ' : ''}${T(n === 1 ? a : c)}` : `${n} ${T(n === 1 ? a : c)}`;
// bolid na stronie F1: statyczny szkic (obrazek od użytkownika), w ciemnym motywie odwracany przez CSS
// stadion w stylu linii: misa z trybunami i dachem, cztery maszty, światło na boisku; w trakcie meczu światła pulsują
// skrót z nazwy, gdy integracja go nie podaje (np. „Man City” → MCI, „Leeds” → LEE)
// data z integracji: ISO albo „DD-MM-YYYY HH:MM” (Soccer Live, czas lokalny)
const fbTime = v => { const m = /^(\d{2})-(\d{2})-(\d{4})[ T](\d{2}):(\d{2})$/.exec(String(v || '').trim()); return m ? new Date(+m[3],+m[2] - 1,+m[1],+m[4],+m[5]).getTime() : Date.parse(v); };
const fbAbbr = name => { const w = String(name || '').replace(/[^\p{L}\p{N} ]/gu,'').trim().split(/\s+/).filter(Boolean); return (w.length > 1 ? `${w[0].slice(0,1)}${w[1].slice(0,2)}` : (w[0] || '').slice(0,3)).toUpperCase(); };
// stadion w stylu linii (jak na zaakceptowanym projekcie): owalna misa w perspektywie z trybunami, sektorami i dachem,
// łuki fasady, maszty z reflektorami, podświetlona murawa, drzewa i chmury; w trakcie meczu światła pulsują
const footballScene = live => `<div class="f1-art fb-art"><svg class="fb-scene${live ? ' live' : ''}" viewBox="0 0 520 300" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <defs><radialGradient id="fb-glow" cx="50%" cy="50%" r="50%"><stop offset="0" style="stop-color:var(--hot);stop-opacity:.55"/><stop offset=".6" style="stop-color:var(--hot);stop-opacity:.18"/><stop offset="1" style="stop-color:var(--hot);stop-opacity:0"/></radialGradient>
  <linearGradient id="fb-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hot);stop-opacity:.45"/><stop offset="1" style="stop-color:var(--hot);stop-opacity:0"/></linearGradient></defs>
  <path d="M8 246c60-22 120-30 190-26M330 222c70-8 130 0 184 22" opacity=".35"/>
  <path d="M352 40c4-12 26-12 30 0 12 0 14 14 2 15h-34c-10-1-8-14 2-15z M420 22c3-9 20-9 24 0 9 0 11 11 1 11h-26c-8 0-7-10 1-11z" opacity=".5"/>
  <path class="beam" d="M98 40 200 132h46z M426 40 324 132h-46z"/>
  <path d="M98 150 92 36M86 36h24M88 36l-6 -2v-10h32v10l-6 2 M432 150l6-114M420 36h24M416 34v-10h32v10l-6 2"/>
  <path class="lamp" d="M86 26h24M86 30h24M93 23v10M101 23v10M420 26h24M420 30h24M427 23v10M435 23v10"/>
  <path d="M94 92 102 88M95 116l7-3M430 92l-8-4M429 116l-7-3" opacity=".5"/>
  <ellipse class="glow" cx="262" cy="152" rx="150" ry="50" fill="url(#fb-glow)"/>
  <ellipse cx="262" cy="150" rx="196" ry="66"/><ellipse cx="262" cy="150" rx="150" ry="48"/><ellipse cx="262" cy="150" rx="159" ry="51.6" opacity="0.44"/><ellipse cx="262" cy="150" rx="168" ry="55.2" opacity="0.38"/><ellipse cx="262" cy="150" rx="177" ry="58.8" opacity="0.32"/><ellipse cx="262" cy="150" rx="186" ry="62.4" opacity="0.26"/>
  <path d="M412.0 150.0L458.0 150.0 M409.7 158.3L455.0 161.5 M403.0 166.4L446.2 172.6 M391.9 174.0L431.7 183.0 M376.9 180.9L412.1 192.4 M358.4 186.8L388.0 200.6 M337.0 191.6L360.0 207.2 M313.3 195.1L329.0 212.0 M288.0 197.3L296.0 215.0 M262.0 198.0L262.0 216.0 M236.0 197.3L228.0 215.0 M210.7 195.1L195.0 212.0 M187.0 191.6L164.0 207.2 M165.6 186.8L136.0 200.6 M147.1 180.9L111.9 192.4 M132.1 174.0L92.3 183.0 M121.0 166.4L77.8 172.6 M114.3 158.3L69.0 161.5 M112.0 150.0L66.0 150.0 M114.3 141.7L69.0 138.5 M121.0 133.6L77.8 127.4 M132.1 126.0L92.3 117.0 M147.1 119.1L111.9 107.6 M165.6 113.2L136.0 99.4 M187.0 108.4L164.0 92.8 M210.7 104.9L195.0 88.0 M236.0 102.7L228.0 85.0 M262.0 102.0L262.0 84.0 M288.0 102.7L296.0 85.0 M313.3 104.9L329.0 88.0 M337.0 108.4L360.0 92.8 M358.4 113.2L388.0 99.4 M376.9 119.1L412.1 107.6 M391.9 126.0L431.7 117.0 M403.0 133.6L446.2 127.4 M409.7 141.7L455.0 138.5" opacity=".45"/>
  <path class="pitch" d="M214 132H310L330 168H194Z"/>
  <path class="pitch" d="M262 132V168 M202 141h18l-2 18h-22z M322 141h-18l2 18h22z M196 146h7l-1 8h-8z M328 146h-7l1 8h8z" opacity=".75"/>
  <ellipse class="pitch" cx="262" cy="150" rx="14" ry="5" opacity=".85"/>
  <path d="M66 150v24c0 40 88 70 196 70s196-30 196-70v-24"/>
  <path d="M458.0 162.0v14 M455.0 173.5v14 M446.2 184.6v14 M431.7 195.0v14 M412.1 204.4v14 M388.0 212.6v14 M360.0 219.2v14 M329.0 224.0v14 M296.0 227.0v14 M262.0 228.0v14 M228.0 227.0v14 M195.0 224.0v14 M164.0 219.2v14 M136.0 212.6v14 M111.9 204.4v14 M92.3 195.0v14 M77.8 184.6v14 M69.0 173.5v14 M66.0 162.0v14" opacity=".4"/>
  <path d="M450.0 187.5v-8q5-7 10 0v8 M441.2 198.6v-8q5-7 10 0v8 M426.7 209.0v-8q5-7 10 0v8 M407.1 218.4v-8q5-7 10 0v8 M383.0 226.6v-8q5-7 10 0v8 M355.0 233.2v-8q5-7 10 0v8 M324.0 238.0v-8q5-7 10 0v8 M291.0 241.0v-8q5-7 10 0v8 M257.0 242.0v-8q5-7 10 0v8 M223.0 241.0v-8q5-7 10 0v8 M190.0 238.0v-8q5-7 10 0v8 M159.0 233.2v-8q5-7 10 0v8 M131.0 226.6v-8q5-7 10 0v8 M106.9 218.4v-8q5-7 10 0v8 M87.3 209.0v-8q5-7 10 0v8 M72.8 198.6v-8q5-7 10 0v8 M64.0 187.5v-8q5-7 10 0v8" opacity=".7"/>
  <path d="M30 262c40-6 80-4 116 2M376 264c40-6 84-6 120 0" opacity=".45"/>
  <g class="tree"><circle cx="46" cy="222" r="16"/><path d="M46 238v24 M46 248l-6-5M46 244l5-4"/><circle cx="84" cy="238" r="11"/><path d="M84 249v14"/>
  <circle cx="476" cy="224" r="15"/><path d="M476 239v23 M476 249l6-5"/><circle cx="440" cy="240" r="10"/><path d="M440 250v13"/>
  <path d="M18 262v-22M10 240l8-22 8 22zM504 262v-20M497 242l7-20 7 20z"/></g>
</svg></div>`;
const F1_CAR = 'data:image/webp;base64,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';
const f1Scene = () => `<div class="f1-art"><img src="${F1_CAR}" alt="" draggable="false"></div>`;
/* kosze: kolory z nazw wydarzeń kalendarza (Waste Collection Schedule), tak jak w Home Pulse */
const BIN_KIND = [[/black|czarn/i,'czarny','#26272b'],[/brown|brąz|braz/i,'brązowy','#9a5a28'],[/green|zielon/i,'zielony','#2f8a45'],[/blue|niebiesk/i,'niebieski','#2f6fd0'],[/yellow|żółt|zolt/i,'żółty','#e0b21b'],[/gr[ae]y|szar/i,'szary','#8a8a8a'],[/purple|fiolet/i,'fioletowy','#7a4fb0'],[/red|czerwon/i,'czerwony','#c0392b']];
const BIN_BY_NAME = [[/recycl|recykl/i,'recykling','#2f8a45'],[/garden|green waste|ogrod/i,'odpady ogrodowe','#9a5a28'],[/food|bio|kitchen|spożyw/i,'odpady spożywcze','#6d7d2a'],[/metal|plasti|tworzyw/i,'metale i tworzywa','#e0b21b'],[/glass|szkł/i,'szkło','#2a8a86'],[/paper|card|papier/i,'papier','#2f6fd0'],[/general|refuse|rubbish|residual|landfill|household|zmiesz/i,'odpady zmieszane','#26272b']];
const BIN_PRESETS = [[/peterborough/i,{czarny:'odpady zmieszane','brązowy':'odpady ogrodowe',zielony:'recykling'}]];
const W_ACC = {'poniedziałek':'w poniedziałek','wtorek':'we wtorek','środa':'w środę','czwartek':'w czwartek','piątek':'w piątek','sobota':'w sobotę','niedziela':'w niedzielę'};
const cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
/* prosty zapis do YAML (obiekty, listy, teksty, liczby) dla generatora konfiguracji */
const yamlStr = v => /^[\w.\-\/]+$/.test(v) && !/^(true|false|null|yes|no|on|off|~|-?\d[\d.e+\-]*)$/i.test(v) ? v : JSON.stringify(v);
const flowOk = o => o && typeof o === 'object' && !Array.isArray(o) && Object.values(o).every(v=>typeof v !== 'object' || v === null) && JSON.stringify(o).length < 110;
function toYaml(v,ind = '') {
  if (Array.isArray(v)) return v.map(x=>flowOk(x) ? `${ind}- {${Object.entries(x).map(([k,y])=>`${k}: ${typeof y === 'string' ? yamlStr(y) : y}`).join(', ')}}` : x && typeof x === 'object' ? `${ind}- ${toYaml(x,ind + '  ').trimStart()}` : `${ind}- ${typeof x === 'string' ? yamlStr(x) : x}`).join('\n');
  return Object.entries(v).filter(([,x])=>x !== undefined && x !== null).map(([k,x])=>Array.isArray(x) ? `${ind}${k}:\n${toYaml(x,ind + '  ')}` : x && typeof x === 'object' ? `${ind}${k}:\n${toYaml(x,ind + '  ')}` : `${ind}${k}: ${typeof x === 'string' ? yamlStr(x) : x}`).join('\n');
}
const andList = a => a.length <= 1 ? a.join('') : `${a.slice(0,-1).join(', ')} ${LANG === 'pl' ? 'i' : I18N[LANG]?.and || 'and'} ${a.at(-1)}`;
const binArt = (k,i = 0) => `<svg viewBox="0 0 64 86" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="--bin:${k.col}" aria-hidden="true">
  <path class="lid" d="M7 15h50l-3-7H10z" fill="var(--bin)" fill-opacity=".95"/><path d="M27 8V5h10v3"/>
  <path class="bin-body" d="M10 17h44l-4.5 56a4 4 0 0 1-4 3.7H18.5a4 4 0 0 1-4-3.7z"/><path d="M22 28v38M32 28v38M42 28v38" stroke-opacity=".35"/>
  <circle cx="20" cy="79" r="5" fill="var(--base)"/><circle cx="20" cy="79" r="1.4" fill="currentColor"/></svg>`;
const weatherLabels = {'clear-night':'Pogodna noc',cloudy:'Pochmurno',exceptional:'Wyjątkowe warunki',fog:'Mgła',hail:'Grad',lightning:'Burza','lightning-rainy':'Burza z deszczem',partlycloudy:'Częściowe zachmurzenie',pouring:'Ulewa',rainy:'Deszcz',snowy:'Śnieg','snowy-rainy':'Deszcz ze śniegiem',sunny:'Słonecznie',windy:'Wietrznie','windy-variant':'Wietrznie, chmury'};
const weatherGlyph = {'clear-night':'moon',cloudy:'weather',exceptional:'spark',fog:'fog',hail:'snow',lightning:'storm','lightning-rainy':'storm',partlycloudy:'partly',pouring:'rain',rainy:'rain',snowy:'snow','snowy-rainy':'snow',sunny:'sun',windy:'wind','windy-variant':'wind'};
const windDirs = ['Pn','Pn-Wsch','Wsch','Pd-Wsch','Pd','Pd-Zach','Zach','Pn-Zach'], windDirsEn = ['N','NE','E','SE','S','SW','W','NW'];
const stl = state => stateLabels[state] ? T(stateLabels[state]) : state;
const ownText = (map,key) => map && Object.prototype.hasOwnProperty.call(map,key) && typeof map[key] === 'string' ? map[key] : '';
const country = c => (LANG === 'pl' ? ownText(F1_COUNTRY,c) : ownText(I18N[LANG]?.countries,c)) || c;
const windNames = () => LANG === 'pl' ? windDirs : Array.isArray(I18N[LANG]?.wind) && I18N[LANG].wind.length === 8 ? I18N[LANG].wind : windDirsEn;
const decSep = () => new Intl.NumberFormat(loc()).format(1.5).charAt(1);
const rnd = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const cloudPath = 'M-58 24c-14 0-23-10-21-21s13-18 25-16c4-16 20-26 38-24s30 14 32 30c12-4 26 2 30 14s-2 23-17 23z';
function weatherScene(cond,night,temp) {
  const c = cond || 'cloudy', is = (...k) => k.includes(c);
  const rain = is('rainy','pouring','lightning-rainy','snowy-rainy'), snow = is('snowy','snowy-rainy'), hail = is('hail'), storm = is('lightning','lightning-rainy');
  const fog = is('fog'), wind = is('windy','windy-variant'), clear = is('sunny','clear-night'), partly = is('partlycloudy','windy-variant');
  const sky = clear || partly || wind || is('exceptional');
  const dark = rain || snow || storm || hail;
  const clouds = clear ? 0 : partly ? 2 : wind ? 1 : fog ? 1 : 3;
  let s = '';
  if (sky && !night) s += `<circle class="halo" cx="250" cy="96" r="120" fill="url(#wx-glow)" stroke="none"/><g class="rays">${Array.from({length:12},(_,i)=>{ const a = i / 12 * Math.PI * 2; return `<path d="M${(250 + Math.cos(a) * 48).toFixed(1)} ${(96 + Math.sin(a) * 48).toFixed(1)}L${(250 + Math.cos(a) * 62).toFixed(1)} ${(96 + Math.sin(a) * 62).toFixed(1)}"/>`; }).join('')}</g><circle class="sun-core" cx="250" cy="96" r="36"/>`;
  if (sky && night) s += Array.from({length:16},(_,i)=>`<circle class="star" cx="${(70 + rnd(i) * 660).toFixed(0)}" cy="${(18 + rnd(i + 40) * 120).toFixed(0)}" r="${(1 + rnd(i + 80) * 1.4).toFixed(1)}" style="--dl:${(-rnd(i + 9) * 3).toFixed(2)}s"/>`).join('') + '<path class="moon" d="M262 58a40 40 0 1 0 34 60 33 33 0 1 1-34-60z"/>';
  const spots = [[340,96,1.25,26,34],[560,70,1,34,-44],[170,128,.9,30,38]];
  s += spots.slice(0,clouds).map(([x,y,k,d,dx])=>`<g transform="translate(${x} ${y}) scale(${k})"><path class="cloud${dark ? ' dark' : ''}" style="--dur:${d}s;--dx:${dx}px" d="${cloudPath}"/></g>`).join('');
  if (rain) { const n = is('pouring') ? 72 : 44, t = is('pouring') ? .55 : .95; s += Array.from({length:n},(_,i)=>{ const x = 120 + rnd(i) * 560, y = 118 + rnd(i + 99) * 40; return `<path class="drop" style="--t:${t}s;--dl:${(-rnd(i + 7) * t).toFixed(2)}s" d="M${x.toFixed(0)} ${y.toFixed(0)}l-4 13"/>`; }).join(''); }
  if (snow || hail) { const n = hail ? 50 : 46; s += Array.from({length:n},(_,i)=>{ const t = hail ? 1.3 + rnd(i) * .5 : 5 + rnd(i) * 4; return `<circle class="flake" style="--t:${t.toFixed(2)}s;--dl:${(-rnd(i + 3) * t).toFixed(2)}s" cx="${(110 + rnd(i + 21) * 580).toFixed(0)}" cy="${(110 + rnd(i + 61) * 40).toFixed(0)}" r="${(hail ? 1.6 : 2 + rnd(i + 5) * 2).toFixed(1)}"/>`; }).join(''); }
  if (storm) s += '<rect class="flash" x="-40" y="-40" width="880" height="380"/><path class="bolt" d="M372 132l-20 44h17l-11 38 36-52h-18l14-30z"/>';
  if (fog) s += [150,172,194,216,238].map((y,i)=>`<path class="fogline" style="--dur:${8 + i * 2}s;--dx:${i % 2 ? -36 : 36}px" d="M${60 + i * 18} ${y}q40-9 80 0t80 0t80 0t80 0t80 0t80 0t80 0"/>`).join('');
  if (wind) s += [[110,128],[150,162],[96,196]].map(([x,y],i)=>`<path class="gust" pathLength="1" style="--dl:${i * .55}s" d="M${x} ${y}h${260 - i * 40}c26 0 34-30 12-34s-26 18-10 22"/>`).join('');
  const smoke = temp != null && temp < 12 ? '<path class="smoke" pathLength="1" d="M587 150c-7-8 6-13 0-21s6-13 0-21"/>' : '';
  s += `<path class="far" d="M0 232c120-22 240-12 330-18s250-24 470-6"/>
    <path class="ground" d="M0 254c110-10 210-4 300-6s300-12 500 2"/>
    <g class="tree"><path d="M120 252v-34M104 218l16-34 16 34zM160 252v-24M148 228l12-26 12 26z"/><path d="M712 252v-30M698 222l14-30 14 30z"/></g>
    <path d="M488 198l62-46 62 46M500 189v63h100v-63M579 160v-14h14v25"/><rect class="window" x="515" y="205" width="24" height="20" rx="2"/><path d="M527 205v20M515 215h24" opacity=".6"/><rect x="560" y="216" width="20" height="36" rx="2"/>${smoke}`;
  return `<svg class="wx-scene" viewBox="0 0 800 270" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><radialGradient id="wx-glow"><stop offset="0" stop-color="#f6b36b" stop-opacity=".38"/><stop offset="1" stop-color="#f6b36b" stop-opacity="0"/></radialGradient></defs>${s}</svg>`;
}
// The elements at the entrance reflect their live states and jump to the corresponding sections.
function securityScene(v) {
  const slots = [[303,120],[379,120],[489,120],[303,184],[489,184]];
  const windows = slots.map(([x,y],i)=>{
    const w = v.windows[i];
    if (!w) return `<rect x="${x}" y="${y}" width="36" height="30" rx="2" opacity=".28"/>`;
    return `<g class="sw${w.open ? ' open' : ''}${w.off ? ' off' : ''}">
      <rect class="glass" x="${x}" y="${y}" width="36" height="30" rx="2"/><path d="M${x + 18} ${y}v30M${x} ${y + 15}h36" opacity=".55"/>
      ${w.open ? `<path class="sash" d="M${x + 2} ${y + 2}l-9 5v22l9-3"/>` : ''}
    </g>`;
  }).join('');
  const more = v.windows.length > slots.length ? `<text class="sc-more" x="532" y="140">+${v.windows.length - slots.length}</text>` : '';
  const d = v.door;
  const pad = d === 'locked' ? '<path class="pad" d="M424 207v-5a5 5 0 0 1 10 0v5m-13 0h16v11h-16z"/>'
    : d === 'unlocked' ? '<path class="pad" d="M424 207v-5a5 5 0 0 1 10 0m-13 5h16v11h-16z"/>' : '';
  const leaf = '<rect class="leaf surface" x="401" y="175" width="54" height="78" rx="3"/>';
  const door = d ? `<g class="sdoor ${d}" data-jump="locks">${leaf}
    ${d === 'open' ? '<path class="ajar" d="M401 175l-15 7v67l15 4"/>' : '<path d="M446 219h.01"/>'}${pad}</g>` : leaf;

  const g = v.garage;
  const garage = !g ? '' : `<g class="sgarage ${g}" data-jump="locks">
    <path class="surface" d="M570 169h151v84H570Z"/><path class="plane" d="m560 169 24-20h125l24 20Z"/>
    <rect class="gate" x="594" y="182" width="104" height="${g === 'open' ? 13 : 71}" rx="3"/>
    ${g === 'open' ? '<path class="gap" d="M594 195h104v58H594Z"/>' : '<path d="M599 194h94m-94 12h94m-94 12h94m-94 12h94m-94 12h94" opacity=".62"/>'}
  </g>`;
  const people = Array.from({length:Math.min(4,v.home)},(_,i)=>{
    const x = 319 + i * 19;
    return `<g class="sperson"><circle cx="${x}" cy="235" r="4.2"/><path d="M${x - 7} 253c0-9 3.5-13 7-13s7 4 7 13"/></g>`;
  }).join('');
  const cameras = Array.from({length:Math.min(2,v.cams)},(_,i)=>{
    const [x,y,direction] = i ? (g ? [712,165,-1] : [590,114,-1]) : [288,107,1];
    return `<g class="scam${v.rec ? ' rec' : ''}" data-jump="cameras" transform="translate(${x} ${y}) scale(${direction} 1)">
      <path class="camera-mount" d="M0 0h19v9H0z M19 3l7-3v9l-7-3"/><path d="M4 9v5h-7"/><circle class="dot" cx="4" cy="4.5" r="1.7"/>
    </g>`;
  }).join('');
  const pulse = v.state === 'bad' ? '<circle class="pulse" cx="651" cy="103" r="26"/><circle class="pulse late" cx="651" cy="103" r="26"/>' : '';
  const shieldMark = v.state === 'good' ? ' M9 12l2 2 4-4' : ' M12 8v5 M12 16v.5';
  return `<svg class="wx-scene illustration sec-scene" data-state="${v.state}" viewBox="${v.compact ? '222 25 510 260' : '0 0 800 304'}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <defs><radialGradient id="sec-entry-glow"><stop stop-color="var(--security-color)" stop-opacity=".60"/><stop offset=".55" stop-color="var(--security-color)" stop-opacity=".14"/><stop offset="1" stop-color="var(--security-color)" stop-opacity="0"/></radialGradient></defs>
    <path class="far" d="M64 254h714m-546 0-20 32m487-32 44 31M101 245l151-13"/>
    <path class="plane" d="m395 253 60 0 68 29H341Z"/><path class="far" d="M378 260h93m-108 8h124m-137 8h153"/>
    <path class="surface" d="M276 93h279v160H276Z"/><path class="plane" d="m555 93 48-36v161l-48 35Z"/>
    <path class="surface" d="m265 93 55-44h294l-48 44Z"/><path class="far" d="M276 99h278m-12 0v151"/>
    <path class="plane" d="m387 175 18-15h57l-8 15Z"/>
    <path class="entry-lamp" d="M470 184h12v19h-12z"/><path class="far" d="M474 207h4"/>
    <g data-jump="windows">${windows}${more}</g>${door}${garage}<g data-jump="people">${people}</g>${cameras}
    <path class="far" d="M197 251v-33m-12 0 12-29 12 29zm-30 33v-18m-9 0 9-21 9 21Z"/>
    <circle class="security-glow" cx="651" cy="103" r="73" fill="url(#sec-entry-glow)"/>
    ${pulse}<g class="sshield" data-jump="guard"><circle class="disc" cx="651" cy="103" r="27"/>
      <path transform="translate(634 86) scale(1.42)" d="M12 3l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10V6z${shieldMark}"/>
    </g>
  </svg>`;
}

// Illustrations share the weather palette and fine outlines, with geometry specific to each view.
const tabIllustrations = {
  rooms: {light:[462,122,142],art:`
    <path class="far" d="M88 246h691m-614-20 120 63m336-85 121 65"/>
    <path class="plane" d="m152 211 336 66 226-100-334-64Z"/>
    <path class="surface" d="m152 211 336 66v10l-336-66Zm336 66 226-100v10l-226 100Z"/>
    <path class="surface" d="M152 211v-72l228-100 334 65v73L380 113Z"/>
    <path class="far" d="M380 39v74m-228 50 228-100 334 65"/>
    <path d="m316 137 159 31m28 6 103 20m-118 83v-31m0-24v-55"/>
    <path class="tint" d="m211 181 89-38 62 12v12l-89 39-62-12Z"/>
    <path d="m211 181 62 12 89-38m-89 38v13m-52-30v-14l65-29 48 10v11m-42 22 57 11"/>
    <path class="surface" d="m548 142 66-29 61 12v17l-66 29-61-12Z"/>
    <path d="m548 142 61 12 66-29m-66 29v17m24-52v13l-39 18m-22-14 47 10"/>
    <ellipse class="surface" cx="407" cy="217" rx="55" ry="18"/>
    <path d="M352 217v6c0 10 24 18 55 18s55-8 55-18v-6m-90 19v11m70-11v11"/>
    <path class="tint" d="M461 53v49m-20 13h40l-9-15h-22Z"/>
    <path class="far" d="M449 119h24m-29 5h34m-39 5h44"/>`},

  climate: {light:[550,129,149],art:`
    <path class="far" d="M35 248h733m-644-22 27 43m593-43-34 44"/>
    <path class="surface" d="M221 226V53a8 8 0 0 1 8-8h270a8 8 0 0 1 8 8v173Z"/>
    <path d="M221 73h286m-143 0v153m-150 0h300v8H214Z"/>
    <g class="far"><path d="M230 200q61-38 133-15t133 1"/><path d="M233 192l43-37 34 29m-7-6 34-27 22 20"/>
    <path class="scene-cloud" transform="translate(308 124) scale(.40)" d="${cloudPath}"/></g>
    <rect class="tint" x="366" y="74" width="108" height="151" rx="2"/>
    <path d="M462 142v12m60-57c43-25 78-10 101-23m-100 58c48-28 105-8 135-22m-127 57c39-20 59-14 85-17"/>
    <rect class="surface" x="652" y="94" width="55" height="94" rx="14"/>
    <path class="tint" d="M676 118a4 4 0 0 1 8 0v35a9 9 0 1 1-8 0Z"/>
    <path d="M680 133v24m10-28h6m-6 11h4"/>
    <path class="far" d="M170 225v-29q-29-4-31-30 28 0 31 30 0-30 23-37 4 25-23 37m-19 29h38l-5 23h-28Z"/>`},

  heating: {light:[351,136,108],art:`
    <path class="far" d="M76 229h714m-625 0-28 37m545-37 42 37M212 229V55h463v174"/>
    <rect class="surface" x="271" y="51" width="155" height="139" rx="13"/>
    <rect class="plane" x="298" y="68" width="100" height="25" rx="5"/>
    <path d="M314 80h28m34 0h7m-74-29V38h25v13m58 0V34h12v17"/>
    <path class="tint" d="M351 153c-17-1-23-15-12-27 1 7 7 7 9 1 1-4 3-12 2-17 14 14 23 33 1 43Z"/>
    <path d="M303 190v54h216v-53m-188-1v40h172v-43m-144 3v19h116v-22"/>
    <rect class="surface" x="493" y="119" width="185" height="75" rx="9"/>
    <path d="M514 133v46m21-46v46m21-46v46m21-46v46m21-46v46m21-46v46m21-46v46m19-46v46m-145 15v17m144-17v17"/>
    <path class="far" d="M522 105q-8-10 0-21m24 21q-8-10 0-21m24 21q-8-10 0-21m24 21q-8-10 0-21"/>
    <path class="tint" d="M256 263h339l49 20H205Z"/>
    <path d="M267 271h312m-326 6h346"/>`},
  covers: {light:[452,157,143],art:`
    <path class="far" d="M80 237h705m-624-18-25 44m557-44 29 44"/>
    <path class="plane" d="m212 76 27-25h456l-29 25Z"/>
    <path class="surface" d="M212 76h454v149H212Z"/>
    <path class="plane" d="m666 76 29-25v150l-29 24Z"/>
    <path d="M225 92h428v120H225zM368 92v120m143-120v120M205 225h468v10H205Z"/>
    <path class="tint" d="M226 94h141v98H226zm143 0h141v65H369zm143 0h140v29H512Z"/>
    <path d="M227 108h139m-139 15h139m-139 15h139m-139 15h139m-139 15h139m-139 15h139m4-75h139m-139 15h139m-139 15h139m-139 15h139m4-45h138"/>
    <path class="far" d="m240 205 97-12m46 10 113-19m26 20 116-18"/>
    <path d="M644 122v54a4 4 0 0 1-8 0v-48"/>
    <path class="far" d="M120 237h60m521 0h45m-568-25h26m472 0h33"/>`},

  media: {light:[492,123,151],art:`
    <path class="far" d="M66 244h731m-650-14-27 40m606-40 43 40M191 225V81q0-11 11-11h102m315 0h62q10 0 10 10v146"/>
    <rect class="surface focus-line" x="335" y="54" width="292" height="146" rx="11"/>
    <rect class="tint" x="349" y="67" width="264" height="119" rx="5"/>
    <path class="focus-line" d="m466 104 42 23-42 23Z"/>
    <path class="far" d="M372 170h216m-209-5h95m19 0h84"/>
    <path d="M481 200v17m-29 0h58"/>
    <path class="surface" d="M282 223h378v17H282Z"/>
    <path d="M296 240v21m350-21v21m-169-38v17"/>
    <rect class="surface focus-line" x="213" y="124" width="43" height="109" rx="6"/>
    <circle cx="234.5" cy="158" r="9"/><circle cx="234.5" cy="198" r="13"/>
    <rect class="surface focus-line" x="678" y="125" width="44" height="108" rx="6"/>
    <circle cx="700" cy="158" r="9"/><circle cx="700" cy="198" r="13"/>
    <path class="far" d="M252 108q16-17 32 0m-40-8q24-26 48 0m368 8q16-17 32 0m-40-8q24-26 48 0"/>`},

  calendar: {light:[438,158,141],art:`
    <path class="far" d="M109 245h660m-552-18-33 46m510-46 36 46"/>
    <path class="plane" d="m276 222 44-43h208l34 43Z"/>
    <rect class="surface focus-line" x="276" y="52" width="286" height="171" rx="13"/>
    <path class="plane" d="M276 91V65q0-13 13-13h260q13 0 13 13v26Z"/>
    <path d="M320 40v25m62-25v25m73-25v25m62-25v25"/>
    <path class="grid-line" d="M306 116h225m-225 23h225m-225 23h225m-225 23h225m-225 23h225m-193-103v103m32-103v103m32-103v103m32-103v103m32-103v103m32-103v103"/>
    <rect class="tint" x="402" y="139" width="32" height="23" rx="4"/>
    <path d="m411 151 5 5 9-11"/>
    <path class="far" d="M319 127h7m56 0h7m57 0h7m56 0h7m-197 23h7m25 0h7m25 0h7m25 24h7m25 0h7m25 0h7m25 0h7"/>
    <circle class="surface focus-line" cx="637" cy="174" r="48"/>
    <path d="M637 145v29l17 11m-17-49v4m0 68v4m-38-38h4m68 0h4"/>
    <path d="m609 213-8 12m67-12 7 12m-46-102h16"/>`},

  bins: {light:[487,185,150],art:`
    <path class="far" d="M0 232c117-19 211-23 329-24s234-17 471-22"/>
    <path class="ground" d="M25 248c239-9 467-4 765-12"/>
    <path class="far" d="M38 257c239-9 467-4 752-12m-659 27 25-14m152 14 24-15m300 9 23-17"/>
    <path class="far" d="M198 239v-43m-13 0 13-33 13 33zM221 238v-27m-10 0 10-24 11 24zM671 238v-64m-79 64v-64m158 63v-64m-158 16h158m-158 26h158"/>
    <path class="scene-cloud" transform="translate(629 98) scale(.56)" d="${cloudPath}"/>
    <g transform="translate(338 128)"><path class="surface" d="M7 20h63l-6 90H13Z"/><path class="plane" d="M2 20h74l-4-11H6Z"/><path d="M23 9V3h30v6m-29 25v59m26-59v59"/><circle class="surface" cx="18" cy="111" r="7"/><circle class="surface" cx="60" cy="111" r="7"/></g>
    <g transform="translate(432 110)"><path class="tint" d="M8 22h76l-7 104H15Z"/><path class="plane" d="M1 22h89l-5-13H7Z"/><path d="M26 9V2h37v7m-34 31v68m33-68v68"/><circle class="surface" cx="20" cy="127" r="8"/><circle class="surface" cx="72" cy="127" r="8"/></g>
    <g transform="translate(538 146)"><path class="surface" d="M5 17h56l-5 73H11Z"/><path class="plane" d="M1 17h64l-4-9H5Z"/><path d="M20 8V2h26v6m-25 21v48m23-48v48"/><circle class="surface" cx="15" cy="92" r="6"/><circle class="surface" cx="52" cy="92" r="6"/></g>`},
  persons: {light:[430,140,150],art:`
    <path class="far" d="M40 248h720m-622-20 26 40m540-40-30 42"/>
    <path class="ground" d="M90 238c190-8 420-10 640-4"/>
    <path class="far" d="M470 236c40-30 90-40 150-36m-430 36c-30-22-70-30-120-28"/>
    <g transform="translate(300 92)"><circle class="surface" cx="40" cy="30" r="26"/><path class="plane" d="M0 146v-34a40 40 0 0 1 80 0v34Z"/><path d="M22 146v-30m36 30v-30"/></g>
    <g transform="translate(398 112)"><circle class="tint" cx="34" cy="26" r="22"/><path class="surface" d="M0 126v-28a34 34 0 0 1 68 0v28Z"/><path d="M18 126v-24m32 24v-24"/></g>
    <g transform="translate(540 70)"><path class="tint" d="M36 0a36 36 0 0 1 36 36c0 28-36 70-36 70S0 64 0 36A36 36 0 0 1 36 0Z"/><circle class="surface" cx="36" cy="36" r="13"/><path class="far" d="M8 132c18-10 38-10 56 0"/></g>
    <g transform="translate(196 118)"><rect class="surface" x="0" y="0" width="54" height="96" rx="10"/><path d="M19 10h16m-16 76h16"/><rect class="tint" x="12" y="30" width="30" height="40" rx="4"/><path d="M27 38v24"/></g>
    <path class="far" d="M250 160c30-24 50-28 60-26m278 36c-30 14-56 18-80 14"/>`},
  settings: {light:[517,135,112],art:`
    <path class="far" d="M222 246h493m-447-22-21 38m413-37 24 34"/>
    <rect class="surface" x="341" y="96" width="280" height="138" rx="16"/>
    <path d="M369 128h224m-224 37h224m-224 37h224"/>
    <circle class="tint" cx="440" cy="128" r="12"/><circle class="surface" cx="528" cy="165" r="12"/><circle class="surface" cx="474" cy="202" r="12"/>
    <rect class="surface" x="263" y="116" width="62" height="118" rx="10"/>
    <path class="far" d="M278 135h19m-19 18h32m-32 17h32m-32 17h32m-21 31h10"/>
    <path d="M662 151h29m-14-14v28m-21 23h40"/>`},
};

function powerIllustration() {
  return `<path class="far" d="M117 253h665m-570-17-25 41m521-42 36 42"/>
    <path class="plane" d="m334 61 26-16h189l-26 16Zm189 0 26-16v163l-26 17Z"/>
    <rect class="surface" x="334" y="61" width="189" height="164" rx="12"/>
    <rect class="plane" x="357" y="82" width="143" height="89" rx="6"/>
    <path class="far" d="M368 142h120m-120-17h120m-120-17h120m-100-14v60m24-60v60m24-60v60m24-60v60"/>
    <path d="m370 142 28-6 16 4 19-32 19 16 31-22"/>
    <path d="M363 193h26m7 0h26m7 0h26m7 0h26m-113 20h105"/>
    <g class="utility electric">
      <rect class="meter" x="187" y="108" width="73" height="95" rx="10"/>
      <path d="M197 179h53m-42 11h31m-4-65-18 24h12l-2 15 20-24h-13z"/>
      <path d="M222 203v32q0 8 8 8h134q12 0 12-10v-8"/>
      <text class="caption" x="223" y="97">${T('Prąd')}</text>
    </g>
    <path class="pulse" d="M222 203v32q0 8 8 8h134q12 0 12-10v-8"/>
    <g class="utility gas">
      <path d="M485 225v12q0 8 8 8h141q8 0 8-8v-34"/>
      <rect class="meter" x="606" y="108" width="72" height="95" rx="10"/>
      <circle cx="642" cy="148" r="26"/>
      <path d="M642 148l12-12m-27 13h3m12-18v3m12 14h4m-22 34h13"/>
      <text class="caption" x="642" y="97">${T('Gaz')}</text>
    </g>`;
}

function illustrateTab(key) {
  const energy = key === 'energy';
  const {light:[x,y,r],art} = energy ? {light:[429,123,135],art:powerIllustration()} : tabIllustrations[key];
  const glow = `tab-light-${key}`;
  return `<svg class="wx-scene illustration${energy ? ' energy-scene' : ''}" viewBox="${key === 'settings' ? '235 55 472 212' : '0 0 800 304'}" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <defs><radialGradient id="${glow}"><stop stop-color="var(--scene-light)" stop-opacity=".49"/><stop offset=".55" stop-color="var(--scene-light)" stop-opacity=".14"/><stop offset="1" stop-color="var(--scene-light)" stop-opacity="0"/></radialGradient></defs>
    <circle class="glow" cx="${x}" cy="${y}" r="${r}" fill="url(#${glow})"/>
    ${art}
  </svg>`;
}

function pageScene(key) {
  return `<div class="weather-hero illustrated-hero page-scene sizeable-hero${key === 'settings' ? ' compact' : ''}" data-scene="${key}">
    <div class="wx-copy" id="${key}-scene-copy"></div>
    ${illustrateTab(key)}
  </div>`;
}


const boilerArt = `<svg class="boiler-art" viewBox="0 0 200 210" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="45" y="8" width="110" height="138" rx="12"/><rect x="72" y="24" width="56" height="20" rx="4"/><path d="M80 34h22" opacity=".6"/>
  <circle cx="80" cy="60" r="5"/><circle cx="120" cy="60" r="5"/><rect x="74" y="76" width="52" height="52" rx="9" opacity=".8"/>
  <path class="flame" d="M100 122c-12-5-12-18-1-31 1 8 7 9 6 17 3-2 5-5 5-9 7 9 3 21-10 23z"/>
  <path d="M65 146v26M88 146v26M112 146v26M135 146v26" opacity=".7"/>
  <path class="flow" d="M65 172v20h135M88 172v12h112M112 172v6h88"/>
  <circle class="pump" cx="150" cy="192" r="7"/><path class="pump" d="M150 186v12M144 192h12" opacity=".7"/>
</svg>`;
const pageOfHash = Object.fromEntries(Object.entries(pages).map(([k,v])=>[v,k]));
const sensorGlyph = {window:'door',door:'door',leak:'water',motion:'sensor',co:'shield',battery:'bolt',pm:'fan',aq:'fan',temperature:'thermo',humidity:'water'};
const deviceGlyph = {washer:'wash',dryer:'wash',dishwasher:'wash',vacuum:'vacuum',purifier:'fan',printer:'device',pet_feeder:'device',litter_box:'device'};
const deviceLabels = {status:'Stan',stage:'Etap',remaining:'Pozostało',progress:'Postęp',end_time:'Koniec',layer:'Warstwa',total_layers:'Warstw',task:'Zadanie',nozzle:'Dysza',nozzle_target:'Dysza · cel',bed:'Stół',bed_target:'Stół · cel',pm25:'PM2.5',filter:'Filtr',portions:'Porcje',visits:'Wizyty dziś',weight:'Waga kota',duration:'Czas wizyty',uses:'Użycia',last:'Ostatnia porcja',battery:'Bateria',bin_full:'Pojemnik',water_full:'Zbiornik wody',program:'Program',temperature:'Temperatura',entity:'Urządzenie'};
const deviceActions = {clean:'Czyszczenie',feed:'Nakarm',pause:'Wstrzymaj',resume:'Wznów',stop:'Zatrzymaj',power:'Zasilanie',light:'Światło'};
const HEADER_MODES = ['auto','full','compact','hidden'];
const SCALES = [80,90,100,110,120];
// multimedia: rodzaje odtwarzaczy (wykrywane albo wybrane ręcznie), funkcje z HA (supported_features) i limit przycisków na Domu
const MEDIA_KINDS = ['tv','soundbar','speaker','radio','receiver','other'];
const MEDIA_LABEL = {tv:'Telewizor',soundbar:'Soundbar',speaker:'Głośnik',radio:'Radio',receiver:'Amplituner',other:'Inne'};
const MEDIA_GLYPH = {tv:'tv',soundbar:'soundbar',speaker:'speaker',radio:'radio',receiver:'receiver',other:'mediaOther'};
const MF = {pause:1,volume:4,prev:16,next:32,on:128,off:256,vstep:1024,stop:4096,play:16384};
const MEDIA_PINS = 3;
// typ z HA bywa błędny (np. telewizor Fire TV jako głośnik), więc najpierw model i nazwa
const MEDIA_RULES = [
  ['soundbar',/soundbar|sound bar|(^|[^a-z])(beam|arc|ray|playbar|playbase)([^a-z]|$)|(^|[^a-z])hw-[a-z0-9]/],
  ['receiver',/receiver|amplituner|wzmacniacz|(^|[^a-z])avr([^a-z]|$)|denon|marantz|onkyo|yamaha|musiccast/],
  ['radio',/(^|[^a-z])radio([^a-z]|$)|tuner|frontier/],
  ['tv',/(^|[^a-z])tv([^a-z]|$)|television|telewizor|oled|qled|fire tv|google tv|apple tv|android tv|chromecast(?! audio)|shield|roku|webos|bravia|(^|[^a-z])aft[a-z0-9]{3,}/],
  ['speaker',/speaker|glosnik|echo|nest mini|nest audio|home mini|homepod|sonos|(^|[^a-z])(era|move|roam|one)([^a-z]|$)|chromecast audio|soundtouch|jbl|bose/],
];
// szybkie menu pokoju: rodzaje, ich ikony i nazwy
const RING = {light:{glyph:'tune',label:'Światła'},climate:{glyph:'thermo',label:'Temperatura'},blinds:{glyph:'blinds',label:'Rolety'},media:{glyph:'film',label:'Multimedia'}};
const ROOM_RINGS = ['light','climate','blinds'];
const STAGE_MAX = 379, STAGE_SHORT = 345, STAGE_MINI = 250, STAGE_MIN = 164, FIT_GAP = 8;
// czujniki mocy wybierane w Ustawieniach (Twoje konto HA); kilka paneli i magazynów, jeden dom
// do 10 czujników na listę: tyle przyjmuje zapis ustawień na koncie HA (`refList`)
// własne czujniki kosztu z HA (np. koszt miesiąca z opustem, prognoza rachunku): pokazywane zamiast wyliczenia Aury
const COST_SENSORS = {cost_today:'Koszt prądu dziś',cost_month:'Koszt prądu w miesiącu',cost_forecast:'Prognoza rachunku'};
const ENERGY_KEYS = {grid_power:{label:'Sieć – moc',glyph:'pylon',max:10},solar_power:{label:'Panele – moc',glyph:'sun',max:10},battery_power:{label:'Magazyn – moc',glyph:'bolt',max:10},
  battery_soc:{label:'Magazyn – naładowanie',glyph:'bolt',max:10,soc:true},home_power:{label:'Pobór domu',glyph:'home',max:10,multi:true},
  usage_energy:{label:'Zużycie na karcie Energia',glyph:'bolt',max:10,multi:true,kwh:true}};
// okres licznika z utility_meter (atrybut meter_period) → podpis pod zużyciem
const METER_PERIOD = {daily:'dziś',weekly:'w tym tygodniu',monthly:'w tym miesiącu',bimonthly:'w tym okresie',quarterly:'w tym kwartale',yearly:'w tym roku'};
// sekcje zakładki Ochrona: kolejność i ukrycie zapamiętuje urządzenie (jak karty na Domu)
// szybkie akcje na Domu: sceny i skrypty uruchamiane, światła i przełączniki przełączane, przyciski naciskane
const QUICK_DOMAINS = ['scene','script','light','switch','input_boolean','fan','button','input_button'];
// ikony do wyboru dla szybkich akcji (nazwa ikony, podpis w okienku wyboru)
const QUICK_ICONS = [['spark','Scena'],['light','Światło'],['sofa','Relaks'],['film','Film'],['moon','Noc'],['sun','Dzień'],['bed','Sen'],['out','Wyjście'],['home','Dom'],['power','Zasilanie'],['fan','Wentylator'],['blinds','Rolety'],['thermo','Ciepło'],['tree','Ogród'],['bell','Dzwonek'],['play','Start']];
// ikony do wyboru w oknie urządzenia (zamiast ikony z rodzaju urządzenia); ikony z HA (mdi) nie są używane – Aura ma jeden styl
const DEVICE_ICONS = [...QUICK_ICONS,['sensor','Czujnik'],['water','Woda'],['door','Drzwi'],['lock','Zamek'],['plug','Gniazdko'],['bolt','Energia'],['tv','Telewizor'],['speaker','Głośnik'],['car','Samochód'],['battery','Bateria'],['wind','Wiatr'],['fire','Ogień'],['kitchen','Gotowanie'],['bath','Kąpiel'],['wash','Pranie'],['clock','Zegar'],['calendar','Kalendarz'],['shield','Ochrona'],['person','Osoba'],['rain','Deszcz']];
const QUICK_GLYPH = {light:'light',switch:'power',input_boolean:'power',fan:'fan',button:'spark',input_button:'spark',script:'play',scene:'spark'};
const SEC_LISTS = ['windows','motion','leaks','co','batteries','locks','cameras'];
const SEC_SECTIONS = {guard:['shield','Tryb ochrony'],cameras:['shield','Kamery'],locks:['lock','Zamki i bramy'],windows:['door','Okna'],leaks:['water','Wycieki i czad'],motion:['sensor','Ruch i obecność'],people:['person','Domownicy'],batteries:['bolt','Baterie czujników']};
const HOME_CARDS = {lights:['light','Światła'],climate:['thermo','Klimat'],energy:['bolt','Energia'],security:['shield','Ochrona'],covers:['blinds','Rolety'],football:['ball','Piłka nożna'],bins:['bin','Kosze']};
const deviceSkip = new Set(['type','name','switches','problems','camera','image','style']);
const costNumber = value => (typeof value === 'number' || typeof value === 'string' && value.trim()) && Number.isFinite(Number(value)) ? Number(value) : null;
const costCurrency = value => {
  const unit = String(value ?? '').trim();
  return unit === '£' ? 'GBP' : unit === '€' ? 'EUR' : /^zł$/i.test(unit) ? 'PLN' : /^(?!XXX$)[A-Z]{3}$/.test(unit) ? unit : null;
};
const costStat = value => typeof value === 'string' && /^[a-z0-9_]+[.:][a-z0-9_.:-]+$/i.test(value.trim()) ? value.trim() : null;
const costJoin = entries => {
  if (!entries.length || entries.some(x=>!x) || new Set(entries.map(x=>x.currency)).size !== 1) return null;
  const value = entries.reduce((sum,x)=>sum + x.value,0);
  return Number.isFinite(value) ? {value,currency:entries[0].currency,estimate:entries.some(x=>x.estimate)} : null;
};
const money = (row) => {
  const v = Number(row?.state);
  if (!available(row) || !Number.isFinite(v)) return '—';
  const unit = row.attrs.unit_of_measurement || '';
  return /gbp|£/i.test(unit) ? `£${v.toFixed(2)}` : /eur|€/i.test(unit) ? `${v.toFixed(2)} €` : format(v,unit);
};

class AuraDomu extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this.ui = {page:'home', area:'', event:null};
    this.events = [];
    this.pending = new Set();
    this.targets = new Map();
    this.powerLog = [];
    this.signatures = {};
    this.onPop = () => this.fromHash();
    this.darkQuery = matchMedia('(prefers-color-scheme: dark)');
    this.themeMode = 'auto';
    try { const t = localStorage.getItem('aura-domu:theme'); this.themeMode = ['light','dark','auto'].includes(t) ? t : 'auto'; } catch {}
    this.onScheme = () => { if (this.themeMode === 'auto') this.queue(); };
  }

  setConfig(config) {
    this.config = config || {};
    this.applyLang();
    this.invalidate();
    this.queue();
  }

  set hass(hass) {
    if (!hass) return;
    const old = this._hass;
    this._hass = hass;
    if (hass.connection !== old?.connection || hass.user?.id !== old?.user?.id) { this.startPrefs(); void this.loadEnergyPrefs(true); }
    this.applyLang();
    if (old?.states && old.states !== hass.states && old.connected !== false && hass.connected !== false && this.isConnected) this.observeEvents(old.states, hass.states || {});
    // rejestry, obszary, użytkownik: pełna przebudowa; same stany: aktualizacja wierszy w miejscu (bez przeliczania pokoi)
    if (old?.areas !== hass.areas || old?.devices !== hass.devices || old?.entities !== hass.entities || old?.floors !== hass.floors || old?.user?.id !== hass.user?.id) this.invalidate();
    else if (old?.states !== hass.states && !this.refreshStates(old?.states || {},hass.states || {})) this.invalidate();
    this.queue();
  }

  // zmiana samych stanów: podmieniamy stan i atrybuty w istniejących wierszach. Pełna przebudowa, gdy encja doszła
  // albo zniknęła, zmieniła nazwę (kolejność) albo dostępność (od niej zależą wybory automatu, np. termostat pokoju).
  refreshStates(prev,next) {
    const m = this.model;
    if (!m) return false;
    let n = 0;
    for (const id in next) {
      n++;
      const s = next[id];
      if (s === prev[id]) continue;
      const row = m.byId.get(id);
      if (!row || !s) return false;
      const attrs = s.attributes || {};
      if (attrs.friendly_name && attrs.friendly_name !== row.name) return false;
      if (available(row) !== available(s)) return false;
      const a = row.attrs || {};
      for (const k of ['device_class','supported_features','unit_of_measurement','state_class']) if (a[k] !== attrs[k]) return false;
      if (String(a.hvac_modes || '') !== String(attrs.hvac_modes || '')) return false;
      if ((a.device_class === 'temperature' || a.device_class === 'humidity') && row.domain === 'sensor' && roomRange(row.state,a) !== roomRange(s.state,attrs)) return false;
      row.state = s.state;
      row.attrs = attrs;
    }
    return n === m.byId.size;
  }

  getCardSize() { return 8; }

  // język: wybór tego urządzenia (Ustawienia, localStorage), potem `language: en|pl` z konfiguracji,
  // a domyślnie język profilu użytkownika HA (polski → pl, każdy inny → en)
  langPref() { try { const v = localStorage.getItem('aura-domu:lang'); return langCodes().includes(v) ? v : 'auto'; } catch { return 'auto'; } }
  setLangPref(mode) {
    try { if (mode === 'auto' || !langCodes().includes(mode)) localStorage.removeItem('aura-domu:lang'); else localStorage.setItem('aura-domu:lang',mode); } catch {}
    this.applyLang();
    this.queue();
  }
  applyLang() {
    const pref = this.langPref();
    const want = pref !== 'auto' ? pref : String(this.config?.language || 'auto').toLowerCase();
    const src = want !== 'auto' ? want : this._hass?.locale?.language || this._hass?.language || navigator.language || 'en';
    // kod języka HA/przeglądarki (np. nl, nl-BE, ro_RO) → dostępny język karty, inaczej angielski
    const code = String(src).toLowerCase().replace('_','-');
    const lang = langCodes().find(k=>code === k || code.startsWith(`${k}-`)) || 'en';
    if (lang === this.lang) return;
    this.lang = lang;
    setLang(lang);
    if (this.root) {
      this.stopSectionEnter();
      this.mount();
      this.signatures = {};
      this.visibleEvent = undefined;
      this.invalidate();
      this.queue();
    }
  }

  connectedCallback() {
    if (this.config?.load_font !== false && !document.querySelector('link[data-aura-font]')) {
      const link = Object.assign(document.createElement('link'),{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;450;500;600&display=swap'});
      link.dataset.auraFont = '';
      document.head.append(link);
    }
    if (!this.root) this.mount(); else this.observeTop();
    this.startPrefs();
    window.addEventListener('popstate',this.onPop);
    window.addEventListener('hashchange',this.onPop);
    this.onResize ||= () => {
      const nav = this.$('.nav');
      if (nav.clientWidth !== this.navWidth) this.revealTab();
      clearTimeout(this.topTimer); this.topTimer = setTimeout(()=>{ this.observeTop(); this.fitHome(true); this.placeRing(); },250);
    };
    window.addEventListener('resize',this.onResize);
    this.darkQuery.addEventListener?.('change',this.onScheme);
    this.onPointerEnd ||= () => { this.dragging = false; };
    for (const type of ['pointerup','pointercancel']) window.addEventListener(type,this.onPointerEnd);
    this.onRingMove ||= ev => this.ringMove(ev);
    this.onRingEnd ||= ev => this.ringEnd(ev);
    this.onRingBlur ||= () => this.cancelHold();
    window.addEventListener('pointermove',this.onRingMove,{passive:true});
    for (const type of ['pointerup','pointercancel']) window.addEventListener(type,this.onRingEnd);
    window.addEventListener('blur',this.onRingBlur);
    // spoczynek animacji: po chwili bez dotyku pętle animacji stają (tablet na ścianie nie liczy klatek całą dobę)
    this.onActivity ||= () => { if (!this.idle && Date.now() - (this.lastActivity || 0) < 1500) return; this.lastActivity = Date.now(); this.wake(); };
    this.onVisibility ||= () => document.hidden ? this.setIdle(true) : this.wake();
    for (const type of ['pointerdown','pointermove','keydown','wheel']) window.addEventListener(type,this.onActivity,{passive:true});
    document.addEventListener('visibilitychange',this.onVisibility);
    this.wake();
    this.fromHash(true);
    this.tick();
    this.clockTimer = setInterval(() => { this.tick(); if (this.ui.page === 'f1' || this.ui.page === 'football') this.queue(); }, 10000);
    this.queue();
  }

  disconnectedCallback() {
    this.stopPrefs();
    this.topObserver?.disconnect();
    (this.topRecheck || []).forEach(clearTimeout); this.topRecheck = null;
    this.unsubscribeForecast();
    for (const type of ['pointerdown','pointermove','keydown','wheel']) window.removeEventListener(type,this.onActivity);
    document.removeEventListener('visibilitychange',this.onVisibility);
    clearTimeout(this.idleTimer);
    this.stopSectionEnter();
    window.removeEventListener('resize',this.onResize);
    this.darkQuery.removeEventListener?.('change',this.onScheme);
    for (const type of ['pointerup','pointercancel']) window.removeEventListener(type,this.onPointerEnd);
    window.removeEventListener('pointermove',this.onRingMove);
    for (const type of ['pointerup','pointercancel']) window.removeEventListener(type,this.onRingEnd);
    window.removeEventListener('blur',this.onRingBlur);
    clearTimeout(this.ringEndTimer);
    this.cancelHold();
    this.ringPointer = null; this.ringSkip = false;
    this.closeRing();
    clearInterval(this.clockTimer);
    clearInterval(this.fbTimer); this.fbTimer = null;
    clearTimeout(this.eventTimer);
    clearTimeout(this.toastTimer);
    window.removeEventListener('popstate',this.onPop);
    window.removeEventListener('hashchange',this.onPop);
    this.resetTileLight();
    this.ui.event = null;
  }

  invalidate() { this.model = null; }
  // wynik zależny od listy encji i konfiguracji: liczony raz na model (model przebudowuje się przy zmianie encji, rejestru,
  // konfiguracji albo dostępności), a nie przy każdym odświeżeniu
  memo(key,fn) { const c = this.getModel().cache; if (!c.has(key)) c.set(key,fn()); return c.get(key); }

  // animacje: `idle_animations` (sekundy bez dotyku, domyślnie 120; 0 = zawsze; false = bez pętli) albo wybór urządzenia w Ustawieniach
  navMode() {
    let v = null;
    try { v = localStorage.getItem('aura-domu:nav'); } catch {}
    return ['top','side','bottom'].includes(v) ? v : ['side','bottom'].includes(this.config?.nav) ? this.config.nav : 'top';
  }
  // wielkość górnej części Domu: auto = zmniejsza się, żeby karty „Teraz” zmieściły się na niskim, szerokim ekranie
  headerMode() {
    let v = null;
    try { v = localStorage.getItem('aura-domu:header'); } catch {}
    return HEADER_MODES.includes(v) ? v : HEADER_MODES.includes(this.config?.home_header) ? this.config.home_header : 'auto';
  }
  // skala całej karty na tym ekranie w procentach (80–120)
  screenScale() {
    let v = null;
    try { v = localStorage.getItem('aura-domu:scale'); } catch {}
    const ok = x => SCALES.includes(Number(x)) && x !== null && x !== '' && typeof x !== 'boolean';
    return (ok(v) ? Number(v) : ok(this.config?.scale) ? Number(this.config.scale) : 100) / 100;
  }
  // karty „Teraz”: `overview` z konfiguracji to ustawienie domyślne, kolejność i widoczność zapamiętuje to urządzenie
  cardPrefs() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem('aura-domu:cards') || 'null'); } catch {}
    return {order:isObj(v) && Array.isArray(v.order) ? v.order : [],on:isObj(v) && isObj(v.on) ? v.on : {}};
  }
  homeCards() {
    const known = Object.keys(HOME_CARDS), prefs = this.cardPrefs();
    const base = Array.isArray(this.config?.overview) ? this.config.overview.filter(k=>known.includes(k)) : known.filter(k=>!['bins','football'].includes(k));
    const order = [...new Set([...prefs.order.filter(k=>known.includes(k)),...base,...known])];
    return order.map(key=>({key,on:Object.prototype.hasOwnProperty.call(prefs.on,key) && typeof prefs.on[key] === 'boolean' ? prefs.on[key] : base.includes(key)}));
  }
  editCards(act,key) {
    const list = this.homeCards(), i = list.findIndex(c=>c.key === key), j = act === 'card-up' ? i - 1 : i + 1;
    if (i < 0) return;
    if (act === 'card-toggle') list[i].on = !list[i].on;
    else if (j < 0 || j >= list.length) return;
    else [list[i],list[j]] = [list[j],list[i]];
    try { localStorage.setItem('aura-domu:cards',JSON.stringify({order:list.map(c=>c.key),on:Object.fromEntries(list.map(c=>[c.key,c.on]))})); } catch {}
    this.queue();
  }
  applyScreen() {
    const z = this.screenScale();
    this.root.dataset.header = this.headerMode();
    if (z === this.zoomNow) return;
    this.zoomNow = z;
    if (z === 1) this.root.style.removeProperty('--aura-zoom'); else this.root.style.setProperty('--aura-zoom',String(z));
    this.revealedTab = null;
    this.observeTop();
  }
  // Wysokość górnej części Domu. Liczona z wysokości pozostałych elementów (nie z niej samej), więc układ nie skacze.
  // Najpierw próbujemy zmieścić wszystkie karty „Teraz”, potem chociaż pierwszy rząd. `force` = zmierz mimo braku zmian.
  fitHome(force = false) {
    if (!this.root || !this.isConnected || this.ui.page !== 'home') return;
    const mode = this.headerMode(), root = this.root;
    // pięć kart w jednym rzędzie tylko, gdy po przeskalowaniu naprawdę się mieszczą (media queries nie widzą skali)
    root.toggleAttribute('data-row5',mode !== 'full' && innerHeight <= 900 && innerWidth > innerHeight && innerWidth / this.zoomNow - (this.navMode() === 'side' ? 118 : 40) >= 1080);
    const set = (h,level = 0) => {
      const on = h != null && (level > 0 || h < STAGE_MAX);
      root.toggleAttribute('data-fit',on);
      root.toggleAttribute('data-short',on && (level > 0 || h < STAGE_SHORT));
      root.toggleAttribute('data-mini',on && (level > 1 || h < STAGE_MINI));
      if (on) root.style.setProperty('--stage-h',`${Math.min(h,STAGE_MAX)}px`); else root.style.removeProperty('--stage-h');
    };
    if (mode === 'compact' || mode === 'hidden') { this.fitKey = ''; set(STAGE_MIN); return; }
    if (mode === 'full' || innerWidth <= 950 || innerWidth <= innerHeight) { this.fitKey = ''; set(null); return; }
    // przyklejone menu jest niższe i zmienia wysokość strony: mierzymy dopiero po powrocie na górę
    if (root.hasAttribute('data-stuck')) return;
    const key = [innerWidth,innerHeight,this.zoomNow,this.navMode(),this.lang,this.$('#presets').hidden,this.signatures['#presets'],this.signatures['.overview'],this.signatures['#summary']].join('\u0000');
    if (!force && key === this.fitKey) return;
    this.fitKey = key;
    const stage = this.$('.stage'), tiles = [...this.$('.overview').children];
    const box = stage.getBoundingClientRect(), local = parseFloat(getComputedStyle(stage).height);
    if (!tiles.length || !box.height || !local) { set(null); return; }
    // starsze przeglądarki podają wymiary sprzed skalowania, nowsze po: przeliczamy z rzeczywistego stosunku
    const k = box.height / local, top = root.getBoundingClientRect().top, rows = tiles.map(t=>t.getBoundingClientRect());
    const below = this.navMode() === 'bottom' ? innerHeight - this.$('.nav').getBoundingClientRect().top * (this.zoomNow / k) : 0;
    const room = (innerHeight - this.headerOffset() - Math.max(0,below)) / this.zoomNow - FIT_GAP;
    const height = bottom => Math.floor(room - ((bottom - top) / k - local));
    const all = height(Math.max(...rows.map(r=>r.bottom)));
    const first = height(Math.max(...rows.filter(r=>Math.abs(r.top - rows[0].top) < 4).map(r=>r.bottom)));
    const want = all >= STAGE_MIN ? all : Math.max(STAGE_MIN,first);
    let level = want < STAGE_MINI ? 2 : want < STAGE_SHORT ? 1 : 0;
    set(want);
    // długie powitanie albo dużo znaczników: treść nie mieści się w wyliczonej wysokości, więc bierzemy ciaśniejszy układ
    while (level < 2 && parseFloat(getComputedStyle(stage).height) > want + 1) set(want,++level);
  }
  animPref() { try { const v = localStorage.getItem('aura-domu:anim'); return ['on','idle','off'].includes(v) ? v : null; } catch { return null; } }
  animMode() { const c = this.config?.idle_animations; return this.animPref() || (c === false ? 'off' : c === 0 ? 'on' : 'idle'); }
  idleDelay() { const c = Number(this.config?.idle_animations); return Number.isFinite(c) && c > 0 ? c * 1000 : 120000; }
  setIdle(still) {
    this.idle = still;
    this.root?.toggleAttribute('data-still',still);
    this.shadowRoot?.querySelectorAll('svg').forEach(svg=>{ try { still ? svg.pauseAnimations?.() : svg.unpauseAnimations?.(); } catch {} });
  }
  wake() {
    clearTimeout(this.idleTimer);
    const mode = this.animMode();
    if (mode === 'off' || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) { this.setIdle(true); return; }
    if (this.idle !== false) this.setIdle(false);
    if (mode === 'idle') this.idleTimer = setTimeout(()=>this.setIdle(true),this.idleDelay());
  }

  queue() {
    if (!this.isConnected || !this.root || this.frame) return;
    this.frame = requestAnimationFrame(() => { this.frame = null; if (this.isConnected) this.render(); });
  }

  mount() {
    this.shadowRoot.innerHTML = `<style>${AURA_CSS}</style><main class="aura">
      <div class="top-sentinel" aria-hidden="true"></div><header class="top"><button class="brand" data-go="home" aria-label="${T('Dom')}"><span class="brand-mark" aria-hidden="true"></span><span id="brand">Aura domu</span></button>
        <button class="nav-arrow left" data-act="nav-scroll" data-dir="-1" aria-label="${T('Przewiń zakładki w lewo')}">‹</button><nav class="nav" aria-label="${T('Widoki dashboardu')}"><button data-go="home" title="${T('Dom')}"><span class="nav-ico">${icon('home')}</span><span class="nav-txt">${T('Dom')}</span></button><button data-go="rooms" title="${T('Pokoje')}"><span class="nav-ico">${icon('rooms')}</span><span class="nav-txt">${T('Pokoje')}</span></button><button data-go="climate" title="${T('Klimat')}"><span class="nav-ico">${icon('thermo')}</span><span class="nav-txt">${T('Klimat')}</span></button><button data-go="heating" hidden title="${T('Ogrzewanie')}"><span class="nav-ico">${icon('fire')}</span><span class="nav-txt">${T('Ogrzewanie')}</span></button><button data-go="covers" hidden title="${T('Rolety')}"><span class="nav-ico">${icon('blinds')}</span><span class="nav-txt">${T('Rolety')}</span></button><button data-go="media" hidden title="${T('Multimedia')}"><span class="nav-ico">${icon('film')}</span><span class="nav-txt">${T('Multimedia')}</span></button><button data-go="weather" hidden title="${T('Pogoda')}"><span class="nav-ico">${icon('weather')}</span><span class="nav-txt">${T('Pogoda')}</span></button><button data-go="calendar" hidden title="${T('Kalendarz')}"><span class="nav-ico">${icon('calendar')}</span><span class="nav-txt">${T('Kalendarz')}</span></button><button data-go="energy" title="${T('Energia')}"><span class="nav-ico">${icon('bolt')}</span><span class="nav-txt">${T('Energia')}</span></button><button data-go="security" title="${T('Ochrona')}"><span class="nav-ico">${icon('shield')}</span><span class="nav-txt">${T('Ochrona')}</span></button><button data-go="persons" hidden title="${T('Osoby')}"><span class="nav-ico">${icon('person')}</span><span class="nav-txt">${T('Osoby')}</span></button><button data-go="bins" hidden title="${T('Kosze')}"><span class="nav-ico">${icon('bin')}</span><span class="nav-txt">${T('Kosze')}</span></button><button data-go="f1" hidden title="F1"><span class="nav-ico">${icon('flag')}</span><span class="nav-txt">F1</span></button><button data-go="football" hidden title="${T('Piłka nożna')}"><span class="nav-ico">${icon('ball')}</span><span class="nav-txt">${T('Piłka')}</span></button><button data-go="settings" title="${T('Ustawienia')}"><span class="nav-ico">${icon('settings')}</span><span class="nav-txt">${T('Ustawienia')}</span></button><button class="nav-more" data-act="nav-more" title="${T('Więcej')}"><span class="nav-ico">${icon('more')}</span><span class="nav-txt">${T('Więcej')}</span></button></nav><button class="nav-arrow right" data-act="nav-scroll" data-dir="1" aria-label="${T('Przewiń zakładki w prawo')}">›</button>
        <div class="top-right"><span class="connection" id="connection"></span><button class="mini settings-shortcut" data-go="settings" aria-label="${escapeHTML(T('Ustawienia'))}" title="${escapeHTML(T('Ustawienia'))}">${icon('settings')}</button><button class="theme" data-act="theme"></button></div>
      </header>
      <section id="home"><div class="stage" aria-label="${T('Status domu')}"><div class="stage-copy"><span class="date"></span><time class="clock" aria-label="${T('Aktualny czas')}"></time><h1 class="headline">${T('Dom')}</h1><p id="summary" aria-live="polite"></p></div>
        <div class="orb-zone"><div class="orbit-halo" aria-hidden="true"></div><svg class="orbit" viewBox="0 0 360 360" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".65">
          <circle cx="180" cy="180" r="97" opacity=".43"/><circle cx="180" cy="180" r="119" opacity=".86"/><circle cx="180" cy="180" r="139" class="track"/><circle cx="180" cy="180" r="153" opacity=".37"/>
          <ellipse cx="180" cy="180" rx="158" ry="75" transform="rotate(-32 180 180)" opacity=".66"/><ellipse cx="180" cy="180" rx="157" ry="86" transform="rotate(33 180 180)" opacity=".32"/>
          <g class="ring-calibration"><circle cx="180" cy="180" r="165" stroke-dasharray="1 10" opacity=".78"/><path d="M180 13v16m0 302v17M13 180h16m302 0h17M62 62l13 13m210 210 13 13M298 62l-13 13M75 285l-13 13" opacity=".55"/></g>
          <path class="trace" pathLength="1" d="M180 61a119 119 0 1 1-119 119"/><circle cx="180" cy="61" r="3.5" class="point"/><circle cx="180" cy="319" r="2.1" class="point secondary"/><g id="room-signals"></g>
        </svg><div class="orb-contact" aria-hidden="true"></div><div class="scene" aria-hidden="true">${signalScenes}</div><button class="orb" data-act="orb" aria-label="${T('Pokaż zdarzenie lub stan domu')}" aria-pressed="false"></button><span class="orb-caption"></span></div>
        <div class="stage-foot"><span id="stage-weather" class="weather"></span><button data-act="power" class="quiet" hidden>${T('Pobór prądu')}</button><button data-act="close-event" class="quiet" hidden>${T('Zamknij podgląd')}</button></div><button class="close-x" data-act="close-event" aria-label="${T('Zamknij podgląd zdarzenia')}">×</button><span class="signal-progress" aria-hidden="true" hidden></span></div>
        <div class="presets" id="presets" role="group" aria-label="${T('Sceny')}" hidden></div>
        <section class="section" aria-labelledby="now-heading"><div class="section-head"><h2 id="now-heading">${T('Teraz')}</h2></div><div class="overview"></div></section>
        <section class="section"><div class="section-head"><h2>${T('Pokoje')}</h2><button class="quiet" data-go="rooms">${T('Wszystkie pokoje')}</button></div><div class="rooms" id="home-rooms"></div></section>
        <section class="section" id="activity" hidden><div class="section-head"><h2>${T('Ostatnie zdarzenia')}</h2></div><div class="activity"></div></section>
      </section>
      <section id="rooms" class="inner" hidden data-hero-size="${this.pageHeroSize('rooms')}">${this.pageHeroHeading('rooms','Pokoje')}${pageScene('rooms')}<div id="rooms-head"></div><div id="all-rooms"></div></section>
      <section id="room" class="inner" hidden><div class="room-banner"></div><div id="room-body"></div><nav class="room-strip" aria-label="${T('Przełącz pokój')}"></nav></section>
      <section id="climate" class="inner" hidden data-hero-size="${this.pageHeroSize('climate')}">${this.pageHeroHeading('climate','Klimat')}${pageScene('climate')}<div id="climate-body"></div></section>
      <section id="covers" class="inner" hidden data-hero-size="${this.pageHeroSize('covers')}">${this.pageHeroHeading('covers','Rolety')}${pageScene('covers')}<div id="covers-body"></div></section>
      <section id="heating" class="inner" hidden data-hero-size="${this.pageHeroSize('heating')}">${this.pageHeroHeading('heating','Ogrzewanie')}${pageScene('heating')}<div id="heating-body"></div></section>
      <section id="media" class="inner" hidden data-hero-size="${this.pageHeroSize('media')}">${this.pageHeroHeading('media','Multimedia')}${pageScene('media')}<div id="media-body"></div></section>
      <section id="weather" class="inner" hidden data-hero-size="${this.pageHeroSize('weather')}">${this.pageHeroHeading('weather','Pogoda')}<p class="intro" id="weather-intro"></p><div id="weather-body"></div></section>
      <section id="calendar" class="inner" hidden data-hero-size="${this.pageHeroSize('calendar')}">${this.pageHeroHeading('calendar','Kalendarz')}${pageScene('calendar')}<div id="calendar-body"></div></section>
      <section id="energy" class="inner" hidden data-hero-size="${this.pageHeroSize('energy')}">${this.pageHeroHeading('energy','Energia')}<div class="weather-hero illustrated-hero energy-hero sizeable-hero" data-scene="energy"><div class="wx-copy" id="energy-hero-copy"></div>${illustrateTab('energy')}</div><div id="energy-flow" class="flow-wrap" hidden></div><div id="energy-body"></div><div id="energy-cost-settings"></div><div id="energy-cost-results" aria-live="polite"></div></section>
      <section id="security" class="inner" hidden><h1 class="page-title">${T('Ochrona')}</h1><div id="security-body"></div><div id="security-cams"></div><div id="security-rest"></div></section>
      <section id="persons" class="inner" hidden data-hero-size="${this.pageHeroSize('persons')}">${this.pageHeroHeading('persons','Osoby')}${pageScene('persons')}<div id="persons-body"></div></section>
      <section id="bins" class="inner" hidden data-hero-size="${this.pageHeroSize('bins')}">${this.pageHeroHeading('bins','Kosze')}${pageScene('bins')}<div id="bins-body"></div></section>
      <section id="f1" class="inner" hidden data-hero-size="${this.pageHeroSize('f1')}">${this.pageHeroHeading('f1','Formuła 1')}<div class="heat-top" id="f1-pills"></div><div id="f1-body"></div></section>
      <section id="football" class="inner" hidden data-hero-size="${this.pageHeroSize('football')}">${this.pageHeroHeading('football','Piłka nożna')}<div class="heat-top" id="football-pills"></div><div id="football-body"></div></section>
      <section id="settings" class="inner" hidden data-hero-size="${this.pageHeroSize('settings')}">${this.pageHeroHeading('settings','Ustawienia')}${pageScene('settings')}<div id="settings-body"></div></section>
      <div class="nav-scrim" hidden></div><div class="toast" role="status" hidden></div><dialog class="aura-dialog" aria-label="Aura"></dialog><dialog class="pick-dialog" aria-labelledby="pick-title"></dialog><dialog class="ring-dialog"></dialog><dialog class="demo-dialog"><h2></h2><p></p><form method="dialog"><button class="quiet">${T('Zamknij')}</button></form></dialog>
    </main>`;
    this.root = this.shadowRoot.querySelector('main');
    this.root.addEventListener('click', ev => this.click(ev));
    // górny pasek na komputerze: kółko myszy przewija zakładki w poziomie, strzałki pokazują się, gdy coś jest schowane
    // nasłuch na całej karcie (pasek bywa budowany od nowa po zmianie zakładek)
    this.root.addEventListener('wheel', ev => {
      const navEl = ev.target.closest?.('.nav');
      if (!navEl || getComputedStyle(navEl).flexDirection === 'column' || navEl.scrollWidth <= navEl.clientWidth || Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) return;
      ev.preventDefault();
      navEl.scrollLeft += ev.deltaY;
    },{passive:false});
    this.root.addEventListener('scroll', ev => { if (ev.target?.classList?.contains('nav')) this.navEdges(); }, {capture:true,passive:true});
    this.root.addEventListener('focusout', ev => {
      if (!this.navOpen) return;
      const nav = this.$('.nav');
      if (nav?.contains(ev.target) && !nav.contains(ev.relatedTarget)) { this.navOpen = false; this.queue(); }
    });
    this.root.addEventListener('keydown', ev => { if (ev.key === 'Escape' && this.navOpen) { this.navOpen = false; this.queue(); requestAnimationFrame(()=>this.$('.nav-more')?.focus({preventScroll:true})); } });
    this.root.addEventListener('input', ev => { if (ev.target.matches('.dev-search')) { this.devQuery = ev.target.value; this.renderDevList(); } });
    this.$('.aura-dialog').addEventListener('close', () => { this.editing = null; delete this.signatures['.aura-dialog']; this.closePicker(); });
    this.picking = null;
    const pick = this.$('.pick-dialog');
    // po zamknięciu fokus wraca na przycisk, który otworzył okienko (nie każda przeglądarka robi to po dotknięciu)
    pick.addEventListener('close', () => { this.picking = null; this.$(pick.dataset.back)?.focus({preventScroll:true}); });
    // stuknięcie obok okienka zamyka je (samo okienko też jest celem stuknięcia w tło, więc sprawdzamy miejsce)
    pick.addEventListener('click', ev => {
      if (ev.target !== pick) return;
      const r = pick.getBoundingClientRect();
      if (ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom) this.closePicker();
    });
    pick.addEventListener('keydown', ev => this.pickerKey(ev));
    this.ring = null; this.ringSig = null;
    const ring = this.$('.ring-dialog');
    ring.addEventListener('close', () => {
      if (ring.open) return;
      const from = this.ring && this.ringAnchor();
      this.ring = null; this.ringSig = null; ring.innerHTML = '';
      from?.focus({preventScroll:true});
    });
    ring.addEventListener('click', ev => { if (ev.target === ring && this.ring?.ready) this.closeRing(); });
    // nowe dotknięcie menu oznacza, że poprzednie już się skończyło
    ring.addEventListener('pointerdown', ev => { if (this.ring && ev.isPrimary) this.ring.ready = true; });
    ring.addEventListener('keydown', ev => this.ringKey(ev));
    this.root.addEventListener('pointerdown', ev => this.ringDown(ev));
    this.root.addEventListener('contextmenu', ev => {
      const btn = ev.target.closest?.('[data-ring]');
      if (!btn && !ev.target.closest?.('.ring-dialog')) return;
      ev.preventDefault();
      // prawy przycisk myszy; przy dotyku menu otwiera samo przytrzymanie
      if (btn && !this.press && (!ev.pointerType || ev.pointerType === 'mouse')) this.openRing(btn.dataset.ring,btn.dataset.id,btn.dataset.act === 'room');
    });
    this.root.addEventListener('submit', ev => {
      if (!ev.target.matches('.energy-cost-form')) return;
      ev.preventDefault();
      this.saveEnergyCostConfig(new FormData(ev.target));
    });
    this.root.addEventListener('change', ev => {
      if (ev.target.matches('.ed-name')) { const v = ev.target.value.trim(); this.editEntity(ev.target.dataset.id,o=>{ if (v) o.name = v; else delete o.name; }); return; }
      if (this.editMode && this.ui.page === 'room') return;
      if (ev.target.matches('.dim')) void this.dim(ev.target.dataset.id,Number(ev.target.value));
      if (ev.target.matches('.cover-pos')) this.coverPos(ev.target.dataset.id,Number(ev.target.value));
    });
    this.root.addEventListener('pointerdown',ev => { if (ev.target.matches?.('.dim, .cover-pos')) this.dragging = true; });
    this.root.addEventListener('pointermove',ev => this.lightTile(ev),{passive:true});
    this.root.addEventListener('pointerout',ev => {
      if (this.litTile && (!ev.relatedTarget || !this.litTile.contains(ev.relatedTarget))) this.resetTileLight();
    });
    this.observeTop();
  }
  // „przyklejone” górne menu: znacznik nad nagłówkiem znika z widoku = menu jest przyklejone (działa bez względu na to,
  // który element HA przewija stronę, bo IntersectionObserver patrzy na widoczny obszar)
  // rzeczywista wysokość paska HA nad kartą: --header-height mówi, ile pasek MA, ale kiosk-mode go ukrywa, nie zmieniając
  // zmiennej. Sprawdzamy, co faktycznie jest w połowie tej wysokości: pasek HA czy już nasza karta (albo tło widoku).
  headerOffset() {
    // 1) pasek pulpitu HA (hui-root → .header): widoczny = jego dolna krawędź, ukryty (kiosk-mode: display:none) = 0
    let host = this;
    for (let i = 0; i < 12 && host && host.tagName !== 'HUI-ROOT'; i++) host = host.parentElement || host.getRootNode?.().host;
    const bar = host?.tagName === 'HUI-ROOT' ? host.shadowRoot?.querySelector('.header') : null;
    if (bar) { const r = bar.getBoundingClientRect(); return getComputedStyle(bar).display === 'none' || r.height < 1 ? 0 : Math.max(0,Math.round(r.bottom)); }
    // 2) poza zwykłym pulpitem: co faktycznie leży w połowie wysokości z --header-height
    const head = Math.round(parseFloat(getComputedStyle(this).getPropertyValue('--header-height')) || 0);
    if (!head) return 0;
    let el = document.elementFromPoint(Math.round(innerWidth / 2),Math.round(head / 2));
    for (let i = 0; el?.shadowRoot && i < 30; i++) { const inner = el.shadowRoot.elementFromPoint(Math.round(innerWidth / 2),Math.round(head / 2)); if (!inner || inner === el) break; el = inner; }
    // pasek HA to element poza naszą kartą i poza obszarem widoku (hui-view); jeśli trafiamy w kartę albo w widok — paska nie ma
    const inCard = el === this || this.shadowRoot.contains(el);
    const tag = String(el?.tagName || '').toLowerCase();
    const isView = /^(hui-(masonry|sections|panel|sidebar)-view|hui-view|hui-view-container|hui-card|aura-domu)$/.test(tag);
    return inCard || isView ? 0 : head;
  }
  observeTop() {
    this.topObserver?.disconnect();
    const mark = this.$('.top-sentinel');
    if (!mark || typeof IntersectionObserver !== 'function') return;
    const head = this.headerOffset();
    this.root.style.setProperty('--aura-top',`${head / (this.zoomNow || 1)}px`);
    // kiosk-mode i podobne dodatki chowają pasek HA chwilę po wczytaniu — mierzymy jeszcze raz po 1,5 i 5 s
    if (!this.topRecheck) { this.topRecheck = [1500,5000].map(ms=>setTimeout(()=>{ if (this.isConnected) { this.observeTop(); this.fitHome(true); } },ms)); }
    this.topObserver = new IntersectionObserver(([e])=>{ this.root?.toggleAttribute('data-stuck',!e.isIntersecting && e.boundingClientRect.top < head + 1); },{rootMargin:`-${head}px 0px 0px 0px`,threshold:0});
    this.topObserver.observe(mark);
  }

  $(selector) { return this.shadowRoot.querySelector(selector); }

  lightTile(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tile = event.target.closest('.tile');
    if (!tile) return;
    if (this.litTile !== tile) { this.resetTileLight(); this.litTile = tile; this.litBounds = tile.getBoundingClientRect(); }
    const {left,top,width,height} = this.litBounds;
    if (!width || !height) return;
    const clamp = v => Math.max(0,Math.min(1,v));
    const x = clamp((event.clientX-left)/width), y = clamp((event.clientY-top)/height);
    tile.style.setProperty('--light-x',`${Math.round(x*100)}%`);
    tile.style.setProperty('--light-y',`${Math.round(y*100)}%`);
    tile.style.setProperty('--tilt-x',`${(2-y*4).toFixed(1)}deg`);
    tile.style.setProperty('--tilt-y',`${(x*4-2).toFixed(1)}deg`);
  }

  resetTileLight() {
    if (!this.litTile) return;
    for (const name of ['--light-x','--light-y','--tilt-x','--tilt-y']) this.litTile.style.removeProperty(name);
    this.litTile = null;
    this.litBounds = null;
  }

  setHTML(selector, value) {
    if (this.signatures[selector] === value) return;
    const container = this.$(selector);
    const focus = this.shadowRoot.activeElement;
    // nie przerywaj przeciągania suwaka jasności
    if (focus?.matches?.('.dim, .cover-pos') && container.contains(focus) && this.dragging) return;
    const inside = focus && container.contains(focus), key = inside && focus.dataset.id;
    const act = inside && !key && focus.dataset.act, val = act && focus.dataset.val;
    if (this.litTile && container.contains(this.litTile)) this.resetTileLight();
    this.signatures[selector] = value;
    container.innerHTML = value;
    if (key) [...container.querySelectorAll('[data-id]')].find(el => el.dataset.id === key && el.dataset.act === focus.dataset.act && el.dataset.step === focus.dataset.step && el.dataset.ring === focus.dataset.ring)?.focus({preventScroll:true});
    else if (act) [...container.querySelectorAll('[data-act]')].find(el => el.dataset.act === act && el.dataset.val === val && el.dataset.mode === focus.dataset.mode && el.dataset.tab === focus.dataset.tab)?.focus({preventScroll:true});
  }

  tick() {
    const now = new Date();
    const timeZone = this._hass?.config?.time_zone;
    this.$('.clock').textContent = new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',hour12:this.hour12() ?? false,timeZone}).format(now);
    if (!this.ui.event) this.$('.date').textContent = new Intl.DateTimeFormat(loc(),{weekday:'long',day:'numeric',month:'long',timeZone}).format(now);
  }

  hour() { return Number(new Intl.DateTimeFormat('en-GB',{hour:'numeric',hourCycle:'h23',timeZone:this._hass?.config?.time_zone}).format(new Date())); }

  greeting() {
    const h = this.hour();
    const word = T(h < 5 || h >= 23 ? 'Spokojnej nocy' : h < 12 ? 'Dzień dobry' : h < 18 ? 'Miłego popołudnia' : 'Dobry wieczór');
    const name = String(this.config?.name ?? this._hass?.user?.name ?? '').trim();
    return name ? `${word}, ${name}` : word;
  }

  /* ---------- model: pokoje z konfiguracji (jak Home Pulse) albo z obszarów HA ---------- */
  getModel() {
    if (this.model) return this.model;
    const hass = this._hass || {};
    const registry = hass.entities || {};
    const devices = hass.devices || {};
    const areas = new Map(Object.values(hass.areas || {}).filter(a=>a.area_id).map(a=>[a.area_id,{id:a.area_id,name:a.name || a.area_id,floor:a.floor_id || null,tempRef:a.temperature_entity_id || null,humRef:a.humidity_entity_id || null,rows:[]}]));
    const unassigned = {id:'__unassigned',name:T('Bez pokoju'),rows:[]};
    const byId = new Map();
    const vehicles = this.vehicleDevices(registry,devices);
    this.vehicleDevs = vehicles;
    const E = this.prefs().entities;
    this.camGroups = new Map();
    // żarówki należące do grupy świateł: ukryte, gdy włączono to w Ustawieniach (grupa zostaje)
    const groupHide = this.roomPrefs('@options').group_members === true ? new Set(Object.values(hass.states || {})
      .filter(st=>st.entity_id?.startsWith('light.') && Array.isArray(st.attributes?.entity_id) && !(isObj(E[st.entity_id]) && E[st.entity_id].hidden))
      .flatMap(st=>st.attributes.entity_id).filter(id=>typeof id === 'string' && id.startsWith('light.') && !(isObj(E[id]) && E[id].hidden === false))) : new Set();
    this.groupHidden = groupHide;
    const rows = Object.values(hass.states || {}).map(entity => {
      const id = entity.entity_id;
      const domain = id.split('.')[0];
      const entry = registry[id];
      const own = isObj(E[id]) ? E[id] : null;
      const room = (own?.room != null && areas.get(String(own.room))) || areas.get(entry?.area_id || devices[entry?.device_id]?.area_id) || unassigned;
      const attrs = entity.attributes || {};
      const entityName = entry?.name?.trim() || entry?.original_name?.trim();
      const name = attrs.friendly_name || entityName || id;
      const row = {id,domain,state:entity.state,attrs,room:room.id,roomName:room.name,name,entityName,search:fold(`${entityName || ''} ${name} ${id} ${room.name} ${labels[domain] || domain}`)};
      if (own?.vehicle === true || own?.vehicle !== false && entry?.device_id && vehicles.has(entry.device_id)) row.vehicle = true;
      if (own?.hidden || groupHide.has(id)) row.hidden = true;
      if (typeof own?.name === 'string' && own.name) row.alias = own.name;
      if (typeof own?.kind === 'string') row.kind = own.kind;
      room.rows.push(row);
      byId.set(id,row);
      return row;
    }).sort((a,b)=>collator.compare(a.name,b.name));

    const hosts = new Set(rows.filter(r=>HOST_DOMAINS.has(r.domain)).map(r=>registry[r.id]?.device_id).filter(Boolean));
    for (const r of rows) if (r.domain === 'switch' && hosts.has(registry[r.id]?.device_id)) r.hosted = true;
    const cycles = new Set(rows.filter(r=>['sensor','select','button'].includes(r.domain) && APPLIANCE_DATA.test(r.id.split('.')[1])).map(r=>registry[r.id]?.device_id).filter(Boolean));
    for (const r of rows) if (r.domain === 'binary_sensor' && ['door','window','opening'].includes(r.attrs.device_class)) {
      const e = registry[r.id], d = devices[e?.device_id], label = fold(`${r.name} ${d?.name_by_user || ''} ${d?.name || ''}`);
      if (APPLIANCE_PLATFORMS.test(e?.platform || '') || cycles.has(e?.device_id) && APPLIANCE_NAME.test(label) && !APPLIANCE_PLACE.test(label)) r.appliance = true;
    }
    // własny czujnik na zewnątrz (stacja pogodowa, pompa ciepła) zamiast temperatury z prognozy
    const outdoor = byId.get(this.uiPrefs().outdoor_temp);
    if (outdoor && available(outdoor) && Number.isFinite(Number(outdoor.state))) for (const r of rows) if (r.domain === 'weather') r.attrs = {...r.attrs,temperature:Number(outdoor.state),temperature_unit:outdoor.attrs.unit_of_measurement || r.attrs.temperature_unit};
    // bez własnej konfiguracji karta sama dobiera pokoje, ochronę i ogrzewanie z obszarów HA
    this.auto = this.buildAuto(areas,registry,byId);
    const own = Array.isArray(this.config?.rooms);
    // puste obszary HA wchodzą jako pokoje dopiero wtedy, gdy ktoś przeniósł do nich urządzenie
    const target = new Set(Object.values(this.prefs().entities).filter(o=>isObj(o) && o.room != null && !o.hidden).map(o=>String(o.room)));
    const roomsCfg = own ? this.withAutoSockets(this.config.rooms,areas) : [...this.auto.rooms,...this.auto.spare.filter(r=>target.has(String(r.id)))];
    const allRooms = roomsCfg.length ? this.sortRooms(this.applyRoomPrefs(roomsCfg.filter(r=>r && r.id && !r.link && !r.hidden),byId)) : null;
    this.allRooms = allRooms || [];
    const configured = allRooms ? allRooms.filter(r=>!this.roomOff(r)) : null;
    let rooms;
    if (configured) {
      this.lightIds = new Set();
      rooms = configured.map(cfg => {
        const room = {id:String(cfg.id),name:cfg.name || cfg.id,cfg,rows:[]};
        const ids = new Set();
        const add = id => { if (typeof id === 'string' && /^[a-z_]+\.[^#\s]+$/.test(id)) ids.add(id); };
        room.lightIds = new Set(listOf(cfg.lights).filter(i=>i.type !== 'fan').map(i=>i.entity));
        for (const item of listOf(cfg.lights)) add(item.entity);
        for (const id of room.lightIds) this.lightIds.add(id);
        for (const key of ['sockets','climate','media','sensors','cameras','covers']) for (const item of listOf(cfg[key])) add(item.entity);
        for (const device of cfg.devices || []) for (const [key,value] of Object.entries(device)) {
          if (key === 'switches') listOf(value).forEach(item=>add(item.entity));
          else if (key === 'problems') listOf(value).forEach(item=>add(item.entity));
          else if (!deviceSkip.has(key)) add(value);
        }
        for (const id of ids) {
          const row = byId.get(id);
          if (!row) continue;
          room.rows.push(row);
          if (room.lightIds.has(id) || row.room === '__unassigned') { row.room = room.id; row.roomName = room.name; }
        }
        return room;
      });
    } else {
      this.lightIds = null;
      rooms = [...areas.values()].sort((a,b)=>collator.compare(a.name,b.name));
      if (unassigned.rows.length) rooms.push(unassigned);
    }
    this.model = {rows,rooms,byId,configured:Boolean(configured),roomsCfg:configured || [],autoRooms:!own,cache:new Map()};
    return this.model;
  }

  // urządzenia HA, które są samochodami: licznik przebiegu, albo lokalizacja (device_tracker) razem z integracją
  // samochodową, producentem aut lub zasięgiem. Sam producent nie wystarczy (Tesla Powerwall to nie auto).
  vehicleDevices(registry,devices) {
    const flags = new Map();
    for (const e of Object.values(registry)) {
      if (!e?.device_id || !e.entity_id) continue;
      const f = flags.get(e.device_id) || {};
      const [domain,oid] = e.entity_id.split('.');
      const key = fold(`${oid} ${e.translation_key || ''}`);
      if (domain === 'device_tracker') f.tracker = true;
      if (VEHICLE_PLATFORMS.test(e.platform || '')) f.platform = true;
      if (domain === 'sensor' && /odometer|mileage|przebieg|kilometerstand/.test(key)) f.odometer = true;
      if (domain === 'sensor' && /(^|_)(est_|estimated_|battery_|electric_)?range(_|$)|zasieg/.test(key)) f.range = true;
      flags.set(e.device_id,f);
    }
    const out = new Set();
    for (const [id,f] of flags) {
      const maker = CAR_MAKERS.test(fold(devices[id]?.manufacturer || ''));
      if (f.odometer || f.tracker && (f.platform || maker || f.range)) out.add(id);
    }
    return out;
  }

  // kamery jednego urządzenia, które różnią się tylko słowem strumienia (UniFi „High / Medium / Low resolution channel”,
  // Reolink „Clear / Fluent”, „main / sub”, „(insecure)”, „Snapshots”), to jedna kamera: zostaje najlepszy strumień.
  // Inne kamery tego samego urządzenia (np. kamera paczkowa dzwonka, drugi obiektyw) zostają osobno.
  // `camera_streams: all` wyłącza łączenie. Zwraca [{row, name}] — nazwa bez słów strumienia, gdy coś połączono.
  pickCameras(rows) {
    if (this.config?.camera_streams === 'all') return rows.map(row=>({row,name:row.name}));
    const reg = this._hass?.entities || {};
    const SEP = '[\\s_.()\\-]';
    const STREAM = new RegExp(`(^|${SEP})(high|medium|low|main|mainstream|sub|substream|ext|clear|fluent|balanced|hd|sd|insecure|snapshots?|resolution|channel|stream)(?=$|${SEP})`,'g');
    const has = (n,words) => new RegExp(`(^|${SEP})(${words})($|${SEP})`).test(n);
    const rank = n => (has(n,'insecure') ? .5 : 0) + (has(n,'snapshots?') ? 4 : 0)
      + (has(n,'high|main|mainstream|clear|hd') ? 0 : has(n,'medium|balanced|ext') ? 2 : has(n,'low|sub|substream|fluent|sd') ? 3 : 1);
    const groups = new Map();
    for (const row of rows) {
      const n = fold(row.name), dev = reg[row.id]?.device_id;
      const base = n.replace(STREAM,' ').replace(/[()]/g,' ').replace(/\s+/g,' ').trim();
      const key = dev && base ? `${dev}|${base}` : row.id;
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(row);
    }
    const pref = this.prefs().cameras;
    return [...groups.entries()].map(([key,list])=>{
      const best = list.find(r=>r.id === pref[key]) || [...list].sort((a,b)=>rank(fold(a.name)) - rank(fold(b.name)) || (a.id < b.id ? -1 : 1))[0];
      if (list.length === 1) return {row:best,name:best.name,key,options:[best.id]};
      const clean = String(best.name).replace(new RegExp(STREAM.source,'gi'),' ').replace(/[()]/g,' ').replace(/\s+/g,' ').trim();
      (this.camGroups ||= new Map()).set(best.id,{key,options:list.map(r=>r.id)});
      return {row:best,name:clean || best.name,key,options:list.map(r=>r.id)};
    });
  }

  /* ---------- Entity Manager: ustawienia jednej encji i czujników pokoju (tylko w Aura domu, nie w HA) ---------- */
  editEntity(id,change) {
    if (!id) return;
    this.setPrefs(p=>{
      const o = isObj(p.entities[id]) ? {...p.entities[id]} : {};
      change(o);
      if (Object.keys(o).length) p.entities[id] = o; else delete p.entities[id];
    });
  }
  /* ---------- okienko wyboru z listy (język, pokój) zamiast listy przeglądarki ---------- */
  pickButton(kind,cls,id = '') {
    const p = this.pickOptions(kind,id);
    if (!p) return '';
    const now = p.options.find(([v])=>v === p.value) || p.options[0];
    return `<button class="pick ${cls}" data-act="pick" data-pick="${kind}"${id ? ` data-id="${escapeHTML(id)}"` : ''} aria-haspopup="dialog" aria-label="${escapeHTML(`${p.title}: ${now[1]}`)}"><span>${escapeHTML(now[1])}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>`;
  }
  // {title, value, options:[[wartość, nazwa]]}; nazwy kodujemy dopiero przy wyświetlaniu
  pickOptions(kind,id) {
    if (kind === 'lang') return {title:T('Język'),value:this.langPref(),options:[['auto',T('Jak w Home Assistant')],...langCodes().map(k=>[k,langName(k)])]};
    if (kind === 'media') {
      const row = this.row(id);
      if (row?.domain !== 'media_player') return null;
      const m = this.mediaInfo(row), own = this.prefs().entities[id];
      return {title:T('Rodzaj urządzenia'),value:isObj(own) && own.hidden === true ? 'hide' : m.manual ? m.type : '',
        options:[['',`${T('Automatycznie')} (${T(MEDIA_LABEL[m.auto])})`],...MEDIA_KINDS.map(k=>[k,T(MEDIA_LABEL[k])]),['hide',T('Schowaj w Aura domu')]]};
    }
    if (kind === 'devicon') {
      const own = this.prefs().entities[id]?.icon;
      return {title:T('Ikona'),value:typeof own === 'string' ? own : '',options:[['',T('Automatycznie')],...DEVICE_ICONS.map(([g,l])=>[g,T(l)])]};
    }
    if (kind === 'sockpow') {
      const list = this.socketPowerOptions(id), own = this.prefs().entities[id]?.power;
      return {title:T('Czujnik mocy'),value:typeof own === 'string' && list.some(r=>r.id === own) ? own : '',options:[['',T('Automatycznie')],...list.map(r=>[r.id,`${this.labelFor(r)} · ${available(r) ? fmtW(this.watts(r.id)) : T('Brak odczytu')}`])]};
    }
    if (kind === 'ui') {
      const U = this.uiPrefs(), rows = this.getModel().rows.filter(r=>!r.hidden), byName = (a,b)=>collator.compare(this.labelFor(a),this.labelFor(b));
      const save = list => this.setPrefs(q=>{ if (list.length) q.ui[id] = list; else delete q.ui[id]; });
      const multi = (title,options,max = 30) => ({title:T(title),multi:true,selected:strList(U[id]).filter(v=>options.some(([o])=>o === v)),options,max,save});
      const ents = test => rows.filter(test).sort(byName).slice(0,300);
      const entLabelOf = e => { const r = this.row(e); return r ? this.labelFor(r) : e; };
      if (id.startsWith('icon:')) {
        const ent = id.slice(5);
        return {title:`${T('Ikona')}: ${entLabelOf(ent)}`,value:U.quick_icons?.[ent] || '',options:[['',T('Automatycznie')],...QUICK_ICONS.map(([g,l])=>[g,T(l)])]};
      }
      if (id === 'people') return multi('Domownicy',ents(r=>r.domain === 'person').map(r=>[r.id,this.labelFor(r)]));
      if (id === 'calendars') return multi('Kalendarze',ents(r=>r.domain === 'calendar').map(r=>[r.id,this.labelFor(r)]));
      if (id === 'quick') return multi('Szybkie akcje',ents(r=>QUICK_DOMAINS.includes(r.domain) && !this.readOnly(r.id)).map(r=>[r.id,`${this.labelFor(r)} · ${this.displayText(r.roomName)}`]),12);
      if (id === 'home_rooms') return multi('Pokoje na Domu',(this.allRooms || []).map(r=>[String(r.id),String(this.displayText(r.name || r.id))]),60);
      if (id === 'bins_calendar') return {title:T('Kalendarz koszy'),value:U.bins_calendar || '',options:[['',T('Automatycznie')],...ents(r=>r.domain === 'calendar').map(r=>[r.id,this.labelFor(r)])]};
      if (id === 'outdoor_temp') return {title:T('Temperatura na zewnątrz'),value:U.outdoor_temp || '',options:[['',`${T('Automatycznie')} (${T('z prognozy pogody')})`],
        ...ents(r=>r.domain === 'sensor' && r.attrs.device_class === 'temperature').map(r=>[r.id,`${this.labelFor(r)} · ${available(r) ? format(r.state,r.attrs.unit_of_measurement || '°') : T('Brak odczytu')} · ${this.displayText(r.roomName)}`])]};
      return null;
    }
    if (kind === 'cost' && COST_SENSORS[id]) {
      const own = this.prefs().energy[id];
      const opts = this.getModel().rows.filter(r=>r.domain === 'sensor' && !r.hidden && (r.attrs.device_class === 'monetary' || costCurrency(r.attrs.unit_of_measurement)) && !/\/\s*[kmg]?wh/i.test(String(r.attrs.unit_of_measurement || '')))
        .sort((a,b)=>collator.compare(this.labelFor(a),this.labelFor(b))).slice(0,200).map(r=>[r.id,`${this.labelFor(r)} · ${available(r) ? money(r) : T('Brak odczytu')}`]);
      return {title:T(COST_SENSORS[id]),value:typeof own === 'string' && opts.some(([v])=>v === own) ? own : '',options:[['',T(id === 'cost_forecast' ? 'Brak' : 'Liczone przez Aurę')],...opts]};
    }
    if (kind === 'price') {
      const own = this.prefs().energy.price_chart, auto = this.priceSource({auto:true});
      const opts = this.getModel().rows.filter(r=>!r.hidden && this.priceSlots(r).length).sort((a,b)=>collator.compare(a.name,b.name)).slice(0,100).map(r=>[r.id,r.name]);
      return {title:T('Wykres cen prądu'),value:own === 'off' ? 'off' : typeof own === 'string' && opts.some(([v])=>v === own) ? own : '',
        options:[['',`${T('Automatycznie')} (${auto ? auto.name : T('nie znaleziono')})`],...opts,['off',T('Ukryj wykres')]]};
    }
    if (kind === 'energy') {
      const def = ENERGY_KEYS[id];
      if (!def) return null;
      const multi = Boolean(def.multi);
      const selected = strList(this.prefs().energy[id]);
      const taken = new Set(multi ? [] : selected);
      const fit = def.soc ? r=>{
        const name = fold(`${r.id} ${r.name}`);
        return r.attrs.unit_of_measurement === '%' && !r.vehicle &&
          this._hass?.entities?.[r.id]?.platform !== 'mobile_app' &&
          !/\b(?:phone|tablet|iphone|ipad|smartphone|telefon|soh)\b|state[ _-]+of[ _-]+health/.test(name.replaceAll('_',' ')) &&
          (r.attrs.device_class === 'battery' || /soc|batter|bater|akku|charge|naladow/.test(name));
      }
        : def.kwh ? r=>fold(r.attrs.unit_of_measurement || '') in ENERGY_UNIT
        : r=>fold(r.attrs.unit_of_measurement || '') in POWER_UNIT;
      const opts = this.getModel().rows.filter(r=>r.domain === 'sensor' && !r.hidden && !taken.has(r.id) && fit(r))
        .sort((a,b)=>collator.compare(a.name,b.name)).slice(0,300).map(r=>[r.id,`${r.name} · ${available(r) ? def.soc ? `${format(r.state)}%` : def.kwh ? this.meterText(r) : fmtW(this.watts(r.id)) : T('Brak odczytu')}`]);
      if (multi) return {title:T(def.label),multi,selected,options:opts};
      return {title:T(def.label),value:'',options:[['',T(opts.length ? 'Wybierz czujnik' : 'Brak pasujących czujników')],...opts]};
    }
    const row = kind === 'room' ? this.row(id) : null;
    if (!row) return null;
    const own = this.prefs().entities[id], m = this.getModel(), rooms = Array.isArray(this.config?.rooms) ? m.roomsCfg : [...m.roomsCfg,...(this.auto?.spare || []).filter(r=>!m.roomsCfg.some(x=>String(x.id) === String(r.id)))].sort((a,b)=>collator.compare(String(a.name),String(b.name)));
    const auto = this.placeNeeds(row) === 'room' ? T('Wybierz pokój…') : `${T('Automatycznie')} (${this.displayText(this.haAreaName(id))})`;
    const value = isObj(own) && own.room != null && rooms.some(r=>String(r.id) === String(own.room)) ? String(own.room) : '';
    return {title:T('Pokój'),value,options:[['',auto],...rooms.map(r=>[String(r.id),String(this.displayText(r.name || r.id))])]};
  }
  openPicker(kind,id = '') {
    const p = this.pickOptions(kind,id), dlg = this.$('.pick-dialog');
    if (!p || !dlg || dlg.open) return;
    this.picking = {kind,id,selected:p.multi ? new Set(p.selected) : null};
    if (dlg.dataset) dlg.dataset.back = kind === 'lang' ? '.lang-pick' : kind === 'media' ? `.media-kind[data-id="${id.replace(/["\\]/g,'')}"]` : kind === 'energy' ? `[data-act=energy-add][data-key=${id}]` : kind === 'price' ? '.price-pick' : kind === 'cost' ? `[data-pick=cost][data-id=${id}]` : kind === 'ui' ? `[data-pick=ui][data-id="${id}"]` : kind === 'sockpow' ? '.sockpow-pick' : kind === 'devicon' ? '.devicon-pick' : '.ed-room';
    dlg.innerHTML = `<div class="pick-head"><h2 id="pick-title">${escapeHTML(p.title)}</h2><button class="round" data-act="pick-close" aria-label="${escapeHTML(T('Zamknij'))}">×</button></div>
      <div class="pick-list" role="group" aria-labelledby="pick-title">${p.options.map(([v,name])=>`<button class="pick-opt" data-act="pick-set" data-val="${escapeHTML(v)}" aria-pressed="${p.multi ? p.selected.includes(v) : v === p.value}"><span>${escapeHTML(name)}</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></button>`).join('')}</div>${p.multi ? `<p class="note-line pick-note">${T('Wybierz czujnik zbiorczy albo jego składowe, żeby nie liczyć poboru dwa razy.')}</p>` : ''}`;
    // wiele czujników: zaznaczenie zapisuje się od razu, „Zakończ wybór” u góry tylko zamyka okno
    if (p.multi) dlg.querySelector('.pick-head .round')?.insertAdjacentHTML('beforebegin',`<button class="mini" data-act="pick-close">${escapeHTML(T('Zakończ wybór'))}</button>`);
    dlg.showModal();
    const now = dlg.querySelector('[aria-pressed=true]');
    now?.focus({preventScroll:true});
    now?.scrollIntoView({block:'nearest'});
  }
  closePicker() { const dlg = this.$('.pick-dialog'); if (dlg?.open) dlg.close(); this.picking = null; }
  pickerKey(ev) {
    if (!['ArrowDown','ArrowUp','Home','End'].includes(ev.key)) return;
    const list = [...this.$('.pick-dialog').querySelectorAll('.pick-opt')], i = list.indexOf(this.shadowRoot.activeElement);
    if (!list.length) return;
    ev.preventDefault();
    const next = ev.key === 'Home' ? 0 : ev.key === 'End' ? list.length - 1 : i < 0 ? 0 : (i + (ev.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length;
    list[next].focus();
  }
  savePowerSelection() {
    const selected = this.picking?.selected;
    if (!selected) return;
    this.closePicker();
    this.setPrefs(p=>{
      if (selected.size) p.energy.home_power = [...selected];
      else delete p.energy.home_power;
    });
  }
  choosePicked(val,button) {
    const pick = this.picking, p = pick && this.pickOptions(pick.kind,pick.id);
    if (pick?.selected && p.options.some(([value])=>value === val)) {
      if (pick.selected.has(val)) pick.selected.delete(val);
      else if (pick.selected.size < (p.max ?? ENERGY_KEYS[pick.id]?.max ?? 10)) pick.selected.add(val);
      else this.toast(T(p.save ? 'Najwyżej {n} pozycji.' : 'Najwyżej {n} czujników.',{n:p.max ?? ENERGY_KEYS[pick.id]?.max ?? 10}));
      button?.setAttribute('aria-pressed',String(pick.selected.has(val)));
      // zapis od razu: zamknięcie okna niczego nie gubi, pozostałe czujniki zostają
      const chosen = [...pick.selected];
      if (p.save) p.save(chosen);
      else this.setPrefs(q=>{ if (chosen.length) q.energy[pick.id] = chosen; else delete q.energy[pick.id]; });
      return;
    }
    this.closePicker();
    // tylko wartość z aktualnej listy (pokój mógł w międzyczasie zniknąć), a ponowny wybór tego samego nic nie zapisuje
    if (!p || val === p.value || !p.options.some(([v])=>v === val)) return;
    if (pick.kind === 'lang') {
      this.setLangPref(val);
      // zmiana języka buduje kartę od nowa: fokus wraca na przycisk języka
      setTimeout(()=>{ if (this.isConnected && this.ui.page === 'settings' && !this.shadowRoot.activeElement) this.$('.lang-pick')?.focus({preventScroll:true}); },120);
    }
    if (pick.kind === 'room') this.editEntity(pick.id,o=>{ if (val) o.room = val; else delete o.room; });
    if (pick.kind === 'media') {
      this.editEntity(pick.id,o=>{
        if (val === 'hide') { o.hidden = true; return; }
        if (o.hidden === true) delete o.hidden;
        if (val) o.kind = val; else if (MEDIA_KINDS.includes(o.kind)) delete o.kind;
      });
      if (val === 'hide' && this.mediaPins().includes(pick.id)) this.toggleMediaPin(pick.id);
    }
    if (pick.kind === 'devicon') this.editEntity(pick.id,o=>{ if (val) o.icon = val; else delete o.icon; });
    if (pick.kind === 'sockpow') this.editEntity(pick.id,o=>{ if (val) o.power = val; else delete o.power; });
    if (pick.kind === 'ui' && pick.id.startsWith('icon:')) this.setPrefs(q=>{ const m = {...(isObj(q.ui.quick_icons) ? q.ui.quick_icons : {})}, e = pick.id.slice(5); if (val) m[e] = val; else delete m[e]; if (Object.keys(m).length) q.ui.quick_icons = m; else delete q.ui.quick_icons; });
    else if (pick.kind === 'ui') this.setPrefs(q=>{ if (val) q.ui[pick.id] = val; else delete q.ui[pick.id]; });
    if (pick.kind === 'cost') this.setPrefs(p=>{ if (val) p.energy[pick.id] = val; else delete p.energy[pick.id]; });
    if (pick.kind === 'price') this.setPrefs(p=>{ if (val) p.energy.price_chart = val; else delete p.energy.price_chart; });
    if (pick.kind === 'energy' && val) this.setPrefs(p=>{ p.energy[pick.id] = [...strList(p.energy[pick.id]).filter(x=>x !== val),val].slice(0,ENERGY_KEYS[pick.id].max); });
  }
  /* ---------- multimedia: rodzaj, chowanie, przypinanie na Domu ---------- */
  // {row, type, auto, manual, hidden, autoHide}: rodzaj z modelu i nazwy, potem typ z HA; ręczny wybór (kind) i chowanie z ustawień Aura
  mediaInfo(row) {
    const reg = this._hass?.entities?.[row.id] || {}, dev = this._hass?.devices?.[reg.device_id] || {}, own = this.prefs().entities[row.id];
    const text = fold(`${row.name} ${row.id.split('.')[1]} ${dev.name_by_user || ''} ${dev.name || ''} ${dev.model || ''} ${dev.manufacturer || ''}`);
    const dc = row.attrs.device_class;
    const auto = MEDIA_RULES.find(([,re])=>re.test(text))?.[0] || (dc === 'tv' ? 'tv' : dc === 'speaker' ? 'speaker' : dc === 'receiver' ? 'receiver' : 'other');
    // odtwarzacze, które nie są urządzeniami w domu: aplikacja w telefonie, czujnik integracji, długo niedostępne
    const since = Date.parse(this._hass?.states?.[row.id]?.last_changed || '');
    const autoHide = /alexa mobile|mobile voice|this device|(^| )(app|aplikacja)( |$)/.test(text) ? 'app'
      : /f1 sensor|(^|[^a-z])f1_/.test(`${text} ${reg.platform || ''}`) ? 'system'
      : row.state === 'unavailable' && Number.isFinite(since) && Date.now() - since > 864e5 ? 'offline' : '';
    const manual = isObj(own) && MEDIA_KINDS.includes(own.kind);
    return {row,auto,manual,type:manual ? own.kind : auto,autoHide,hidden:Boolean(row.hidden) || Boolean(autoHide) && !(isObj(own) && own.hidden === false)};
  }
  // wszystkie odtwarzacze; głośnik kamery (UniFi, Reolink) i części auta nie są multimediami
  mediaRows() {
    return this.memo('mediaRows',()=>{
      const reg = this._hass?.entities || {}, cams = new Set(Object.values(reg).filter(e=>e?.entity_id?.startsWith('camera.') && e.device_id).map(e=>e.device_id));
      return this.getModel().rows.filter(r=>r.domain === 'media_player' && !r.vehicle && !cams.has(reg[r.id]?.device_id)).map(r=>this.mediaInfo(r));
    });
  }
  // przyciski na Domu: wybór tego ekranu, domyślnie `media_pins` z konfiguracji; tylko widoczne odtwarzacze, najwyżej 3
  mediaPins() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem('aura-domu:mediapins') || 'null'); } catch {}
    const ok = new Set(this.mediaRows().filter(m=>!m.hidden).map(m=>m.row.id));
    const list = Array.isArray(v) ? v : Array.isArray(this.config?.media_pins) ? this.config.media_pins : [];
    return [...new Set(list.filter(id=>typeof id === 'string' && ok.has(id)))].slice(0,MEDIA_PINS);
  }
  toggleMediaPin(id) {
    const list = this.mediaPins(), i = list.indexOf(id);
    if (i >= 0) list.splice(i,1); else if (list.length < MEDIA_PINS && this.mediaRows().some(m=>m.row.id === id && !m.hidden)) list.push(id); else return;
    try { localStorage.setItem('aura-domu:mediapins',JSON.stringify(list)); } catch {}
    this.queue();
  }
  mediaVol(row) { const v = Number(row.attrs.volume_level); return row.attrs.volume_level != null && Number.isFinite(v) ? Math.round(v * 100) : null; }
  mediaOn(row) { return available(row) && !['off','standby'].includes(row.state); }
  mediaCmd(row,cmd) { return this.call(`${row.id}:${cmd}`,'media_player',cmd,{entity_id:row.id},'Odtwarzacz nie przyjął polecenia.'); }
  // stuknięcie przycisku na Domu: jedna akcja (gra → pauza, pauza/bezczynny → graj, wyłączony → włącz)
  mediaQuick(id) {
    const row = this.row(id), sf = Number(row?.attrs.supported_features) || 0;
    if (!available(row) || row.hidden) return;
    if (!this.mediaOn(row)) { if (sf & MF.on) void this.mediaCmd(row,'turn_on'); return; }
    if (sf & (MF.pause | MF.play)) void this.mediaCmd(row,'media_play_pause');
  }
  mediaOptions(row) {
    const sf = Number(row?.attrs.supported_features) || 0, has = bit=>(sf & bit) > 0, open = {key:'open',cap:T('Multimedia'),glyph:'arrow',run:()=>{ this.closeRing(); this.navigate('media'); }};
    if (!available(row)) return [];
    if (!this.mediaOn(row)) return [...(has(MF.on) ? [{key:'on',cap:T('Włącz'),glyph:'power',run:()=>this.mediaCmd(row,'turn_on')}] : []),open];
    const playing = row.state === 'playing', list = [];
    if (has(MF.pause) || has(MF.play)) list.push({key:'pp',cap:T(playing ? 'Wstrzymaj' : 'Graj'),glyph:playing ? 'pause' : 'play',run:()=>this.mediaCmd(row,'media_play_pause')});
    if (has(MF.volume) || has(MF.vstep)) list.push({key:'vd',cap:T('Ciszej'),glyph:'minus',run:()=>this.mediaCmd(row,'volume_down')},{key:'vu',cap:T('Głośniej'),glyph:'plus',run:()=>this.mediaCmd(row,'volume_up')});
    if (has(MF.next)) list.push({key:'nx',cap:T('Następny'),glyph:'next',run:()=>this.mediaCmd(row,'media_next_track')});
    if (has(MF.prev)) list.push({key:'pv',cap:T('Poprzedni'),glyph:'prev',run:()=>this.mediaCmd(row,'media_previous_track')});
    if (has(MF.stop) && !has(MF.next)) list.push({key:'st',cap:T('Stop'),glyph:'stop',run:()=>this.mediaCmd(row,'media_stop')});
    if (has(MF.off)) list.push({key:'off',cap:T('Wyłącz'),glyph:'power',run:()=>this.mediaCmd(row,'turn_off')});
    // „Multimedia” zawsze jest w kole: najwyżej 5 poleceń i przejście do zakładki
    return [...list.slice(0,5),open];
  }
  mediaChips() {
    return this.mediaPins().map(id=>{
      const row = this.row(id), m = this.mediaInfo(row), on = this.mediaOn(row), playing = row.state === 'playing', name = this.labelFor(row);
      const tap = !available(row) ? '' : !on ? T('Włącz') : T(playing ? 'Wstrzymaj' : 'Graj');
      return `<button class="state-chip media-chip" data-act="media-quick" data-ring="media" data-id="${escapeHTML(id)}" data-playing="${playing}" aria-haspopup="dialog" aria-label="${escapeHTML(`${name}: ${this.stateText(row)}. ${tap ? `${T('Stuknij')}: ${tap}. ` : ''}${T('Przytrzymaj: menu')}`)}" ${this.pending.has(`${id}:media_play_pause`) ? 'disabled' : ''}>${icon(MEDIA_GLYPH[m.type])}${escapeHTML(name)}<span class="media-chip-state">${icon(playing ? 'pause' : on ? 'play' : 'power')}</span></button>`;
    }).join('');
  }
  mediaCard(m,pins) {
    const row = m.row, id = escapeHTML(row.id), sf = Number(row.attrs.supported_features) || 0, has = bit=>(sf & bit) > 0, on = this.mediaOn(row), playing = row.state === 'playing', vol = this.mediaVol(row);
    const b = (cmd,label,glyph) => `<button class="round" data-act="media" data-cmd="${cmd}" data-id="${id}" aria-label="${escapeHTML(T(label))}" ${this.pending.has(`${row.id}:${cmd}`) || !available(row) ? 'disabled' : ''}>${icon(glyph)}</button>`;
    const pinned = pins.includes(row.id), name = escapeHTML(this.labelFor(row));
    const controls = on ? `${has(MF.prev) ? b('media_previous_track','Poprzedni','prev') : ''}${has(MF.pause) || has(MF.play) ? b('media_play_pause',playing ? 'Wstrzymaj' : 'Graj',playing ? 'pause' : 'play') : ''}${has(MF.next) ? b('media_next_track','Następny','next') : ''}<span class="media-gap"></span>${has(MF.volume) || has(MF.vstep) ? `${b('volume_down','Ciszej','minus')}${vol != null ? `<span class="media-vol">${vol}%</span>` : ''}${b('volume_up','Głośniej','plus')}` : ''}` : '<span class="media-gap"></span>';
    const power = has(on ? MF.off : MF.on) ? b(on ? 'turn_off' : 'turn_on',on ? 'Wyłącz' : 'Włącz','power') : '';
    return `<article class="media-card" data-playing="${playing}" data-on="${on}"><div class="media-head"><span class="entity-icon">${icon(MEDIA_GLYPH[m.type])}</span><span class="media-text"><span class="entity-name">${name}</span><span class="entity-state">${escapeHTML(this.stateText(row))}</span>
      <button class="media-kind" data-act="media-kind" data-id="${id}" aria-haspopup="dialog">${T(m.manual ? 'Wybrano' : 'Wykryto')}: <b>${escapeHTML(T(MEDIA_LABEL[m.type]))}</b></button></span>
      <button class="mini media-pin" data-act="media-pin" data-id="${id}" aria-pressed="${pinned}" ${!pinned && pins.length >= MEDIA_PINS ? 'disabled' : ''}>${icon('pin')}${T(pinned ? 'Przypięte' : 'Przypnij do Domu')}</button></div>
      <div class="media-ctl">${controls}${power}</div></article>`;
  }
  renderMedia() {
    const list = this.mediaRows(), shown = list.filter(m=>!m.hidden), hid = list.filter(m=>m.hidden), pins = this.mediaPins();
    const order = this.getModel().rooms.map(r=>r.name), groups = new Map();
    for (const m of shown) { const k = m.row.roomName || T('Bez pokoju'); if (!groups.has(k)) groups.set(k,[]); groups.get(k).push(m); }
    const names = [...groups.keys()].sort((a,b)=>(order.indexOf(a) + 1 || 999) - (order.indexOf(b) + 1 || 999));
    const playing = shown.filter(m=>available(m.row) && m.row.state === 'playing');
    const online = shown.some(m=>available(m.row));
    this.renderPageScene('media','Odtwarzanie',playing.length ? this.labelFor(playing[0].row) : T(online ? 'Nic nie gra' : 'Brak odczytu'),'',[
      ['play',playing.length ? T('Gra: {n}',{n:playing.length}) : ''],['home',T('Przypięte do Domu: {n} z {m}',{n:pins.length,m:MEDIA_PINS})]
    ],playing.length > 0);
    const why = {app:'aplikacja w telefonie, nie urządzenie',system:'integracja, nie urządzenie',offline:'niedostępne od ponad doby'};
    const body = names.map(n=>this.block(this.displayText(n),'film',`<div class="media-grid">${groups.get(n).map(m=>this.mediaCard(m,pins)).join('')}</div>`)).join('')
      + this.block('Schowane','eye',hid.length ? `<p class="note-line">${T('Nie są pokazywane w Aura domu.')}</p><div class="media-hidden">${hid.map(m=>`<div class="media-hidden-row">${icon(MEDIA_GLYPH[m.type])}<span><b>${escapeHTML(this.labelFor(m.row))}</b> · ${escapeHTML(m.row.hidden ? T('schowane ręcznie') : T(why[m.autoHide]))}</span><button class="mini" data-act="media-show" data-id="${escapeHTML(m.row.id)}">${icon('eye')}${T('Pokaż')}</button></div>`).join('')}</div>` : '');
    this.setHTML('#media-body',body || `<p class="empty">${T('Nie znalazłem odtwarzaczy w Home Assistant.')}</p>`);
  }
  mediaShow(id) {
    const m = this.mediaRows().find(x=>x.row.id === id);
    if (!m) return;
    this.editEntity(id,o=>{ delete o.hidden; if (m.autoHide) o.hidden = false; });
  }

  /* ---------- szybkie menu pokoju (koło): światła, temperatura, rolety; domyślnie wyłączone ---------- */
  // Nie ma tu bram, drzwi, zamków ani nierozpoznanych napędów. Opcje powstają od nowa przy każdym stuknięciu.
  roomMenu() {
    let v = null;
    try { v = localStorage.getItem('aura-domu:roommenu'); } catch {}
    return v === 'on' || v === 'off' ? v === 'on' : this.config?.room_menu === true;
  }
  canDim(row) {
    const modes = row.attrs.supported_color_modes;
    return row.domain === 'light' && (Array.isArray(modes) && modes.length ? modes.some(m=>m !== 'onoff' && m !== 'unknown') : row.attrs.brightness != null);
  }
  ringShades(room) {
    const seen = new Set();
    return listOf(room.cfg?.covers).map(item=>({item,row:this.row(item.entity)}))
      .filter(({item,row})=>available(row) && !row.hidden && !seen.has(row.id) && this.coverKindOf(row,item) === 'shade' && seen.add(row.id)).map(({row})=>row);
  }
  // termostaty, którym można teraz zmienić temperaturę; zwykły termostat ma pierwszeństwo przed klimatyzacją
  ringClimates(room) {
    const rows = room.cfg ? listOf(room.cfg.climate).map(i=>this.row(i.entity)) : room.rows.filter(r=>r.domain === 'climate');
    const list = rows.filter(r=>{
      const sf = Number(r?.attrs.supported_features);
      return available(r) && !r.hidden && r.domain === 'climate' && r.state !== 'off' && r.attrs.temperature != null && Number.isFinite(Number(r.attrs.temperature)) && (!sf || (sf & 1) > 0);
    });
    return [...list.filter(r=>!this.isAC(r)),...list.filter(r=>this.isAC(r))];
  }
  ringOn(kind,room) {
    if (kind === 'light') return this.roomLights(room).some(r=>r.state === 'on');
    if (kind === 'blinds') return this.ringShades(room).some(r=>r.state !== 'closed');
    return this.ringClimates(room).slice(0,1).some(r=>['heating','cooling'].includes(r.attrs.hvac_action));
  }
  // najwyżej 6 opcji: {key, cap, glyph albo text, on?, run}
  ringOptions(kind,room) {
    if (kind === 'media') return this.mediaOptions(room);
    if (kind === 'light') {
      const lights = this.roomLights(room), dims = lights.filter(r=>this.canDim(r)), lit = list=>list.filter(r=>r.state === 'on');
      if (!dims.length && lights.length < 2) return [];
      const levels = !dims.length ? [] : lights.length < 3 ? [25,50,100] : [50,100];
      const extra = levels.length ? levels.length + 1 : 2, more = lights.length > 6 - extra;
      const lamps = lights.length < 2 ? [] : lights.filter(r=>toggleDomains.has(r.domain)).slice(0,6 - extra - (more ? 1 : 0));
      const send = (service,list)=>this.call(`room:${room.id}`,'homeassistant',service,{entity_id:list.map(r=>r.id)},`${T(service === 'turn_on' ? 'Nie udało się zapalić świateł' : 'Nie udało się zgasić świateł')}: ${this.displayText(room.name)}.`);
      return [
        ...lamps.map(r=>({key:r.id,cap:this.labelFor(r),glyph:'light',on:r.state === 'on',run:()=>this.toggle(r.id)})),
        // jasność zmieniają zapalone lampy ze ściemnianiem, a gdy żadna się nie świeci, zapalają się wszystkie takie lampy
        ...levels.map(v=>({key:`level-${v}`,cap:T({25:'Słabo',50:'Średnio',100:'Jasno'}[v]),text:`${v}%`,
          on:lit(dims).length > 0 && lit(dims).every(r=>Math.abs(Number(r.attrs.brightness) / 2.55 - v) < 1.5),
          run:()=>this.call(`ring:${room.id}:level`,'light','turn_on',{entity_id:(lit(dims).length ? lit(dims) : dims).map(r=>r.id),brightness_pct:v},'Nie udało się zmienić jasności.')})),
        ...(more ? [{key:'more',cap:T('Więcej'),glyph:'more',run:()=>{ this.closeRing(); this.navigate('room',room.id); }}] : []),
        ...(levels.length ? [] : [{key:'all-on',cap:T('Zapal wszystkie'),glyph:'sun',run:()=>send('turn_on',lights)}]),
        {key:'all-off',cap:T('Zgaś wszystkie'),glyph:'power',run:()=>{ if (lit(lights).length) return send('turn_off',lit(lights)); }},
      ];
    }
    if (kind === 'blinds') {
      const all = this.ringShades(room);
      const can = bit=>all.filter(r=>{ const sf = Number(r.attrs.supported_features); return !Number.isFinite(sf) || (sf & bit) > 0; });
      const opt = (key,cap,look,bit,cmd,data = {})=>{
        const list = can(bit);
        return list.length ? [{key,cap:T(cap),...look,run:()=>this.call(`ring:${room.id}:${cmd}`,'cover',cmd,{entity_id:list.map(r=>r.id),...data},'Rolety nie przyjęły polecenia.')}] : [];
      };
      return [...opt('open','Otwórz',{glyph:'chevUp'},1,'open_cover'),...opt('half','Do połowy',{text:'50%'},4,'set_cover_position',{position:50}),
        ...opt('close','Zamknij',{glyph:'chevDown'},2,'close_cover'),...opt('stop','Zatrzymaj',{glyph:'square'},8,'stop_cover')];
    }
    const row = kind === 'climate' ? this.ringClimates(room)[0] : null;
    if (!row) return [];
    return [{key:`up:${row.id}`,cap:T('Cieplej'),glyph:'chevUp',run:()=>this.stepTemp(row.id,1)},{key:`down:${row.id}`,cap:T('Chłodniej'),glyph:'chevDown',run:()=>this.stepTemp(row.id,-1)}];
  }
  ringState(kind,room) {
    if (kind === 'media') { const vol = this.mediaVol(room); return {title:this.labelFor(room),text:`${stl(room.state)}${vol != null && this.mediaOn(room) ? ` · ${vol}%` : ''}`}; }
    const title = this.displayText(room.name);
    if (kind === 'light') {
      const lights = this.roomLights(room), on = lights.filter(r=>r.state === 'on');
      if (!on.length) return {title,text:T('Zgaszone')};
      if (on.every(r=>this.canDim(r) && r.attrs.brightness != null)) return {title,text:`${Math.round(on.reduce((sum,r)=>sum + Number(r.attrs.brightness) / 2.55,0) / on.length)}%`};
      return {title,text:lights.length > 1 ? T('{on} z {n} wł.',{on:on.length,n:lights.length}) : T('Wł.')};
    }
    if (kind === 'blinds') { const list = this.ringShades(room); return {title,text:list.length === 1 ? this.stateText(list[0]) : this.shadesText(list)}; }
    const list = this.ringClimates(room), row = list[0];
    return {title:list.length > 1 ? this.labelFor(row) : title,text:row ? format(this.targets.get(row.id)?.value ?? row.attrs.temperature,this.tempUnit()) : '—'};
  }
  ringRoom(id) { return this.getModel().rooms.find(r=>r.id === id); }
  // cel menu: pokój albo (multimedia) jedno urządzenie
  ringTarget(kind,id) { return kind === 'media' ? this.row(id) : this.ringRoom(id); }
  // przycisk, z którego otwarto menu (kafelek mógł się w międzyczasie odświeżyć, więc szukamy go od nowa)
  ringAnchor(at = this.ring) {
    return at ? [...this.shadowRoot.querySelectorAll('[data-ring]')].find(b=>b.dataset.ring === at.kind && b.dataset.id === at.id && (b.dataset.act === 'room') === at.bulb && b.getClientRects().length) : null;
  }
  openRing(kind,id,bulb = false,held = false) {
    const dlg = this.$('.ring-dialog'), room = this.ringTarget(kind,id);
    if (!dlg || dlg.open || kind !== 'media' && !this.roomMenu() || !RING[kind] || !room || !this.ringOptions(kind,room).length) return false;
    this.ring = {kind,id,bulb,page:this.ui.page,ready:!held};
    this.ringSig = null;
    dlg.showModal();
    this.renderRing();
    dlg.querySelector('.ring-item')?.focus({preventScroll:true});
    return true;
  }
  closeRing() { const dlg = this.$('.ring-dialog'); if (dlg?.open) dlg.close(); }
  renderRing() {
    const ring = this.ring, dlg = this.$('.ring-dialog');
    if (!ring || !dlg?.open) return;
    const room = this.ringTarget(ring.kind,ring.id), list = room && (ring.kind === 'media' || this.roomMenu()) && ring.page === this.ui.page ? this.ringOptions(ring.kind,room) : [];
    if (!list.length) return this.closeRing();
    const sig = JSON.stringify([this.lang,list.map(o=>[o.key,o.cap])]);
    if (sig !== this.ringSig) {
      const keep = this.shadowRoot.activeElement?.dataset?.val;
      this.ringSig = sig;
      dlg.innerHTML = `<button class="ring-hub" data-act="ring-close"><small></small><strong></strong>${icon('cross')}</button>${list.map((o,i)=>`<button class="ring-item" data-act="ring-run" data-val="${escapeHTML(o.key)}" style="--i:${i}"><span class="ring-face">${o.text ? escapeHTML(o.text) : icon(o.glyph)}</span><span class="ring-cap">${escapeHTML(o.cap)}</span></button>`).join('')}`;
      this.placeRing();
      if (keep) [...dlg.querySelectorAll('.ring-item')].find(b=>b.dataset.val === keep)?.focus({preventScroll:true});
    }
    const {title,text} = this.ringState(ring.kind,room), hub = dlg.querySelector('.ring-hub');
    dlg.setAttribute('aria-label',`${T(RING[ring.kind].label)}: ${ring.kind === 'media' ? this.labelFor(room) : this.displayText(room.name)}`);
    hub.querySelector('small').textContent = title;
    hub.querySelector('strong').textContent = text;
    hub.setAttribute('aria-label',`${title}: ${text}. ${T('Zamknij')}`);
    dlg.querySelectorAll('.ring-item').forEach((b,i)=>{ if (typeof list[i].on === 'boolean') b.setAttribute('aria-pressed',String(list[i].on)); });
  }
  // całe koło mieści się na ekranie: przy brzegu przesuwa się w stronę środka, a na bardzo małym ekranie jest mniejsze
  placeRing() {
    const dlg = this.$('.ring-dialog');
    if (!this.ring || !dlg?.open) return;
    const items = [...dlg.querySelectorAll('.ring-item')], hub = dlg.querySelector('.ring-hub'), style = getComputedStyle(dlg), box = dlg.getBoundingClientRect();
    if (!items.length || !box.width || !box.height) return;
    // przeliczenie przez proporcje działa przy każdej skali karty, także w starszych przeglądarkach
    const W = parseFloat(style.width), H = parseFloat(style.height), a = this.ringAnchor()?.getBoundingClientRect();
    const ax = a ? (a.left + a.width / 2 - box.left) / box.width * W : W / 2, ay = a ? (a.top + a.height / 2 - box.top) / box.height * H : H / 2;
    const raw = items.map((_,i)=>{ const t = -Math.PI / 2 + i * 2 * Math.PI / items.length; return [106 * Math.cos(t),106 * Math.sin(t)]; });
    const span = (k,half)=>Math.max(48,half - Math.min(...raw.map(p=>p[k]))) + Math.max(48,half + Math.max(...raw.map(p=>p[k])));
    const px0 = v=>parseFloat(v) || 0;
    const k = Math.min(1,(W - px0(style.paddingLeft) - px0(style.paddingRight) - 16) / span(0,43),(H - px0(style.paddingTop) - px0(style.paddingBottom) - 16) / span(1,47));
    const pts = raw.map(p=>p.map(v=>v * k));
    const fit = (v,size,before,after,axis,half)=>{
      const all = pts.map(p=>p[axis]), lo = px0(before) + 8 + Math.max(48 * k,half * k - Math.min(...all)), hi = size - px0(after) - 8 - Math.max(48 * k,half * k + Math.max(...all));
      return lo > hi ? (lo + hi) / 2 : Math.min(hi,Math.max(lo,v));
    };
    const x = fit(ax,W,style.paddingLeft,style.paddingRight,0,43), y = fit(ay,H,style.paddingTop,style.paddingBottom,1,47);
    hub.style.left = `${x}px`; hub.style.top = `${y}px`;
    for (const el of [hub,...items]) el.style.scale = k < 1 ? String(k) : '';
    items.forEach((el,i)=>{
      const px = x + pts[i][0], py = y + pts[i][1];
      el.style.left = `${px}px`; el.style.top = `${py}px`;
      el.style.setProperty('--fx',`${ax - px}px`); el.style.setProperty('--fy',`${ay - py}px`);
    });
  }
  ringRun(key) {
    const ring = this.ring;
    // puszczenie palca po przytrzymaniu nie może nic nacisnąć
    if (!ring?.ready) return;
    const room = this.ringTarget(ring.kind,ring.id), opt = room && this.ringOptions(ring.kind,room).find(o=>o.key === key);
    if (!opt) { this.queue(); return; }
    void opt.run();
  }
  ringKey(ev) {
    const step = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[ev.key];
    if (!step) return;
    const list = [...this.$('.ring-dialog').querySelectorAll('.ring-item')], i = list.indexOf(this.shadowRoot.activeElement);
    if (!list.length) return;
    ev.preventDefault();
    list[i < 0 ? 0 : (i + step + list.length) % list.length].focus();
  }
  // przytrzymanie: liczy się tylko palec albo kursor, który je zaczął
  ringDown(ev) {
    if (this.press && ev.pointerId !== this.ringPointer) return;
    this.ringSkip = false;
    this.cancelHold();
    const btn = ev.target.closest?.('[data-ring]');
    if (!btn || btn.disabled || ev.button !== 0 || !ev.isPrimary) return;
    const at = {kind:btn.dataset.ring,id:btn.dataset.id,bulb:btn.dataset.act === 'room'};
    this.ringPointer = ev.pointerId;
    btn.classList.add('holding');
    this.press = {btn,x:ev.clientX,y:ev.clientY,timer:setTimeout(()=>{
      this.cancelHold();
      this.ringSkip = this.openRing(at.kind,at.id,at.bulb,true);
    },420)};
  }
  ringMove(ev) { if (this.press && ev.pointerId === this.ringPointer && Math.hypot(ev.clientX - this.press.x,ev.clientY - this.press.y) > 10) this.cancelHold(); }
  ringEnd(ev) {
    if (this.ringPointer == null || ev.pointerId !== this.ringPointer) return;
    this.ringPointer = null;
    this.cancelHold();
    clearTimeout(this.ringEndTimer);
    this.ringEndTimer = setTimeout(()=>{ this.ringSkip = false; if (this.ring) this.ring.ready = true; },80);
  }
  cancelHold() {
    if (!this.press) return;
    clearTimeout(this.press.timer);
    this.press.btn.classList.remove('holding');
    this.press = null;
  }
  openEditor(what) {
    this.editing = what;
    delete this.signatures['.aura-dialog'];
    this.renderEditor();
    const dlg = this.$('.aura-dialog');
    if (!dlg.open) dlg.showModal();
  }
  editorAction(act,val) {
    const ed = this.editing, id = ed.id;
    if (ed.type === 'room' && act === 'ed-pick') {
      this.setPrefs(p=>{ const r = isObj(p.rooms[ed.room]) ? {...p.rooms[ed.room]} : {}; if (val) r[ed.kind] = val; else delete r[ed.kind]; if (Object.keys(r).length) p.rooms[ed.room] = r; else delete p.rooms[ed.room]; });
      this.$('.aura-dialog').close();
      return;
    }
    if (act === 'ed-hide') {
      const now = Boolean(this.prefs().entities[id]?.hidden), home = Boolean(this.ensureStore().system.entities[id]?.hidden);
      this.editEntity(id,o=>{ if (!now) o.hidden = true; else if (home) o.hidden = false; else delete o.hidden; });
    }
    if (act === 'ed-kind') this.editEntity(id,o=>{ if (val) o.kind = val; else delete o.kind; });
    if (act === 'ed-ro') this.editEntity(id,o=>{ if (o.readonly) delete o.readonly; else o.readonly = true; });
    if (act === 'ed-nosec') this.editEntity(id,o=>{ if (o.nosec) delete o.nosec; else o.nosec = true; });
    if (act === 'ed-vehicle') { const row = this.row(id); this.editEntity(id,o=>{ if (row?.vehicle) o.vehicle = false; else delete o.vehicle; }); }
    if (act === 'ed-stream') { const g = this.camGroupOf(id); if (g) this.setPrefs(p=>{ if (val) p.cameras[g.key] = val; else delete p.cameras[g.key]; }); if (val) this.editing = {...ed,id:val}; }
    if (act === 'ed-reset') {
      const g = this.camGroupOf(id);
      this.setPrefs(p=>{ delete p.entities[id]; if (g) delete p.cameras[g.key]; });
      this.toast(T('Przywrócono ustawienia automatyczne.'));
    }
  }
  camGroupOf(id) { return [...(this.camGroups || new Map()).values()].find(g=>g.options.includes(id)) || null; }
  haAreaName(id) {
    const h = this._hass || {}, e = h.entities?.[id], a = e?.area_id || h.devices?.[e?.device_id]?.area_id;
    return a && h.areas?.[a] ? h.areas[a].name : T('Bez pokoju');
  }
  renderEditor() {
    const ed = this.editing, dlg = this.$('.aura-dialog');
    if (!ed || !dlg) return;
    const btn = (act,label,val = '',pressed = null,glyph = '') => `<button class="preset" data-act="${act}" data-val="${escapeHTML(val)}"${pressed == null ? '' : ` aria-pressed="${pressed}"`}>${glyph ? icon(glyph) : ''}${escapeHTML(label)}</button>`;
    const foot = extra => `<div class="ed-actions">${extra}<button class="mini" data-act="ed-close">${T('Zamknij')}</button></div>`;
    if (ed.type === 'room') {
      const P = this.prefs(), cur = P.rooms[ed.room]?.[ed.kind] || '';
      const room = this.getModel().roomsCfg.find(r=>String(r.id) === String(ed.room));
      const seen = new Set(), list = [];
      const push = r => { if (r && !seen.has(r.id) && !r.hidden) { seen.add(r.id); list.push(r); } };
      (this.auto?.candidates?.[ed.room]?.[ed.kind] || []).forEach(id=>push(this.row(id)));
      if (room?.[ed.kind]) push(this.row(String(room[ed.kind]).split('#')[0]));
      const others = this.getModel().rows.filter(r=>r.domain === 'sensor' && r.attrs.device_class === ed.kind && !r.vehicle);
      others.filter(r=>r.roomName === room?.name).forEach(push);
      others.forEach(r=>{ if (list.length < 30) push(r); });
      const title = T(ed.kind === 'temperature' ? 'Czujnik temperatury' : 'Czujnik wilgotności');
      const glyph = ed.kind === 'temperature' ? 'thermo' : 'water';
      const base = this.roomSensorBase(ed.room,ed.kind), baseRow = this.row(base.split('#')[0]), used = this.row(String(room?.[ed.kind] || '').split('#')[0]);
      const option = (label,sub,val,pressed,ico) => `<button class="preset" data-act="ed-pick" data-val="${escapeHTML(val)}" aria-pressed="${pressed}">${icon(ico)}<span>${escapeHTML(label)}<small>${escapeHTML(sub)}</small></span></button>`;
      this.setHTML('.aura-dialog',`<h2>${escapeHTML(title)}</h2><p class="ed-sub">${escapeHTML(this.displayText(room?.name || ed.room))}</p>
        <div class="modes">${option(T('Automatycznie'),base ? `${baseRow ? `${this.labelFor(baseRow)} · ` : ''}${base}` : '—','',!cur,'spark')}${list.map(r=>option(`${this.labelFor(r)} · ${this.stateText(r)} · ${this.displayText(r.roomName)}`,r.id,r.id,cur === r.id,glyph)).join('')}</div>${foot(used ? `<button class="mini" data-act="ed-ha" data-val="${escapeHTML(used.id)}">${icon('settings')}${T('Szczegóły w Home Assistant')}</button>` : '')}`);
      return;
    }
    const row = this.row(ed.id);
    if (!row) { dlg.close(); return; }
    const own = this.prefs().entities[row.id] || {}, cover = row.domain === 'cover', toggle = toggleDomains.has(row.domain);
    const now = cover ? this.coverKindOf(row) : toggle ? row.kind || (this.isLight(row) ? 'light' : row.domain === 'switch' && isSocketName(row,this._hass?.devices?.[this._hass?.entities?.[row.id]?.device_id]) ? 'socket' : 'other') : row.vehicle ? 'vehicle' : '';
    const kinds = cover ? ['shade','awning','window','gate','door','damper','other'] : toggle ? (row.domain === 'switch' ? ['light','fan','socket','other'] : ['light','fan','other']) : [];
    const rooms = this.getModel().roomsCfg;
    const group = row.domain === 'camera' ? this.camGroupOf(row.id) : null, stream = group ? this.prefs().cameras[group.key] || '' : '';
    const changed = isObj(this.prefs().entities[row.id]) || Boolean(stream);
    const needs = this.placeNeeds(row);
    const hint = text => `<p class="ed-need" role="status">${escapeHTML(T(text))}</p>`;
    this.setHTML('.aura-dialog',`<h2>${escapeHTML(this.labelFor(row))}</h2><p class="ed-sub">${escapeHTML(row.id)}${now ? ` · ${escapeHTML(T('Rozpoznane: {k}',{k:T(KIND_LABEL[now] || now)}))}` : ''}</p>
      <p class="note-line">${T('Nazwa w Aura domu')}</p><input class="ed-input ed-name" data-id="${escapeHTML(row.id)}" value="${escapeHTML(own.name || '')}" placeholder="${escapeHTML(row.name)}" maxlength="60" aria-label="${escapeHTML(T('Nazwa w Aura domu'))}">
      ${kinds.length ? `<p class="note-line">${T('Kategoria')}</p><div class="modes">${btn('ed-kind',T('Automatycznie'),'',!row.kind)}${kinds.map(k=>btn('ed-kind',T(KIND_LABEL[k]),k,row.kind === k)).join('')}</div>${cover && now === 'vehicle' && row.kind ? hint('Części samochodu są zawsze chronione. Jeśli to nie jest część samochodu, wybierz „To nie jest samochód”.') : ''}${cover && ['gate','door'].includes(now) && row.kind && row.kind !== now ? hint('Dla bezpieczeństwa Aura nadal chroni to urządzenie jak bramę lub drzwi. Wskazuje na to Home Assistant albo konfiguracja karty. Jeśli to na pewno roleta, popraw klasę w Home Assistant, listę „locks” albo „type”.') : ''}${needs === 'kind' ? hint('Aura nie wie, czym jest to urządzenie. Wybierz kategorię „Światło” albo „Wentylator”, żeby pokazać je w pokoju.') : ''}` : ''}
      <p class="note-line">${T('Ikona')}</p>${this.pickButton('devicon','devicon-pick',row.id)}
      ${row.domain === 'switch' && this.socketPowerOptions(row.id).length > 1 ? `<p class="note-line">${T('Czujnik mocy')}</p>${this.pickButton('sockpow','sockpow-pick',row.id)}` : ''}
      ${rooms.length ? `<p class="note-line">${T('Pokój')}</p>${needs === 'room' ? hint('Wybierz pokój. Bez niego to urządzenie nie pojawi się na pulpicie.') : ''}${this.pickButton('room',`ed-room${needs === 'room' ? ' need' : ''}`,row.id)}` : ''}
      ${group ? `<p class="note-line">${T('Strumień kamery')}</p><div class="modes">${btn('ed-stream',T('Automatycznie'),'',!stream)}${group.options.map(o=>btn('ed-stream',this.row(o)?.name || o,o,stream === o)).join('')}</div>` : ''}
      ${foot(`${this.canControl(row) ? `<button class="mini" data-act="ed-ro" aria-pressed="${own.readonly === true}">${icon('eye')}${T(own.readonly ? 'Pozwól sterować' : 'Tylko podgląd')}</button>` : ''}${this.securityKind(row) ? `<button class="mini" data-act="ed-nosec" aria-pressed="${own.nosec === true}">${icon('shield')}${T(own.nosec ? 'Licz w ocenie Ochrony' : 'Nie licz w ocenie Ochrony')}</button>` : ''}<button class="mini" data-act="ed-hide">${icon('power')}${T(own.hidden ? 'Pokaż w Aura domu' : 'Ukryj w Aura domu')}</button>${row.vehicle || own.vehicle === false ? `<button class="mini" data-act="ed-vehicle">${icon('spark')}${T(row.vehicle ? 'To nie jest samochód' : 'To jest samochód')}</button>` : ''}${changed ? `<button class="mini" data-act="ed-reset">${icon('arrow')}${T('Przywróć automat')}</button>` : ''}<button class="mini" data-act="ed-ha">${icon('settings')}${T('Szczegóły w Home Assistant')}</button>`)}`);
  }
  // własne `rooms` z YAML: pokój bez klucza `sockets` dostaje gniazdka wykryte w obszarze HA o tym samym id (albo nazwie).
  // Pomija encje użyte już gdziekolwiek w konfiguracji pokoi (np. gniazdko wpisane jako światło); `sockets: []` wyłącza.
  withAutoSockets(rooms,areas) {
    const auto = this.auto?.rooms || [];
    if (!auto.some(r=>listOf(r.sockets).length)) return rooms;
    const used = new Set(JSON.stringify(rooms).match(/[a-z_]+\.[a-z0-9_]+/g) || []);
    const areaName = id => (areas.get(String(id))?.name ?? '');
    return rooms.map(r=>{
      if (!isObj(r) || r.sockets !== undefined || r.link) return r;
      const found = auto.find(a=>String(a.id) === String(r.id)) || auto.find(a=>fold(areaName(a.id)) === fold(r.name || '') && fold(r.name || ''));
      const sockets = listOf(found?.sockets).filter(i=>!used.has(i.entity));
      return sockets.length ? {...r,sockets} : r;
    });
  }
  // czujnik pokoju przed wyborem z „Dostosuj”: z własnej listy `rooms` albo z automatu
  roomSensorBase(id,kind) {
    const list = Array.isArray(this.config?.rooms) ? this.config.rooms : this.auto?.rooms || [];
    return String(list.find(r=>r && String(r.id) === String(id))?.[kind] || '');
  }
  roomEditTools(room) {
    const cfg = room.cfg || {}, E = this.prefs().entities;
    const sensor = (kind,label,glyph) => { const ref = String(cfg[kind] || ''), r = this.row(ref.split('#')[0]); return `<button class="mini" data-act="edit-room-sensor" data-kind="${kind}">${icon(glyph)}<span>${escapeHTML(T(label))}: ${escapeHTML(r ? this.labelFor(r) : '—')}${ref ? `<small>${escapeHTML(ref)}</small>` : ''}</span></button>`; };
    const listed = new Set(this.hiddenByRoom?.get(String(room.id)) || []);
    const hidden = this.getModel().rows.filter(r=>r.hidden && (listed.has(r.id) || String(E[r.id]?.room ?? r.room) === String(room.id)));
    return `<div class="edit-tools"><p class="edit-hint">${T('Stuknij urządzenie, aby je ukryć, zmienić nazwę, kategorię albo pokój. Zmiany działają tylko w Aura domu.')}</p>
      <div class="device-actions">${sensor('temperature','Czujnik temperatury','thermo')}${sensor('humidity','Czujnik wilgotności','water')}</div>
      ${hidden.length ? `<p class="note-line">${T('Ukryte w tym pokoju')}</p><div class="device-actions">${hidden.map(r=>`<button class="mini" data-act="edit" data-id="${escapeHTML(r.id)}">${icon('power')}${escapeHTML(this.labelFor(r))}</button>`).join('')}</div>` : ''}</div>`;
  }
  // Ustawienia → Urządzenia w Aura: zmienione / ukryte / do sprawdzenia albo wyszukiwanie po nazwie
  renderDevList() {
    if (!this.$('#dev-list')) return;
    const m = this.getModel(), P = this.prefs(), q = fold(this.devQuery || ''), mode = this.devFilter || 'changed';
    let list;
    if (q.length >= 2) list = m.rows.filter(r=>r.search.includes(q) || fold(r.alias || '').includes(q));
    else if (mode === 'hidden') list = m.rows.filter(r=>r.hidden);
    else if (mode === 'check') list = m.rows.filter(r=>!r.hidden && (r.domain === 'cover' && this.coverKindOf(r) === 'other' || r.vehicle && ['cover','climate','lock'].includes(r.domain) || this.placeNeeds(r)));
    else list = m.rows.filter(r=>isObj(P.entities[r.id]));
    const badges = r => { const o = P.entities[r.id] || {}; return [r.hidden && 'ukryte',o.name && 'nazwa',o.kind && 'kategoria',o.room != null && 'pokój',r.vehicle && 'samochód'].filter(Boolean).map(b=>`<span class="badge">${escapeHTML(T(b))}</span>`).join(''); };
    const shown = list.slice(0,40);
    const empty = q.length >= 2 ? 'Brak wyników.' : {changed:'Nic tu jeszcze nie zmieniono.',hidden:'Brak ukrytych urządzeń.',check:'Nic do sprawdzenia.'}[mode];
    this.setHTML('#dev-list',shown.length ? shown.map(r=>`<button class="dev-row" data-act="edit" data-id="${escapeHTML(r.id)}"><b>${escapeHTML(this.labelFor(r))}${badges(r)}</b><small>${escapeHTML(r.id)} · ${escapeHTML(this.displayText(r.roomName))}</small></button>`).join('')
      + (list.length > shown.length ? `<p class="note-line">${T('{n} więcej — zawęź wyszukiwanie',{n:list.length - shown.length})}</p>` : '') : `<p class="note-line">${T(empty)}</p>`);
  }

  // ustawienia użytkownika na liście pozycji: ukryte znikają, nazwa i kategoria nadpisują konfigurację
  applyItems(list,key,E) {
    return listOf(list).filter(i=>{ const o = E[i.entity]; return !(isObj(o) && (o.hidden || (key === 'lights' || key === 'sockets') && o.kind === 'other' || o.nosec && SEC_LISTS.includes(key))); }).map(i=>{
      const o = E[i.entity];
      if (!isObj(o)) return i;
      const n = {...i};
      if (typeof o.name === 'string' && o.name) n.name = o.name;
      if ((key === 'covers' || key === 'locks') && COVER_KINDS.includes(o.kind)) n.type = o.kind;
      if (key === 'lights' && o.kind === 'fan') n.type = 'fan';
      if (key === 'lights' && o.kind === 'light') delete n.type;
      return n;
    });
  }
  // pokoje: ukrycia, nazwy, kategorie, wybrany czujnik temperatury / wilgotności, przeniesienie albo dodanie encji
  // kolejność z Ustawień („Kolejność pokoi”): pokoje bez zapisanej pozycji zostają na swoich miejscach
  // ustawienia pokoi z konta HA: `rooms[<id>]`, piętra jako `@floor:<nazwa>`, opcje jako `@options`
  roomPrefs(key) { const v = this.prefs().rooms[key]; return isObj(v) ? v : {}; }
  roomOff(r) { return this.roomPrefs(String(r.id)).hidden === true || (r.floor != null && r.floor !== '' && this.roomPrefs(`@floor:${String(r.floor).slice(0,56)}`).hidden === true); }
  toggleRoomPref(key,field = 'hidden') { this.setPrefs(p=>{ const o = {...(isObj(p.rooms[key]) ? p.rooms[key] : {})}; if (o[field] === true) delete o[field]; else o[field] = true; if (Object.keys(o).length) p.rooms[key] = o; else delete p.rooms[key]; }); }
  sortRooms(list) {
    const R = this.prefs().rooms, pos = r => isObj(R[String(r.id)]) && Number.isInteger(R[String(r.id)].pos) ? R[String(r.id)].pos : null;
    if (!list.some(r=>pos(r) != null)) return list;
    return list.map((r,i)=>({r,i,p:pos(r) ?? i})).sort((a,b)=>a.p - b.p || a.i - b.i).map(x=>x.r);
  }
  moveRoom(act,id) {
    this.getModel();
    const all = (this.allRooms || []).filter(r=>String(r.id) !== '__unassigned'), list = all.map(r=>String(r.id)), i = list.indexOf(id);
    const floorOf = k => String(all[k]?.floor ?? ''), step = act === 'room-up' ? -1 : 1;
    let j = i + step;
    while (j >= 0 && j < list.length && floorOf(j) !== floorOf(i)) j += step;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i],list[j]] = [list[j],list[i]];
    this.setPrefs(p=>{ list.forEach((rid,k)=>{ p.rooms[rid] = {...(isObj(p.rooms[rid]) ? p.rooms[rid] : {}),pos:k}; }); });
  }
  applyRoomPrefs(rooms,byId) {
    const P = this.prefs(), live = id => byId.has(String(id).split('#')[0]);
    // żarówki z grup ukryte w Ustawieniach traktujemy jak ukryte ręcznie
    const E = this.groupHidden?.size ? {...P.entities,...Object.fromEntries([...this.groupHidden].map(id=>[id,{...(isObj(P.entities[id]) ? P.entities[id] : {}),hidden:true}]))} : P.entities;
    this.hiddenByRoom = new Map();
    const out = rooms.map(r=>{
      const c = {...r};
      // ukryte z list pokoju (własne rooms): do pokazania w trybie „Dostosuj”, żeby dało się je przywrócić
      const hid = ROOM_LISTS.flatMap(key=>listOf(c[key]).map(i=>i.entity)).filter(id=>isObj(E[id]) && E[id].hidden);
      if (hid.length) this.hiddenByRoom.set(String(r.id),hid);
      for (const key of ROOM_LISTS) if (c[key]) c[key] = this.applyItems(c[key],key,E);
      // przełącznik z listy świateł z kategorią „Gniazdko” (wybór w Aurze) idzie do sekcji Gniazdka tego pokoju
      const toSocket = listOf(c.lights).filter(i=>i.entity.startsWith('switch.') && isObj(E[i.entity]) && E[i.entity].kind === 'socket');
      if (toSocket.length) { c.lights = listOf(c.lights).filter(i=>!toSocket.includes(i)); c.sockets = [...listOf(c.sockets),...toSocket.map(({type,...i})=>i)]; }
      if (Array.isArray(c.devices)) c.devices = c.devices.filter(d=>!(isObj(E[d.entity || d.status]) && E[d.entity || d.status].hidden));
      const rp = isObj(P.rooms[String(r.id)]) ? P.rooms[String(r.id)] : {};
      for (const k of ['temperature','humidity']) if (typeof rp[k] === 'string' && live(rp[k])) c[k] = rp[k];
      return c;
    });
    const moved = Object.entries(E).filter(([id,o])=>isObj(o) && o.room != null && !o.hidden && byId.has(id) && out.some(r=>String(r.id) === String(o.room)));
    if (!moved.length) return out;
    const ids = new Set(moved.map(([id])=>id)), found = new Map();
    for (const c of out) for (const key of ROOM_LISTS) if (c[key]) c[key] = listOf(c[key]).filter(i=>{
      if (!ids.has(i.entity)) return true;
      const at = found.get(i.entity) || {};
      at[key] ||= i;
      found.set(i.entity,at);
      return false;
    });
    const lightSwitches = new Set(listOf(this.config?.light_switches).map(i=>i.entity));
    const refs = ([k,v]) => k === 'switches' || k === 'problems' ? listOf(v).length : k === 'camera' || !deviceSkip.has(k) && typeof v === 'string' && /^[a-z_]+\.\S+$/.test(v);
    // karty z `devices`, których główną encją jest ta przenoszona: cała karta (np. oczyszczacz z filtrem) idzie do nowego pokoju
    const takeCards = id => out.flatMap(c=>{
      if (!Array.isArray(c.devices)) return [];
      const mine = c.devices.filter(d=>(d.entity || d.status) === id);
      if (mine.length) c.devices = c.devices.filter(d=>!mine.includes(d));
      return mine;
    });
    // encja umieszczona na liście pokoju znika z kart `devices` (bez zmiany konfiguracji); pusta karta też znika
    const dropRef = (id,main) => {
      for (const c of out) if (Array.isArray(c.devices)) c.devices = c.devices.flatMap(d=>{
        if (!main && (d.entity || d.status) === id) return [d];
        let hit = false;
        const n = {};
        for (const [k,v] of Object.entries(d)) {
          if (k === 'switches' || k === 'problems') {
            const left = listOf(v).filter(i=>i.entity !== id);
            if (left.length === listOf(v).length) n[k] = v; else { hit = true; if (left.length) n[k] = left; }
          } else if (!deviceSkip.has(k) && v === id) hit = true;
          else n[k] = v;
        }
        return !hit ? [d] : Object.entries(n).some(refs) ? [n] : [];
      });
    };
    for (const [id,o] of moved) {
      const row = byId.get(id), at = found.get(id) || {}, home = ROOM_KEY[row.domain] || 'sensors';
      const target = out.find(r=>String(r.id) === String(o.room));
      const chosen = toggleDomains.has(row.domain) && (o.kind === 'light' || o.kind === 'fan' || o.kind === 'socket' && row.domain === 'switch');
      if (!chosen) {
        const cards = takeCards(id);
        if (cards.length) {
          target.devices = [...(target.devices || []),...cards.map(d=>typeof o.name === 'string' && o.name ? {...d,name:o.name} : d)];
          if (!Object.keys(at).length) continue;
        }
      }
      let key = at[home] ? home : ROOM_LISTS.find(k=>at[k]) || home, type = '';
      if (toggleDomains.has(row.domain)) {
        // sam wybór pokoju nie robi światła z czajnika ani gniazdka: decyduje kategoria, wcześniejszy wpis albo rozpoznanie
        if (o.kind === 'light' || o.kind === 'fan') { key = 'lights'; type = o.kind === 'fan' ? 'fan' : ''; }
        else if (o.kind === 'socket' && row.domain === 'switch') key = 'sockets';
        else if (!Object.keys(at).length) {
          if (o.kind === 'other') continue;
          if (row.domain === 'fan') type = 'fan';
          else if (row.domain !== 'light' && !(row.domain === 'switch' && (lightSwitches.has(id) || isLightName(row)))) {
            if (row.domain !== 'switch' || !isFanName(row)) continue;
            type = 'fan';
          }
        }
      }
      const item = {...(at[key] || {}),entity:id,...(typeof o.name === 'string' && o.name ? {name:o.name} : {}),...(type ? {type} : {})};
      if (key === 'covers' && COVER_KINDS.includes(o.kind)) item.type = o.kind;
      dropRef(id,chosen);
      target[key] = [...listOf(target[key]),item];
    }
    for (const c of out) if (Array.isArray(c.devices) && !c.devices.length) delete c.devices;
    return out;
  }
  // czego brakuje, żeby przełącznik pojawił się w pokoju: 'room' (jest światłem / wentylatorem, ale nie wiadomo gdzie),
  // 'kind' (ma wybrany pokój, ale nie wiadomo, czym jest) albo nic
  placeNeeds(row) {
    const m = this.getModel();
    if (!row || row.hidden || !toggleDomains.has(row.domain) || !m.roomsCfg.length) return '';
    const inRoom = r => r.rows.some(x=>x.id === row.id);
    if (row.kind === 'light') return m.roomsCfg.some(r=>listOf(r.lights).some(i=>i.entity === row.id)) ? '' : 'room';
    if (row.kind === 'fan') return m.rooms.some(inRoom) ? '' : 'room';
    const own = this.prefs().entities[row.id];
    if (row.kind || !isObj(own) || own.room == null) return '';
    const target = m.rooms.find(r=>String(r.id) === String(own.room));
    return !target || inRoom(target) ? '' : 'kind';
  }

  // Rodzaj covera. Każdy wiarygodny znak bramy wygrywa: klasa w HA, lista `locks`, `type` w YAML albo kategoria w Ustawieniach.
  // Dopiero potem liczy się świadomy wybór, klasa i nazwa. „inne” (nie wiadomo, co to) jest chronione tak samo jak brama.
  coverKind(row,item = {}) {
    const dc = row.attrs.device_class, chosen = [item.type,row.kind].filter(Boolean);
    // część auta jest chroniona niezależnie od kategorii; pomyłkę poprawia „To nie jest samochód”
    if (row.vehicle) return 'vehicle';
    if (dc === 'door') return 'door';
    if (GATE_CLASSES.has(dc)) return 'gate';
    const yaml = (Array.isArray(this.config?.rooms) ? this.config.rooms : []).flatMap(r=>listOf(r?.covers)).filter(i=>i.entity === row.id).map(i=>i.type);
    const guard = [...chosen,...yaml].find(t=>GATE_CLASSES.has(t));
    if (guard) return guard === 'door' ? 'door' : 'gate';
    if ([this.config?.security_page,this.config?.security].some(c=>listOf(c?.locks).some(i=>i.entity === row.id))) return 'gate';
    const own = [row.kind,item.type,...yaml].find(t=>COVER_KINDS.includes(t));
    if (own) return own;
    const dev = this._hass?.devices?.[this._hass?.entities?.[row.id]?.device_id], shade = shadeNamed(row.name);
    const hint = coverText(`${row.name} ${row.id.split('.')[1]} ${dev?.name_by_user || ''} ${dev?.name || ''} ${dev?.model || ''}`);
    if (['awning','window','damper'].includes(dc)) return dc;
    if (dc) return GATE_STRONG.test(hint) && !shade ? 'gate' : ['blind','curtain','shade','shutter'].includes(dc) ? 'shade' : 'other';
    if (GATE_NAME.test(hint)) return 'gate';
    if (/markiz|awning/.test(fold(row.name))) return 'awning';
    // bez klasy i bez nazwy nie zgadujemy: brama też bywa sterowana pozycją, a ten sam sterownik napędza rolety i bramy.
    // Takie urządzenie zostaje w pokoju jako „inne” i jest na liście „Do sprawdzenia”
    return shade || SHADE_MODEL.test(hint) ? 'shade' : 'other';
  }
  // rodzaj, którego używają lista, kafelek, suwak i polecenia: także `type` z pokoi i Ochrony po zmianach z Ustawień
  coverKindOf(row,item) {
    if (!row || row.domain !== 'cover') return 'other';
    const types = this.memo('coverTypes',()=>{
      const m = new Map(), add = l=>listOf(l).forEach(i=>{ if (i.type) m.set(i.entity,[...(m.get(i.entity) || []),i.type]); });
      this.getModel().roomsCfg.forEach(r=>add(r.covers));
      add(this.securityConfig()?.locks);
      return m;
    }).get(row.id) || [];
    const all = [item?.type,...types].filter(Boolean), guard = all.find(t=>GATE_CLASSES.has(t));
    return this.coverKind(row,{type:guard || all.find(t=>COVER_KINDS.includes(t))});
  }
  // otwarcie jednym stuknięciem tylko wtedy, gdy na pewno nie jest to brama, drzwi, część auta ani nieznane urządzenie
  coverGuarded(row,item) { return !['shade','awning','window','damper'].includes(this.coverKindOf(row,item)); }
  // suwak pozycji tylko dla pewnej rolety (strona mogła powstać przed zmianą rozpoznania)
  coverPos(id,position) {
    if (this.coverKindOf(this.row(id)) !== 'shade') { this.queue(); return; }
    void this.call(`${id}:set_cover_position`,'cover','set_cover_position',{entity_id:id,position},'Roleta nie przyjęła polecenia.');
  }

  /* ---------- tryb automatyczny: konfiguracja zbudowana z obszarów HA ---------- */
  buildAuto(areas,registry,byId) {
    const usable = row => { const e = registry[row.id]; return e && !row.vehicle && !row.hidden && !e.entity_category && !e.hidden && !e.hidden_by && !e.disabled_by; };
    const candidates = {};
    const short = (row,area) => {
      if (row.entityName) return row.entityName;
      const name = String(row.name || row.id), a = fold(area || '');
      if (!a) return name;
      const f = fold(name);
      if (f.startsWith(a + ' ') || f.startsWith(a + ':') || f.startsWith(a + '-')) { const s = name.slice(area.length).replace(/^[\s:·\-–]+/,''); return s ? s.charAt(0).toUpperCase() + s.slice(1) : name; }
      return name;
    };
    // `light_switches`: przełączniki wskazane jako światła, niezależnie od nazwy (przy własnej liście `rooms` decyduje jej `lights`)
    const lightSwitches = new Set(listOf(this.config?.light_switches).map(i=>i.entity));
    const SEC = {window:'window',door:'window',garage_door:'window',opening:'window',moisture:'leak',carbon_monoxide:'co',smoke:'co',gas:'co',motion:'motion',occupancy:'motion',presence:'motion'};
    const sec = {windows:[],leaks:[],co:[],motion:[],batteries:[]}, secDevices = new Set();
    const heat = [];
    const rooms = [], spare = [];
    const isAC = row => (row.attrs.hvac_modes || []).some(m=>['cool','dry','fan_only'].includes(m));
    const list = [...areas.values()].sort((a,b)=>collator.compare(a.name,b.name));
    const cams = [], locks = [];
    const floors = this._hass?.floors || {};
    const devices = this._hass?.devices || {};
    // urządzenia: liczba zwykłych (niediagnostycznych) encji i to, czy mierzą temperaturę / wilgotność
    const devCount = new Map(), measures = {temperature:new Set(),humidity:new Set()};
    // urządzenia, które nie są czujnikiem pokoju ani kamerą: odkurzacz / kosiarka (mapa jako „kamera”, czujniki stacji),
    // multimedia, ładowarki samochodów
    const machines = new Set(), cleaners = new Set(), camDevs = new Set();
    // czujniki drzwi i okien stoją w chłodnym miejscu, więc ich temperatura jest używana dopiero po czujnikach pokojowych
    const openings = new Set();
    for (const row of byId.values()) { const dev = registry[row.id]?.device_id; if (dev && row.domain === 'binary_sensor' && openingClasses.has(row.attrs.device_class)) openings.add(dev); }
    for (const e of Object.values(registry)) {
      if (!e?.device_id) continue;
      if (!e.entity_category) devCount.set(e.device_id,(devCount.get(e.device_id) || 0) + 1);
      if (/^(vacuum|lawn_mower|media_player)\./.test(e.entity_id) || CHARGER_PLATFORMS.test(e.platform || '')) machines.add(e.device_id);
      // kamera z głośnikiem (UniFi Protect, Reolink) ma też odtwarzacz: pozostaje kamerą, a jej głośnik nie jest multimediami
      if (/^(vacuum|lawn_mower)\./.test(e.entity_id) || CHARGER_PLATFORMS.test(e.platform || '')) cleaners.add(e.device_id);
      if (e.entity_id.startsWith('camera.')) camDevs.add(e.device_id);
    }
    for (const row of byId.values()) { const dev = registry[row.id]?.device_id, dc = row.attrs.device_class; if (dev && row.domain === 'sensor' && measures[dc]) measures[dc].add(dev); }
    const ctx = {registry,devices,devCount,measures,machines,openings};
    const ranked = (rows,kind) => rows.map(row=>[row,this.climateSensorScore(row,kind,ctx)]).filter(([,s])=>s != null)
      .sort((a,b)=>b[1] - a[1] || (a[0].id < b[0].id ? -1 : 1)).map(([row])=>row);
    for (const area of list) {
      const cfg = {id:area.id,name:area.name,...(area.floor && floors[area.floor]?.name ? {floor:floors[area.floor].name} : {}),lights:[],sockets:[],climate:[],media:[],sensors:[],cameras:[],covers:[]};
      const areaCams = [];
      for (const row of area.rows.filter(usable).sort((a,b)=>collator.compare(a.name,b.name))) {
        const item = {entity:row.id,name:short(row,area.name)};
        const dc = row.attrs.device_class;
        // kategoria wybrana w Ustawieniach: światło, wentylator albo „inne” (nie liczy się jako światło)
        if (toggleDomains.has(row.domain) && (['light','fan','other'].includes(row.kind) || row.kind === 'socket' && row.domain !== 'switch')) { if (row.kind !== 'other') cfg.lights.push(row.kind === 'fan' ? {...item,type:'fan'} : item); continue; }
        if (row.domain === 'light') cfg.lights.push(item);
        else if (row.domain === 'fan' && isFanName(row)) cfg.lights.push({...item,type:'fan'});
        else if (row.domain === 'fan' || row.domain === 'humidifier') (cfg.devices ||= []).push({type:/purif|oczysz|air|powietrz|core/.test(fold(`${row.name} ${row.id}`)) ? 'purifier' : 'fan',name:item.name,entity:row.id});
        else if (row.domain === 'switch' && (lightSwitches.has(row.id) || isLightName(row) || isLightDevice(row,devices[registry[row.id]?.device_id]))) cfg.lights.push(item);
        else if (row.domain === 'switch' && isFanName(row) && row.kind !== 'socket') cfg.lights.push({...item,type:'fan'});
        else if (row.domain === 'switch' && (row.kind === 'socket' || isSocketName(row,devices[registry[row.id]?.device_id]))) cfg.sockets.push(item);
        else if (row.domain === 'climate') {
          cfg.climate.push(item);
          if ((row.attrs.hvac_modes || []).includes('heat') && !isAC(row)) heat.push({row,area});
        }
        else if (row.domain === 'media_player') { if (!camDevs.has(registry[row.id]?.device_id)) cfg.media.push(item); }
        else if (row.domain === 'vacuum') (cfg.devices ||= []).push({type:'vacuum',name:item.name,entity:row.id});
        else if (row.domain === 'cover') {
          const kind = this.coverKind(row,{type:row.kind});
          if (kind === 'gate' || kind === 'door') locks.push({entity:row.id,name:`${item.name} · ${area.name}`,...(dc === 'garage' || dc === kind ? {} : {type:kind})});
          else cfg.covers.push(kind === 'shade' ? item : {...item,type:kind});
        }
        else if (row.domain === 'lock') locks.push({entity:row.id,name:`${item.name} · ${area.name}`});
        // mapa odkurzacza (Dreame / Mova / Roborock: camera.…_map) to nie kamera
        else if (row.domain === 'camera') { if (!cleaners.has(registry[row.id]?.device_id) && !/(^|_)(map|mapa|karte|lidar)(_|$)/.test(row.id.split('.')[1])) areaCams.push(row); }
        // drzwi AGD zostają w pokoju, ale nie są oknem (Ochrona, „okno otwarte” w Klimacie)
        else if (row.appliance) cfg.sensors.push({...item,type:'door'});
        else if (row.domain === 'binary_sensor' && SEC[dc]) {
          cfg.sensors.push({...item,type:SEC[dc]});
          const key = {window:'windows',leak:'leaks',co:'co',motion:'motion'}[SEC[dc]];
          sec[key].push({entity:row.id,name:`${item.name} · ${area.name}`});
          const dev = registry[row.id]?.device_id; if (dev) secDevices.add(dev);
        }
      }
      // kamery: strumienie jednej kamery (High / Medium / Low, Clear / Fluent) jako jeden kafelek
      for (const {row,name} of this.pickCameras(areaCams)) {
        const label = short({...row,name},area.name);
        cfg.cameras.push({entity:row.id,name:label});
        cams.push({entity:row.id,name:label === area.name ? area.name : `${label} · ${area.name}`});
      }
      // AGD w obszarze: pralka, suszarka, zmywarka — urządzenie HA z czujnikiem stanu (i czasem do końca, postępem)
      const devs = devices, byDev = new Map();
      for (const row of area.rows) { const e = registry[row.id], dev = e?.device_id; if (!dev || e.hidden || e.hidden_by || e.disabled_by || !['sensor','binary_sensor'].includes(row.domain)) continue; if (!byDev.has(dev)) byDev.set(dev,[]); byDev.get(dev).push(row); }
      for (const [dev,list] of byDev) {
        const d = devs[dev] || {}, label = fold(`${d.name_by_user || ''} ${d.name || ''} ${d.model || ''} ${list.map(r=>r.id).join(' ')}`);
        const kind = [[/zmywar|dishwash/,'dishwasher'],[/susz|dryer|tumble/,'dryer'],[/pralk|washer|washing|laundry/,'washer']].find(([re])=>re.test(label))?.[1];
        if (!kind) continue;
        const pick = re => list.find(r=>r.domain === 'sensor' && re.test(fold(`${r.id.split('.')[1]} ${r.name}`)));
        const status = pick(/operation_state|machine_state|machine_status|job_state|program_phase|program_progress|(^|[_. ])(status|state|stan|phase|faza|operation)([_. ]|$)/);
        if (!status) continue;
        const remaining = pick(/remaining|pozosta|time_left|finish|end_time|zakoncz|koniec/), progress = pick(/progress|postep/);
        const fallback = {washer:'Pralka',dryer:'Suszarka',dishwasher:'Zmywarka'}[kind];
        (cfg.devices ||= []).push({type:kind,name:d.name_by_user || d.name || T(fallback),status:status.id,...(remaining ? {remaining:remaining.id} : {}),...(progress ? {progress:progress.id} : {})});
      }
      // temperatura pokoju: ranking czujników (czujnik pokojowy z wilgotnością > mały czujnik > elektronika), wybór nie zależy
      // od chwilowej dostępności — niedostępny czujnik daje „—”, a nie przeskok na inny; bez czujnika: termostat pokoju
      const devOf = row => registry[row.id]?.device_id;
      // najpierw czujnik, który użytkownik sam ustawił dla obszaru w Home Assistant
      const chosen = id => { const r = byId.get(id); return r?.domain === 'sensor' ? r : null; };
      const temps = ranked(area.rows,'temperature'), t = chosen(area.tempRef) || temps[0];
      if (t) cfg.temperature = t.id;
      else { const c = cfg.climate.map(x=>byId.get(x.entity)).find(row=>row?.attrs.current_temperature != null); if (c) cfg.temperature = c.id; }
      const hums = ranked(area.rows,'humidity');
      const h = chosen(area.humRef) || hums.find(row=>t && devOf(t) && devOf(row) === devOf(t)) || hums[0];
      if (h) cfg.humidity = h.id;
      const best = (first,list) => [...new Set([first,...list].filter(Boolean).map(r=>r.id))].slice(0,12);
      candidates[area.id] = {temperature:best(t,temps),humidity:best(h,hums)};
      for (const key of ['lights','sockets','climate','media','sensors','cameras','covers']) if (!cfg[key].length) delete cfg[key];
      if (cfg.lights || cfg.sockets || cfg.climate || cfg.media || cfg.sensors || cfg.cameras || cfg.covers || cfg.devices || cfg.temperature) rooms.push(cfg);
      // pusty obszar HA (np. świeżo dodany): nie pokazujemy go, ale można do niego przenieść urządzenie w oknie urządzenia
      else spare.push({id:area.id,name:area.name,...(cfg.floor ? {floor:cfg.floor} : {})});
    }
    // baterie czujników ochrony (te encje bywają diagnostyczne, więc bez filtra kategorii)
    for (const row of byId.values()) {
      const e = registry[row.id];
      if (row.domain === 'sensor' && row.attrs.device_class === 'battery' && e?.device_id && secDevices.has(e.device_id) && !e.hidden && !e.disabled_by) sec.batteries.push({entity:row.id,name:row.name});
    }
    const alarm = [...byId.values()].find(row=>row.domain === 'alarm_control_panel' && usable(row));
    const anySec = sec.windows.length || sec.leaks.length || sec.co.length || sec.motion.length || cams.length || locks.length || alarm;
    const security = anySec ? Object.fromEntries(Object.entries({...sec,cameras:cams,locks,alarm:alarm?.id}).filter(([,v])=>Array.isArray(v) ? v.length : v)) : null;
    let heating = null;
    if (heat.length) {
      const floor = h => /podlog|floor|ufh/.test(fold(`${h.row.name} ${h.row.id}`));
      const thermo = h => /termostat|thermostat/.test(fold(`${h.row.name} ${h.row.id}`));
      // główny termostat: z konfiguracji, albo taki z trybem eco (np. Nest), albo pierwszy niepodłogowy
      const boilerPlatforms = /^(nest|ecobee|honeywell|evohome|opentherm_gw|ebusd|vaillant|viessmann|bosch|nibe|plugwise|netatmo|tado|google|homematicip_cloud|sensibo)$/;
      const roomPlatforms = /^(versatile_thermostat|better_thermostat|generic_thermostat|dual_smart_thermostat)$/;
      const score = h => { const p = registry[h.row.id]?.platform || ''; return (h.row.id === this.config?.climate_entity ? 100 : 0) + (boilerPlatforms.test(p) ? 20 : 0) - (roomPlatforms.test(p) ? 10 : 0) - (floor(h) ? 30 : 0) + ((h.row.attrs.preset_modes || []).includes('eco') ? 2 : 0); };
      const pick = [...heat].sort((a,b)=>score(b) - score(a))[0];
      // jeden obieg na pokój: termostat (albo głowica), podłogówka osobno
      const byArea = new Map();
      for (const h of heat) { if (!byArea.has(h.area.id)) byArea.set(h.area.id,[]); byArea.get(h.area.id).push(h); }
      const hRooms = [...byArea.values()].map(list=>{
        const area = list[0].area, floors = list.filter(floor), others = list.filter(h=>!floor(h));
        const main = others.find(h=>h.row.id === pick.row.id) || others.find(thermo) || others[0] || floors[0];
        const fl = floors.find(h=>h !== main);
        const room = rooms.find(r=>r.id === area.id);
        return {name:area.name,climate:main.row.id,sub:short(main.row,area.name),...(fl ? {floor_climate:fl.row.id} : {}),...(room?.humidity ? {humidity:room.humidity} : {})};
      });
      heating = {source:pick.row.id,source_name:short(pick.row,pick.area.name),rooms:hRooms};
    }
    return {rooms,spare,security_page:security,heating_page:heating,candidates};
  }

  // konfiguracja, która faktycznie działa: własna albo dobrana automatycznie
  effective() {
    const m = this.getModel(), a = this.auto || {};
    const out = {rooms:m.roomsCfg};
    if (this.config?.labels) out.labels = this.config.labels;
    const sec = this.config?.security_page || this.config?.security || a.security_page;
    const heat = this.config?.heating_page || a.heating_page;
    if (sec) out.security_page = sec;
    if (heat) out.heating_page = heat;
    return out;
  }

  row(id) { return id ? this.getModel().byId.get(id) : undefined; }
  canControl(row) { return Boolean(row) && ['light','switch','fan','input_boolean','cover','climate','media_player','lock','vacuum','humidifier','water_heater','valve','siren','button','input_button','scene','script','number','select'].includes(row.domain); }
  securityKind(row) { return Boolean(row) && (['lock','alarm_control_panel','camera'].includes(row.domain) || row.domain === 'binary_sensor' && (securityClasses.has(row.attrs.device_class) || openingClasses.has(row.attrs.device_class))); }
  uiPrefs() { const u = this.prefs().ui; return isObj(u) ? u : {}; }
  readOnly(id) { const o = this.prefs().entities[id]; return isObj(o) && o.readonly === true; }

  isLight(row) {
    if (this.config?.exclude_lights?.includes(row.id) || row.hidden) return false;
    if (this.lightIds) return this.lightIds.has(row.id);
    if (row.kind === 'light' || row.kind === 'fan') return row.kind === 'light';
    if (row.kind === 'other') return false;
    if (row.domain === 'light') return true;
    if (row.domain !== 'switch') return false;
    if (Array.isArray(this.config?.light_switches)) return this.config.light_switches.includes(row.id);
    return /light|oswietl|swiatl|lampa|lampka/.test(fold(`${row.name} ${row.id}`)) && !notLight(row);
  }

  // wynik czujnika temperatury / wilgotności jako kandydata na odczyt pokoju; null = się nie nadaje
  climateSensorScore(row,kind,ctx) {
    if (row.domain !== 'sensor' || row.attrs.device_class !== kind || row.vehicle) return null;
    const e = ctx.registry[row.id];
    if (!e || e.entity_category || e.hidden || e.hidden_by || e.disabled_by || SYSTEM_PLATFORMS.test(e.platform || '') || CHARGER_PLATFORMS.test(e.platform || '') || e.device_id && ctx.machines?.has(e.device_id)) return null;
    const dev = e.device_id ? ctx.devices[e.device_id] : null;
    if (NOT_ROOM.test(fold(`${row.name} ${row.id.split('.')[1]} ${dev?.name_by_user || ''} ${dev?.name || ''}`))) return null;
    // wartość poza zakresem pokoju (sonda lodówki, piekarnik) odpada; brak wartości (niedostępny) nie zmienia wyboru
    if (roomRange(row.state,row.attrs) === 'out') return null;
    let score = 0;
    if (e.device_id && ctx.measures[kind === 'temperature' ? 'humidity' : 'temperature'].has(e.device_id)) score += 40;
    const n = e.device_id ? ctx.devCount.get(e.device_id) || 0 : 0;
    if (n && n <= 6) score += 20; else if (n > 12) score -= 30;
    if (e.area_id) score += 10;
    if (row.attrs.state_class === 'measurement') score += 5;
    // zawsze po zwykłym czujniku (0 i więcej), ale przed elektroniką (poniżej −1)
    return e.device_id && ctx.openings?.has(e.device_id) ? score / 100 - 1 : score;
  }

  // zapas dla pokoju bez konfiguracji: pierwszy działający czujnik, który nie jest elektroniką ani wartością spoza pokoju
  isRoomTemp(row) {
    if (row.domain !== 'sensor' || row.attrs.device_class !== 'temperature' || !available(row) || row.vehicle) return false;
    const e = this._hass?.entities?.[row.id];
    if (e?.entity_category || SYSTEM_PLATFORMS.test(e?.platform || '')) return false;
    if (NOT_ROOM.test(fold(`${row.name} ${row.id.split('.')[1]}`))) return false;
    const value = Number(row.state);
    return Number.isFinite(value) && value > -30 && value < 45;
  }

  // termostat na kafelku „Klimat” ekranu Dom: `climate_entity`, potem źródło ogrzewania, potem pierwszy termostat
  // grzewczy (nie klimatyzator), na końcu jakikolwiek — nigdy klimatyzacja samochodu
  mainClimate() {
    const want = this.row(this.config?.climate_entity);
    if (want?.domain === 'climate') return want;
    const src = this.row(this.heatCfg()?.source);
    if (src?.domain === 'climate' && !src.vehicle) return src;
    const list = this.getModel().rows.filter(r=>r.domain === 'climate' && !r.vehicle && !r.hidden && available(r));
    return list.find(r=>!(r.attrs.hvac_modes || []).some(m=>['cool','dry','fan_only'].includes(m))) || list[0];
  }

  // wartość z encji: "sensor.x", "climate.y" (current_temperature) albo "climate.y#atrybut"
  reading(ref, attr = 'current_temperature') {
    if (!ref) return null;
    const [id,key] = String(ref).split('#');
    const row = this.row(id);
    if (!available(row)) return null;
    const value = key ? row.attrs[key] : row.domain === 'climate' ? row.attrs[attr] : row.state;
    if (value == null || typeof value === 'boolean' || String(value).trim() === '') return null;
    return Number.isFinite(Number(value)) ? Number(value) : null;
  }

  roomTemp(room) {
    if (room.cfg) {
      if (room.cfg.temperature) return this.reading(room.cfg.temperature);
      const temperatures = listOf(room.cfg.climate).map(item=>this.reading(item.entity));
      const temperature = temperatures.find(Number.isFinite);
      if (temperature != null) return temperature;
    }
    const climate = room.rows.find(row=>row.domain === 'climate' && available(row) && row.attrs.current_temperature != null);
    if (climate) return Number(climate.attrs.current_temperature);
    const temp = room.rows.find(row=>this.isRoomTemp(row));
    return temp ? Number(temp.state) : null;
  }

  // tryb temperatury domu z Ustawień (konto HA, `rooms['@climate']`): termostat (domyślnie, jak dotąd), jedno
  // pomieszczenie, średnia wszystkich albo wybranych. Wykluczenie ze średniej (`rooms[id].avg = false`) niczego nie ukrywa.
  climatePref() {
    const o = this.roomPrefs('@climate');
    return {mode:['thermostat','room','all','selected'].includes(o.mode) ? o.mode : 'thermostat',room:typeof o.room === 'string' ? o.room : ''};
  }
  roomInAvg(id) { return this.roomPrefs(String(id)).avg !== false; }
  houseTemp() {
    return this.memo('houseTemp',()=>{
      const unit = this.tempUnit(), F = unit === '°F';
      const ok = v => typeof v === 'number' && Number.isFinite(v) && (F ? v > -40 && v < 150 : v > -40 && v < 65);
      const seen = new Set();
      const rooms = this.getModel().rooms.filter(r=>r.id !== '__unassigned' && !seen.has(r.id) && seen.add(r.id))
        .map(r=>{ const t = this.roomTemp(r); return {id:r.id,name:this.displayText(r.name),t:ok(t) ? t : null}; });
      const avg = list => { const used = list.filter(x=>x.t != null); return {value:used.length ? used.reduce((a,x)=>a + x.t,0) / used.length : null,count:used.length,used}; };
      const p = this.climatePref(), thermo = this.mainClimate();
      if (p.mode === 'room') { const room = rooms.find(x=>x.id === p.room); if (room) return {mode:'room',unit,rooms,room,value:room.t,count:room.t != null ? 1 : 0,used:room.t != null ? [room] : []}; }
      if (p.mode === 'selected') return {mode:'selected',unit,rooms,...avg(rooms.filter(x=>this.roomInAvg(x.id)))};
      if (p.mode === 'all') return {mode:'all',unit,rooms,...avg(rooms)};
      if (p.mode === 'thermostat' && thermo) { const t = this.reading(thermo.id); return {mode:'thermostat',unit,rooms,thermo,value:ok(t) ? t : null,count:0,used:[]}; }
      // brak termostatu: temperatury pomieszczeń (bez tych, które użytkownik wyłączył ze średniej)
      return {mode:'auto',unit,rooms,...avg(rooms.filter(x=>this.roomInAvg(x.id)))};
    });
  }
  houseTempNote(h) {
    if (h.value == null) return T('Brak odczytów temperatury');
    if (h.mode === 'room') return h.room.name;
    return `${T('średnia')} · ${plN(h.count,'pomieszczenie','pomieszczenia','pomieszczeń')}`;
  }
  // kafelek Klimat bez termostatu albo w trybie średniej: sama temperatura, bez przycisków −/+
  houseTempBody(h) {
    return `<span class="value">${h.value != null ? escapeHTML(format(h.value,h.unit)) : '—'}</span><small>${escapeHTML(this.houseTempNote(h))}</small>`;
  }
  houseTempTile() {
    const h = this.houseTemp(), p = this.climatePref(), thermo = this.mainClimate();
    const mode = (k,label,glyph) => `<button class="preset" data-act="clim-mode" data-mode="${k}" aria-pressed="${p.mode === k}">${icon(glyph)}${T(label)}</button>`;
    const temp = x => x.t != null ? format(x.t,h.unit) : T('Brak odczytu');
    let list = '';
    if (p.mode === 'room') list = `<div class="modes">${h.rooms.map(x=>`<button class="preset" data-act="clim-room" data-val="${escapeHTML(x.id)}" aria-pressed="${p.room === x.id}">${escapeHTML(x.name)} · ${escapeHTML(temp(x))}</button>`).join('')}</div>`;
    if (p.mode === 'selected') list = `<div class="card-list">${h.rooms.map(x=>{ const on = this.roomInAvg(x.id);
      return `<div class="f1-row${on ? '' : ' done'}">${icon(roomIcon(x.name))}<div><b>${escapeHTML(x.name)}</b><small>${escapeHTML(temp(x))}</small></div><button class="toggle" data-act="clim-avg" data-val="${escapeHTML(x.id)}" aria-pressed="${on}" aria-label="${escapeHTML(T(on ? 'Pomiń w średniej: {n}' : 'Licz w średniej: {n}',{n:x.name}))}">${icon('power')}</button></div>`; }).join('')}</div>`;
    const now = h.value != null ? `${format(h.value,h.unit)} · ${h.mode === 'thermostat' ? this.labelFor(h.thermo) : this.houseTempNote(h)}` : T('Brak odczytów temperatury');
    return `<article class="tile wide-tile" id="house-temp"><span class="label">${icon('thermo')}${T('Temperatura domu')}</span><div class="card-body">
      <p class="note-line">${T('Co pokazuje kafelek Klimat na Domu, pigułka pod powitaniem i nagłówek zakładki Klimat.')}</p>
      <div class="modes">${mode('thermostat','Termostat','thermo')}${mode('room','Jedno pomieszczenie','rooms')}${mode('all','Średnia wszystkich','spark')}${mode('selected','Średnia wybranych','tune')}</div>
      ${p.mode === 'thermostat' && !thermo ? `<p class="note-line">${T('Nie ma termostatu, więc Aura pokazuje średnią temperaturę pomieszczeń.')}</p>` : ''}
      ${p.mode === 'room' && !h.rooms.some(x=>x.id === p.room) ? `<p class="note-line">${T('Wybierz pomieszczenie.')}</p>` : ''}${list}
      ${p.mode === 'selected' ? `<p class="note-line">${T('Pomieszczenie pominięte w średniej zostaje widoczne w Pokojach i w Klimacie.')}</p>` : ''}
      <div class="device-rows"><div><span>${T('Teraz')}</span><b>${escapeHTML(now)}</b></div></div>
      <p class="note-line">${T('Zapis: Twoje konto HA.')}</p></div></article>`;
  }
  roomLights(room) { return room.rows.filter(row=>(!room.lightIds || room.lightIds.has(row.id)) && this.isLight(row) && available(row)); }

  energyRate(row) {
    if (!available(row) || row.state == null || String(row.state).trim() === '') return null;
    let value = Number(row.state), unit = String(row.attrs.unit_of_measurement ?? '').trim();
    if (!Number.isFinite(value) || !unit || /[<>&"']/.test(unit)) return null;
    // złotówki za MWh (np. RCE z PSE) przeliczone na kWh, jak taryfa; inne waluty zostają w jednostce z HA
    const perMWh = unit.match(/^(PLN|zł)\s*\/\s*MWh$/i);
    if (perMWh) { value /= 1000; unit = `${perMWh[1]}/kWh`; }
    const british = /^(GBP|£)\s*\/\s*kWh$/.test(unit);
    const pennies = /^(GBp|p|pence)\s*\/\s*kWh$/.test(unit);
    const pence = british ? value * 100 : pennies ? value : null;
    const prefs = this.prefs().energy;
    const zloty = /^(PLN|zł)\s*\/\s*kWh$/i.test(unit);
    const grosz = /^(gr\.?|grosz|grosze|groszy)\s*\/\s*kWh$/i.test(unit);
    if (pence != null && prefs.rate_gbp === 'major') return {text:`${rateNumber.format(pence / 100)} GBP/kWh`,pence};
    if ((zloty || grosz) && prefs.rate_pln === 'major') return {text:`${rateNumber.format(grosz ? value / 100 : value)} PLN/kWh`,pence};
    if ((zloty || grosz) && prefs.rate_pln === 'minor') return {text:`${rateNumber.format(zloty ? value * 100 : value)} gr/kWh`,pence};
    return {text:`${rateNumber.format(pence ?? value)} ${pence == null ? unit : 'p/kWh'}`, pence};
  }

  securityConfig() {
    return this.memo('security',()=>{
      const c = this.config?.security_page || this.config?.security || this.auto?.security_page;
      if (!c) return null;
      const E = this.prefs().entities, out = {...c};
      for (const key of ['windows','motion','leaks','co','batteries','locks','cameras']) if (c[key]) out[key] = this.applyItems(c[key],key,E);
      if (out.alarm && isObj(E[out.alarm]) && (E[out.alarm].hidden || E[out.alarm].nosec)) delete out.alarm;
      return out;
    });
  }

  // słabe baterie czujników: lista z Ochrony, a bez niej czujniki baterii w % całego domu (bez telefonów i aut)
  batteryLow() { const v = Number(this.securityConfig()?.battery_low); return Number.isFinite(v) && v > 0 ? v : 20; }
  lowBatteries(rows) {
    const cfg = this.securityConfig(), reg = this._hass?.entities || {}, low = this.batteryLow();
    const list = cfg?.batteries ? listOf(cfg.batteries).map(i=>this.row(i.entity)).filter(Boolean)
      : rows.filter(r=>r.domain === 'sensor' && r.attrs.device_class === 'battery' && /%/.test(r.attrs.unit_of_measurement || '') && !r.vehicle && !r.hidden && reg[r.id]?.platform !== 'mobile_app' && !reg[r.id]?.hidden);
    return list.filter(r=>available(r) && Number.isFinite(Number(r.state)) && Number(r.state) < low).sort((a,b)=>Number(a.state) - Number(b.state));
  }
  // dym, czad, gaz i zalanie w całym domu (bez encji ukrytych w HA albo w Aurze), także spoza sekcji Ochrona
  lifeAlarms(rows) {
    const reg = this._hass?.entities || {};
    return rows.filter(r=>!r.hidden && r.domain === 'binary_sensor' && r.state === 'on' && LIFE_CLASSES.has(r.attrs.device_class) && !reg[r.id]?.hidden && !reg[r.id]?.hidden_by);
  }
  securityRows(rows) {
    const cfg = this.securityConfig();
    if (!cfg) return rows.filter(row=>!row.vehicle && !row.hidden && !row.appliance && !this.prefs().entities[row.id]?.nosec && (['alarm_control_panel','lock','camera'].includes(row.domain) || securityClasses.has(row.attrs.device_class)));
    const ids = new Set([cfg.alarm,...['windows','motion','leaks','co'].flatMap(key=>listOf(cfg[key]).map(item=>item.entity))].filter(Boolean));
    return [...ids].map(id=>this.row(id)).filter(Boolean);
  }

  stateText(row) {
    if (row?.domain === 'cover' && available(row) && row.attrs.current_position != null && row.state !== 'closed') return `${stl(row.state)} · ${Math.round(Number(row.attrs.current_position))}%`;
    if (!row) return T('Brak encji');
    if ((row.domain === 'event' || row.domain === 'scene' || row.attrs.device_class === 'timestamp') && available(row) && !Number.isNaN(Date.parse(row.state))) return `${row.attrs.device_class === 'timestamp' && Date.parse(row.state) > Date.now() ? T('O') : T('Ostatnio')} ${this.time(Date.parse(row.state))}`;
    if (row.domain === 'binary_sensor' && row.state === 'on') {
      if (openingClasses.has(row.attrs.device_class)) return T('Otwarte');
      if (criticalClasses.has(row.attrs.device_class)) return T('Wykryto');
      if (['motion','occupancy','presence'].includes(row.attrs.device_class)) return T('Wykryto obecność');
      if (row.attrs.device_class === 'problem') return 'Problem';
    }
    if (row.domain === 'binary_sensor' && row.state === 'off') {
      if (securityClasses.has(row.attrs.device_class) || row.attrs.device_class === 'presence') return T(openingClasses.has(row.attrs.device_class) ? 'Zamknięte' : 'Brak wykrycia');
      if (row.attrs.device_class === 'problem') return 'OK';
    }
    if (row.domain === 'climate' && row.attrs.current_temperature != null) return `${format(row.attrs.current_temperature,this.tempUnit())} · ${stl(row.attrs.hvac_action || row.state)}`;
    if (row.domain === 'weather' && row.attrs.temperature != null) return `${format(row.attrs.temperature,row.attrs.temperature_unit || '°C')} · ${stl(row.state)}`;
    if (row.domain === 'media_player' && available(row) && row.attrs.media_title) return `${stl(row.state)} · ${row.attrs.media_title}`;
    if (row.domain === 'light' && row.state === 'on' && row.attrs.brightness != null) return `${T('Wł.')} · ${Math.round(row.attrs.brightness / 2.55)}%`;
    // tekst z datą i godziną bez klasy „timestamp” (np. 2026-10-15T14:36:42.891+00:00) jako czytelna data
    if (available(row) && /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/.test(String(row.state)) && Number.isFinite(Date.parse(row.state))) return this.when(Date.parse(row.state));
    if (row.attrs.unit_of_measurement && available(row) && Number.isFinite(Number(row.state))) return /gbp|£|eur|€/i.test(row.attrs.unit_of_measurement) ? money(row) : format(row.state,row.attrs.unit_of_measurement);
    return stateLabels[row.state] ? stl(row.state) : this.displayText(row.state) || T('Brak stanu');
  }

  tempUnit() { return this._hass?.config?.unit_system?.temperature || '°C'; }

  /* ---------- moc: historia + wykres ---------- */
  trackPower(row) {
    if (this.powerId !== row.id) { this.powerId = row.id; this.powerLog = []; void this.loadPowerHistory(row.id); }
    const v = Number(row.state);
    if (!Number.isFinite(v)) return;
    const last = this.powerLog.at(-1);
    if (last && last.v === v && Date.now() - last.t < 60000) return;
    this.powerLog.push({t:Date.now(),v});
    if (this.powerLog.length > 120) this.powerLog.shift();
  }

  async loadPowerHistory(id) {
    if (!this._hass?.callWS) return;
    try {
      const res = await this._hass.callWS({type:'history/history_during_period',start_time:new Date(Date.now() - 3 * 3600e3).toISOString(),entity_ids:[id],minimal_response:true,no_attributes:true,significant_changes_only:false});
      const pts = (res?.[id] || []).map(p=>({t:(p.lu ?? p.lc) * 1000,v:Number(p.s)})).filter(p=>Number.isFinite(p.v) && Number.isFinite(p.t));
      if (this.powerId !== id || !pts.length) return;
      const step = Math.ceil(pts.length / 90);
      this.powerLog = [...pts.filter((_,i)=>i % step === 0),...this.powerLog].sort((a,b)=>a.t - b.t).slice(-120);
      this.queue();
    } catch {}
  }

  spark() {
    const log = this.powerLog;
    if (log.length < 3) return '';
    const vs = log.map(p=>p.v), min = Math.min(...vs), span = Math.max(...vs) - min || 1;
    const t0 = log[0].t, tspan = log.at(-1).t - t0 || 1;
    const d = log.map((p,i)=>`${i ? 'L' : 'M'}${((p.t - t0) / tspan * 100).toFixed(2)} ${(38 - (p.v - min) / span * 34).toFixed(2)}`).join('');
    return `<svg class="spark" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--hot)" stop-opacity=".32"/><stop offset="1" stop-color="var(--hot)" stop-opacity="0"/></linearGradient></defs><path d="${d}L100 40L0 40Z" fill="url(#spark-fill)"/><path class="line" d="${d}"/></svg>`;
  }

  // stan licznika energii: wartość w kWh i okres (utility_meter), np. „2,689 kWh · w tym miesiącu”
  meterKwh(r) { const k = ENERGY_UNIT[fold(r?.attrs.unit_of_measurement || '')], v = Number(r?.state); return available(r) && k && Number.isFinite(v) ? v * k : null; }
  meterPeriod(r) {
    const p = r?.attrs.meter_period;
    if (METER_PERIOD[p]) return {key:p,label:T(METER_PERIOD[p])};
    const reset = Date.parse(r?.attrs.last_reset || '');
    if (Number.isFinite(reset)) return {key:`reset:${new Date(reset).toDateString()}`,label:T('od {d}',{d:new Date(reset).toLocaleDateString(loc(),{day:'numeric',month:'short'})})};
    return {key:'',label:''};
  }
  meterText(r) { const v = this.meterKwh(r); return [format(v == null ? null : +v.toFixed(3),'kWh'),this.meterPeriod(r).label].filter(Boolean).join(' · '); }
  // zużycie pod mocą na karcie Energia: czujniki z Ustawień, a bez nich liczniki miesięczne utility_meter jednego źródła
  // (wszystkie taryfy razem). Sumowane tylko kWh z tego samego okresu; grupa i jej składowe, a także licznik bez taryfy
  // obok taryf tego samego źródła nie są liczone dwa razy. Brak odczytu któregoś czujnika = brak sumy (bez zaniżonej liczby).
  usageEnergy({auto = false} = {}) {
    const own = auto ? [] : [...new Set(strList(this.prefs().energy.usage_energy))];
    let ids = own;
    if (!ids.length) {
      const meters = this.getModel().rows.filter(r=>r.domain === 'sensor' && !r.hidden && r.attrs.meter_period === 'monthly' && typeof r.attrs.source === 'string' && fold(r.attrs.unit_of_measurement || '') in ENERGY_UNIT);
      const sources = [...new Set(meters.map(r=>r.attrs.source))];
      const grid = new Set((this.energyPrefs?.energy_sources || []).filter(x=>x.type === 'grid').flatMap(x=>Array.isArray(x.flow_from) ? x.flow_from.map(f=>f?.stat_energy_from) : [x.stat_energy_from]).filter(Boolean));
      const fromGrid = sources.filter(x=>grid.has(x));
      const source = fromGrid.length === 1 ? fromGrid[0] : sources.length === 1 ? sources[0] : null;
      ids = source ? meters.filter(r=>r.attrs.source === source).map(r=>r.id) : [];
    }
    if (auto) return ids.length ? {ids} : null;
    const rows = ids.map(id=>this.row(id)).filter(Boolean);
    if (!rows.length) return null;
    const children = (id,seen = new Set())=>{ if (seen.has(id)) return []; seen.add(id); const m = this.row(id)?.attrs.entity_id; return (Array.isArray(m) ? m : []).flatMap(x=>[x,...children(x,seen)]); };
    const inGroup = new Set(rows.flatMap(r=>children(r.id)));
    const tariffSources = new Set(rows.filter(r=>r.attrs.tariff && r.attrs.source).map(r=>`${r.attrs.source}|${r.attrs.meter_period}`));
    const period = this.meterPeriod(rows[0]).key;
    const used = rows.filter(r=>!inGroup.has(r.id) && !(!r.attrs.tariff && r.attrs.source && tariffSources.has(`${r.attrs.source}|${r.attrs.meter_period}`)) && this.meterPeriod(r).key === period);
    const values = used.map(r=>this.meterKwh(r));
    if (!used.length || values.some(v=>v == null)) return null;
    const kwh = +values.reduce((a,b)=>a + b,0).toFixed(3);
    return {kwh,label:this.meterPeriod(used[0]).label,ids:used.map(r=>r.id),skipped:rows.length - used.length};
  }

  powerRow(rows) {
    const id = this.config?.power_entity || this.config?.energy_page?.power || this.config?.energy?.power;
    return this.row(id) || rows.find(row=>row.attrs.device_class === 'power' && /^(sensor\.)((house|home|mains|grid)_(power|active_power)|power_(house|home|mains|grid))$/.test(row.id) && available(row));
  }

  /* ---------- karty „Teraz” ---------- */
  overview(rows,rooms) {
    const lights = rows.filter(row => this.isLight(row));
    const lightsOn = lights.filter(row=>row.state === 'on');
    const climate = rows.filter(row=>row.domain === 'climate' && available(row) && !row.vehicle);
    const climateRow = this.mainClimate();
    const energy = this.powerRow(rows);
    const priceId = this.config?.price_entity || this.config?.energy_page?.el_rate;
    const price = this.row(priceId) || rows.find(row=>row.domain === 'sensor' && available(row) && /\/\s*[kmg]?wh$/i.test(String(row.attrs.unit_of_measurement || '').trim()) && /agile|tariff|taryfa|octopus.*(rate|price)/.test(row.search));
    const flow = this.energyNow();
    const flowHome = !energy && flow?.home != null ? flow.home : null;
    const power = available(energy) ? format(energy.state,energy.attrs.unit_of_measurement || 'W') : flowHome != null ? fmtW(flowHome) : '';
    const car = (flow?.evs || this.evList().map(ev=>this.evState(ev))).find(e=>e.soc != null);
    const flowNote = [flow?.solar != null && flow.src.solar.length && `${T('PV')} ${fmtW(flow.solar)}`,flow?.soc != null && `${T('magazyn')} ${format(flow.soc)}%`,car && `${T('auto')} ${format(car.soc)}%${car.charging ? ` · ${T('ładuje')}` : ''}`].filter(Boolean).join(' · ');
    const security = this.securityRows(rows);
    const urgent = [...new Set([...security.filter(row=>(criticalClasses.has(row.attrs.device_class) && row.state === 'on') || row.state === 'triggered'),...this.lifeAlarms(rows)])];
    const alarm = security.find(row=>row.domain === 'alarm_control_panel' && available(row));
    const configuredOpenings = listOf(this.securityConfig()?.windows).map(item=>this.row(item.entity));
    const openings = configuredOpenings.length ? configuredOpenings : security.filter(row=>row.domain === 'binary_sensor' && openingClasses.has(row.attrs.device_class));
    const open = openings.filter(row=>openingReading(row) === 'open');
    const weather = rows.find(row=>row.id === this.config?.weather_entity && row.domain === 'weather' && available(row)) || rows.find(row=>row.domain === 'weather' && available(row));
    const heating = climate.some(row=>row.attrs.hvac_action === 'heating');
    const unit = this.tempUnit();
    const temperature = climateRow?.attrs.current_temperature;
    const powerUnit = energy?.attrs.unit_of_measurement || 'W';
    const watts = available(energy) && Number.isFinite(Number(energy.state)) ? Number(energy.state) * (/^kW$/i.test(powerUnit) ? 1000 : 1) : flowHome;
    if (available(energy)) this.trackPower(energy);

    // nastrój kuli: kolor = temperatura w pokojach, tempo = pobór, alarm = czerwień
    const temps = rooms.map(room=>this.roomTemp(room)).filter(Number.isFinite).map(t=>unit === '°F' ? (t - 32) * 5 / 9 : t);
    const avg = temps.length ? temps.reduce((a,b)=>a + b,0) / temps.length : 21;
    const h = this.hour();
    const mood = urgent.length ? 'alert' : (h >= 23 || h < 6) && !lightsOn.length ? 'night' : climateRow?.attrs.hvac_action === 'heating' || (watts ?? 0) > 1500 ? 'active' : 'calm';
    const chips = [];
    if (urgent.length) chips.push(['shield',`${T('Wykryto alarm')}: ${urgent.slice(0,3).map(r=>this.labelFor(r)).join(', ')}${urgent.length > 3 ? ` ${T('i {n} więcej',{n:urgent.length - 3})}` : ''}`]);
    if (lights.some(available)) chips.push(['light',`${lightsOn.length} ${T('wł.')}`]);
    const mainHeats = climateRow?.attrs.hvac_action === 'heating';
    const roomsCall = !mainHeats && climate.some(row=>row !== climateRow && (row.attrs.hvac_action === 'heating' || Number(row.attrs.valve_open_percent) > 0));
    const houseT = this.houseTemp();
    if (houseT.mode === 'thermostat') { if (temperature != null) chips.push(['thermo',`${format(temperature,unit)}${mainHeats ? ` · ${T('grzeje')}` : roomsCall ? ` · ${T('pokoje proszą o ciepło')}` : ''}`]); }
    else if (houseT.value != null) chips.push(['thermo',`${format(houseT.value,unit)} · ${houseT.mode === 'room' ? houseT.room.name : T('średnia')}${mainHeats ? ` · ${T('grzeje')}` : roomsCall ? ` · ${T('pokoje proszą o ciepło')}` : ''}`]);
    if (power) chips.push(['bolt',power]);
    const f1c = this.f1Chip();
    if (f1c) chips.push(['flag',f1c]);
    const fbc = this.footballChip();
    if (fbc) chips.push(['ball',fbc]);
    const calNext = this.tabVisible('calendar') ? (this.calEventsSorted() || []).find(e=>!e.allDay && this.dayDiff(e.k) === 0) : null;
    const people = this.peopleRows();
    if (people.length) chips.push(['person',T('W domu {n}/{m}',{n:people.filter(r=>r.state === 'home').length,m:people.length})]);
    const cs = this.coverSummary();
    const overviewKeys = this.homeCards().filter(c=>c.on).map(c=>c.key);
    if (cs && !overviewKeys.includes('covers')) chips.push(['blinds',cs.text]);
    if (calNext) chips.push(['calendar',`${calNext.t <= Date.now() ? T('Teraz') : this.time(calNext.t)} · ${calNext.summary || ''}`]);
    const binsVisible = this.tabVisible('bins');
    const binNext = binsVisible ? this.binCollections()[0] : null;
    if (binNext && binNext.n <= 1) chips.push(['bin',`${T(binNext.n === 0 ? 'Kosze dziś' : 'Kosze jutro')}: ${andList(binNext.bins.map(b=>b.adj))}`]);
    const weak = this.lowBatteries(rows), deaf = [...new Set([...security.filter(row=>!available(row)),...listOf(this.securityConfig()?.locks).map(i=>this.row(i.entity)).filter(r=>r && !available(r))])];
    const few = list => `${list.slice(0,3).map(r=>this.labelFor(r)).join(', ')}${list.length > 3 ? ` ${T('i {n} więcej',{n:list.length - 3})}` : ''}`;
    if (weak.length) chips.push(['bolt',plN(weak.length,'słaba bateria','słabe baterie','słabych baterii')]);
    if (deaf.length) chips.push(['sensor',T('{n} bez odczytu',{n:deaf.length})]);
    const brief = [lights.some(available) && `${T('Światła')} · ${lightsOn.length} ${T('wł.')}`,mainHeats ? T('Ogrzewanie pracuje') : roomsCall && T('Pokoje proszą o ciepło'),urgent.length && T('Wykryto alarm'),
      weak.length && `${cap(plN(weak.length,'słaba bateria','słabe baterie','słabych baterii'))}: ${few(weak)}`,deaf.length && `${T('Brak odczytu')}: ${few(deaf)}`].filter(Boolean).join(' / ');
    this.snapshot = {
      brief:brief || T('Stan urządzeń i pomieszczeń'), weather:weather ? [this.stateText(weather),(()=>{ const a = this.airSummary(); return a?.level != null ? `${T('jakość powietrza')}: ${T(AQ_LEVELS[a.level]).toLowerCase()}` : ''; })()].filter(Boolean).join(' · ') : '', power, chips, mood,
      hue:mood === 'alert' ? 6 : Math.round(210 + Math.min(1,Math.max(0,(avg - 16) / 6)) * 175) % 360,
      tempo:mood === 'alert' ? 1.6 : watts == null ? 6.5 : Math.round(Math.max(2.2,Math.min(6.5,6.5 - watts / 700)) * 4) / 4,
      caption:T({alert:'Uwaga',night:'Dom odpoczywa',active:'Dom pracuje',calm:'Spokojnie'}[mood]),
    };

    const roomsOn = [...new Set(lightsOn.map(row=>row.roomName).filter(name=>name !== T('Bez pokoju')))];
    const lightsBody = `<span class="value">${lights.some(available) ? `${lightsOn.length} ${T('wł.')}` : '—'}</span><small>${T('{n} w pokojach',{n:plN(lights.length,'światło','światła','świateł')})}</small>
      ${roomsOn.length ? `<div class="tags">${roomsOn.slice(0,4).map(name=>`<span class="tag">${escapeHTML(this.displayText(name))}</span>`).join('')}</div>` : ''}
      ${lightsOn.length ? `<button class="mini" data-act="all-off" ${this.pending.has('all-off') ? 'disabled' : ''}>${icon('power')}${T('Zgaś wszystkie')}</button>` : ''}`;

    const rate = this.energyRate(price), pence = rate?.pence;
    const usage = this.usageEnergy();
    const cheap = this.config?.price_cheap ?? 15, dear = this.config?.price_expensive ?? 25;
    const priceLevel = pence != null && pence < cheap ? ['var(--good)',T('tanio')] : pence != null && pence < dear ? ['var(--warn)',T('średnio')] : ['var(--bad)',T('drogo')];
    const energyBody = `<span class="value">${escapeHTML(power || '—')}</span>${this.spark()}${rate ? `<span class="price"${pence == null ? '' : ` style="color:${priceLevel[0]}"`}>${pence == null ? '' : '<i></i>'}${escapeHTML(rate.text)}${pence == null ? '' : ` · ${priceLevel[1]}`}</span>` : `<small>${escapeHTML(energy ? this.labelFor(energy) : flowHome != null ? T('Pobór domu') : T('Brak czujnika mocy'))}</small>`}${usage ? `<small class="usage">${escapeHTML([format(usage.kwh,'kWh'),usage.label].filter(Boolean).join(' · '))}</small>` : ''}${flowNote ? `<small>${escapeHTML(flowNote)}</small>` : ''}`;

    const missing = security.filter(row=>!available(row));
    const configuredEntrances = listOf(this.securityConfig()?.locks);
    const entranceRows = configuredEntrances.map(item=>this.row(item.entity));
    const entrances = entranceRows.filter(Boolean);
    const entrancesMissing = entranceRows.some(row=>['unknown','unavailable'].includes(entranceReading(row)));
    missing.push(...entrances.filter(r=>['unknown','unavailable'].includes(entranceReading(r)) && !missing.includes(r)));
    const openingsMissing = openings.filter(row=>['unknown','unavailable'].includes(openingReading(row))).length;
    const nameOf = row => this.labelFor(row);
    const securityNote = urgent.length ? urgent.map(nameOf).join(', ') : open.length ? `${T('Otwarte')}: ${open.map(nameOf).join(', ')}`
      : !openings.length ? plN(security.length,'czujnik','czujniki','czujników') : T(openingsMissing ? 'Brak odczytu okien' : 'Okna zamknięte');
    const missingNote = missing.length ? `<small class="warn">${T('Brak odczytu')}: ${escapeHTML(missing.slice(0,3).map(nameOf).join(', '))}${missing.length > 3 ? ` ${T('i {n} więcej',{n:missing.length - 3})}` : ''}</small>` : '';
    const guard = this.row(this.securityConfig()?.guard);
    const guardName = guard && available(guard) ? this.displayText(this.securityConfig()?.guard_options?.[guard.state]?.name || guard.state) : '';
    const unlocked = entrances.filter(r=>r.domain === 'lock' ? ['unlocked','open','jammed'].includes(r.state) : ['open','opening'].includes(r.state));
    const lockedAll = entranceRows.length > 0 && entranceRows.every(row=>entranceReading(row) === 'closed');
    const securityValue = urgent.length ? 'Alarm!' : entrancesMissing ? T('Niepełne dane') : guardName || ((!alarm || alarm.state === 'disarmed') && lockedAll ? T('Zaryglowane') : alarm ? (alarmShort[alarm.state] ? T(alarmShort[alarm.state]) : this.stateText(alarm)) : security.length ? T('Ochrona') : '—');
    const lockNote = !unlocked.length || urgent.length ? '' : [[unlocked.filter(r=>r.domain === 'lock'),'Odryglowane'],[unlocked.filter(r=>r.domain !== 'lock'),'Otwarte']]
      .filter(([list])=>list.length).map(([list,label])=>`<small class="warn">${T(label)}: ${escapeHTML(list.map(nameOf).join(', '))}</small>`).join('');
    const alarmNote = alarm && lockedAll && alarm.state === 'disarmed' && !urgent.length && !guardName ? `<small>${escapeHTML(`${T('Alarm')}: ${T(alarmShort.disarmed).toLowerCase()}`)}</small>` : '';
    const securityBody = `<span class="value">${escapeHTML(securityValue)}</span><small>${escapeHTML(securityNote)}</small>${alarmNote}${lockNote}${missingNote}`;

    const shadesOpen = cs ? cs.list.filter(r=>r.state !== 'closed').length : 0;
    const coversBody = cs ? `<span class="value">${escapeHTML(cs.text.split(' · ').slice(1).join(' · ') || '—')}</span><small>${escapeHTML(T('{x} z {n}',{x:plN(shadesOpen,'otwarta','otwarte','otwartych'),n:cs.list.length}))}</small>
      <div class="device-actions"><button class="mini" data-act="covers" data-cmd="open_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▲ ${T('Otwórz')}</button><button class="mini" data-act="covers" data-cmd="close_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▼ ${T('Zamknij')}</button></div>` : '';
    const cards = {
      lights:this.card('lights',lightsOn.length > 0,lightsBody,drawing('light'),true),
      climate:this.card('climate',heating,houseT.mode === 'thermostat' ? this.climateBody(climateRow) : this.houseTempBody(houseT),'',true),
      energy:this.card('energy',available(energy) || flowHome != null,energyBody,'',true),
      security:this.card('security',urgent.length > 0 || open.length > 0 || missing.length > 0 || openingsMissing > 0 || entrancesMissing || unlocked.length > 0,securityBody,drawing('shield'),true),
      covers:cs ? this.card('covers',shadesOpen > 0,coversBody,drawing('blinds'),true) : '',
      bins:binsVisible && overviewKeys.includes('bins') ? this.binHomeCard(binNext) : '',
      football:overviewKeys.includes('football') && this.tabVisible('football') ? this.footballHomeCard() : '',
    };
    const list = overviewKeys.map(k=>cards[k]).filter(Boolean);
    this.overviewCount = list.length;
    return list.join('');
  }

  displayText(text) {
    const aliases = this.config?.labels?.[this.lang];
    return typeof text === 'string' && aliases && Object.hasOwn(aliases,text) && typeof aliases[text] === 'string'
      ? aliases[text] : text;
  }

  // nazwa z konfiguracji, potem indywidualna nazwa encji i nazwa zastępcza
  labelFor(row) {
    if (!row) return '';
    if (!this.nameMap) {
      this.nameMap = new Map();
      const put = list => listOf(list).forEach(item=>{ if (item.name && !this.nameMap.has(item.entity)) this.nameMap.set(item.entity,item.name); });
      for (const room of this.getModel().roomsCfg) for (const key of ['lights','climate','media','sensors','cameras','covers']) put(room[key]);
      const sec = this.securityConfig() || {};
      for (const key of ['windows','motion','leaks','co','batteries','locks']) put(sec[key]);
      put(this.config?.climate);
    }
    return this.displayText(row.alias || this.nameMap.get(row.id) || row.entityName || row.name);
  }

  card(group,active,body,artwork,clickable) {
    const {glyph} = groups[group], label = T(groups[group].label);
    return `<article class="tile card${active ? ' active' : ''}"${clickable ? ` data-card="${group}"` : ''}><span class="label">${icon(glyph)}${label}</span><button class="arrow" data-group="${group}" aria-label="${T('Pokaż')}: ${label}">${icon('arrow')}</button><div class="card-body">${body}</div>${artwork}</article>`;
  }

  climateBody(row) {
    if (!row) return `<span class="value">—</span><small>${T('Brak termostatu')}</small>`;
    const a = row.attrs, unit = this.tempUnit();
    const pending = this.targets.get(row.id);
    if (pending && (pending.value === a.temperature || Date.now() - pending.at > 8000)) this.targets.delete(row.id);
    const target = this.targets.get(row.id)?.value ?? a.temperature;
    const current = Number(a.current_temperature);
    const min = unit === '°F' ? 59 : 15, max = unit === '°F' ? 82 : 28;
    const f = v => Math.min(1,Math.max(0,(v - min) / (max - min)));
    const len = 2 * Math.PI * 48 * .75;
    // wyłączone tylko przy stanie „off”; bez jednej nastawy (sam nawiew, osuszanie, zakres od–do w auto) urządzenie dalej pracuje
    const off = row.state === 'off', noTarget = !off && target == null || this.readOnly(row.id);
    const range = noTarget && a.target_temp_low != null && a.target_temp_high != null ? `${format(a.target_temp_low,'°')}–${format(a.target_temp_high,'°')}` : '';
    const midText = off ? T('wyłączone') : noTarget ? (range ? `${T('cel')} ${range}` : stl(row.state)) : `${T('cel')} ${format(target,'°')}`;
    const action = stateLabels[a.hvac_action] ? stl(a.hvac_action) : stl(row.state);
    const id = escapeHTML(row.id);
    return `<div class="climate-row">
      <button class="round" data-act="temp" data-step="-1" data-id="${id}" aria-label="${T('Obniż temperaturę')}" ${off || noTarget ? 'disabled' : ''}>−</button>
      <div class="dial"><svg viewBox="0 0 118 100" fill="none" stroke-linecap="round" aria-hidden="true">
        <defs><linearGradient id="dial-heat" x1="0" x2="1" gradientTransform="rotate(-135 .5 .5)"><stop offset="0" stop-color="#7aa7e0"/><stop offset=".55" stop-color="#e9a56b"/><stop offset="1" stop-color="#e9643f"/></linearGradient></defs>
        <circle cx="59" cy="59" r="48" class="trk" stroke-width="8" stroke-dasharray="${len.toFixed(1)} 999" transform="rotate(135 59 59)"/>
        <circle cx="59" cy="59" r="48" class="val" stroke="url(#dial-heat)" stroke-width="8" stroke-dasharray="${len.toFixed(1)} 999" stroke-dashoffset="${(len * (1 - f(current))).toFixed(1)}" transform="rotate(135 59 59)"/>
        ${off || noTarget ? '' : `<circle cx="107" cy="59" r="6" class="knob" style="transform:rotate(${(135 + f(target) * 270).toFixed(1)}deg)"/>`}
      </svg><div class="mid"><b>${format(current,'°')}</b><span>${escapeHTML(midText)}</span></div></div>
      <button class="round" data-act="temp" data-step="1" data-id="${id}" aria-label="${T('Podwyższ temperaturę')}" ${off || noTarget ? 'disabled' : ''}>+</button>
    </div><small>${escapeHTML(this.labelFor(row))} · ${escapeHTML(action)}</small>`;
  }

  // tryby zwykłego termostatu (nie klimatyzacji): przyciski z `hvac_modes`, np. Wył. / Grzanie / Auto
  hvacModes(row) {
    const modes = Array.isArray(row?.attrs.hvac_modes) ? [...new Set(row.attrs.hvac_modes.filter(m=>typeof m === 'string' && /^[a-z0-9_]{1,24}$/.test(m)))].slice(0,6) : [];
    if (!available(row) || modes.length < 2 || this.readOnly(row.id)) return '';
    const id = escapeHTML(row.id), busy = this.pending.has(`${row.id}:set_hvac_mode`);
    return `<div class="modes hvac-modes">${modes.map(m=>`<button class="preset" data-act="hvac" data-val="${escapeHTML(m)}" data-id="${id}" aria-pressed="${row.state === m}" ${busy || row.state === m ? 'disabled' : ''}>${icon(m === 'off' ? 'power' : acModeGlyph[m] || 'thermo')}${escapeHTML(stateLabels[m] ? stl(m) : cap(m.replace(/_/g,' ')))}</button>`).join('')}</div>`;
  }
  presets(rows) {
    const quick = strList(this.uiPrefs().quick);
    const configured = quick.length ? quick.map(entity=>({entity})) : Array.isArray(this.config?.scenes) ? this.config.scenes.map(item=>typeof item === 'string' ? {entity:item} : item) : rows.filter(row=>row.domain === 'scene').slice(0,6).map(row=>({entity:row.id}));
    const list = configured.map(item=>{
      const row = this.row(item.entity);
      if (!row) return null;
      const name = item.name || this.labelFor(row);
      return {id:row.id,name,glyph:item.icon || this.uiPrefs().quick_icons?.[row.id] || (['scene','script'].includes(row.domain) ? presetIcon(name) : QUICK_GLYPH[row.domain]) || presetIcon(name),at:row.domain === 'scene' ? Date.parse(row.state) || 0 : 0,on:['on','playing'].includes(row.state)};
    }).filter(Boolean);
    const recent = list.filter(item=>Date.now() - item.at < 4 * 3600e3).sort((a,b)=>b.at - a.at)[0];
    const active = this.lastPreset && Date.now() - this.lastPreset.at < 5000 ? this.lastPreset.id : recent?.id;
    return list.map(item=>`<button class="preset" data-act="scene" data-id="${escapeHTML(item.id)}" aria-pressed="${item.id === active || item.on}">${icon(item.glyph)}${escapeHTML(this.displayText(item.name))}</button>`).join('');
  }

  // temperatura zadana włączonego termostatu pokoju (zwykły termostat przed klimatyzacją); null, gdy nie ma jednej wartości
  roomTarget(room) {
    const row = this.ringClimates(room)[0];
    if (!row) return null;
    const v = this.targets.get(row.id)?.value ?? row.attrs.temperature;
    return Number.isFinite(Number(v)) ? Number(v) : null;
  }
  roomStatus(room) {
    const lights = this.roomLights(room);
    const on = lights.filter(row=>row.state === 'on').length;
    const temp = this.roomTemp(room);
    const status = [];
    if (lights.length) status.push(on ? plN(on,'światło','światła','świateł') : T('Zgaszone'));
    if (temp != null) status.push(format(temp,this.tempUnit()));
    if (!status.length && room.cfg?.devices?.length) {
      const device = room.cfg.devices.find(d=>this.row(d.status)) || room.cfg.devices[0];
      const st = this.row(device.status);
      const name = this.displayText(device.name || T('Urządzenie'));
      status.push(st ? `${name}: ${this.stateText(st)}` : name);
    }
    // pokój ma urządzenia, ale chwilowo nic nie odpowiada (np. bramka po aktualizacji): „brak odczytu”, a nie „brak urządzeń”
    const silent = room.cfg && (room.cfg.temperature || room.cfg.humidity || listOf(room.cfg.lights).length || listOf(room.cfg.covers).length || listOf(room.cfg.climate).length);
    return {lights,on,text:status.join(' · ') || (room.cfg ? T(silent ? 'Brak odczytu' : 'Brak urządzeń') : plN(room.rows.length,'encja','encje','encji'))};
  }

  // piętra: z obszarów HA (Ustawienia → Obszary → piętra) albo `floor:` w konfiguracji pokoju
  floorGroups(rooms) {
    const named = rooms.filter(r=>r.id !== '__unassigned');
    const groups = new Map();
    for (const room of named) { const f = room.cfg?.floor ? String(room.cfg.floor) : ''; if (!groups.has(f)) groups.set(f,[]); groups.get(f).push(room); }
    if (groups.size < 2) return `<div class="rooms">${this.roomTiles(rooms)}</div>`;
    const levels = Object.fromEntries(Object.values(this._hass?.floors || {}).map(f=>[f.name,Number(f.level ?? 0)]));
    const order = [...groups.keys()].sort((a,b)=>(a === '') - (b === '') || (levels[a] ?? 99) - (levels[b] ?? 99));
    return order.map(f=>{
      const list = groups.get(f), lights = list.flatMap(r=>this.roomLights(r)), on = lights.filter(r=>r.state === 'on').length;
      const temps = list.map(r=>this.roomTemp(r)).filter(Number.isFinite);
      const sum = [lights.length && (on ? T('{n} wł.',{n:on}) : T('Zgaszone')),temps.length && (Math.min(...temps) === Math.max(...temps) ? format(temps[0],this.tempUnit()) : `${format(Math.min(...temps))}–${format(Math.max(...temps),this.tempUnit())}`)].filter(Boolean).join(' · ');
      return this.block(f ? this.displayText(f) : T('Pozostałe'),'home',`<div class="rooms">${this.roomTiles(list)}</div>`,sum ? `<span class="floor-sum">${escapeHTML(sum)}</span>` : '');
    }).join('');
  }

  roomTiles(rooms) {
    if (!rooms.length) return `<p class="empty">${T('Brak pomieszczeń. Dodaj listę „rooms” w konfiguracji karty.')}</p>`;
    return rooms.map(room=>{
      const {lights,on,text} = this.roomStatus(room);
      const note = this.displayText(room.cfg?.subtitle || '');
      const glyph = roomIcon(room.name);
      const ig = this.igniteAt?.id === room.id && on > 0 ? this.igniteAt : null;
      if (ig) this.igniteAt = null;
      const kinds = this.roomMenu() ? ROOM_RINGS.filter(kind=>this.ringOptions(kind,room).length) : [];
      const cls = `tile room${on ? ' active' : ''}${ig ? ' ignite' : ''}${kinds.length ? ' has-ring' : ''}`;
      const style = ig ? ` style="--cx:${ig.x}px;--cy:${ig.y}px"` : '';
      const id = escapeHTML(room.id), name = escapeHTML(this.displayText(room.name));
      const target = this.roomTarget(room);
      const inner = `<span class="label">${icon(glyph)}${name}</span><span><span class="value">${escapeHTML(text)}${target != null ? `<small class="room-target"><span class="sep"> · </span>${escapeHTML(T('cel'))} ${escapeHTML(format(target,'°'))}</small>` : ''}</span>${note ? `<span class="note">${escapeHTML(note)}</span>` : ''}</span>${drawing(roomTileArt(room.name,glyph),true)}`;
      // przy żarówce (przytrzymanie = menu świateł) pasek nie powtarza przycisku świateł
      const stripKinds = lights.length ? kinds.filter(k=>k !== 'light') : kinds;
      const strip = stripKinds.length ? `<div class="ring-strip">${stripKinds.map(kind=>`<button data-act="ring" data-ring="${kind}" data-id="${id}" data-on="${this.ringOn(kind,room)}" aria-haspopup="dialog" aria-label="${T('Szybkie menu')} · ${T(RING[kind].label)}: ${name}">${icon(RING[kind].glyph)}</button>`).join('')}</div>` : '';
      if (!lights.length && strip) return `<article class="${cls}"><button class="room-hit" data-room="${id}" aria-label="${T('Otwórz')}: ${name}"></button>${inner}${strip}</article>`;
      if (!lights.length) return `<button class="${cls}" data-room="${id}">${inner}<span class="arrow">${icon('arrow')}</span></button>`;
      return `<article class="${cls}"${style}><button class="room-hit" data-room="${id}" aria-label="${T('Otwórz')}: ${name}"></button>${inner}${strip}<button class="bulb" data-act="room" data-id="${id}" ${kinds.includes('light') ? 'data-ring="light" ' : ''}aria-pressed="${on > 0}" aria-label="${T(on ? 'Zgaś światła' : 'Zapal światła')}: ${name}" ${this.pending.has(`room:${room.id}`) ? 'disabled' : ''}>${icon('light')}</button></article>`;
    }).join('');
  }

  roomSignals(rooms) {
    const shown = rooms.slice(0,18);
    return shown.map((room,index)=>{
      const angle = (index / shown.length - .25) * Math.PI * 2;
      const active = this.roomLights(room).some(row=>row.state === 'on');
      return `<circle class="room-signal${active ? ' active' : ''}" cx="${(180 + 153 * Math.cos(angle)).toFixed(1)}" cy="${(180 + 153 * Math.sin(angle)).toFixed(1)}" r="${active ? 4 : 2.8}"/>`;
    }).join('');
  }

  // czy zakładka ma dane w HA (bez tego jest ukryta zawsze)
  tabAvailable(key) {
    switch (key) {
      case 'heating': return Boolean(this.heatCfg());
      case 'covers': return this.shadeRows().length > 0;
      case 'media': return this.mediaRows().some(m=>!m.hidden);
      case 'weather': return Boolean(this.weatherRow());
      case 'calendar': return this.calIds().length > 0;
      case 'bins': return Boolean(this.binSource());
      case 'f1': return Boolean(this.row(this.f1E().next));
      case 'football': return this.footballTeams().length > 0;
      case 'security': return Boolean(this.securityConfig());
      case 'persons': return this.personCards().length > 0;
      case 'energy': return Boolean(this.config?.energy_page || this.config?.energy || this.config?.power_entity || this.energySources() || this.evList().length || this.energyExtras().gas.length || this.energyExtras().devices.length);
      default: return true;
    }
  }
  // ukryte zakładki: `hidden_tabs` z konfiguracji to ustawienie domyślne, a przełączniki w Ustawieniach
  // zapisują wybór tego urządzenia w localStorage (jak motyw) — karta nigdy nie zapisuje konfiguracji pulpitu
  tabPrefs() { try { return JSON.parse(localStorage.getItem('aura-domu:tabs') || '{}') || {}; } catch { return {}; } }
  // kolejność zakładek: wybór tego ekranu, potem `tab_order` z konfiguracji; Dom zawsze pierwszy, Ustawienia ostatnie
  tabOrder() {
    const known = Object.keys(tabNames), list = v => Array.isArray(v) ? v.filter(k=>typeof k === 'string' && known.includes(k)) : [];
    let v = null;
    try { v = JSON.parse(localStorage.getItem('aura-domu:taborder') || 'null'); } catch {}
    return [...new Set([...list(v),...list(this.config?.tab_order),...known])];
  }
  moveTab(act,key) {
    const list = this.tabOrder(), i = list.indexOf(key), j = act === 'tab-up' ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= list.length) return;
    [list[i],list[j]] = [list[j],list[i]];
    try { localStorage.setItem('aura-domu:taborder',JSON.stringify(list)); } catch {}
    this.queue();
  }
  hiddenTabs() {
    const base = Array.isArray(this.config?.hidden_tabs) ? this.config.hidden_tabs : [], prefs = this.tabPrefs();
    return Object.keys(tabNames).filter(key=>typeof prefs[key] === 'boolean' ? prefs[key] : base.includes(key));
  }
  toggleTab(key) {
    const prefs = this.tabPrefs();
    prefs[key] = !this.hiddenTabs().includes(key);
    try { localStorage.setItem('aura-domu:tabs',JSON.stringify(prefs)); } catch {}
    this.queue();
  }
  tabVisible(key) { return this.tabAvailable(key) && !this.hiddenTabs().includes(key); }

  render() {
    setLang(this.lang || 'pl');
    this.nameMap = null;
    const {rows,rooms} = this.getModel();
    const tabKey = this.ui.page === 'room' ? 'rooms' : this.ui.page;
    if (tabNames[tabKey] && !this.tabVisible(tabKey)) {
      this.stopSectionEnter();
      Object.assign(this.ui,{page:'home',area:''});
    }
    const {page} = this.ui;
    if (page !== 'room') this.editMode = false;
    this.root.toggleAttribute('data-edit',Boolean(this.editMode));
    this.theme = this.themeMode === 'auto' ? (this.darkQuery.matches ? 'dark' : 'light') : this.themeMode;
    this.root.dataset.theme = this.theme;
    this.root.dataset.nav = this.navMode();
    this.applyScreen();
    this.$('#brand').textContent = this.displayText(this.config?.title || 'Aura domu');
    const online = Boolean(this._hass && this._hass.connected !== false);
    this.$('#connection').toggleAttribute('data-offline',!online);
    this.setHTML('#connection',`<span class="led"></span>${T(this.config?.demo ? 'Dane demonstracyjne' : online ? 'Połączono z HA' : 'Brak połączenia')}`);
    this.setHTML('.theme',icon(this.theme === 'dark' ? 'sun' : 'moon'));
    this.$('.theme').setAttribute('aria-label',T(this.theme === 'dark' ? 'Włącz jasny motyw' : 'Włącz ciemny motyw'));
    this.renderRing();
    const tab = page === 'room' ? 'rooms' : page;
    this.shadowRoot.querySelectorAll('.nav [data-go], .settings-shortcut').forEach(button=>button.dataset.go === tab ? button.setAttribute('aria-current','page') : button.removeAttribute('aria-current'));
    for (const section of ['home','rooms','room','climate','heating','covers','media','weather','calendar','energy','security','persons','bins','f1','football','settings']) this.$(`#${section}`).hidden = section !== page;
    for (const key of Object.keys(tabNames)) this.$(`.nav [data-go=${key}]`).hidden = !this.tabVisible(key);
    {
      const navEl = this.$('.nav'), bottom = this.navMode() === 'bottom', order = this.tabOrder();
      // przyciski menu w wybranej kolejności (przestawiamy tylko po zmianie, żeby nie ruszać fokusu przy każdym odświeżeniu)
      if (this.navOrder !== order.join()) {
        this.navOrder = order.join();
        const end = navEl.querySelector('[data-go=settings]');
        for (const key of order) { const b = navEl.querySelector(`[data-go=${key}]`); if (b && end) navEl.insertBefore(b,end); }
        this.revealedTab = null;
      }
      const visible = ['home',...order.filter(k=>this.tabVisible(k)),'settings'];
      const want = [...new Set(Array.isArray(this.config?.nav_bottom) ? this.config.nav_bottom : ['home','rooms','climate','security'])].filter(k=>visible.includes(k));
      const main = [...want,...visible.filter(k=>!want.includes(k))].slice(0,4);
      navEl.querySelectorAll('[data-go]').forEach(b=>{ b.dataset.slot = main.includes(b.dataset.go) ? 'main' : 'more'; });
      if (!bottom) this.navOpen = false;
      navEl.classList.toggle('open',bottom && Boolean(this.navOpen));
      this.$('.nav-scrim').hidden = !(bottom && this.navOpen);
      const more = navEl.querySelector('.nav-more');
      const inMore = bottom && !main.includes(tab);
      more.toggleAttribute('aria-current',inMore && !this.navOpen);
      if (inMore && !this.navOpen) more.setAttribute('aria-current','page');
      more.setAttribute('aria-expanded',String(Boolean(this.navOpen)));
      more.querySelector('.nav-txt').textContent = this.navOpen ? T('Zwiń') : inMore ? T({...tabNames,home:'Dom',settings:'Ustawienia'}[tab] || 'Więcej') : T('Więcej');
    }
    const activeTab = this.$(`.nav [data-go=${tab}]`);
    if (activeTab !== this.revealedTab) {
      this.revealedTab = activeTab;
      this.revealTab();
    }
    if (this.enterSection && !this.playEnter) return;
    const named = rooms.filter(room=>room.id !== '__unassigned');
    if (page === 'home') {
      this.setHTML('.overview',this.overview(rows,named));
      this.$('.overview').dataset.n = String(this.overviewCount || 4);
      this.$('.overview').parentElement.hidden = !this.overviewCount;
      const presets = this.presets(rows);
      this.$('#presets').hidden = !presets;
      this.setHTML('#presets',presets);
      // pokoje na Domu: wybór i kolejność z Ustawień (zakładka Pokoje dalej pokazuje wszystkie)
      const pick = strList(this.uiPrefs().home_rooms), pool = named.length ? named : rooms;
      const homeRooms = pick.length ? pick.map(id=>pool.find(r=>String(r.id) === id)).filter(Boolean) : pool;
      this.setHTML('#home-rooms',this.roomTiles(homeRooms.length ? homeRooms : pool));
      this.setHTML('#room-signals',this.roomSignals(named));
      this.$('#activity').hidden = this.events.length === 0;
      this.setHTML('.activity',this.events.slice(0,6).map((event,i)=>`<button data-index="${i}"><span class="led"></span><span class="entry">${escapeHTML(event.title)}</span><time>${escapeHTML(this.time(event.at))}</time></button>`).join(''));
      this.renderStage();
      this.fitHome();
    } else {
      // poza ekranem Dom wystarczy dopisać pomiar mocy do historii wykresu (karty Dom liczą się po powrocie)
      const energy = this.powerRow(rows);
      if (available(energy)) this.trackPower(energy);
    }
    if (page === 'rooms') {
      const lights = rows.filter(row=>this.isLight(row));
      const lightsOn = lights.filter(row=>row.state === 'on').length;
      const knownOff = lights.length && lights.every(row=>row.state === 'off');
      this.renderPageScene('rooms','Światła',
        lightsOn ? T('{n} wł. świateł',{n:lightsOn}) : T(knownOff ? 'Wszystkie światła zgaszone' : 'Brak odczytu'),'',[
          ['rooms',plN(named.length,'pomieszczenie','pomieszczenia','pomieszczeń')]
        ],lightsOn > 0);
      const cs = this.coverSummary();
      this.setHTML('#rooms-head',cs && false ? `<div class="rooms-head"><span class="state-chip">${icon('blinds')}${escapeHTML(cs.text)}</span><button class="mini" data-act="covers" data-cmd="open_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▲ ${T('Otwórz wszystkie')}</button><button class="mini" data-act="covers" data-cmd="close_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▼ ${T('Zamknij wszystkie')}</button></div>` : '');
      this.setHTML('#all-rooms',this.floorGroups(rooms));
    }
    if (page === 'room') this.renderRoom(rooms);
    if (page === 'settings') this.renderSettings(named,rows);
    if (page === 'covers') this.renderCovers();
    if (page === 'heating') { if (this.heatCfg()) this.renderHeating(); else this.navigate('climate'); }
    if (page === 'climate') this.renderClimate(named);
    if (page === 'energy') this.renderEnergy(rows);
    if (page === 'media') this.renderMedia();
    if (page === 'security') this.renderSecurity();
    // obraz na żywo tylko na otwartej zakładce Ochrona
    else if (this.signatures['#security-cams']?.includes('camera_proxy_stream')) this.setHTML('#security-cams','');
    if (page === 'weather') this.renderWeather();
    if (page === 'calendar') this.renderCalendar();
    if (page === 'bins') this.renderBins();
    if (page === 'persons') this.renderPersons();
    if (page === 'f1') this.renderF1();
    if (page === 'football') this.renderFootball();
    if (this.editing) this.renderEditor();
    this.shadowRoot.querySelectorAll('[data-act="covers"]').forEach(b=>b.classList.toggle('arm',this.lockArm === `covers:${b.dataset.cmd}`));
    if (this.playEnter) { this.playEnter = false; this.playSectionEnter(page); }
    if (this.idle) this.shadowRoot.querySelectorAll('svg').forEach(svg=>{ try { svg.pauseAnimations?.(); } catch {} });
  }

  // czy w poziomym pasku coś jest schowane z lewej / prawej (strzałki na komputerze)
  navEdges() {
    const nav = this.$('.nav'), top = this.$('.top');
    if (!nav || !top) return;
    const row = getComputedStyle(nav).flexDirection !== 'column', max = nav.scrollWidth - nav.clientWidth;
    top.toggleAttribute('data-scroll-left',row && max > 2 && nav.scrollLeft > 2);
    top.toggleAttribute('data-scroll-right',row && max > 2 && nav.scrollLeft < max - 2);
    // pojawienie się strzałki zwęża pasek: aktywna zakładka mogła wyjść poza krawędź, więc jeszcze raz ją pokazujemy
  }
  // aktywna zakładka zawsze widoczna w przewijanym pasku (także po obróceniu ekranu)
  revealTab(again = false) {
    requestAnimationFrame(()=>this.navEdges());
    // strzałka pojawia się po przewinięciu i zwęża pasek: po chwili sprawdzamy jeszcze raz, czy zakładka jest cała widoczna
    if (!again) { clearTimeout(this.revealTimer); this.revealTimer = setTimeout(()=>this.revealTab(true),550); }
    const nav = this.$('.nav'), cur = nav?.querySelector('[aria-current=page]');
    this.navWidth = nav?.clientWidth;
    if (cur && getComputedStyle(nav).flexDirection === 'column') {
      // pionowy pasek: przewijamy tylko wtedy, gdy aktywnej zakładki w ogóle nie widać, i tylko tyle, ile trzeba
      // (centrowanie przy każdym wejściu powodowało skakanie ikon góra–dół)
      if (nav.scrollHeight <= nav.clientHeight) return;
      const t = nav.getBoundingClientRect(), b = cur.getBoundingClientRect();
      if (b.bottom <= t.top + 4) nav.scrollTop -= t.top - b.top + 12;
      else if (b.top >= t.bottom - 4) nav.scrollTop += b.bottom - t.bottom + 12;
      return;
    }
    if (!cur || nav.scrollWidth <= nav.clientWidth) return;
    const track = nav.getBoundingClientRect(), button = cur.getBoundingClientRect();
    // margines na zanikającą krawędź paska: zakładka ma być cała widoczna, nie ucięta
    if (button.left < track.left + 14 || button.right > track.right - 14) {
      nav.scrollLeft += (button.left + button.right - track.left - track.right) / 2;
    }
  }

  // format godzin: wybór na tym urządzeniu, a domyślnie profil użytkownika HA (12 h, 24 h, jak w języku / systemie)
  clockMode() { let v = null; try { v = localStorage.getItem('aura-domu:clock'); } catch {} return ['12','24'].includes(v) ? v : 'auto'; }
  hour12() {
    const m = this.clockMode(), ha = String(this._hass?.locale?.time_format || '');
    if (m !== 'auto') return m === '12';
    if (ha === '12' || ha === '24') return ha === '12';
    if (ha === 'system') { try { return new Intl.DateTimeFormat(undefined,{hour:'numeric'}).resolvedOptions().hour12; } catch {} }
    return undefined;
  }
  // dzisiaj: sama godzina; inny dzień: data i godzina
  when(at) { return this.dayKey(at) === this.dayKey(Date.now()) ? this.time(at) : `${new Intl.DateTimeFormat(loc(),{day:'numeric',month:'short',timeZone:this._hass?.config?.time_zone}).format(at)} · ${this.time(at)}`; }
  time(at) { return new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',hour12:this.hour12(),timeZone:this._hass?.config?.time_zone}).format(at); }

  renderStage() {
    const evt = this.ui.event;
    const stage = this.$('.stage');
    const awake = Boolean(evt);
    const s = this.snapshot;
    stage.dataset.awake = awake;
    stage.dataset.kind = evt?.kind || (awake ? 'status' : 'idle');
    stage.dataset.mood = s.mood;
    stage.style.setProperty('--orb-hue',s.hue);
    stage.style.setProperty('--orb-tempo',`${s.tempo}s`);
    this.$('.orb').setAttribute('aria-pressed',String(awake));
    this.$('.orb').setAttribute('aria-label',T(awake ? 'Zamknij podgląd zdarzenia' : 'Pokaż zdarzenie lub stan domu'));
    this.$('.orb-caption').textContent = s.caption;
    this.$('.stage-copy').classList.toggle('is-event',awake);
    this.$('.stage-foot [data-act=close-event]').hidden = !awake;
    this.$('[data-act=power]').hidden = awake || !s.power;
    this.$('.headline').textContent = evt?.livePower ? s.power || T('Brak odczytu') : evt?.title || this.greeting();
    const status = evt?.text || (this._hass?.connected === false ? T('Brak połączenia z Home Assistantem') : '');
    const chips = s.chips.map(([glyph,text])=>`<span class="state-chip">${icon(glyph)}${escapeHTML(text)}</span>`).join('');
    const media = status ? '' : this.mediaChips();
    this.setHTML('#summary',status ? escapeHTML(status) : chips + media || escapeHTML(s.brief));
    this.setHTML('#stage-weather',s.weather ? `${icon('weather')}${escapeHTML(s.weather)}` : '');
    if (evt) this.$('.date').textContent = evt.at ? `${T('Zdarzenie')} · ${this.time(evt.at)}` : T(evt.kind === 'energy' ? 'Energia · na żywo' : 'Stan domu');
    const progress = this.$('.signal-progress');
    progress.hidden = !awake;
    if (evt !== this.visibleEvent) {
      progress.classList.remove('run');
      if (evt) { void progress.offsetWidth; progress.classList.add('run'); }
      this.visibleEvent = evt;
    }
    this.tick();
  }

  /* ---------- wspólne klocki ---------- */
  pageHeroSize(key) {
    let saved = this.pageHeroSizes?.[key];
    if (saved == null) try { saved = localStorage.getItem(`aura-domu:hero-size:${key}`); } catch {}
    // Osoby: `persons_header: none` chowa obrazek domyślnie (wybór z koła zębatego na ekranie dalej wygrywa)
    return Object.hasOwn(heroSizes,saved) ? saved : key === 'persons' && this.config?.persons_header === 'none' ? 'hidden' : 'large';
  }

  setPageHeroSize(key,size) {
    if (!resizableHeroTabs.includes(key) || !Object.hasOwn(heroSizes,size)) return;
    (this.pageHeroSizes ??= {})[key] = size;
    try { localStorage.setItem(`aura-domu:hero-size:${key}`,size); } catch {}
    this.applyPageHeroSize(key);
  }

  applyPageHeroSize(key) {
    const section = this.root?.querySelector(`#${key}`);
    if (!section) return;
    const size = this.pageHeroSize(key);
    section.dataset.heroSize = size;
    section.querySelectorAll('[data-act="page-hero-size"]').forEach(button => {
      button.setAttribute('aria-pressed',String(button.dataset.mode === size));
    });
  }

  pageHeroHeading(key,title) {
    const selected = this.pageHeroSize(key);
    const modes = Object.entries(heroSizes).map(([size,[label,glyph]])=>`<button class="preset" data-act="page-hero-size" data-mode="${size}" aria-pressed="${size === selected}">${icon(glyph)}${T(label)}</button>`).join('');
    return `<div class="page-hero-head"><h1 class="page-title">${T(title)}</h1>
      <details class="page-hero-tools"><summary class="mini" aria-label="${escapeHTML(T('Dostosuj'))}">${icon('settings')}</summary>
      <div class="modes page-hero-options" role="group" aria-label="${escapeHTML(T('Obrazek na górze'))}">${modes}</div></details></div>`;
  }

  renderPageScene(key, label, value, note = '', chips = [], active = false) {
    const tags = chips.filter(([,text])=>text).map(([glyph,text,cls])=>`<span class="state-chip${cls ? ` ${cls}` : ''}">${icon(glyph)}${escapeHTML(text)}</span>`).join('');
    this.setHTML(`#${key}-scene-copy`,`<span class="date" data-active="${active}">${escapeHTML(T(label))}</span>
      <strong class="page-scene-value">${escapeHTML(value)}</strong>${note ? `<p class="note-line">${escapeHTML(note)}</p>` : ''}
      ${tags ? `<div class="chips">${tags}</div>` : ''}`);
  }

  block(title,glyph,body,head = '') {
    if (!body) return '';
    return `<section class="block"><div class="block-head"><h2>${icon(glyph)}${escapeHTML(T(title))}</h2>${head}</div>${body}</section>`;
  }

  entityTile(row,item = {},extra = '') {
    if (!row) return item.entity ? `<article class="entity" data-warn="true"><div class="entity-main"><span class="entity-icon">${icon('device')}</span><span class="entity-text"><span class="entity-name">${escapeHTML(this.displayText(item.name || item.entity))}</span><span class="entity-state">${T('Brak encji w HA')}</span></span></div></article>` : '';
    const id = escapeHTML(row.id);
    const label = escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row));
    const isOn = row.state === 'on' || row.state === 'playing' || ['heating','cooling'].includes(row.attrs.hvac_action);
    const ro = this.readOnly(row.id);
    if (ro) extra = '';
    const canToggle = !ro && item.toggle !== false && toggleDomains.has(row.domain) && ['on','off'].includes(row.state);
    const dimmable = !ro && row.domain === 'light' && row.state === 'on' && row.attrs.brightness != null && !(row.attrs.supported_color_modes || []).every(mode=>mode === 'onoff');
    const warn = item.warn ?? (!available(row) || (row.domain === 'binary_sensor' && row.state === 'on' && (criticalClasses.has(row.attrs.device_class) || row.attrs.device_class === 'problem')));
    const glyph = this.prefs().entities[row.id]?.icon || item.glyph || (item.type && sensorGlyph[item.type]) || glyphFor[row.domain];
    const off = !available(row);
    return `<article class="entity${dimmable ? ' has-dim' : ''}" data-on="${isOn}" data-warn="${Boolean(warn) && !off}" data-off="${off}"><button class="entity-main" data-act="details" data-id="${id}" title="${id}">
      <span class="entity-icon">${icon(glyph)}</span><span class="entity-text"><span class="entity-name">${label}</span><span class="entity-state">${escapeHTML(item.state || this.stateText(row))}</span></span></button>
      ${extra}${canToggle ? `<button class="toggle" data-act="toggle" data-id="${id}" aria-label="${T('Zasilanie')} · ${label}" aria-pressed="${row.state === 'on'}" ${this.pending.has(row.id) ? 'disabled' : ''}>${icon('power')}</button>` : ''}
      ${dimmable ? `<input class="dim" type="range" min="1" max="100" value="${Math.round(row.attrs.brightness / 2.55)}" data-id="${id}" aria-label="${T('Jasność')} · ${label}">` : ''}</article>`;
  }

  // gniazdko: włącz / wyłącz i pobór mocy z czujnika tego samego urządzenia w HA (albo `power` z konfiguracji)
  // czujnik mocy gniazdka: wybór w oknie urządzenia, `power` z YAML, a bez nich czujnik mocy tego samego urządzenia HA.
  // Przy kilku czujnikach pomijamy „zużycie własne” samego gniazdka i wolimy ten z nazwą jak gniazdko.
  socketPowerOptions(id) {
    const dev = this._hass?.entities?.[id]?.device_id, reg = this._hass?.entities || {};
    return dev ? this.getModel().rows.filter(r=>r.domain === 'sensor' && reg[r.id]?.device_id === dev && fold(r.attrs.unit_of_measurement || '') in POWER_UNIT && (r.attrs.device_class === 'power' || !r.attrs.device_class)) : [];
  }
  socketPower(item) {
    const chosen = this.row(this.prefs().entities[item.entity]?.power) || this.row(item.power);
    if (chosen) return chosen;
    const list = this.socketPowerOptions(item.entity);
    if (list.length < 2) return list[0] || null;
    const base = fold(String(item.entity).split('.')[1] || '');
    const score = r => (/wlasn|self|own[\s_]?consumption|standby|internal|device[\s_]power/.test(fold(`${r.id} ${r.name}`)) ? -10 : 0) + (base && fold(r.id).includes(base) ? 2 : 0) + (r.attrs.device_class === 'power' ? 1 : 0);
    return [...list].sort((a,b)=>score(b) - score(a))[0];
  }
  socketTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    const p = this.socketPower(item), w = p && available(p) ? this.watts(p.id) : null;
    return this.entityTile(row,{...item,glyph:'plug',state:[this.stateText(row),w != null && fmtW(w)].filter(Boolean).join(' · ')});
  }
  // podgląd odświeżany co 30 s (token z entity_picture HA zmienia się sam); stuknięcie = okno HA z obrazem na żywo
  cameraTile(item,note = '',alert = false,live = false) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    const name = escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row));
    const src = available(row) ? safePic(row.attrs.entity_picture) : '';
    // na żywo: strumień MJPEG z HA (camera_proxy_stream) ze stałym adresem, żeby odświeżenie ekranu go nie przerywało
    const pic = !src ? '' : live && src.includes('/api/camera_proxy/') ? src.replace('/api/camera_proxy/','/api/camera_proxy_stream/') : `${src}${src.includes('?') ? '&' : '?'}t=${Math.floor(Date.now() / 30000)}`;
    const off = !available(row) || row.state === 'off';
    return `<button class="tile cam" data-act="details" data-id="${escapeHTML(row.id)}" data-alert="${alert}">${pic && !off ? `<img src="${escapeHTML(pic)}" alt="" loading="lazy" onerror="this.remove()">` : `<span class="cam-off">${icon('shield')}${escapeHTML(T(off ? 'Kamera wyłączona' : 'Brak podglądu'))}</span>`}<span class="cam-label">${icon('shield')}${name}<small>${escapeHTML(note || (row.state === 'idle' ? '' : this.stateText(row)))}</small></span></button>`;
  }
  // roleta / brama: ▲ ■ ▼ według możliwości encji (OPEN 1, CLOSE 2, STOP 8)
  coverTile(item) {
    const row = this.row(item.entity);
    if (!row || this.readOnly(row.id)) return this.entityTile(row,{...item,glyph:'blinds',toggle:false});
    const id = escapeHTML(row.id), sf = Number(row.attrs.supported_features), can = bit => !Number.isFinite(sf) || (sf & bit) > 0, on = available(row);
    const pos = row.attrs.current_position != null ? Number(row.attrs.current_position) : null;
    const b = (cmd,label,txt,ok = true) => `<button class="round" data-act="cover" data-cmd="${cmd}" data-id="${id}" aria-label="${escapeHTML(T(label))}" ${!on || !ok || this.pending.has(`${row.id}:${cmd}`) ? 'disabled' : ''}>${txt}</button>`;
    const gate = ['gate','door'].includes(this.coverKindOf(row,item)), guarded = this.coverGuarded(row,item), armed = this.lockArm === `${row.id}:open`;
    const openOk = !(row.state === 'open' && (pos == null || pos >= 100));
    const openBtn = !can(1) ? '' : guarded
      ? `<button class="round${armed ? ' arm' : ''}" data-act="gate-open" data-id="${id}" aria-label="${escapeHTML(T(armed ? 'Stuknij ponownie' : 'Otwórz'))}" title="${escapeHTML(T(armed ? 'Stuknij ponownie' : 'Otwórz'))}" ${!on || !openOk || this.pending.has(`${row.id}:open_cover`) ? 'disabled' : ''}>▲</button>`
      : b('open_cover','Otwórz','▲',openOk);
    const extra = `<span class="entity-extra">${openBtn}${can(8) ? b('stop_cover','Zatrzymaj','■',['opening','closing'].includes(row.state) || !can(1) || !can(2)) : ''}${can(2) ? b('close_cover','Zamknij','▼',row.state !== 'closed') : ''}</span>`;
    return this.entityTile(row,{...item,glyph:gate ? 'door' : 'blinds',toggle:false,warn:item.warn ?? (!on || gate && row.state !== 'closed')},extra);
  }
  // zamek: zamknięcie jednym stuknięciem, otwarcie dopiero po drugim (jak tryby ogrzewania)
  lockTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    if (row.domain === 'cover') return this.coverTile(item);
    // oba przyciski zawsze widoczne; nieaktywny jest ten, który odpowiada obecnemu stanowi. Odblokowanie: drugie stuknięcie
    const id = escapeHTML(row.id), st = row.state, armed = this.lockArm === row.id, armedOpen = this.lockArm === `${row.id}#open`, busy = ['locking','unlocking','opening'].includes(st);
    // LockEntityFeature.OPEN (1): zamek umie otworzyć drzwi (zwolnić zapadkę), np. Aqara, Nuki
    const canOpen = (Number(row.attrs.supported_features) & 1) > 0;
    const lockBtn = (cmd,label,off,cls = '') => `<button class="mini${cls}" data-act="lock" data-cmd="${cmd}" data-id="${id}" ${off || this.pending.has(`${row.id}:${cmd}`) ? 'disabled' : ''}>${icon('lock')}${escapeHTML(T(label))}</button>`;
    const btn = !available(row) || busy ? ''
      : lockBtn('unlock',armed ? 'Stuknij ponownie' : 'Odblokuj',['unlocked','open'].includes(st),armed ? ' arm' : '') + lockBtn('lock','Zablokuj',st === 'locked')
        + (canOpen ? lockBtn('open',armedOpen ? 'Stuknij ponownie' : 'Otwórz drzwi',st === 'open',armedOpen ? ' arm' : '') : '');
    return this.entityTile(row,{...item,glyph:'lock',toggle:false,warn:['unlocked','open','jammed'].includes(row.state)},`<span class="entity-extra lock-btns">${btn}</span>`);
  }
  // domownicy: encje person.* (albo lista `people`), zdjęcie z profilu HA, stan: w domu / poza domem / strefa
  peopleRows() {
    const P = this.config?.people, own = strList(this.uiPrefs().people);
    if (P === false && !own.length) return [];
    const S = this._hass?.states || {};
    // wybór w Ustawieniach (np. bez konta technicznego) ma pierwszeństwo przed YAML i automatem
    const ids = own.length ? own : Array.isArray(P) ? listOf(P).map(x=>x.entity) : Object.keys(S).filter(id=>id.startsWith('person.')).sort();
    return ids.map(id=>this.row(id)).filter(r=>r && !r.hidden);
  }
  personTile(row) {
    const pic = safePic(row.attrs.entity_picture), home = row.state === 'home', name = this.labelFor(row);
    const ava = pic ? `<img src="${escapeHTML(pic)}" alt="" loading="lazy" onerror="this.remove()">` : escapeHTML(String(name).trim().charAt(0).toUpperCase());
    const where = !available(row) ? T('Brak odczytu') : stateLabels[row.state] ? stl(row.state) : this.displayText(row.state);
    return `<article class="entity" data-on="${home}" data-away="${!home}"><button class="entity-main" data-act="details" data-id="${escapeHTML(row.id)}"><span class="entity-icon person-ava">${ava}</span><span class="entity-text"><span class="entity-name">${escapeHTML(name)}</span><span class="entity-state">${escapeHTML(where)}</span></span></button></article>`;
  }
  /* ---------- zakładka Osoby: kto gdzie jest, bateria telefonu, adres i opcjonalne czujniki zdrowia ---------- */
  // `persons: [{entity, name, battery, battery_state, location, health: [{entity, name, icon, unit}]}]` — każde pole poza entity
  // jest opcjonalne (`false` ukrywa wiersz). Bez listy: osoby z `people` / Ustawień / wszystkie person.*, a bateria i adres
  // z czujników aplikacji Home Assistant (Companion) na urządzeniu z `device_trackers` tej osoby. `persons: false` wyłącza zakładkę.
  personCards() {
    return this.memo('personCards',()=>{
      const P = this.config?.persons;
      if (P === false) return [];
      const own = (Array.isArray(P) ? P : []).map(x=>typeof x === 'string' ? {entity:x} : x).filter(x=>isObj(x) && typeof x.entity === 'string');
      const items = own.length ? own : this.peopleRows().map(r=>({entity:r.id}));
      return items.map(item=>this.personInfo(item)).filter(Boolean);
    });
  }
  // czujniki aplikacji HA dla osoby: to samo urządzenie co jej tracker (rejestr encji), a bez rejestru nazwy w stylu
  // sensor.<tracker>_battery_level / _battery_state / _geocoded_location
  personPhone(row) {
    const S = this._hass?.states || {}, R = this._hass?.entities || {};
    const trackers = strList(row?.attrs?.device_trackers).filter(id=>id.startsWith('device_tracker.'));
    const src = row?.attrs?.source;
    if (typeof src === 'string' && src.startsWith('device_tracker.') && !trackers.includes(src)) trackers.unshift(src);
    // najpierw tracker aplikacji (GPS), potem pozostałe (np. router)
    trackers.sort((a,b)=>Number(R[b]?.platform === 'mobile_app') - Number(R[a]?.platform === 'mobile_app'));
    const out = {tracker:trackers[0] || ''};
    const sensors = id => Object.values(R).filter(e=>e?.device_id === id && typeof e.entity_id === 'string' && e.entity_id.startsWith('sensor.') && S[e.entity_id] && !e.disabled_by).map(e=>e.entity_id);
    const pick = (list,test) => list.find(test) || '';
    for (const t of trackers) {
      const dev = R[t]?.device_id, list = dev ? sensors(dev) : [], obj = t.split('.')[1];
      const named = suffix => S[`sensor.${obj}_${suffix}`] ? `sensor.${obj}_${suffix}` : '';
      const battery = pick(list,id=>/_battery_level$/.test(id)) || pick(list,id=>S[id].attributes?.device_class === 'battery' && S[id].attributes?.unit_of_measurement === '%') || named('battery_level');
      const state = pick(list,id=>/_battery_state$/.test(id)) || named('battery_state');
      const location = pick(list,id=>/_geocoded_location$/.test(id)) || pick(list,id=>{ const a = S[id].attributes || {}; return 'Thoroughfare' in a || 'Locality' in a; }) || named('geocoded_location');
      if (!out.battery && battery) out.battery = battery;
      if (!out.battery_state && state) out.battery_state = state;
      if (!out.location && location) out.location = location;
      if (out.battery && out.location) break;
    }
    return out;
  }
  personAddressOn(item) {
    if (item?.location === false) return false;
    if (typeof item?.location === 'string' && item.location) return true;
    const u = this.uiPrefs().persons_address;
    return typeof u === 'boolean' ? u : this.config?.persons_address === true;
  }
  personInfo(item) {
    const row = this.row(item.entity);
    if (!row || (row.hidden && !Array.isArray(this.config?.persons))) return null;
    const auto = this.personPhone(row);
    const ref = key => item[key] === false ? '' : typeof item[key] === 'string' ? item[key] : auto[key] || '';
    const health = listOf(item.health).filter(h=>this.row(h.entity));
    return {row,item,name:typeof item.name === 'string' && item.name ? this.displayText(item.name) : row.alias ? this.displayText(row.alias) : this.displayText(row.attrs.friendly_name || this.labelFor(row)),
      battery:ref('battery'),battery_state:ref('battery_state'),location:ref('location'),tracker:auto.tracker,health};
  }
  // bateria w %: czujnik, a bez niego atrybut battery_level trackera
  personBattery(p) {
    if (p.item.battery === false) return null;
    const b = this.row(p.battery);
    if (b && available(b) && Number.isFinite(Number(b.state))) return {pct:Math.round(Number(b.state)),id:b.id};
    const t = this.row(p.tracker), v = Number(t?.attrs?.battery_level ?? t?.attrs?.battery);
    return t && Number.isFinite(v) && (t.attrs.battery_level ?? t.attrs.battery) !== '' ? {pct:Math.round(v),id:t.id} : null;
  }
  personCharging(p) {
    const s = this.row(p.battery_state)?.state, b = this.row(p.battery)?.attrs || {};
    return s === 'charging' || s === 'full' || b.is_charging === true || b['Is Charging'] === true;
  }
  // adres „Ulica 12, Miasto” z atrybutów czujnika geokodowania (Android i iOS), a bez nich jego stan
  personAddress(p) {
    const r = this.row(p.location);
    if (!r || !available(r)) return null;
    const a = r.attrs || {}, txt = v => typeof v === 'string' && v.trim() && v.trim() !== 'null' ? v.trim() : '';
    const street = [txt(a.Thoroughfare),txt(a['Sub Thoroughfare'])].filter(Boolean).join(' ') || txt(a.Name);
    const town = txt(a.Locality) || txt(a['Sub Administrative Area']) || txt(a['Administrative Area']);
    const city = [txt(a['Postal Code']),town].filter(Boolean).join(' ');
    if (r.domain === 'sensor' && (street || town)) return {street,city:city || txt(a.Country),id:r.id};
    // zwykły tekst (np. „Ulica 1, 00-001 Miasto, Kraj”): pierwsza część to ulica, dalej kod pocztowy i miejscowość
    const parts = String(r.domain === 'sensor' ? r.state : this.stateText(r)).split(/\s*[,\n]\s*/).filter(Boolean);
    const country = txt(a.Country);
    if (parts.length > 2 && country && parts[parts.length - 1] === country) parts.pop();
    if (parts.length === 1) return {street:'',city:parts[0],id:r.id};
    return {street:parts[0] || '',city:parts.slice(1).join(', '),id:r.id};
  }
  personWhere(row) {
    if (!available(row)) return T('Brak odczytu');
    if (row.state === 'home') return T('W domu');
    if (row.state === 'not_home') return T('Poza domem');
    const zone = Object.values(this._hass?.states || {}).find(z=>z.entity_id?.startsWith('zone.') && (z.entity_id === `zone.${row.state}` || z.attributes?.friendly_name === row.state));
    return this.displayText(zone?.attributes?.friendly_name || row.state);
  }
  personSince(row) {
    const at = Date.parse(this._hass?.states?.[row.id]?.last_changed || '');
    if (!Number.isFinite(at)) return '';
    const tz = this._hass?.config?.time_zone, day = d => new Intl.DateTimeFormat('en-CA',{timeZone:tz}).format(d);
    const when = day(new Date(at)) === day(new Date()) ? this.time(at) : new Intl.DateTimeFormat(loc(),{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:this.hour12(),timeZone:tz}).format(at);
    return T('od {t}',{t:when});
  }
  healthGlyph(h,r) {
    if (typeof h.icon === 'string' && glyphs[h.icon]) return icon(h.icon);
    if (typeof h.icon === 'string' && /^[a-z]+:[a-z0-9-]+$/.test(h.icon)) return `<ha-icon icon="${escapeHTML(h.icon)}"></ha-icon>`;
    const t = fold(`${h.name || ''} ${r.id} ${r.name} ${r.attrs.unit_of_measurement || ''}`);
    return icon(/heart|herz|puls|bpm|tetno/.test(t) ? 'heart' : /step|schritt|krok/.test(t) ? 'steps' : /spo2|oxygen|sauerstoff|tlen|saturat/.test(t) ? 'water' : /sleep|schlaf|sen\b/.test(t) ? 'moon' : /calor|kalor|kcal/.test(t) ? 'fire' : 'sensor');
  }
  healthLine(h) {
    const r = this.row(h.entity);
    const val = !available(r) ? '—' : typeof h.unit === 'string' && Number.isFinite(Number(r.state)) ? format(r.state,h.unit) : this.stateText(r);
    const name = typeof h.name === 'string' && h.name ? this.displayText(h.name) : this.labelFor(r);
    return `<button class="person-line" data-act="details" data-id="${escapeHTML(r.id)}" title="${escapeHTML(r.id)}">${this.healthGlyph(h,r)}<span class="pl-txt"><small>${escapeHTML(name)}</small><span class="pl-val">${escapeHTML(val)}</span></span></button>`;
  }
  personCard(p) {
    const {row} = p, home = row.state === 'home', pic = safePic(row.attrs.entity_picture);
    const ava = pic ? `<img src="${escapeHTML(pic)}" alt="" loading="lazy" onerror="this.remove()">` : escapeHTML(String(p.name).trim().charAt(0).toUpperCase());
    // od kiedy w tej strefie: tylko z `persons_since: true`, przy nazwie strefy (np. „Poza domem od 08:25”)
    const since = this.config?.persons_since === true ? this.personSince(row) : '';
    const head = `<button class="person-head" data-act="details" data-id="${escapeHTML(row.id)}" title="${escapeHTML(row.id)}"><span class="entity-icon person-ava">${ava}</span><span class="person-txt"><span class="person-name">${escapeHTML(p.name)}</span></span></button>`;
    const lines = [];
    const bat = this.personBattery(p);
    if (bat) {
      const pct = Math.max(0,Math.min(100,bat.pct)), level = pct <= 15 ? 'low' : pct <= 35 ? 'mid' : 'ok', charging = this.personCharging(p);
      lines.push(`<button class="person-line" data-act="details" data-id="${escapeHTML(bat.id)}" data-warn="${level === 'low' && !charging}" title="${escapeHTML(bat.id)}">${icon(charging ? 'bolt' : 'battery')}<span class="pl-txt"><b>${escapeHTML(T('Bateria telefonu'))} · ${escapeHTML(format(pct,'%'))}</b>${charging ? `<small>${escapeHTML(T('Ładuje się'))}</small>` : ''}<span class="person-bar" data-level="${level}"><i style="width:${pct}%"></i></span></span></button>`);
    }
    // miejsce: kod i miejscowość (pod spodem ulica); stuknięcie otwiera osobę w HA, czyli mapę
    // adres jest prywatny (tablet na ścianie, goście): pokazujemy go dopiero po włączeniu w Ustawieniach,
    // `persons_address: true` albo przy osobie wskazanej w YAML z `location`
    if (this.personAddressOn(p.item) && (p.location || p.tracker)) {
      const ad = p.location ? this.personAddress(p) : null;
      const obj = (p.tracker || '').split('.')[1];
      // w strefie HA (dom, praca, szkoła…) najpierw jej nazwa, pod nią adres; poza strefami kod i miejscowość, pod nimi ulica
      const zone = available(row) && row.state !== 'not_home' ? this.personWhere(row) : '';
      const addr = ad ? [ad.city,ad.street].filter(Boolean).join(', ') : '';
      const main = zone || (ad ? ad.city || ad.street : p.location ? T('Brak odczytu') : T('Brak czujnika lokalizacji'));
      const sub = zone ? addr : ad ? (ad.city ? ad.street : '') : p.location ? '' : T('Włącz w aplikacji HA: {s}',{s:obj ? `sensor.${obj}_geocoded_location` : 'Geocoded location'});
      lines.push(`<button class="person-line" data-act="details" data-id="${escapeHTML(row.id)}" title="${escapeHTML(p.location || row.id)}">${icon('pin')}<span class="pl-txt"><b>${escapeHTML(main)}</b>${sub ? `<small>${escapeHTML(sub)}</small>` : ''}</span></button>`);
    }
    const health = p.health.length ? `<div class="person-health">${p.health.map(h=>this.healthLine(h)).join('')}</div>` : '';
    return `<article class="tile person-card${home ? ' active' : ''}" data-away="${!home}"><span class="label">${icon('person')}${escapeHTML([this.personWhere(row),since].filter(Boolean).join(' '))}</span><div class="card-body">${head}${lines.length ? `<div class="person-lines">${lines.join('')}</div>` : ''}${health}</div></article>`;
  }
  renderPersons() {
    const list = this.personCards(), athome = list.filter(p=>p.row.state === 'home').length;
    // `persons_header`: auto (domyślnie) — liczba osób w domu i imiona (osobno w domu i poza domem, przy wielu skrócone);
    // summary — sama liczba; none — bez obrazka na górze. Miejsce każdej osoby jest na jej karcie.
    const mode = ['auto','summary','none'].includes(this.config?.persons_header) ? this.config.persons_header : 'auto';
    const names = group => group.length > 3 ? `${group.slice(0,2).map(p=>p.name).join(', ')} +${group.length - 2}` : group.map(p=>p.name).join(', ');
    const home = list.filter(p=>p.row.state === 'home'), away = list.filter(p=>p.row.state !== 'home');
    this.renderPageScene('persons','Osoby',T('W domu {n}/{m}',{n:athome,m:list.length}),'',mode === 'auto' ? [['home',home.length ? T('W domu: {n}',{n:names(home)}) : ''],['pin',away.length ? T('Poza domem: {n}',{n:names(away)}) : '','away']] : [],athome > 0);
    this.setHTML('#persons-body',list.length ? `<div class="cards person-cards">${list.map(p=>this.personCard(p)).join('')}</div>` : `<p class="empty">${T('Brak osób w Home Assistant.')}</p>`);
  }
  // rolety w pokojach (bez bram i drzwi garażowych): średnie otwarcie i przyciski dla wszystkich
  // tylko pewne rolety; bramy, drzwi, markizy, okna i urządzenia nierozpoznane nigdy nie są sterowane razem z nimi
  shadeRows() {
    const seen = new Set();
    return this.getModel().roomsCfg.flatMap(r=>listOf(r.covers)).map(i=>({i,r:this.row(i.entity)}))
      .filter(({i,r})=>r && !seen.has(r.id) && this.coverKindOf(r,i) === 'shade' && seen.add(r.id)).map(({r})=>r);
  }
  // rysowane okno z roletą opuszczoną do prawdziwej pozycji, suwak i ▲ ■ ▼
  blindTile(item,room = '') {
    const row = this.row(item.entity);
    if (!row) return '';
    const a = row.attrs, id = escapeHTML(row.id), sf = Number(a.supported_features), can = bit => !Number.isFinite(sf) || (sf & bit) > 0, on = available(row);
    const known = a.current_position != null;
    const pos = known ? Math.max(0,Math.min(100,Number(a.current_position))) : row.state === 'closed' ? 0 : row.state === 'open' ? 100 : 50;
    const unsure = on && !known && row.state !== 'closed';
    const h = !on ? 0 : unsure ? 31 : Math.round(62 * (100 - pos) / 100);
    const slats = Array.from({length:Math.max(0,Math.floor(h / 7))},(_,i)=>`<path class="slat${unsure ? ' unsure' : ''}" d="M15 ${12 + i * 7 + 6}h90"/>`).join('');
    const art = `<svg class="blind-art" viewBox="0 0 120 86" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" aria-hidden="true">
      <rect class="glass" x="13" y="10" width="94" height="64" rx="2" stroke="none"/><path d="M60 10v64M13 42h94" stroke-opacity=".35"/>
      <rect class="shade" x="13" y="10" width="94" height="${h}" stroke="none"/>${slats}<path d="M8 8h104" stroke-width="2.2"/><rect x="11" y="8" width="98" height="68" rx="3"/>
      ${h ? `<path d="M60 ${10 + h}v5" stroke-width="1.6"/><circle cx="60" cy="${16 + h}" r="1.8" fill="currentColor"/>` : ''}<path d="M4 80h112" stroke-opacity=".5"/></svg>`;
    const b = (cmd,label,txt,ok = true) => `<button class="round" data-act="cover" data-cmd="${cmd}" data-id="${id}" aria-label="${escapeHTML(T(label))}" ${!on || !ok || this.pending.has(`${row.id}:${cmd}`) ? 'disabled' : ''}>${txt}</button>`;
    const slider = can(4) && on ? `<input class="cover-pos" type="range" min="0" max="100" step="5" value="${Math.round(pos)}" data-id="${id}" aria-label="${escapeHTML(T('Pozycja'))} · ${escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row))}">` : '<span style="flex:1"></span>';
    const moving = ['opening','closing'].includes(row.state);
    return `<article class="tile blind${on && pos > 0 ? ' active' : ''}${moving ? ' moving' : ''}${on ? '' : ' off'}"><span class="label">${icon('blinds')}<span>${escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row))}${room ? `<small>${escapeHTML(room)}</small>` : ''}</span></span>
      <div class="card-body">${art}<span class="value">${escapeHTML(this.stateText(row))}</span><div class="blind-ctl">${slider}${can(1) ? b('open_cover','Otwórz','▲',!(row.state === 'open' && pos >= 100)) : ''}${can(8) ? b('stop_cover','Zatrzymaj','■',moving || !can(1) || !can(2)) : ''}${can(2) ? b('close_cover','Zamknij','▼',row.state !== 'closed') : ''}</div></div></article>`;
  }
  renderCovers() {
    const cs = this.coverSummary();
    const shades = new Set(this.shadeRows().map(r=>r.id));
    const any50 = this.shadeRows().some(r=>available(r) && (Number(r.attrs.supported_features) & 4));
    this.renderPageScene('covers','Pozycja',cs ? cap(this.shadesText(cs.list)) : T('Brak odczytu'),'',[
      ['blinds',cs ? plN(cs.list.length,'roleta','rolety','rolet') : '']
    ],Boolean(cs?.list.some(row=>row.state === 'open' || row.state === 'opening')));
    const head = `<div class="rooms-head"><button class="mini" data-act="covers" data-cmd="open_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▲ ${T('Otwórz wszystkie')}</button>${any50 ? `<button class="mini" data-act="covers" data-cmd="set_cover_position" data-val="50" ${this.pending.has('covers') ? 'disabled' : ''}>◐ 50%</button>` : ''}<button class="mini" data-act="covers" data-cmd="close_cover" ${this.pending.has('covers') ? 'disabled' : ''}>▼ ${T('Zamknij wszystkie')}</button></div>`;
    const levels = Object.fromEntries(Object.values(this._hass?.floors || {}).map(f=>[f.name,Number(f.level ?? 0)]));
    const rooms = this.getModel().rooms.filter(r=>listOf(r.cfg?.covers).some(i=>shades.has(i.entity)))
      .sort((x,y)=>(levels[x.cfg?.floor] ?? 99) - (levels[y.cfg?.floor] ?? 99));
    // jedna siatka na piętro (bez pustych miejsc przy pokoju z jedną roletą), pokój podpisany na kafelku
    const floors = [...new Set(rooms.map(r=>r.cfg?.floor ? String(r.cfg.floor) : ''))];
    const tiles = list => `<div class="cards blind-cards">${list.flatMap(r=>listOf(r.cfg.covers).filter(i=>shades.has(i.entity)).map(i=>this.blindTile(i,this.displayText(r.name)))).join('')}</div>`;
    const body = floors.length === 1 && !floors[0] ? tiles(rooms) : floors.map(f=>this.block(f ? this.displayText(f) : T('Pozostałe'),'blinds',tiles(rooms.filter(r=>(r.cfg?.floor ? String(r.cfg.floor) : '') === f)))).join('');
    this.setHTML('#covers-body',head + (body || `<p class="empty">${T('Brak rolet w konfiguracji pokoi.')}</p>`));
  }

  coverSummary() {
    const list = this.shadeRows().filter(available);
    if (!list.length) return null;
    return {list,text:`${T('Rolety')} · ${this.shadesText(list)}`};
  }
  shadesText(list) {
    const pos = list.map(r=>r.attrs.current_position).filter(v=>v != null).map(Number);
    const avg = pos.length === list.length ? Math.round(pos.reduce((a,b)=>a + b,0) / pos.length) : null;
    const open = list.filter(r=>r.state !== 'closed').length;
    return !open ? T('zamknięte') : avg === 100 && open === list.length ? T('otwarte') : avg != null ? `${avg}%` : plN(open,'otwarta','otwarte','otwartych');
  }

  cams(items) { const html = items.map(item=>this.cameraTile(item)).join(''); return html ? `<div class="cams">${html}</div>` : ''; }

  grid(items,map) { const html = items.map(map).join(''); return html ? `<div class="entity-grid">${html}</div>` : ''; }

  /* ---------- widok pokoju ---------- */
  renderRoom(rooms) {
    const room = rooms.find(item=>item.id === this.ui.area);
    if (!room) { this.navigate('rooms'); return; }
    const cfg = room.cfg || {};
    const {lights,on} = this.roomStatus(room);
    const temp = this.roomTemp(room);
    const humidity = this.reading(cfg.humidity);
    const chips = [
      temp != null && ['thermo',format(temp,this.tempUnit())],
      humidity != null && ['water',`${format(humidity)}%`],
      lights.length && ['light',on ? T('{on} z {n} wł.',{on,n:lights.length}) : T('Zgaszone')],
    ].filter(Boolean).map(([g,t])=>`<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`).join('');
    this.setHTML('.room-banner',`${room.cfg ? `<button class="mini room-edit" data-act="edit-mode" aria-pressed="${Boolean(this.editMode)}">${icon('settings')}${T(this.editMode ? 'Zakończ' : 'Dostosuj')}</button>` : ''}<button class="quiet back" data-go="rooms">← ${T('Pokoje')}</button><h1 class="page-title">${escapeHTML(this.displayText(room.name))}</h1><p>${escapeHTML(this.displayText(cfg.subtitle || ''))}</p><div class="chips">${chips}</div>${drawing(roomIcon(room.name),true)}`);

    let body = '';
    if (room.cfg) {
      const lightItems = listOf(cfg.lights);
      const allBtn = lights.length ? `<button class="mini" data-act="room" data-id="${escapeHTML(room.id)}" aria-pressed="${on > 0}" ${this.pending.has(`room:${room.id}`) ? 'disabled' : ''}>${icon('power')}${T(on ? 'Zgaś wszystkie' : 'Zapal wszystkie')}</button>` : '';
      body += this.block('Światła','light',this.grid(lightItems,item=>this.entityTile(this.row(item.entity),{...item,glyph:item.type === 'fan' ? 'fan' : 'light'})),allBtn);
      body += this.block('Gniazdka','plug',this.grid(listOf(cfg.sockets),item=>this.socketTile(item)));
      body += this.block('Klimat','thermo',this.climateCards(listOf(cfg.climate)));
      body += this.block('Multimedia','film',this.grid(listOf(cfg.media),item=>this.mediaTile(item)));
      body += this.block('Czujniki','sensor',this.grid(listOf(cfg.sensors),item=>this.entityTile(this.row(item.entity),item)));
      body += this.block('Rolety i bramy','blinds',this.grid(listOf(cfg.covers),item=>this.coverTile(item)));
      body += this.block('Kamery','shield',this.cams(listOf(cfg.cameras)));
      const devices = (cfg.devices || []).map(device=>this.deviceCard(device)).join('');
      body += this.block('Urządzenia','device',devices ? `<div class="cards">${devices}</div>` : '');
      if (!body) body = `<p class="empty">${T('Ten pokój nie ma jeszcze przypisanych urządzeń w konfiguracji karty.')}</p>`;
    } else {
      // tryb bez konfiguracji: tylko światła i klimat z obszaru, bez tysięcy encji diagnostycznych
      body += this.block('Światła','light',this.grid(lights,row=>this.entityTile(row)));
      body += this.block('Klimat','thermo',this.climateCards(room.rows.filter(row=>row.domain === 'climate').map(row=>({entity:row.id}))));
      body += this.block('Kamery','shield',this.cams(this.pickCameras(room.rows.filter(row=>row.domain === 'camera')).map(({row,name})=>({entity:row.id,name}))));
      if (!body) body = `<p class="empty">${T('Dodaj listę „rooms” w konfiguracji karty, aby wybrać urządzenia tego pokoju.')}</p>`;
    }
    if (room.cfg && this.editMode) body = this.roomEditTools(room) + body;
    this.setHTML('#room-body',body);
    this.setHTML('.room-strip',rooms.filter(r=>r.id !== '__unassigned').map(r=>{
      const lit = this.roomLights(r).some(row=>row.state === 'on');
      return `<button data-room="${escapeHTML(r.id)}" data-on="${lit}"${r.id === room.id ? ' aria-current="page"' : ''}>${icon(roomIcon(r.name))}${escapeHTML(this.displayText(r.name))}</button>`;
    }).join(''));
  }

  // kafelki zakładki po kolei „wyrastają” z wklęsłego kółka; tylko przy wejściu, nie przy każdej zmianie stanu
  playSectionEnter(page) {
    const section = this.$(`#${page}`);
    if (!section || page === 'home' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    [...section.querySelectorAll('.page-title, .intro, .heat-top, .block-head, .entity, .tile, .hour, .day, .bin-row')].forEach((el,i)=>el.style.setProperty('--i',Math.min(i,16)));
    section.classList.add('enter');
    this.enterSection = section;
    // Zastosuj najświeższy stan po animacji, bez ponownego tworzenia animowanych kafelków.
    this.enterTimer = setTimeout(()=>{
      this.stopSectionEnter();
      this.queue();
    },2200);
  }

  stopSectionEnter() {
    clearTimeout(this.enterTimer);
    this.enterSection?.classList.remove('enter');
    this.enterSection = null;
  }

  isAC(row) { return row?.domain === 'climate' && (row.attrs.hvac_modes || []).some(m=>['cool','dry','fan_only'].includes(m)); }
  // klimatyzacja: przyciski powstają z tego, co HA podaje dla danej encji (tryby, nawiew, kierunki, presety)
  acControls(row) {
    const a = row.attrs, id = escapeHTML(row.id), on = available(row), off = row.state === 'off', sf = Number(a.supported_features) || 0;
    const has = bit => !sf || (sf & bit) > 0;
    const dis = cmd => !on || this.pending.has(`${row.id}:${cmd}`) ? 'disabled' : '';
    const lab = v => v == null || v === '' ? '—' : T(acValueLabels[v] || String(v).replace(/_/g,' '));
    const modes = (a.hvac_modes || []).filter(m=>m !== 'off').map(m=>`<button class="preset" data-act="ac" data-cmd="set_hvac_mode" data-field="hvac_mode" data-val="${escapeHTML(m)}" data-id="${id}" aria-pressed="${row.state === m}" ${dis('set_hvac_mode')}>${icon(acModeGlyph[m] || 'thermo')}${escapeHTML(T(acModeLabels[m] || m))}</button>`).join('');
    // TURN_OFF 128, TURN_ON 256; bez nich: tryb „off” i powrót do ostatniego trybu pracy
    this.acLast ||= {};
    if (!off && row.state) this.acLast[row.id] = row.state;
    const work = (a.hvac_modes || []).filter(m=>m !== 'off'), back = this.acLast[row.id] && work.includes(this.acLast[row.id]) ? this.acLast[row.id] : work.find(m=>m === 'cool') || work[0];
    const canPower = (a.hvac_modes || []).includes('off') || has(128) && has(256) && sf;
    const pw = off ? (sf && has(256) ? ['turn_on','',''] : ['set_hvac_mode','hvac_mode',back]) : (sf && has(128) ? ['turn_off','',''] : ['set_hvac_mode','hvac_mode','off']);
    const power = canPower && (pw[0] !== 'set_hvac_mode' || pw[2]) ? `<button class="toggle" data-act="ac" data-cmd="${pw[0]}"${pw[1] ? ` data-field="${pw[1]}" data-val="${escapeHTML(pw[2])}"` : ''} data-id="${id}" aria-pressed="${!off}" aria-label="${escapeHTML(T('Zasilanie'))}" ${dis(pw[0])}>${icon('power')}</button>` : '';
    const step = (label,attr,list,svc,field,bit) => {
      if (!has(bit) || !Array.isArray(list) || list.length < 2) return '';
      const cur = a[attr], i = list.indexOf(cur);
      if (list.length === 2 && list.every(v=>['on','off'].includes(v))) {
        const next = cur === 'on' ? 'off' : 'on';
        return `<div class="ac-row"><span>${escapeHTML(T(label))}</span><button class="mini" data-act="ac" data-cmd="${svc}" data-field="${field}" data-val="${next}" data-id="${id}" aria-pressed="${cur === 'on'}" ${dis(svc)}>${escapeHTML(lab(cur))}</button></div>`;
      }
      const prev = list[(i < 0 ? 0 : i - 1 + list.length) % list.length], nx = list[(i + 1) % list.length];
      return `<div class="ac-row"><span>${escapeHTML(T(label))}</span><span class="ac-step"><button class="round" data-act="ac" data-cmd="${svc}" data-field="${field}" data-val="${escapeHTML(prev)}" data-id="${id}" aria-label="${escapeHTML(T('Poprzedni'))}" ${dis(svc)}>‹</button><b>${escapeHTML(lab(cur))}</b><button class="round" data-act="ac" data-cmd="${svc}" data-field="${field}" data-val="${escapeHTML(nx)}" data-id="${id}" aria-label="${escapeHTML(T('Następny'))}" ${dis(svc)}>›</button></span></div>`;
    };
    const presets = has(16) && Array.isArray(a.preset_modes) && a.preset_modes.length ? `<div class="ac-row"><span>${escapeHTML(T('Tryb pracy'))}</span><span class="ac-presets">${a.preset_modes.map(pm=>`<button class="mini" data-act="ac" data-cmd="set_preset_mode" data-field="preset_mode" data-val="${escapeHTML(pm)}" data-id="${id}" aria-pressed="${a.preset_mode === pm}" ${dis('set_preset_mode')}>${escapeHTML(lab(pm))}</button>`).join('')}</span></div>` : '';
    return `<div class="ac-panel"><div class="ac-head"><div class="ac-modes">${modes}</div>${power}</div>
      ${step('Siła nawiewu','fan_mode',a.fan_modes,'set_fan_mode','fan_mode',8)}${step('Kierunek góra–dół','swing_mode',a.swing_modes,'set_swing_mode','swing_mode',32)}${step('Kierunek lewo–prawo','swing_horizontal_mode',a.swing_horizontal_modes,'set_swing_horizontal_mode','swing_horizontal_mode',512)}${presets}</div>`;
  }

  climateCards(items) {
    const html = items.map(item=>{
      const row = this.row(item.entity);
      if (!row) return '';
      const heating = row.attrs.hvac_action === 'heating' || row.attrs.hvac_action === 'cooling';
      const ac = this.isAC(row) && available(row) && !this.readOnly(row.id);
      return `<article class="tile${ac ? ' ac-tile' : ''}${heating || ac && row.state !== 'off' ? ' active' : ''}"><span class="label">${icon('thermo')}${escapeHTML(item.name ? this.displayText(item.name) : this.labelFor(row))}</span><div class="card-body">${available(row) ? this.climateBody(row) : `<span class="value">—</span><small>${T('Niedostępne')}</small>`}${ac ? this.acControls(row) : this.hvacModes(row)}${item.note ? `<p class="note-line">${escapeHTML(this.displayText(item.note))}</p>` : ''}</div></article>`;
    }).join('');
    return html ? `<div class="cards">${html}</div>` : '';
  }

  mediaTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null,item);
    const vol = this.row(item.volume_entity) || row;
    const id = escapeHTML(row.id), vid = escapeHTML(vol.id);
    const live = available(row) && !['off','standby'].includes(row.state);
    const extra = live ? `<span class="entity-extra">
        ${item.speaker || row.attrs.supported_features == null || row.attrs.supported_features & 1 ? `<button class="round" data-act="media" data-cmd="media_play_pause" data-id="${id}" aria-label="${T('Odtwórz / pauza')}">${row.state === 'playing' ? '❚❚' : '▶'}</button>` : ''}
        <button class="round" data-act="media" data-cmd="volume_down" data-id="${vid}" aria-label="${T('Ciszej')}">−</button><button class="round" data-act="media" data-cmd="volume_up" data-id="${vid}" aria-label="${T('Głośniej')}">+</button></span>` : '';
    return this.entityTile(row,{...item,glyph:'film',toggle:false},extra);
  }

  // odkurzacz: stan, bateria, moc ssania; Sprzątaj / Wstrzymaj / Do stacji (usługi vacuum.*)
  vacuumCard(device) {
    const row = this.row(device.entity);
    if (!row) return '';
    const a = row.attrs, id = escapeHTML(row.id), on = available(row);
    const bat = this.row(device.battery);
    const level = bat && available(bat) ? this.stateText(bat) : a.battery_level != null ? `${format(a.battery_level)}%` : null;
    const busy = ['cleaning','returning'].includes(row.state);
    const rows = [level && [T('Bateria'),level],a.fan_speed && [T('Moc ssania'),String(a.fan_speed)],a.status && String(a.status) !== String(row.state) && [T('Stan'),String(a.status)]].filter(Boolean)
      .map(([k,v])=>`<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('');
    const sf = Number(a.supported_features), can = bit => !Number.isFinite(sf) || (sf & bit) > 0;
    const cmd = (svc,label,glyph,ok = true) => `<button class="mini" data-act="vacuum" data-cmd="${svc}" data-id="${id}" ${!on || !ok || this.pending.has(`${row.id}:${svc}`) ? 'disabled' : ''}>${icon(glyph)}${escapeHTML(T(label))}</button>`;
    const actions = (row.state === 'cleaning' ? (can(4) ? cmd('pause','Wstrzymaj','power') : '') : can(8192) ? cmd('start','Sprzątaj','arrow') : '')
      + (can(16) ? cmd('return_to_base','Do stacji','home',row.state !== 'docked' && row.state !== 'returning') : '');
    return `<article class="tile${busy ? ' active' : ''}"><span class="label">${icon('vacuum')}${escapeHTML(device.name ? this.displayText(device.name) : this.labelFor(row))}</span>
      <div class="card-body"><span class="big-value">${escapeHTML(this.stateText(row))}</span>${rows ? `<div class="device-rows">${rows}</div>` : ''}${actions ? `<div class="device-actions">${actions}</div>` : ''}</div></article>`;
  }

  deviceCard(device) {
    if (device.type === 'vacuum') return this.vacuumCard(device);
    const status = this.row(device.status) || this.row(device.entity);
    const main = this.row(device.entity);
    const rowsHTML = Object.entries(device).filter(([key,value])=>!deviceSkip.has(key) && key !== 'status' && key !== 'entity' && !deviceActions[key] && typeof value === 'string').map(([key,id])=>{
      const row = this.row(id);
      if (!row || ['button','switch','light'].includes(row.domain)) return '';
      const text = row.domain === 'binary_sensor' ? T(row.state === 'on' ? (key === 'bin_full' ? 'Pełny' : key === 'water_full' ? 'Pełny' : 'Tak') : (key === 'bin_full' || key === 'water_full') ? 'OK' : 'Nie') : this.stateText(row);
      return `<div><span>${escapeHTML(deviceLabels[key] ? T(deviceLabels[key]) : key)}</span><b>${escapeHTML(text)}</b></div>`;
    }).join('');
    const problems = listOf(device.problems).map(item=>this.row(item.entity)).filter(row=>row?.state === 'on');
    const actions = [
      ...(main && toggleDomains.has(main.domain) ? [{key:'entity',row:main,name:T('Zasilanie')}] : []),
      ...Object.entries(device).filter(([key,value])=>deviceActions[key] && typeof value === 'string').map(([key,id])=>({key,row:this.row(id),name:T(deviceActions[key])})),
      ...listOf(device.switches).map(item=>({key:'switch',row:this.row(item.entity),name:item.name})),
    ].filter(a=>a.row).map(({row,name})=>{
      const id = escapeHTML(row.id);
      if (row.domain === 'button') return `<button class="mini" data-act="press" data-id="${id}" ${!available(row) || this.pending.has(row.id) ? 'disabled' : ''}>${icon('arrow')}${escapeHTML(this.displayText(name))}</button>`;
      if (toggleDomains.has(row.domain)) return `<button class="mini" data-act="toggle" data-id="${id}" aria-pressed="${row.state === 'on'}" ${!['on','off'].includes(row.state) || this.pending.has(row.id) ? 'disabled' : ''}>${icon('power')}${escapeHTML(this.displayText(name))}</button>`;
      return '';
    }).join('');
    const busy = status && available(status) && !/^(off|idle|standby|finished|zakonczony|gotowa|gotowy|ready|none|unknown)$/i.test(fold(status.state));
    const glyph = deviceGlyph[device.type] || 'device';
    return `<article class="tile${busy ? ' active' : ''}"><span class="label">${icon(glyph)}${escapeHTML(this.displayText(device.name || T('Urządzenie')))}</span>
      <div class="card-body"><span class="big-value">${escapeHTML(status ? this.stateText(status) : '—')}</span>${problems.length ? `<small class="warn">Problem: ${escapeHTML(problems.map(r=>this.labelFor(r)).join(', '))}</small>` : ''}
      ${rowsHTML ? `<div class="device-rows">${rowsHTML}</div>` : ''}${actions ? `<div class="device-actions">${actions}</div>` : ''}</div></article>`;
  }

  /* ---------- zakładka Klimat ---------- */
  renderClimate(rooms) {
    const unit = this.tempUnit();
    const tiles = rooms.map(room=>{
      const temp = this.roomTemp(room);
      const humidity = this.reading(room.cfg?.humidity);
      // pokój z czujnikiem bez wartości zostaje na liście z „—”, żeby było widać, że czujnik nie odpowiada
      if (temp == null && humidity == null && !room.cfg?.temperature && !room.cfg?.humidity) return '';
      const windows = listOf(room.cfg?.sensors).filter(item=>item.type === 'window').map(item=>this.row(item.entity)).filter(Boolean);
      const open = windows.filter(row=>row.state === 'on');
      const climates = listOf(room.cfg?.climate).map(item=>this.row(item.entity)).filter(available);
      const heating = climates.some(row=>row.attrs.hvac_action === 'heating');
      const target = this.roomTarget(room);
      const note = [temp == null && humidity == null && T('Brak odczytu'),target != null && `${T('cel')} ${format(target,'°')}`,humidity != null && `${T('wilgotność')} ${format(humidity)}%`,heating && T('grzeje'),open.length && T('okno otwarte')].filter(Boolean).join(' · ');
      return `<button class="tile room${heating ? ' active' : ''}" data-room="${escapeHTML(room.id)}"><span class="label">${icon(roomIcon(room.name))}${escapeHTML(this.displayText(room.name))}</span><span><span class="value">${temp != null ? escapeHTML(format(temp,unit)) : '—'}</span>${note ? `<span class="note">${escapeHTML(note)}</span>` : ''}</span><span class="arrow">${icon('arrow')}</span></button>`;
    }).join('');
    const seen = new Set();
    const items = [...listOf(this.config?.climate),...rooms.flatMap(room=>listOf(room.cfg?.climate))].filter(item=>!seen.has(item.entity) && seen.add(item.entity));
    // własne pokoje: termostaty spoza list zostają poza zakładką, ale klimatyzator (który Dom i tak pokazuje) dopisujemy
    for (const row of this.getModel().rows) if (row.domain === 'climate' && !row.hidden && !row.vehicle && !seen.has(row.id) && (this.getModel().autoRooms || this.isAC(row))) { seen.add(row.id); items.push({entity:row.id}); }
    const h = this.houseTemp();
    let average, count, label = 'Średnia temperatura';
    if (['room','all','selected'].includes(h.mode)) {
      average = h.value != null ? format(h.value,unit) : null; count = h.count;
      if (h.mode === 'room') label = T('Temperatura: {n}',{n:h.room.name});
    } else {
      // jak dotąd: średnia wszystkich pomieszczeń, a bez ich odczytów termostaty
      const temps = h.rooms.map(x=>x.t).filter(v=>v != null);
      if (!temps.length) for (const item of items) {
        const temperature = this.reading(item.entity);
        if (temperature != null) temps.push(temperature);
      }
      average = temps.length ? format(temps.reduce((a,b)=>a + b,0) / temps.length,unit) : null; count = temps.length;
    }
    this.renderPageScene('climate',label,average ?? T('Brak odczytów temperatury'),'',[
      ['rooms',count && h.mode !== 'room' ? plN(count,'pomieszczenie','pomieszczenia','pomieszczeń') : '']
    ],average != null);
    const weather = this.getModel().rows.find(row=>row.domain === 'weather' && available(row) && (!this.config?.weather_entity || row.id === this.config.weather_entity));
    const head = `${weather ? `<span class="state-chip">${icon('weather')}${T('Na zewnątrz')} · ${escapeHTML(this.stateText(weather))}</span>` : ''}<button class="mini" data-act="clim-settings">${icon('settings')}${T('Temperatura domu')}</button>`;
    this.setHTML('#climate-body',this.block('Pomieszczenia','rooms',tiles ? `<div class="rooms">${tiles}</div>` : '',head) + this.block('Termostaty i klimatyzacja','thermo',this.climateCards(items)));
  }

  /* ---------- zakładka Energia ---------- */
  /* ---------- energia: ustawienia panelu Energia HA + ręczne przypisania ---------- */
  // panel Energia HA (sieć, fotowoltaika, magazyny, dom): odczyt raz na 30 min; brak uprawnień albo stary HA = tylko ręczne
  async loadEnergyPrefs(force = false) {
    if (!this._hass?.callWS || this.energyBusy || !force && this.energyAt && Date.now() - this.energyAt < 30 * 60e3) return;
    this.energyBusy = true;
    try {
      // tylko prawidłowe listy: nietypowa odpowiedź nie może zatrzymać wczytywania Energii
      const p = await this._hass.callWS({type:'energy/get_prefs'}), list = v => (Array.isArray(v) ? v : []).filter(isObj);
      this.energyPrefs = isObj(p) ? {...p,energy_sources:list(p.energy_sources),device_consumption:list(p.device_consumption)} : null;
      if (this.config?.energy_page?.costs !== false && this.energyGridCosts().some(flow=>!flow.stat_cost && (flow.entity_energy_price || costNumber(flow.number_energy_price) != null))) {
        try {
          const info = await this._hass.callWS({type:'energy/info'});
          this.energyCostSensors = isObj(info?.cost_sensors) ? info.cost_sensors : {};
        } catch { this.energyCostSensors = {}; }
      } else this.energyCostSensors = {};
    } catch { this.energyPrefs ||= null; }
    // gaz bywa liczony w kWh albo w m³: jednostkę podają metadane statystyki (także bez encji w HA)
    const gas = (this.energyPrefs?.energy_sources || []).filter(x=>x.type === 'gas' && typeof x.stat_energy_from === 'string').map(x=>x.stat_energy_from);
    if (gas.length) try {
      const meta = await this._hass.callWS({type:'recorder/get_statistics_metadata',statistic_ids:gas});
      if (Array.isArray(meta)) this.gasUnits = Object.fromEntries(meta.filter(isObj).map(x=>[x.statistic_id,x.statistics_unit_of_measurement]));
    } catch {}
    this.energyAt = Date.now(); this.energyBusy = false;
    this.invalidate(); this.queue();
  }
  // źródła energii: z panelu HA, a `energy_page` (grid_power, solar_power, battery_power, battery_soc, home_power) i
  // ustawienia Aura (energy) nadpisują czujniki mocy. Moc wg konwencji HA: sieć + = pobór, magazyn + = rozładowanie.
  detectedEnergySensors() {
    return this.memo('detectedEnergySensors',()=>{
      const roles = {
        solar: /(?:^|_)(?:(?:pv|solar|photovoltaic)(?:_production)?_(?:active_)?power|(?:moc|power)_(?:pv|solar|fotowoltaiki))$/,
        grid: /(?:^|_)(?:(?:total_)?(?:grid|mains)(?:_total)?_(?:active_)?power|(?:moc|power)_(?:grid|mains|sieci))$/,
        battery: /(?:^|_)(?:battery_(?:active_)?power|(?:moc|power)_(?:battery|baterii|magazynu))$/,
        home: /(?:^|_)(?:(?:total_)?(?:home|house|load)(?:_total)?_(?:active_)?power|(?:moc|power)_(?:home|house|load|domu))$/,
        soc: /(?:^|_)(?:battery(?:_(?:soc|level|state_of_charge))?|state_of_charge|soc)$/,
      };
      const normalize = value => fold(value || '').replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'');
      const registry = this._hass?.entities || {}, groups = new Map();
      for (const row of this.getModel().rows) {
        const entry = registry[row.id];
        if (row.domain !== 'sensor' || row.hidden || row.vehicle || entry?.hidden || entry?.hidden_by || entry?.disabled_by || entry?.entity_category === 'diagnostic') continue;
        const {device_class: kind, state_class: stateClass} = row.attrs;
        const unit = fold(row.attrs.unit_of_measurement || ''), percent = unit === '%', device = entry?.device_id;
        if (stateClass && stateClass !== 'measurement' || kind && kind !== (percent ? 'battery' : 'power')) continue;
        if (!percent && !Object.hasOwn(POWER_UNIT,unit)) continue;
        const id = normalize(row.id.slice('sensor.'.length));
        const names = [id, normalize(entry?.translation_key), normalize(row.entityName), normalize(row.name)];
        for (const [role,pattern] of Object.entries(roles)) {
          if ((role === 'soc') !== percent || !names.some(name=>pattern.test(name))) continue;
          const match = id.match(pattern);
          const prefix = match && id.slice(0,match.index);
          const key = device ? `device:${device}` : prefix ? `prefix:${prefix}` : null;
          if (!key) break;
          if (!groups.has(key)) groups.set(key,{});
          const group = groups.get(key);
          // Multiple matching sensors in one role can be duplicate readings. Do not sum or guess.
          group[role] = Object.hasOwn(group,role) ? null : row.id;
          break;
        }
      }
      const systems = [...groups.values()].filter(g=>(g.grid || g.solar) && [g.grid,g.solar,g.battery,g.home].filter(Boolean).length >= 2);
      return systems.length === 1 ? systems[0] : {};
    });
  }
  energySources() {
    return this.memo('energySources',()=>{
      const out = {grid:[],solar:[],battery:[],home:null};
      const rate = src => { const pc = isObj(src.power_config) ? src.power_config : {}; if (pc.stat_rate_from && pc.stat_rate_to) return {from:pc.stat_rate_from,to:pc.stat_rate_to}; if (pc.stat_rate_inverted) return {rate:pc.stat_rate_inverted,inv:true}; const r = pc.stat_rate || src.stat_rate; return r ? {rate:r} : null; };
      for (const src of this.energyPrefs?.energy_sources || []) {
        if (src.type === 'grid') out.grid.push({import:Array.isArray(src.flow_from) ? src.flow_from.map(f=>f.stat_energy_from).filter(Boolean) : [src.stat_energy_from].filter(Boolean),
          export:Array.isArray(src.flow_to) ? src.flow_to.map(f=>f.stat_energy_to).filter(Boolean) : [src.stat_energy_to].filter(Boolean),power:rate(src)});
        if (src.type === 'solar') out.solar.push({stat:src.stat_energy_from,power:rate(src)});
        if (src.type === 'battery') out.battery.push({discharge:src.stat_energy_from,charge:src.stat_energy_to,power:rate(src),soc:src.stat_soc || null,capacity:Number(src.capacity) > 0 ? Number(src.capacity) : null,capEntity:typeof src.entity_capacity === 'string' ? src.entity_capacity : null});
        if (src.type === 'home') out.home = {stat:src.stat_energy_to,power:rate(src)};
      }
      const own = {...(isObj(this.config?.energy_page) ? this.config.energy_page : {}),...this.prefs().energy};
      const ids = v => (Array.isArray(v) ? v : v ? [v] : []).filter(x=>typeof x === 'string');
      // n-ty ręczny czujnik zastępuje czujnik n-tego źródła z panelu; pozostałe źródła i ich statystyki zostają
      ids(own.grid_power).forEach((id,i)=>{ out.grid[i] = {import:[],export:[],...(out.grid[i] || {}),power:{rate:id}}; });
      ids(own.solar_power).forEach((id,i)=>{ out.solar[i] = {stat:null,...(out.solar[i] || {}),power:{rate:id}}; });
      const bpw = ids(own.battery_power), bsoc = ids(own.battery_soc);
      for (let i = 0; i < Math.max(bpw.length,bsoc.length); i++) out.battery[i] = {charge:null,discharge:null,capacity:null,...(out.battery[i] || {}),power:bpw[i] ? {rate:bpw[i]} : out.battery[i]?.power || null,soc:bsoc[i] || out.battery[i]?.soc || null};
      const homeIds = [...new Set(ids(own.home_power))];
      if (homeIds.length === 1) out.home = {...out.home,power:{rate:homeIds[0]}};
      if (homeIds.length > 1) {
        const selected = new Set(homeIds);
        const childrenOf = (id,visited = new Set())=>{
          if (visited.has(id)) return [];
          visited.add(id);
          const members = this.row(id)?.attrs.entity_id;
          const children = Array.isArray(members) ? members : [];
          return children.flatMap(member=>[member,...childrenOf(member,visited)]);
        };
        const counted = new Set(homeIds.flatMap(id=>childrenOf(id)));
        out.selectedPower = homeIds.filter(id=>!counted.has(id) && selected.has(id));
        out.home = {...out.home,power:{sum:out.selectedPower}};
      }
      if (homeIds.length) out.homeFrom = 'settings';
      // Automatic readings fill only unambiguous slots after HA and explicit assignments.
      const auto = this.detectedEnergySensors();
      if (out.grid.length < 2 && !out.grid[0]?.power && auto.grid) out.grid[0] = {import:[],export:[],...out.grid[0],power:{rate:auto.grid}};
      if (out.solar.length < 2 && !out.solar[0]?.power && auto.solar) out.solar[0] = {stat:null,...out.solar[0],power:{rate:auto.solar}};
      if (out.battery.length < 2 && (auto.battery || auto.soc)) {
        const b = out.battery[0] || {charge:null,discharge:null,capacity:null};
        // Keep a manually selected battery paired with its own readings.
        if ((!b.power || b.power.rate === auto.battery) && (!b.soc || b.soc === auto.soc)) {
          out.battery[0] = {...b,power:b.power || (auto.battery ? {rate:auto.battery} : null),soc:b.soc || auto.soc || null};
        }
      }
      if (!out.home?.power && auto.home) out.home = {...out.home,power:{rate:auto.home}};
      // tylko czujnik wskazany wprost (`power_entity`, `energy_page.power`), bez automatu „Mocy teraz”, który zgaduje po nazwie
      const nowId = [this.config?.power_entity,this.config?.energy_page?.power,this.config?.energy?.power].find(id=>typeof id === 'string' && this.row(id));
      if (!out.home?.power && nowId && (out.grid.length || out.solar.length || out.battery.length)) { out.home = {...out.home,power:{rate:nowId}}; out.homeFrom = 'power'; }
      // czujniki liczące odwrotnie (np. Huawei EMMA: plus = ładowanie): `energy_page.invert` i przycisk ⇅ w Ustawieniach
      const flip = new Set([...ids(this.config?.energy_page?.invert),...ids(this.prefs().energy.invert)]);
      for (const p of [...out.grid,...out.solar,...out.battery,out.home].map(x=>x?.power)) if (p?.rate && flip.has(p.rate) && out.homeFrom !== 'power') { p.inv = !p.inv; }
      return out.grid.length || out.solar.length || out.battery.length || out.home || out.selectedPower ? out : null;
    });
  }
  energyGridCosts() {
    const flows = (this.energyPrefs?.energy_sources || []).filter(x=>x.type === 'grid')
      .flatMap(x=>Array.isArray(x.flow_from) ? x.flow_from : [x]).filter(x=>isObj(x) && costStat(x.stat_energy_from));
    return [...new Map(flows.map(flow=>[flow.stat_energy_from,flow])).values()];
  }

  // kandydaci na statystyki: liczniki energii (kWh, rosnące) i narastający koszt (waluta); bez panelu Energia HA
  // podpowiadamy pobór z sieci i zużycie domu po nazwie, a jedyny licznik kosztu bierzemy wprost
  costCandidates() {
    return this.memo('costCandidates',()=>{
      const reg = this._hass?.entities || {};
      const ok = r => r.domain === 'sensor' && !r.hidden && !reg[r.id]?.disabled_by && ['total','total_increasing'].includes(r.attrs.state_class);
      const energy = this.getModel().rows.filter(r=>ok(r) && (r.attrs.device_class === 'energy' || fold(r.attrs.unit_of_measurement || '') in ENERGY_UNIT));
      const money = this.getModel().rows.filter(r=>ok(r) && r.attrs.device_class !== 'energy' && !(fold(r.attrs.unit_of_measurement || '') in ENERGY_UNIT) && (r.attrs.device_class === 'monetary' || costCurrency(String(r.attrs.unit_of_measurement || '').toUpperCase())));
      const pick = (list,want,avoid) => { const hit = list.filter(r=>{ const n = fold(`${r.id} ${r.name}`).replace(/[^a-z0-9]+/g,' '); return want.test(n) && !avoid.test(n); }); return hit.length === 1 ? hit[0].id : null; };
      const avoid = /export|feed|oddan|sprzeda|solar|pv |fotowolt|battery|bateri|magazyn|charge|ev |car |samoch/;
      return {energy,money,grid:pick(energy,/grid|mains|import|from grid|pobor z sieci|z sieci|sieci/,avoid),home:pick(energy,/home|house|load|domu|consumption|zuzycie/,new RegExp(`${avoid.source}|grid|import|sieci`)),cost:money.length === 1 ? money[0].id : null};
    });
  }

  energyCostConfig() {
    let local = null;
    try { local = JSON.parse(localStorage.getItem('aura-domu:energy-costs') || 'null'); } catch {}
    const raw = {...this.config?.energy_page?.costs,...(isObj(local) ? local : {})};
    const price = costNumber(raw.price);
    // bez panelu Energia HA i bez własnego wyboru: statystyki wykryte automatycznie
    const auto = this.energyGridCosts().length ? {} : this.costCandidates();
    return {price:price != null && price >= 0 ? price : null,
      currency:costCurrency(raw.currency || this._hass?.config?.currency),
      grid:costStat(raw.grid) || (raw.grid === '' ? null : auto.grid || null), home:costStat(raw.home) || (raw.home === '' ? null : auto.home || null), cost:costStat(raw.cost) || (raw.cost === '' ? null : auto.cost || null),
      auto:{grid:!costStat(raw.grid) && raw.grid !== '' && Boolean(auto.grid),home:!costStat(raw.home) && raw.home !== '' && Boolean(auto.home),cost:!costStat(raw.cost) && raw.cost !== '' && Boolean(auto.cost)},
      devices:isObj(raw.devices) ? raw.devices : {},
      // początek naliczania po resecie (ms); przyszła albo zła wartość jest pomijana
      since:Number.isFinite(Number(local?.since)) && Number(local.since) > 0 && Number(local.since) <= Date.now() ? Number(local.since) : null};
  }
  // reset: zapisujemy tylko chwilę startu, a koszty i zużycie od tej chwili liczy HA ze swoich statystyk
  setCostSince(value) {
    let cur = null;
    try { cur = JSON.parse(localStorage.getItem('aura-domu:energy-costs') || 'null'); } catch {}
    const next = {...(isObj(cur) ? cur : {})};
    if (value) next.since = value; else delete next.since;
    try { localStorage.setItem('aura-domu:energy-costs',JSON.stringify(next)); } catch { this.toast(T('Nie udało się zapisać ustawień kosztów.')); return; }
    this.energyCostData = null;
    this.toast(T(value ? 'Koszty liczone od teraz.' : 'Przywrócono pełne okresy kosztów.'));
    this.queue();
  }

  setCostStat(key,val) {
    if (!['grid','home','cost'].includes(key) || val && val !== 'none' && !costStat(val)) return;
    let cur = null;
    try { cur = JSON.parse(localStorage.getItem('aura-domu:energy-costs') || 'null'); } catch {}
    const next = {...(isObj(cur) ? cur : {}),[key]:val === 'none' ? '' : val || null};
    try { localStorage.setItem('aura-domu:energy-costs',JSON.stringify(next)); } catch { this.toast(T('Nie udało się zapisać ustawień kosztów.')); return; }
    this.queue();
  }
  saveEnergyCostConfig(data) {
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem('aura-domu:energy-costs') || 'null'); } catch {}
    const keep = k => isObj(saved) && typeof saved[k] === 'string' ? (saved[k] === '' ? 'none' : saved[k]) : '';
    const input = Object.fromEntries(['price','currency','grid','home','cost'].map(key=>[key,data.has(key) ? String(data.get(key) ?? '').trim() : keep(key)]));
    const fields = ['grid','home','cost'];
    const price = costNumber(input.price);
    // bez waluty w formularzu: waluta z Home Assistant (jedno pole mniej do wypełnienia)
    const currency = costCurrency((input.currency || (input.price ? this._hass?.config?.currency || '' : '')).toUpperCase());
    if (fields.some(key=>input[key] && input[key] !== 'none' && !costStat(input[key])) || input.currency && !currency ||
        input.price && (price == null || price < 0 || !currency)) {
      this.toast(T('Sprawdź stawkę, walutę i identyfikatory statystyk.'));
      return;
    }
    try {
      localStorage.setItem('aura-domu:energy-costs',JSON.stringify({price,currency,...Object.fromEntries(fields.map(key=>[key,input[key] === 'none' ? '' : input[key] || null])),...(isObj(saved) && saved.since ? {since:saved.since} : {})}));
    } catch {
      this.toast(T('Nie udało się zapisać ustawień kosztów.'));
      return;
    }
    this.toast(T('Zapisano ustawienia kosztów.'));
    this.queue();
  }

  energyCostPlan(e) {
    const cfg = this.energyCostConfig(), haCurrency = costCurrency(this._hass?.config?.currency);
    const grid = this.energyGridCosts();
    const hasTariff = cfg.price != null && cfg.currency || grid.some(x=>x.entity_energy_price || x.stat_cost || costNumber(x.number_energy_price) != null);
    const costSources = cfg.cost ? [{id:cfg.cost}] : grid.map(flow=>{
      const id = costStat(flow.stat_cost) || costStat(this.energyCostSensors?.[flow.stat_energy_from]);
      const fixed = costNumber(flow.number_energy_price);
      // A current dynamic price cannot be used to reconstruct costs.
      if (flow.entity_energy_price) return {id};
      return {id,energy:flow.stat_energy_from,price:cfg.price ?? fixed,currency:cfg.price != null ? cfg.currency : haCurrency};
    });
    const sources = !cfg.cost && cfg.grid && cfg.price != null && cfg.currency && !grid.some(flow=>flow.entity_energy_price || flow.stat_cost || this.energyCostSensors?.[flow.stat_energy_from])
      ? [{energy:cfg.grid,price:cfg.price,currency:cfg.currency}] : costSources;
    const src = this.energySources();
    // Only present a whole-home total when its meter is known, or the complete energy balance is available.
    const home = cfg.home || costStat(src?.home?.stat);
    const balance = !home && src?.grid.length && src.grid.every(g=>g.import.length) && src.solar.every(x=>x.stat) &&
      src.battery.every(x=>x.charge && x.discharge) ? [
        ...src.grid.flatMap(x=>x.import.map(id=>[id,1])), ...src.grid.flatMap(x=>x.export.map(id=>[id,-1])),
        ...src.solar.map(x=>[x.stat,1]), ...src.battery.flatMap(x=>[[x.discharge,1],[x.charge,-1]]),
      ] : [];
    const consumption = home ? [[home,1]] : new Set(balance.map(x=>x[0])).size === balance.length ? balance : [];
    const knownCosts = new Map();
    for (const d of this.energyPrefs?.device_consumption || []) if (costStat(d.stat_consumption)) {
      const id = costStat(d.stat_cost) || costStat(this.energyCostSensors?.[d.stat_consumption]);
      if (id) knownCosts.set(d.stat_consumption,{id,name:d.name || d.stat_consumption});
    }
    for (const [meter,cost] of Object.entries(cfg.devices)) if (costStat(meter) && costStat(cost)) {
      knownCosts.set(meter,{id:costStat(cost),name:this.row(meter) ? this.labelFor(this.row(meter)) : meter});
    }
    const used = new Set(sources.map(x=>x.id).filter(Boolean));
    if (e.el_cost) used.add(e.el_cost);
    const devices = [...knownCosts.values()].filter(d=>!used.has(d.id) && used.add(d.id)).slice(0,20);
    const ownSensors = Object.keys(COST_SENSORS).some(k=>typeof this.prefs().energy[k] === 'string');
    return {enabled:e.costs !== false && Boolean(hasTariff || cfg.cost || cfg.home || e.el_cost || devices.length || ownSensors),cfg,sources,consumption,devices};
  }

  async loadEnergyCosts(plan) {
    const hass = this._hass;
    if (!hass?.callWS) return;
    const unique = xs => [...new Set(xs.filter(Boolean))];
    const energy = unique([...plan.consumption.map(x=>x[0]),...plan.sources.filter(x=>x.price != null && x.currency).map(x=>x.energy)]);
    const costs = unique([...plan.sources.map(x=>x.id),...plan.devices.map(x=>x.id)]);
    const since = plan.cfg?.since || null;
    const day = this.dayKey(Date.now()), key = JSON.stringify([day,energy,costs,since]);
    const connection = hass.connection;
    const recent = this.energyCostData;
    if (recent?.key === key && recent.connection === connection && Date.now() - recent.at < 300000 ||
        this.energyCostRequest?.key === key && this.energyCostRequest.connection === connection) return;
    const req = {key,connection};
    this.energyCostRequest = req;
    const result = {key,day,connection,at:Date.now(),currency:Object.create(null),energy:{day:Object.create(null),month:Object.create(null)},costs:{day:Object.create(null),month:Object.create(null)}};
    const call = async msg => { try { return await hass.callWS(msg); } catch { return null; } };
    try {
      const ids = unique([...energy,...costs]);
      const meta = new Map();
      const metadata = ids.length ? await call({type:'recorder/get_statistics_metadata',statistic_ids:ids}) : [];
      for (const x of Array.isArray(metadata) ? metadata : []) meta.set(x.statistic_id,x.statistics_unit_of_measurement);
      const jobs = [];
      for (const id of costs) {
        const currency = costCurrency(meta.get(id) ?? this.row(id)?.attrs?.unit_of_measurement);
        if (currency) { result.currency[id] = currency; jobs.push(['costs',id]); }
      }
      for (const id of energy) {
        const unit = meta.get(id) ?? this.row(id)?.attrs?.unit_of_measurement;
        // HA normalizes known energy units to kWh; an unknown unit is not a kWh reading.
        if (['Wh','kWh','MWh','GWh','J','kJ','MJ','GJ'].includes(unit)) jobs.push(['energy',id]);
      }
      for (const period of ['day','month']) {
        for (let i = 0; i < jobs.length; i += 8) await Promise.all(jobs.slice(i,i + 8).map(async ([kind,id])=>{
          // po resecie w tym dniu albo miesiącu: zmiana statystyki od chwili resetu, a nie od początku okresu
          const start = new Date(); start.setHours(0,0,0,0); if (period === 'month') start.setDate(1);
          const span = since && since > start.getTime() ? {fixed_period:{start_time:new Date(since).toISOString()}} : {calendar:{period}};
          const reading = await call({type:'recorder/statistic_during_period',statistic_id:id,...span,types:['change'],
            ...(kind === 'energy' ? {units:{energy:'kWh'}} : {})});
          result[kind][period][id] = costNumber(reading?.change);
        }));
      }
      if (this.energyCostRequest === req && this._hass?.connection === connection) {
        this.energyCostData = result;
        this.queue();
      }
    } finally {
      if (this.energyCostRequest === req) this.energyCostRequest = null;
    }
  }

  energyCostSummary(plan,e) {
    const day = this.dayKey(Date.now());
    const current = this.energyCostData;
    const data = current?.day === day && current.connection === this._hass?.connection ? current : null;
    const recorded = (id,period) => {
      const value = data?.costs[period][id], currency = data?.currency[id];
      return value != null && currency ? {value,currency,estimate:false} : null;
    };
    const total = period => {
      const seen = new Set();
      const sources = plan.sources.filter(x=>{
        const id = x.id || x.energy;
        return !id || !seen.has(id) && seen.add(id);
      });
      return costJoin(sources.map(x=>{
        const actual = recorded(x.id,period);
        const kwh = data?.energy[period][x.energy];
        return actual || (kwh != null && kwh >= 0 && x.price != null && x.currency && Number.isFinite(kwh * x.price)
          ? {value:kwh * x.price,currency:x.currency,estimate:true} : null);
      }));
    };
    const legacy = this.row(e.el_cost), value = available(legacy) ? costNumber(legacy.state) : null;
    const currency = costCurrency(legacy?.attrs?.unit_of_measurement);
    const today = total('day') || (value != null && currency ? {value,currency,estimate:false} : null);
    const month = total('month');
    const since = plan.cfg?.since, monthStart = new Date(); monthStart.setHours(0,0,0,0); monthStart.setDate(1);
    const days = since && since > monthStart.getTime() ? this.dayDiff(this.dayKey(since)) * -1 + 1 : Number(day.slice(-2));
    const mean = month ? {...month,value:month.value / Math.max(1,days)} : null;
    const kwh = period => {
      const readings = plan.consumption.map(([id,sign])=>{
        const value = data?.energy[period][id];
        return value != null && value >= 0 ? value * sign : null;
      });
      if (!readings.length || readings.some(x=>x == null)) return null;
      const value = readings.reduce((sum,x)=>sum + x,0);
      return Number.isFinite(value) && value >= 0 ? value : null;
    };
    // czujniki kosztu wskazane w Ustawieniach: odczyt z HA zamiast wyliczenia (np. z opustem albo z własnej taryfy)
    const own = key => { const r = this.row(this.prefs().energy[key]); const v = available(r) ? costNumber(r.state) : null, c = costCurrency(r?.attrs.unit_of_measurement) || costCurrency(this._hass?.config?.currency); return r && v != null && c ? {value:v,currency:c,estimate:false} : null; };
    const ownToday = own('cost_today'), ownMonth = own('cost_month'), forecast = own('cost_forecast');
    return {today:ownToday || today,month:ownMonth || month,mean:ownMonth ? {...ownMonth,value:ownMonth.value / Math.max(1,days)} : mean,forecast,totalToday:kwh('day'),totalMonth:kwh('month'),
      devices:plan.devices.map(d=>({...d,today:recorded(d.id,'day'),month:recorded(d.id,'month')}))};
  }

  renderEnergyCosts(e) {
    const plan = this.energyCostPlan(e);
    if (e.costs === false) {
      this.setHTML('#energy-cost-settings','');
      this.setHTML('#energy-cost-results','');
      return;
    }
    const input = (key,label,type = 'text',attrs = '')=>`<label>${T(label)}<input class="ed-input" name="${key}" type="${type}" value="${escapeHTML(plan.cfg[key] ?? '')}" ${attrs}></label>`;
    // statystyki z listy (bez wpisywania identyfikatorów): Automatycznie / Brak / wykryte liczniki
    const cand = this.costCandidates(), haGrid = this.energyGridCosts().length > 0;
    const pickStat = (key,label,list) => {
      const own = plan.cfg.auto?.[key] ? '' : plan.cfg[key] ?? 'none', autoName = plan.cfg.auto?.[key] ? (this.row(plan.cfg[key])?.name || plan.cfg[key]) : '';
      const ids = [...new Set([...(own && own !== 'none' ? [own] : []),...list.map(r=>r.id)])].slice(0,6);
      const opt = (val,text) => `<button class="preset" type="button" data-act="cost-stat" data-key="${key}" data-val="${escapeHTML(val)}" aria-pressed="${own === val}">${escapeHTML(text)}</button>`;
      return `<div class="cost-stat"><span>${T(label)}</span><div class="modes">${opt('',haGrid && key !== 'cost' ? T('Z panelu Energia HA') : autoName ? `${T('Automatycznie')}: ${autoName}` : T('Automatycznie'))}${opt('none',T('Brak'))}${ids.map(id=>opt(id,this.row(id)?.name || id)).join('')}</div></div>`;
    };
    // przerysowanie (np. „Stuknij ponownie, aby wyzerować”) nie może zwijać otwartych ustawień
    const costOpen = Boolean(this.$('#energy-cost-settings > details')?.open);
    this.setHTML('#energy-cost-settings',`<details class="tile wide-tile"${costOpen ? ' open' : ''}><summary>${T('Ustawienia kosztów energii')}</summary>
      <p class="note-line">${T('Najprościej: wskaż czujniki kosztu z Home Assistant, np. koszt miesiąca z opustem albo prognozę rachunku. Zapis: Twoje konto HA.')}</p>
      <div class="cost-sensors">${Object.entries(COST_SENSORS).map(([key,label])=>`<div class="ui-pref"><p>${escapeHTML(T(label))}</p>${this.pickButton('cost',`cost-pick`,key)}</div>`).join('')}</div>
      <p class="note-line">${T('Bez czujników Aura liczy koszt sama: z ceny za kWh albo ze statystyk Home Assistant.')}</p>
      <form class="energy-cost-form">${input('price','Stała cena za kWh','number','min="0" step="any"')}
      ${input('currency','Waluta (puste = z Home Assistant)','text',`maxlength="3" placeholder="${escapeHTML(this._hass?.config?.currency || 'EUR')}"`)}
      ${pickStat('grid','Statystyka poboru z sieci',cand.energy)}
      ${pickStat('home','Statystyka zużycia domu',cand.energy)}
      ${pickStat('cost','Statystyka narastającego kosztu',cand.money)}
      <button class="preset" type="submit">${T('Zapisz')}</button></form>
      <small>${T('Stała cena daje szacunek. Do taryf dynamicznych użyj statystyki kosztu z HA.')}</small>
      <div class="cost-reset"><p class="note-line">${escapeHTML(plan.cfg.since ? T('Liczone od: {d}',{d:`${this.f1Day(plan.cfg.since)} ${this.time(plan.cfg.since)}`}) : T('Liczone od początku dnia i miesiąca.'))}</p>
      <p class="note-line">${T('Reset zaczyna liczenie kosztów i zużycia od teraz. Ceny, czujniki i historia w Home Assistant zostają.')}</p>
      <div class="device-actions"><button class="mini${this.lockArm === 'cost-reset' ? ' arm' : ''}" type="button" data-act="cost-reset">${icon('arrow')}${T(this.lockArm === 'cost-reset' ? 'Stuknij ponownie, aby wyzerować' : 'Zeruj naliczanie')}</button>${plan.cfg.since ? `<button class="mini" type="button" data-act="cost-reset-undo">${T('Przywróć pełne okresy')}</button>` : ''}</div></div></details>`);
    if (!plan.enabled) { this.setHTML('#energy-cost-results',''); return; }
    void this.loadEnergyCosts(plan);
    const result = this.energyCostSummary(plan,e);
    const label = x=>x ? new Intl.NumberFormat(loc(),{style:'currency',currency:x.currency,currencyDisplay:'code'}).format(x.value)
      + (x.estimate ? ` · ${T('Szacunek')}` : ` · ${T('Odczyt')}`) : '—';
    const energy = value=>value == null ? '—' : format(value,'kWh');
    const item = (title,value)=>`<div><span>${T(title)}</span><b>${escapeHTML(value)}</b></div>`;
    const devices = result.devices.length ? `<h3>${T('Koszty urządzeń')}</h3><div class="device-rows">${result.devices.map(d=>
      `<div><span>${escapeHTML(d.name)}</span><b>${escapeHTML(`${T('Dziś')}: ${label(d.today)} · ${T('Miesiąc')}: ${label(d.month)}`)}</b></div>`).join('')}</div>` : '';
    const sinceNote = plan.cfg.since ? `<p class="note-line cost-since">${escapeHTML(T('Liczone od: {d}',{d:`${this.f1Day(plan.cfg.since)} ${this.time(plan.cfg.since)}`}))}</p>` : '';
    const rows = item('Całkowite zużycie domu dziś',energy(result.totalToday)) + item('Całkowite zużycie domu w miesiącu',energy(result.totalMonth))
      + item('Koszt prądu dziś',label(result.today)) + item('Koszt prądu w miesiącu',label(result.month)) + item('Średni dzienny koszt w miesiącu',label(result.mean))
      + (result.forecast ? item('Prognoza rachunku',label(result.forecast)) : '');
    this.setHTML('#energy-cost-results',this.block('Koszty energii','bolt',
      `<article class="tile wide-tile"><div class="card-body">${sinceNote}<div class="device-rows">${rows}</div>${devices}
      <small>${T('Koszt poboru z sieci. Średnia obejmuje dni od początku miesiąca, w tym dzisiejszy dzień.')}</small></div></article>`));
  }

  // gaz i urządzenia z panelu Energia. Gaz albo lista `devices` w `energy_page` mają pierwszeństwo (pusta lista wyłącza urządzenia)
  energyExtras() {
    return this.memo('energyExtras',()=>{
      const e = this.config?.energy_page || this.config?.energy || {}, P = this.energyPrefs || {}, text = v => typeof v === 'string' && v ? v : null, seen = new Set();
      const gas = e.gas_today_kwh || e.gas_today_m3 ? [] : [...new Set((Array.isArray(P.energy_sources) ? P.energy_sources : []).filter(x=>x?.type === 'gas').map(x=>text(x.stat_energy_from)).filter(Boolean))];
      const devices = Array.isArray(e.devices) ? [] : (Array.isArray(P.device_consumption) ? P.device_consumption : [])
        .map(x=>({stat:text(x?.stat_consumption),name:text(x?.name),rate:text(x?.stat_rate)}))
        .filter(x=>x.stat && !this.row(x.stat)?.hidden && !seen.has(x.stat) && seen.add(x.stat));
      return {gas,devices};
    });
  }
  gasVolume() { return this._hass?.config?.unit_system?.length === 'mi' ? 'ft³' : 'm³'; }
  // zużycie gazu dziś, osobno dla kWh i objętości; brak jednego odczytu daje „—”, a nie zaniżoną sumę
  gasToday(day) {
    const sums = {};
    for (const id of this.energyExtras().gas) {
      const unit = String(this.gasUnits?.[id] || this.row(id)?.attrs.unit_of_measurement || '');
      const key = /^[kMGT]?(Wh|J|cal)$/.test(unit) ? 'kWh' : /^(m³|ft³|CCF|MCF|L|gal)$/.test(unit) ? this.gasVolume() : null;
      if (!key || day[id] == null) return '—';
      sums[key] = (sums[key] || 0) + day[id];
    }
    return Object.entries(sums).map(([unit,v])=>format(v,unit)).join(' · ') || '—';
  }
  energyDeviceTiles(day) {
    const list = this.energyExtras().devices.map(d=>({...d,row:this.row(d.stat),today:day[d.stat] ?? null,now:d.rate ? this.watts(d.rate) : undefined}));
    // najpierw urządzenia z największym zużyciem, na końcu te bez odczytu
    list.sort((a,b)=>(b.today ?? -Infinity) === (a.today ?? -Infinity) ? 0 : (b.today ?? -Infinity) - (a.today ?? -Infinity));
    return list.slice(0,40).map(d=>{
      const state = [`${T('dziś')} ${d.today == null ? '—' : format(d.today,'kWh')}`,d.now !== undefined && fmtW(d.now)].filter(Boolean).join(' · ');
      if (d.row) return this.entityTile(d.row,{name:d.name || undefined,glyph:'bolt',toggle:false,state});
      return `<article class="entity"><div class="entity-main"><span class="entity-icon">${icon('bolt')}</span><span class="entity-text"><span class="entity-name">${escapeHTML(d.name || d.stat)}</span><span class="entity-state">${escapeHTML(state)}</span></span></div></article>`;
    }).join('');
  }
  watts(id) {
    const row = this.row(id), unit = fold(row?.attrs.unit_of_measurement || 'W');
    if (!available(row) || !(unit in POWER_UNIT) || !Number.isFinite(Number(row.state))) return null;
    return Number(row.state) * POWER_UNIT[unit];
  }
  powerOf(p) {
    if (!p) return undefined;
    // suma kilku czujników: brak któregokolwiek odczytu = brak sumy (nie zaniżone 0 W)
    if (Array.isArray(p.sum)) { if (!p.sum.length) return undefined; let t = 0; for (const id of p.sum) { const w = this.watts(id); if (w == null) return null; t += w; } return t; }
    if (p.from) { const a = this.watts(p.from), b = this.watts(p.to); return a == null || b == null ? null : a - b; }
    const w = this.watts(p.rate);
    return w == null ? null : p.inv ? -w : w;
  }
  // samochody elektryczne: `energy_page.ev` (lista {name, soc, power, range, charging}), ustawienia Aura (energy.ev),
  // a domyślnie rozpoznane auta (czujnik baterii %, moc ładowania, zasięg, stan ładowania) i ładowarki znanych integracji.
  // `ev: false` wyłącza. Auto bez czujnika baterii (np. tylko lokalizacja) nie jest pokazywane.
  evList() {
    return this.memo('ev',()=>{
      // pierwszeństwo: `energy_page.ev` w konfiguracji pulpitu (admin, dla wszystkich), potem ustawienia konta, potem automat
      const cfg = this.config?.energy_page?.ev !== undefined ? this.config.energy_page.ev : this.prefs().energy.ev;
      if (cfg === false) return [];
      const one = v => typeof v === 'string' && v ? v : Array.isArray(v) && typeof v[0] === 'string' ? v[0] : null;
      if (Array.isArray(cfg)) return cfg.filter(isObj).map(x=>({name:typeof x.name === 'string' ? x.name : '',soc:one(x.soc),power:one(x.power),range:one(x.range),charging:one(x.charging)}));
      const reg = this._hass?.entities || {}, devs = this._hass?.devices || {}, m = this.getModel();
      const byDev = new Map();
      for (const e of Object.values(reg)) if (e?.device_id && m.byId.has(e.entity_id) && !m.byId.get(e.entity_id).hidden) { if (!byDev.has(e.device_id)) byDev.set(e.device_id,[]); byDev.get(e.device_id).push(m.byId.get(e.entity_id)); }
      const key = r => fold(`${r.id.split('.')[1]} ${reg[r.id]?.translation_key || ''} ${r.name}`);
      const pick = (rows,test,prefer) => { const all = rows.filter(test); return all.find(r=>prefer.test(key(r))) || all[0] || null; };
      const cars = [...(this.vehicleDevs || [])].map(dev=>{
        const rows = byDev.get(dev) || [];
        const soc = pick(rows,r=>r.domain === 'sensor' && r.attrs.device_class === 'battery' && r.attrs.unit_of_measurement === '%' && !/12v|aux|key|kluczyk|tpms|tire|opon/.test(key(r)),/battery_level|state_of_charge|(^|_)soc|charge_level|bateria|battery/);
        if (!soc) return null;
        const power = pick(rows,r=>r.domain === 'sensor' && r.attrs.device_class === 'power',/charg|ladow/);
        const range = pick(rows,r=>r.domain === 'sensor' && r.attrs.device_class === 'distance' && /range|zasieg/.test(key(r)),/range|zasieg/);
        const charging = pick(rows,r=>r.domain === 'binary_sensor' && ['battery_charging','plug'].includes(r.attrs.device_class) || r.domain === 'sensor' && /charging_state|charge_state|charging_status|charger_state|stan_ladowania/.test(key(r)),/charging|ladow/);
        const d = devs[dev] || {};
        return {name:d.name_by_user || d.name || soc.name,soc:soc.id,power:power?.id || null,range:range?.id || null,charging:charging?.id || null};
      }).filter(Boolean);
      // ładowarka bez auta w HA albo jedno auto + jedna ładowarka: moc ładowania z ładowarki
      const chargers = [...byDev.entries()].filter(([dev,rows])=>!this.vehicleDevs?.has(dev) && rows.some(r=>CHARGER_PLATFORMS.test(reg[r.id]?.platform || '')))
        .map(([dev,rows])=>({dev,power:pick(rows,r=>r.domain === 'sensor' && r.attrs.device_class === 'power',/charg|ladow|power|moc/)})).filter(c=>c.power);
      return [...cars,...chargers.map(c=>({name:devs[c.dev]?.name_by_user || devs[c.dev]?.name || this.labelFor(c.power),soc:null,power:c.power.id,range:null,charging:null,charger:true}))];
    });
  }
  // stan auta: bateria %, moc ładowania (W), zasięg, ładuje / podłączony / nie ładuje (tylko gdy wiadomo)
  evState(ev) {
    const soc = this.row(ev.soc), range = this.row(ev.range), ch = this.row(ev.charging);
    const power = ev.power ? this.watts(ev.power) : undefined;
    const st = fold(ch?.state || '').replace(/[\s-]+/g,'_');
    let charging = null, plugged = null;
    if (ch?.domain === 'binary_sensor' && available(ch)) { if (ch.attrs.device_class === 'plug') plugged = ch.state === 'on'; else charging = ch.state === 'on'; }
    else if (ch && available(ch)) {
      charging = /^(charging|on|laduje|ladowanie)$/.test(st);
      plugged = /^(charging|connected|plugged|plugged_in|stopped|complete|completed|nopower|no_power|ready|podlaczony)$/.test(st) ? true : /^(disconnected|unplugged|odlaczony)$/.test(st) ? false : null;
    }
    if (charging == null && power != null) charging = power > 50;
    return {name:ev.name,charger:Boolean(ev.charger),soc:available(soc) && Number.isFinite(Number(soc.state)) ? Number(soc.state) : null,power,
      range:available(range) && Number.isFinite(Number(range.state)) ? format(range.state,range.attrs.unit_of_measurement || '') : null,charging,plugged};
  }

  // moc teraz: undefined = źródło nie ma czujnika mocy, null = jest, ale brak odczytu. Bez zgadywania: dom liczony tylko,
  // gdy znane są wszystkie składniki (sieć, każda fotowoltaika, każdy magazyn)
  energyNow() {
    const src = this.energySources();
    if (!src) return null;
    // suma źródeł jednego rodzaju: żadne nie ma czujnika = undefined; któreś bez czujnika albo bez odczytu = null (niepełne)
    const total = list => { if (!list.length || list.every(v=>v === undefined)) return undefined; let t = 0; for (const v of list) { if (v == null) return null; t += v; } return t; };
    const grid = total(src.grid.map(g=>this.powerOf(g.power)));
    const solarAll = src.solar.map(x=>this.powerOf(x.power)), solar = total(solarAll);
    const batteries = src.battery.map(b=>{ const soc = this.row(b.soc); return {power:this.powerOf(b.power),soc:available(soc) && Number.isFinite(Number(soc.state)) ? Number(soc.state) : null,capacity:b.capacity ?? (Number(this.row(b.capEntity)?.state) > 0 ? Number(this.row(b.capEntity).state) : null),name:soc ? this.labelFor(soc) : ''}; });
    const battery = total(batteries.map(b=>b.power));
    let home = src.home?.power ? this.powerOf(src.home.power) : undefined;
    if (home === undefined && grid != null && !solarAll.some(v=>v == null) && !batteries.some(b=>b.power == null)) home = grid + (solar || 0) + (battery || 0);
    // odwrotnie: znane zużycie domu (np. Huawei EMMA) bez czujnika mocy sieci — sieć tylko wtedy, gdy znamy też PV i magazyn
    let gridNow = grid;
    // tylko przy falowniku (PV albo magazyn): bez nich suma gniazdek nie jest poborem z sieci, więc sieć zostaje „—”
    if (grid === undefined && src.grid.length && home != null && (src.solar.length || src.battery.length) && !solarAll.some(v=>v == null) && !batteries.some(b=>b.power == null)) gridNow = home - (solar || 0) - (battery || 0);
    const withSoc = batteries.filter(b=>b.soc != null);
    // jak w panelu Energia HA: średnia z magazynów, które podają stan naładowania, ważona pojemnością;
    // magazyn bez pojemności liczy się ze średnią pojemnością pozostałych (albo 1, gdy żaden jej nie ma)
    const caps = withSoc.map(b=>b.capacity).filter(c=>c > 0), fill = caps.length ? caps.reduce((a,c)=>a + c,0) / caps.length : 1;
    const soc = !withSoc.length ? (batteries.length === 1 ? null : undefined)
      : withSoc.reduce((a,b)=>a + b.soc * (b.capacity > 0 ? b.capacity : fill),0) / withSoc.reduce((a,b)=>a + (b.capacity > 0 ? b.capacity : fill),0);
    // ładowanie aut na diagramie: suma tylko wtedy, gdy nie ma ryzyka podwójnego liczenia — same ładowarki, same auta
    // albo ręczna lista `energy_page.ev` (każda pozycja to jedno źródło). Auta i ładowarki z czujnikiem mocy naraz, bez
    // wskazania, co czym jest ładowane = suma nieznana („—”); kafle pokazują każde urządzenie osobno
    const evs = this.evList().map(ev=>this.evState(ev)), withPower = evs.filter(e=>e.power !== undefined);
    let ev;
    if (withPower.length) {
      const mixed = withPower.some(e=>e.charger) && withPower.some(e=>!e.charger);
      ev = mixed || withPower.some(e=>e.power == null) ? null : withPower.reduce((a,e)=>a + e.power,0);
    }
    return {grid:gridNow,solar,battery,batteries,home:home ?? null,soc:soc ?? null,evs,ev,src};
  }
  // energia dziś: zmiana statystyk HA od północy (recorder/statistic_during_period), odświeżana co 5 min
  async loadEnergyDay() {
    const src = this.energySources() || {grid:[],solar:[],battery:[]}, extras = this.energyExtras();
    if (!this._hass?.callWS || this.energyDayBusy) return;
    const day = this.dayKey(Date.now());
    const stats = [...new Set([...extras.gas,...extras.devices.map(d=>d.stat),...src.grid.flatMap(g=>[...g.import,...g.export]),...src.solar.map(x=>x.stat),...src.battery.flatMap(b=>[b.charge,b.discharge]),src.home?.stat].filter(Boolean))];
    if (!stats.length || this.energyDayFor === day && Date.now() - this.energyDayAt < 5 * 60e3 && stats.every(id=>id in (this.energyDay || {}))) return;
    this.energyDayBusy = true;
    const res = {};
    await Promise.all(stats.map(id=>Promise.resolve(this._hass.callWS({type:'recorder/statistic_during_period',statistic_id:id,calendar:{period:'day'},types:['change'],units:{energy:'kWh',volume:this.gasVolume()}}))
      .then(r=>{ res[id] = Number.isFinite(Number(r?.change)) && r?.change != null ? Number(r.change) : null; }).catch(()=>{ res[id] = null; })));
    this.energyDay = res; this.energyDayFor = day; this.energyDayAt = Date.now(); this.energyDayBusy = false;
    this.queue();
  }
  energyToday() {
    void this.loadEnergyDay();
    const src = this.energySources(), d = this.energyDayFor === this.dayKey(Date.now()) ? this.energyDay || {} : {};
    if (!src) return null;
    // każde źródło: lista statystyk albo null (brak). Żadne nie ma = undefined; któreś nie ma albo brak wartości = null.
    // Wyjątek: oddawanie do sieci jest opcjonalne (sieć bez eksportu to 0, nie brak danych)
    const sum = list => { if (!list.length || list.every(x=>x == null)) return undefined; let t = 0; for (const id of list.flat()) { if (id == null || d[id] == null) return null; t += d[id]; } return t; };
    const gridIn = sum(src.grid.map(g=>g.import?.length ? g.import : null)), gridOut = sum(src.grid.filter(g=>g.export?.length).map(g=>g.export));
    const solar = sum(src.solar.map(x=>x.stat || null)), charge = sum(src.battery.map(b=>b.charge || null)), discharge = sum(src.battery.map(b=>b.discharge || null));
    let home = src.home?.stat ? sum([src.home.stat]) : undefined;
    // dom liczymy tylko, gdy każde istniejące źródło ma dzienną statystykę (PV bez statystyki ≠ PV z zerem)
    const known = (n,v) => !n || v != null;
    if (home === undefined && gridIn != null && gridOut !== null && known(src.solar.length,solar) && known(src.battery.length,charge) && known(src.battery.length,discharge)) home = gridIn - (gridOut || 0) + (solar || 0) + (discharge || 0) - (charge || 0);
    return {gridIn,gridOut,solar,charge,discharge,home:home ?? null};
  }
  // diagram przepływu: węzły tylko dla posiadanych źródeł, kropki płyną w kierunku energii, szybciej przy większej mocy.
  // Struktura (węzły, kierunki, tempo w progach) jest stała między odświeżeniami — liczby wpisujemy osobno, żeby animacja
  // nie startowała od nowa przy każdej zmianie stanu. Zwraca {html, labels}.
  energyDiagram(now) {
    if (!now || this.config?.energy_flow === false) return null;
    const src = now.src;
    const hasEv = now.ev !== undefined;
    if (!src.solar.length && !src.battery.length && !hasEv) return null;
    const C = {grid:'var(--accent)',solar:'var(--warn)',battery:'var(--good)',home:'var(--hot)',ev:'var(--accent)'};
    const pos = {grid:[52,118],home:[288,118],solar:[170,34],battery:[170,202],ev:[288,206]}, hub = [170,118];
    const seg = {grid:`M74 118H162`,home:`M178 118H266`,solar:`M170 56V110`,battery:`M170 180V126`,ev:`M288 140V184`};
    const tempo = w => Math.round(Math.max(.8,Math.min(5,6 - Math.log10(Math.max(1,Math.abs(w))) * 1.2)) * 4) / 4;
    // kierunek względem ścieżki: +1 = jak narysowana (do środka / do domu), −1 = odwrotnie, 0 = brak przepływu, null = brak odczytu
    const flows = {home:now.home};
    if (src.grid.length) flows.grid = now.grid;
    if (src.solar.length) flows.solar = now.solar;
    if (src.battery.length) flows.battery = now.battery;
    if (hasEv) flows.ev = now.ev;
    const line = key => {
      const w = flows[key], dir = w == null ? null : Math.abs(w) < 5 ? 0 : w > 0 ? 1 : -1;
      if (!dir) return `<path class="ln${dir === null ? ' off' : ''}" d="${seg[key]}"/>`;
      const d = tempo(w), pts = dir > 0 ? '0;1' : '1;0';
      const dots = [0,1,2].map(i=>`<circle r="3.3" fill="${C[key]}"><animateMotion dur="${d}s" begin="${(-i * d / 3).toFixed(2)}s" repeatCount="indefinite" keyPoints="${pts}" keyTimes="0;1" calcMode="linear" path="${seg[key]}"/></circle>`).join('');
      return `<path class="ln" d="${seg[key]}" style="stroke:${C[key]};stroke-opacity:.35"/>${dots}`;
    };
    const glyph = {grid:'pylon',home:'home',solar:'sun',battery:'battery',ev:'car'};
    const node = key => { const [x,y] = pos[key]; return `<circle class="nd" cx="${x}" cy="${y}" r="21"/><g transform="translate(${x - 10.8} ${y - 10.8}) scale(.9)" style="color:${C[key]}"><path class="ic" d="${glyphs[glyph[key]]}"/></g>`; };
    const keys = Object.keys(flows);
    const labelAt = {grid:[52,156],home:hasEv ? [288,74] : [288,156],solar:[226,30],battery:[226,198],ev:[288,244]};
    const html = `<svg class="flow-svg" viewBox="0 0 340 ${hasEv ? 266 : 236}" role="img" aria-label="">${keys.map(line).join('')}<circle cx="${hub[0]}" cy="${hub[1]}" r="4" fill="currentColor" fill-opacity=".3"/>${keys.map(node).join('')}
      ${keys.map(k=>{ const [x,y] = labelAt[k]; return `<text class="lb" x="${x}" y="${y}" data-k="${k}"></text><text class="sub" x="${x}" y="${y + 14}" data-k="${k}-s"></text>`; }).join('')}</svg>`;
    const name = {grid:'Sieć',home:'Dom',solar:'Fotowoltaika',battery:'Magazyn energii',ev:'Samochód'};
    const sub = {grid:now.grid == null || Math.abs(now.grid) < 5 ? T('Sieć') : T(now.grid > 0 ? 'pobór z sieci' : 'oddawanie do sieci'),home:T('Dom'),solar:T('Fotowoltaika'),
      battery:now.soc != null ? `${format(now.soc)}% · ${T(now.battery == null || Math.abs(now.battery) < 5 ? 'Magazyn energii' : now.battery > 0 ? 'rozładowanie' : 'ładowanie')}` : T('Magazyn energii'),
      ev:(()=>{ const e = (now.evs || []).find(x=>x.soc != null); return e ? `${format(e.soc)}% · ${T(e.charging ? 'ładuje' : 'Samochód')}` : T('Samochód'); })()};
    const labels = {};
    for (const k of keys) { labels[k] = fmtW(flows[k] == null ? null : Math.abs(flows[k])); labels[`${k}-s`] = sub[k]; }
    labels.aria = keys.map(k=>`${T(name[k])} ${labels[k]}${labels[`${k}-s`] !== T(name[k]) ? ` (${labels[`${k}-s`]})` : ''}`).join(', ');
    return {html,labels};
  }
  // wpisanie liczb do narysowanego diagramu
  fillDiagram(labels) {
    const svg = this.$('#energy-flow svg');
    if (!svg || !labels) return;
    for (const el of svg.querySelectorAll('[data-k]')) if (el.textContent !== labels[el.dataset.k]) el.textContent = labels[el.dataset.k] ?? '';
    svg.setAttribute('aria-label',labels.aria);
    if (this.idle) try { svg.pauseAnimations(); } catch {}
  }

  // kafle przepływu energii: tylko dla źródeł, które dom ma; „—”, gdy brak odczytu
  energyFlowTiles(tile) {
    const now = this.energyNow();
    if (!now) return this.evTiles(tile,this.evList().map(ev=>this.evState(ev)));
    const src = now.src, day = this.energyToday() || {}, kwh = v => v == null ? '—' : format(v,'kWh');
    const out = [];
    // ustawiony czujnik domu bez odczytu: kafelek z „—”, a nie znikający albo z fikcyjnym 0 W
    const hasHome = now.home != null || day.home != null || Boolean(src.home?.power);
    if (hasHome) out.push(tile('home','Dom',fmtW(now.home),[day.home !== undefined && ['Dziś',kwh(day.home)]],now.home > 0));
    if (src.grid.length) out.push(tile('pylon','Sieć',now.grid == null ? '—' : fmtW(Math.abs(now.grid)),[
      now.grid != null && now.grid !== 0 && ['Teraz',T(now.grid > 0 ? 'pobór z sieci' : 'oddawanie do sieci')],
      day.gridIn !== undefined && ['Pobrano dziś',kwh(day.gridIn)],day.gridOut !== undefined && ['Oddano dziś',kwh(day.gridOut)]],now.grid > 0));
    if (src.solar.length) out.push(tile('sun','Fotowoltaika',fmtW(now.solar),[day.solar !== undefined && ['Dziś',kwh(day.solar)],src.solar.length > 1 && ['Instalacje',String(src.solar.length)]],now.solar > 0));
    if (src.battery.length) {
      const dir = now.battery == null || now.battery === 0 ? null : now.battery > 0 ? 'rozładowanie' : 'ładowanie';
      out.push(tile('battery','Magazyn energii',now.soc != null ? `${format(now.soc)}%` : now.batteries.length > 1 ? now.batteries.map(b=>b.soc == null ? '—' : `${format(b.soc)}%`).join(' · ') : '—',[
        now.battery !== undefined && ['Moc',now.battery == null ? '—' : `${fmtW(Math.abs(now.battery))}${dir ? ` · ${T(dir)}` : ''}`],
        day.charge !== undefined && ['Naładowano dziś',kwh(day.charge)],day.discharge !== undefined && ['Oddano z magazynu dziś',kwh(day.discharge)],
        ...(now.batteries.length > 1 ? now.batteries.map((b,i)=>[b.name || T('Magazyn {n}',{n:i + 1}),`${b.soc == null ? '—' : `${format(b.soc)}%`}${b.power != null && b.power !== undefined ? ` · ${fmtW(b.power)}` : ''}`]) : [])],dir === 'ładowanie'));
    }
    out.push(this.evTiles(tile,now.evs));
    return out.join('');
  }
  evTiles(tile,evs) {
    return (evs || []).map(e=>{
      const status = e.charging ? `${T('ładuje')}${e.power != null && e.power !== undefined ? ` · ${fmtW(e.power)}` : ''}` : e.plugged ? T(e.charging === false ? 'podłączony, nie ładuje' : 'podłączony') : e.charging === false ? T('nie ładuje') : '';
      return tile('car',e.name || T(e.charger ? 'Ładowarka' : 'Samochód'),e.soc != null ? `${format(e.soc)}%` : e.charger ? fmtW(e.power) : '—',[
        status && ['Stan',status],e.range && ['Zasięg',e.range]],Boolean(e.charging));
    }).join('');
  }

  renderEnergyHero(energy, now, e, gasFromStats) {
    const power = this.watts(energy?.id) ?? now?.home;
    const meter = id => {
      const row = this.row(id);
      return available(row) && String(row.state ?? '').trim() && Number.isFinite(Number(row.state)) ? this.stateText(row) : null;
    };
    const houseToday = meter(e.el_today);
    const total = houseToday == null ? this.energyToday()?.home : null;
    const electricity = houseToday ?? (total == null ? null : format(total,'kWh'));
    const gas = meter(e.gas_today_kwh) ?? meter(e.gas_today_m3) ?? (gasFromStats === '—' ? null : gasFromStats);
    const label = power != null ? 'Moc teraz' : electricity != null ? 'Prąd dziś' : gas != null ? 'Gaz dziś' : 'Energia';
    const reading = power != null ? fmtW(power) : electricity ?? gas ?? T('Brak danych');
    const single = reading.match(/^(.*?)(\s+(?:[kMGT]?[WJ](?:h)?|m³|ft³))$/u);
    const chip = (glyph,title,value) => `<span class="state-chip">${icon(glyph)}${escapeHTML(T(title))} · ${escapeHTML(value)}</span>`;
    const chips = [power != null && electricity != null && chip('bolt','Prąd dziś',electricity),
      (power != null || electricity != null) && gas != null && chip('fire','Gaz dziś',gas)].filter(Boolean).join('');
    this.setHTML('#energy-hero-copy',`<span class="date" data-electric="${power != null || electricity != null}" data-gas="${gas != null}" data-flow="${Math.round(power) > 0}">${escapeHTML(T(label))}</span>
      <span class="energy-main">${escapeHTML(single ? single[1] : reading)}${single ? `<small>${escapeHTML(single[2])}</small>` : ''}</span>
      <small class="note-line">${escapeHTML(T('Zużycie i koszty z liczników'))}</small>${chips ? `<div class="chips">${chips}</div>` : ''}`);
  }

  /* ---------- dynamiczne ceny prądu ---------- */
  // przedziały cen z atrybutów encji: Nord Pool (raw_today/raw_tomorrow: start, end, value), Energi Data Service
  // (raw_today: hour, price), ENTSO-e (prices_today/prices: time, price), Amber (forecasts: start_time, end_time, per_kwh),
  // Octopus Energy (zdarzenia …_current_day_rates / …_next_day_rates: rates z start, end, value_inc_vat) i podobne.
  // Bez listy z czasami: lista liczb today/tomorrow (Nord Pool) rozłożona równo od północy w strefie HA.
  priceSlots(row) {
    if (!row || !isObj(row.attrs)) return [];
    const a = row.attrs, list = key => Array.isArray(a[key]) ? a[key] : [];
    const START = ['start','start_time','startsAt','time','hour','from','datetime'], END = ['end','end_time','endsAt','till','to'], VAL = ['value','price','value_inc_vat','per_kwh','total','price_inc_vat'];
    const pick = (o,keys) => keys.map(k=>o[k]).find(v=>v != null);
    const parse = items => items.filter(isObj).map(o=>{
      const t = Date.parse(pick(o,START)), e = Date.parse(pick(o,END) ?? ''), v = Number(pick(o,VAL));
      return Number.isFinite(t) && Number.isFinite(v) && pick(o,VAL) !== '' && typeof pick(o,VAL) !== 'boolean' ? {t,e:Number.isFinite(e) && e > t ? e : null,v} : null;
    }).filter(Boolean);
    let slots = [...parse(list('raw_today')),...parse(list('raw_tomorrow'))];
    if (!slots.length) slots = [...parse(list('prices_today')),...parse(list('prices_tomorrow'))];
    if (!slots.length) slots = parse(list('prices'));
    if (!slots.length) slots = parse(list('forecasts'));
    if (!slots.length && list('rates').length) {
      slots = parse(list('rates'));
      // Octopus: wybrane zdarzenie bieżącego dnia; jutro z bliźniaczego …_next_day_rates (i odwrotnie)
      const twin = row.id.includes('_current_day_rates') ? row.id.replace('_current_day_rates','_next_day_rates') : row.id.includes('_next_day_rates') ? row.id.replace('_next_day_rates','_current_day_rates') : '';
      const other = twin && this.row(twin);
      if (other && Array.isArray(other.attrs.rates)) slots.push(...parse(other.attrs.rates));
    }
    if (!slots.length) {
      const nums = key => list(key).every(v=>typeof v === 'number' && Number.isFinite(v)) ? list(key) : [];
      const day = (values,offset) => {
        if (values.length < 4) return [];
        const start = this.dayStart(offset), end = this.dayStart(offset + 1), step = (end - start) / values.length;
        return values.map((v,i)=>({t:start + i * step,e:start + (i + 1) * step,v}));
      };
      slots = [...day(nums('today'),0),...(a.tomorrow_valid === false ? [] : day(nums('tomorrow'),1))];
    }
    slots = [...new Map(slots.sort((x,y)=>x.t - y.t).map(s=>[s.t,s])).values()];
    // koniec przedziału bez pola „end”: początek następnego albo typowy krok (15, 30, 60 min)
    const steps = slots.slice(1).map((s,i)=>s.t - slots[i].t).filter(d=>d > 0).sort((x,y)=>x - y);
    const step = steps.length ? steps[Math.floor(steps.length / 2)] : 3600e3;
    slots.forEach((s,i)=>{ if (s.e == null) s.e = slots[i + 1] && slots[i + 1].t - s.t <= step * 1.5 ? slots[i + 1].t : s.t + step; });
    return slots.length >= 2 ? slots : [];
  }
  // północ dnia (0 = dziś, 1 = jutro) w strefie czasowej HA, jako znacznik czasu
  dayStart(offset = 0) {
    const key = this.dayKey(Date.now() + offset * 864e5), [y,m,d] = key.split('-').map(Number);
    let t = Date.UTC(y,m - 1,d);
    for (let i = 0; i < 3; i++) { const p = this.dayKey(t), h = Number(new Intl.DateTimeFormat('en-GB',{hour:'numeric',minute:'numeric',hourCycle:'h23',timeZone:this._hass?.config?.time_zone}).format(t).replace(':','.')); t -= (p === key ? h : h - 24) * 3600e3; }
    return t;
  }
  // encja z cenami: wybrana w Ustawieniach, „off” = bez wykresu, a domyślnie pierwsza z rozpoznanych
  priceSource({auto = false} = {}) {
    const own = this.prefs().energy.price_chart;
    if (!auto && own === 'off') return null;
    const chosen = !auto && typeof own === 'string' && this.row(own);
    if (chosen && this.priceSlots(chosen).length) return chosen;
    const rows = this.getModel().rows.filter(r=>!r.hidden && ['sensor','event'].includes(r.domain));
    const score = r => /current_day_rates|raw_today|nordpool|nord_pool|entsoe|energi|amber|tibber|price|cena|ceny|rate/.test(`${r.id} ${Object.keys(r.attrs).join(' ')}`) ? (r.id.includes('gas') ? 1 : 2) : 0;
    return rows.filter(r=>score(r) && (r.domain === 'sensor' || r.id.endsWith('_current_day_rates'))).sort((a,b)=>score(b) - score(a)).find(r=>this.priceSlots(r).length) || null;
  }
  // godzinowe średnie jednego dnia (0 = dziś, 1 = jutro) w strefie HA; przedziały 15/30 min uśredniane wagą czasu
  priceHours(slots,day) {
    const start = this.dayStart(day), end = this.dayStart(day + 1), out = [];
    for (let t = start; t < end; t += 3600e3) {
      const e = Math.min(end,t + 3600e3);
      let sum = 0, w = 0;
      for (const s of slots) { const o = Math.min(e,s.e) - Math.max(t,s.t); if (o > 0) { sum += s.v * o; w += o; } }
      out.push({t,e,v:w >= (e - t) * .5 ? sum / w : null});
    }
    return out.some(h=>h.v != null) ? out : [];
  }
  priceChart() {
    const row = this.priceSource();
    if (!row) return '';
    const slots = this.priceSlots(row), now = Date.now();
    const today = this.priceHours(slots,0), tomorrow = this.priceHours(slots,1);
    if (!today.length && !tomorrow.length) return '';
    const day = this.priceDay === 1 && tomorrow.length ? 1 : today.length ? 0 : 1, hours = day ? tomorrow : today;
    // zdarzenia Octopus nie mają jednostki: bierzemy ją z czujnika …_current_rate tego samego licznika
    const unitRow = row.attrs.unit_of_measurement ? row : this.row(row.id.replace(/^event\.(.+)_(?:current|next)_day_rates$/,'sensor.$1_current_rate')) || row;
    const unit = String(unitRow.attrs.unit_of_measurement || (row.attrs.currency ? `${row.attrs.currency}/${row.attrs.unit || 'kWh'}` : '')).replace(/[<>&"'`]/g,'');
    // ta sama jednostka co cena na Domu (np. p/kWh albo gr/kWh według Ustawień)
    const nf = v => this.energyRate({state:String(v),attrs:{unit_of_measurement:unit}})?.text ?? `${rateNumber.format(v)} ${unit}`.trim();
    const cur = slots.find(s=>s.t <= now && now < s.e);
    const stateNum = row.domain === 'sensor' && available(row) && Number.isFinite(Number(row.state)) ? Number(row.state) : null;
    const nowV = cur ? cur.v : stateNum;
    const vals = hours.filter(h=>h.v != null).map(h=>h.v), min = Math.min(...vals), max = Math.max(...vals);
    const sorted = [...vals].sort((a,b)=>a - b), q = f => sorted[Math.min(sorted.length - 1,Math.floor(f * sorted.length))];
    const lo = q(1 / 3), hi = q(2 / 3), flat = max - min < 1e-9 || (max - min) / (Math.abs(max) || 1) < .02;
    const level = v => flat ? 'normal' : v <= lo ? 'cheap' : v >= hi ? 'dear' : 'normal';
    const top = Math.max(0,max), bottom = Math.min(0,min), span = top - bottom || 1, zero = (0 - bottom) / span * 100;
    const pct = (t,list) => (t - list[0].t) / (list.at(-1).e - list[0].t) * 100;
    const cols = hours.map(h=>{
      if (h.v == null) return '<div class="price-col"></div>';
      const size = Math.max(1.5,Math.abs(h.v) / span * 100), pos = h.v >= 0 ? `bottom:${zero.toFixed(2)}%` : `top:${(100 - zero).toFixed(2)}%`;
      return `<div class="price-col" title="${escapeHTML(`${this.time(h.t)}–${this.time(h.e)} · ${nf(h.v)}`)}"><div class="price-bar ${level(h.v)}" style="${pos};height:${size.toFixed(2)}%"></div></div>`;
    }).join('');
    const nowAt = day === 0 && now >= hours[0].t && now < hours.at(-1).e ? pct(now,hours) : null;
    const nowMark = nowAt == null ? '' : `<span class="price-now-tag" style="left:${nowAt.toFixed(2)}%${nowAt > 92 ? ';transform:translateX(-100%)' : nowAt < 8 ? ';transform:none' : ''}">${escapeHTML(T('Teraz'))}</span><div class="price-now-line" style="left:${nowAt.toFixed(2)}%"></div>`;
    const ticks = [0,6,12,18].map(h=>hours[0].t + h * 3600e3).filter(t=>t < hours.at(-1).e).map(t=>`<span style="left:${pct(t,hours).toFixed(2)}%">${escapeHTML(this.time(t))}</span>`).join('') + '<span style="left:100%">24:00</span>';
    const at = v => hours.find(h=>h.v === v);
    const dayBtn = (d,label) => `<button class="preset" data-act="price-day" data-val="${d}" aria-pressed="${day === d}">${escapeHTML(T(label))}</button>`;
    const head = `<div class="price-top"><span class="label">${icon('bolt')}${escapeHTML(T('Ceny prądu'))}</span>${tomorrow.length && today.length ? `<div class="price-days">${dayBtn(0,'Dzisiaj')}${dayBtn(1,'Jutro')}</div>` : `<span class="price-day-name">${escapeHTML(T(day ? 'Jutro' : 'Dzisiaj'))}</span>`}</div>
      <div class="price-now-label">${escapeHTML(T('Aktualna cena'))}${cur ? ` · ${escapeHTML(`${this.time(cur.t)}–${this.time(cur.e)}`)}` : ''}</div><div class="price-now">${escapeHTML(nowV == null ? '—' : nf(nowV))}</div>`;
    const legend = flat ? '' : `<div class="price-legend"><span><i style="background:#8aab9b"></i>${escapeHTML(cap(T('tanio')))}</span><span><i style="background:#d1ad8a"></i>${escapeHTML(cap(T('normalnie')))}</span><span><i style="background:#c98a84"></i>${escapeHTML(cap(T('drogo')))}</span></div>`;
    const minmax = flat ? '' : `<div class="price-minmax"><div><small>${escapeHTML(T('Najniższa cena'))}</small><b>${escapeHTML(nf(min))}</b><span>${escapeHTML(this.time(at(min).t))}</span></div><div><small>${escapeHTML(T('Najwyższa cena'))}</small><b>${escapeHTML(nf(max))}</b><span>${escapeHTML(this.time(at(max).t))}</span></div></div>`;
    const note = !tomorrow.length && day === 0 ? `<p class="price-note">${escapeHTML(T('Ceny na jutro jeszcze niedostępne.'))}</p>` : '';
    return `<article class="tile wide-tile price-chart" aria-label="${escapeHTML(`${T('Wykres cen prądu')} · ${this.labelFor(row)}`)}">${head}
      <div class="price-plot"><div class="price-base" style="bottom:${zero.toFixed(2)}%"></div><div class="price-cols">${cols}</div>${nowMark}</div><div class="price-axis">${ticks}</div>${legend}${minmax}${note}</article>`;
  }

  renderEnergy(rows) {
    const e = this.config?.energy_page || this.config?.energy || {};
    const r = key => this.row(e[key]);
    const energy = this.powerRow(rows);
    const tariffs = [...new Set(this.energyGridCosts().map(flow=>flow.entity_energy_price).filter(Boolean))];
    const price = r('el_rate') || this.row(this.config?.price_entity) || (tariffs.length === 1 ? this.row(tariffs[0]) : null);
    const rate = this.energyRate(price), next = this.energyRate(r('el_next'));
    const tile = (glyph,label,value,lines,active = false,extra = '') => `<article class="tile${active ? ' active' : ''}"><span class="label">${icon(glyph)}${escapeHTML(T(label))}</span><div class="card-body"><span class="big-value">${escapeHTML(value)}</span>${extra}${lines.filter(Boolean).length ? `<div class="device-rows">${lines.filter(Boolean).map(([k,v])=>`<div><span>${escapeHTML(T(k))}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</div></article>`;
    const val = key => r(key) ? this.stateText(r(key)) : null;
    const extras = this.energyExtras();
    if (extras.gas.length || extras.devices.length) void this.loadEnergyDay();
    const today = this.energyDayFor === this.dayKey(Date.now()) ? this.energyDay || {} : {};
    const gasFromStats = extras.gas.length ? this.gasToday(today) : null;
    const cards = [
      energy && tile('bolt','Moc teraz',available(energy) ? this.stateText(energy) : '—',[],available(energy),this.spark()),
      r('el_today') && tile('power','Prąd dziś',val('el_today'),[r('el_cost') && ['Koszt',money(r('el_cost'))],r('el_yday_cost') && ['Wczoraj',money(r('el_yday_cost'))],r('el_standing') && ['Opłata stała',money(r('el_standing'))]]),
      price && tile('spark','Cena prądu',rate?.text ?? '—',[next && ['Następna',next.text],r('cheap_heating') && ['Tanie grzanie',this.stateText(r('cheap_heating'))]]),
      r('gas_today_kwh') && tile('thermo','Gaz dziś',val('gas_today_kwh'),[r('gas_today_m3') && ['Objętość',val('gas_today_m3')],r('gas_cost') && ['Koszt',money(r('gas_cost'))],r('gas_rate') && ['Stawka',this.energyRate(r('gas_rate'))?.text ?? '—']]),
      extras.gas.length && tile('thermo','Gaz dziś',gasFromStats,[]),
      r('water_yday') && tile('water','Woda wczoraj',val('water_yday'),[r('water_cost') && ['Woda',money(r('water_cost'))],r('sewer_cost') && ['Ścieki',money(r('sewer_cost'))],r('water_reading') && ['Odczyt',val('water_reading')]]),
    ].filter(Boolean).join('');
    const devices = (e.devices || []).map(d=>{
      const today = this.row(d.today), power = this.row(d.power);
      if (!today && !power) return '';
      const row = today || power;
      return this.entityTile(row,{name:d.name,glyph:'bolt',toggle:false,state:[today && `${T('dziś')} ${this.stateText(today)}`,power && this.stateText(power)].filter(Boolean).join(' · ')});
    }).join('') + this.energyDeviceTiles(today);
    this.renderEnergyCosts(e);
    const now = this.energyNow();
    this.renderEnergyHero(energy,now,e,gasFromStats);
    void this.loadEnergyPrefs();
    // przepływ z panelu Energia: gdy dom ma fotowoltaikę, magazyn albo czujniki mocy w panelu, albo gdy nie ma własnej `energy_page`
    const src = this.energySources();
    const flowWanted = src && (src.solar.length || src.battery.length || src.home || src.grid.some(g=>g.power) || !(this.config?.energy_page || this.config?.energy)) || this.evList().length > 0;
    const flow = flowWanted ? this.energyFlowTiles(tile) : '';
    const diagram = flowWanted ? this.energyDiagram(now) : null;
    // bez czujnika mocy sieci i domu nie da się pokazać bieżącego zużycia: podpowiedź zamiast samego „—”
    const hint = flow && src && src.grid.length && !src.grid.some(g=>g.power) && !src.home?.power ? `<p class="note-line energy-hint">${T('Dodaj czujnik mocy sieci w panelu Energia w Home Assistant, aby zobaczyć bieżące zużycie domu.')}</p>` : '';
    const selectedPower = '';
    const prices = this.priceChart();
    const body = selectedPower + this.block('Przepływ energii','bolt',flow ? `${hint}<div class="cards">${flow}</div>` : '') + (prices ? `<section class="block">${prices}</section>` : '') + this.block('Liczniki','bolt',cards ? `<div class="cards">${cards}</div>` : '') + this.block('Urządzenia','device',devices ? `<div class="entity-grid">${devices}</div>` : '');
    this.setHTML('#energy-body',body || `<p class="empty">${T(this.config?.energy_page || this.config?.energy ? 'Nie znalazłem w Home Assistant encji wpisanych w „energy_page”.' : 'Dodaj sekcję „energy_page” w konfiguracji karty.')}</p>`);
    // diagram w osobnym miejscu: odświeżenie kafli nie restartuje animacji, a liczby wpisujemy w istniejący rysunek
    this.$('#energy-flow').hidden = !diagram;
    if (diagram) { this.setHTML('#energy-flow',diagram.html); this.fillDiagram(diagram.labels); }
  }

  /* ---------- zakładka Ochrona ---------- */
  secPrefs() {
    let v = null;
    try { v = JSON.parse(localStorage.getItem('aura-domu:secsections') || 'null'); } catch {}
    return {order:isObj(v) && Array.isArray(v.order) ? v.order : [],off:isObj(v) && isObj(v.off) ? v.off : {}};
  }
  secSections() {
    const known = Object.keys(SEC_SECTIONS), p = this.secPrefs();
    return [...new Set([...p.order.filter(k=>known.includes(k)),...known])].map(key=>({key,on:p.off[key] !== true}));
  }
  editSec(act,key) {
    const list = this.secSections(), i = list.findIndex(c=>c.key === key), j = act === 'sec-up' ? i - 1 : i + 1;
    if (i < 0) return;
    if (act === 'sec-toggle') list[i].on = !list[i].on;
    else if (j < 0 || j >= list.length) return;
    else [list[i],list[j]] = [list[j],list[i]];
    try { localStorage.setItem('aura-domu:secsections',JSON.stringify({order:list.map(c=>c.key),off:Object.fromEntries(list.filter(c=>!c.on).map(c=>[c.key,true]))})); } catch {}
    this.queue();
  }
  secHero() { try { const v = localStorage.getItem('aura-domu:sechero'); return ['large','small','hidden'].includes(v) ? v : 'large'; } catch { return 'large'; } }
  secJump(key) {
    const el = this.shadowRoot.querySelector(`#security [data-sec="${key}"]`);
    if (el) el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',block:'start'});
    else if (key !== 'guard') this.toast(T('Ta sekcja jest ukryta. Pokażesz ją w „Dostosuj”.'));
  }
  camLive() { try { return localStorage.getItem('aura-domu:camlive') === 'on'; } catch { return false; } }
  renderSecurity() {
    const cfg = this.securityConfig() || {};
    const groupOf = key => listOf(cfg[key]).map(item=>({item,row:this.row(item.entity)}));
    const windows = groupOf('windows'), motion = groupOf('motion'), leaks = groupOf('leaks'), co = groupOf('co'), batteries = groupOf('batteries');
    const listed = new Set([...leaks,...co].map(({item})=>item.entity));
    const extra = this.lifeAlarms(this.getModel().rows).filter(r=>!listed.has(r.id)).map(row=>({item:{entity:row.id},row}));
    const alerts = [...[...leaks,...co].filter(({row})=>row?.state === 'on'),...extra];
    const open = windows.filter(({row})=>openingReading(row) === 'open');
    const locks = groupOf('locks');
    const incomplete = status => status === 'unknown' || status === 'unavailable';
    const windowGaps = windows.filter(({row})=>incomplete(openingReading(row)));
    const lockGaps = locks.filter(({row})=>incomplete(entranceReading(row)));
    const lowBattery = batteries.filter(({row})=>available(row) && Number(row.state) < this.batteryLow());
    const panel = this.row(cfg.alarm), triggered = panel?.state === 'triggered';
    const sensors = [...motion,...leaks,...co];
    const alarmReading = cfg.alarm ? [{item:{entity:cfg.alarm},row:panel}] : [];
    const guardReading = cfg.guard ? [{item:{entity:cfg.guard},row:this.row(cfg.guard)}] : [];
    const cameraReadings = groupOf('cameras');
    const gaps = [...windowGaps,...lockGaps,...sensors.filter(({row})=>incomplete(openingReading(row))),
      ...[...alarmReading,...guardReading,...batteries,...cameraReadings].filter(({row})=>!available(row))];
    const offline = [...new Map(gaps.map(entry=>[entry.item.entity,entry])).values()];
    const unavailableCount = offline.filter(({row})=>!row || row.state === 'unavailable').length;
    const unknownCount = offline.length - unavailableCount;
    const monitored = windows.length || locks.length || sensors.length || alarmReading.length || cameraReadings.length;
    const bad = triggered || alerts.length > 0;
    const unlocked = locks.filter(({row})=>entranceReading(row) === 'open');
    const names = list => list.map(({item,row})=>item.name ? this.displayText(item.name) : this.labelFor(row)).join(', ');
    const title = triggered ? `${T('Alarm!')} ${this.labelFor(panel)}${alerts.length ? ` · ${names(alerts)}` : ''}` : bad ? `${T('Uwaga')}: ${names(alerts)}`
      : open.length ? `${T('Otwarte')}: ${names(open)}` : unlocked.length ? `${T('Odryglowane')}: ${names(unlocked)}` : offline.length ? T('Niepełne dane') : T(monitored ? 'Wszystko w porządku' : 'Brak skonfigurowanych czujników ochrony');
    const warn = !bad && (open.length > 0 || unlocked.length > 0 || offline.length > 0);
    const sub = [unknownCount && T('Nieznane odczyty: {n}',{n:unknownCount}),unavailableCount && T('Niedostępne odczyty: {n}',{n:unavailableCount}),
      lowBattery.length && plN(lowBattery.length,'słaba bateria','słabe baterie','słabych baterii')].filter(Boolean).join(' · ')
      || (!monitored || bad || open.length || unlocked.length ? '' : T('Czujniki działają, nie ma alarmów'));
    const order = this.secSections(), editing = Boolean(this.secEdit), live = this.camLive(), heroSize = this.secHero();
    const secRows = order.map(({key,on},i)=>{
      const [glyph,label] = SEC_SECTIONS[key], btn = (act,text,sign,off) => `<button class="round" data-act="${act}" data-val="${key}" aria-label="${escapeHTML(T(text,{n:T(label)}))}" ${off ? 'disabled' : ''}>${sign}</button>`;
      return `<div class="f1-row${on ? '' : ' done'}">${icon(glyph)}<div><b>${escapeHTML(T(label))}</b></div>${btn('sec-up','Przesuń wyżej: {n}','▲',i === 0)}${btn('sec-down','Przesuń niżej: {n}','▼',i === order.length - 1)}
        <button class="toggle" data-act="sec-toggle" data-val="${key}" aria-pressed="${on}" aria-label="${escapeHTML(T(on ? 'Ukryj sekcję: {n}' : 'Pokaż sekcję: {n}',{n:T(label)}))}">${icon('power')}</button></div>`;
    }).join('');
    const tools = `<div class="sec-tools"><button class="mini" data-act="sec-edit" aria-pressed="${editing}">${icon('settings')}${T(editing ? 'Zakończ' : 'Dostosuj')}</button></div>`
      + (editing ? `<article class="tile wide-tile sec-edit"><span class="label">${icon('shield')}${T('Sekcje ochrony')}</span><div class="card-body"><p class="note-line">${T('Wybierz sekcje i ich kolejność. Wybór zapamiętuje to urządzenie.')}</p><div class="card-list">${secRows}</div>
        <p class="note-line">${T('Obrazek na górze')}</p><div class="modes">${[['large','Duży','sun'],['small','Mały','more'],['hidden','Ukryty','power']].map(([k,l,g])=>`<button class="preset" data-act="sec-hero" data-mode="${k}" aria-pressed="${heroSize === k}">${icon(g)}${T(l)}</button>`).join('')}</div>
        <p class="note-line">${T('Kamery na żywo')}</p><div class="modes">${['off','on'].map(k=>`<button class="preset" data-act="cam-live" data-mode="${k}" aria-pressed="${live === (k === 'on')}">${icon(k === 'on' ? 'spark' : 'power')}${T(k === 'on' ? 'Włączone' : 'Wyłączone')}</button>`).join('')}</div>
        <p class="note-line">${T('Obraz na żywo zużywa więcej danych. Działa tylko, gdy ta zakładka jest otwarta.')}</p></div></article>` : '');
    const parts = {};
    const people = this.peopleRows(), athome = people.filter(r=>r.state === 'home').length;
    let body = tools;
    if (heroSize === 'hidden') body += `<div class="status-banner" data-bad="${bad}" data-warn="${warn}">${icon('shield')}<div><b>${escapeHTML(title)}</b><span>${escapeHTML(sub)}</span></div></div>`;
    else {
      const doorRow = locks.find(({item})=>item.entity.startsWith('lock.'))?.row;
      const gateRow = locks.find(({item})=>item.entity.startsWith('cover.'))?.row;
      const doorReading = entranceReading(doorRow), gateReading = entranceReading(gateRow);
      const doorState = incomplete(doorReading) ? (locks.some(({item})=>item.entity.startsWith('lock.')) ? 'off' : null)
        : doorReading === 'closed' ? 'locked' : ['open','opening'].includes(doorRow.state) ? 'open' : 'unlocked';
      const gateState = incomplete(gateReading) ? (locks.some(({item})=>item.entity.startsWith('cover.')) ? 'off' : null) : gateReading;
      const guardRow = this.row(cfg.guard), guardName = guardRow && available(guardRow) ? this.displayText(cfg.guard_options?.[guardRow.state]?.name || guardRow.state) : '';
      const lockedAll = locks.length > 0 && locks.every(({row})=>entranceReading(row) === 'closed');
      const big = bad ? T('Alarm!') : open.length ? T('Otwarte') : unlocked.length ? T('Odryglowane')
        : offline.length ? T('Niepełne dane') : !monitored ? title
        : guardName || (panel && panel.state !== 'disarmed' ? (alarmShort[panel.state] ? T(alarmShort[panel.state]) : this.stateText(panel)) : lockedAll ? T('Zaryglowane') : panel ? T(alarmShort.disarmed) : T('Spokój'));
      const camRows = (cfg.cameras || []), rec = camRows.some(c=>[c.ring,c.person,c.motion].some(id=>this.row(id)?.state === 'on'));
      const scene = securityScene({state:bad ? 'bad' : warn ? 'warn' : 'good',windows:windows.map(({row})=>({open:openingReading(row) === 'open',off:incomplete(openingReading(row))})),door:doorState,garage:gateState,home:athome,cams:camRows.length,rec,compact:heroSize === 'small'});
      const jump = (key,g,text,hot) => `<button class="state-chip${hot ? ' hot' : ''}" data-act="sec-jump" data-val="${key}">${icon(g)}${escapeHTML(text)}</button>`;
      const chips = [windows.length && jump('windows','door',open.length ? `${T('Otwarte')}: ${open.length}/${windows.length}` : T(windowGaps.length ? 'Brak odczytu okien' : 'Okna zamknięte'),open.length > 0 || windowGaps.length > 0),
        locks.length && jump('locks','lock',unlocked.length ? `${T('Odryglowane')}: ${unlocked.length}` : T(lockGaps.length ? 'Niepełne dane' : 'Zaryglowane'),unlocked.length > 0 || lockGaps.length > 0),
        people.length && jump('people','person',T('W domu {n}/{m}',{n:athome,m:people.length})),
        camRows.length && jump('cameras','shield',plN(camRows.length,'kamera','kamery','kamer')),
        offline.length && `<span class="state-chip hot">${icon('sensor')}${escapeHTML(T('{n} bez odczytu',{n:offline.length}))}</span>`].filter(Boolean).join('');
      body += `<div class="weather-hero sec-hero" data-size="${heroSize}" data-bad="${bad}" data-warn="${warn}"><div class="wx-copy"><span class="date">${escapeHTML(T('Ochrona'))}</span><span class="wx-cond sec-big">${escapeHTML(big)}</span><small class="note-line">${escapeHTML([title,sub].filter(Boolean).join(' · '))}</small><div class="chips">${chips}</div></div>${scene}</div>`;
    }
    const guard = this.row(cfg.guard);
    if (guard) {
      const options = cfg.guard_options ? Object.keys(cfg.guard_options) : guard.attrs.options || [];
      const modes = options.map(option=>{
        const meta = cfg.guard_options?.[option] || {};
        return `<button class="preset" data-act="select" data-id="${escapeHTML(guard.id)}" data-option="${escapeHTML(option)}" aria-pressed="${guard.state === option}" ${this.pending.has(guard.id) ? 'disabled' : ''}>${icon(option === 'Disarmed' ? 'power' : 'shield')}<span>${escapeHTML(this.displayText(meta.name || option))}${meta.desc ? `<small>${escapeHTML(this.displayText(meta.desc))}</small>` : ''}</span></button>`;
      }).join('');
      parts.guard = this.block('Tryb ochrony','shield',`<div class="modes">${modes}</div>`);
    }
    const sensorGrid = list => this.grid(list,({item,row,type})=>this.entityTile(row,{...item,type}));
    const typed = (list,type) => list.map(x=>({...x,type}));
    parts.people = this.block('Domownicy','person',people.length ? `<div class="entity-grid">${people.map(r=>this.personTile(r)).join('')}</div>` : '',people.length ? `<span class="floor-sum">${escapeHTML(T('W domu {n}/{m}',{n:people.filter(r=>r.state === 'home').length,m:people.length}))}</span>` : '');
    parts.locks = this.block('Zamki i bramy','lock',this.grid(listOf(cfg.locks),item=>this.lockTile(item)));
    parts.windows = this.block('Okna','door',sensorGrid(typed(windows,'window')));
    parts.leaks = this.block('Wycieki i czad','water',sensorGrid([...extra.map(x=>({...x,type:x.row.attrs.device_class === 'moisture' ? 'leak' : 'co'})),...typed(leaks,'leak'),...typed(co,'co')]));
    parts.motion = this.block('Ruch i obecność','sensor',sensorGrid(typed(motion,'motion')));
    const cams = (cfg.cameras || []).map(cam=>{
      const states = [['ring','Dzwonek'],['person','Osoba'],['motion','Ruch']].map(([key,label])=>{ const row = this.row(cam[key]); return row?.state === 'on' ? T(label) : null; }).filter(Boolean);
      const enabled = this.row(cam.enabled);
      const note = states.length ? `${T('Wykryto')}: ${states.join(', ')}` : enabled?.state === 'off' ? T('Kamera wyłączona') : '';
      if (this.row(cam.entity)) return this.cameraTile({entity:cam.entity,name:cam.name},note,states.length > 0,live);
      const row = this.row(cam.motion) || this.row(cam.person) || enabled;
      if (!row) return '';
      return this.entityTile(row,{name:cam.name,glyph:'shield',toggle:false,state:states.length ? `${T('Wykryto')}: ${states.join(', ')}` : T(enabled?.state === 'off' ? 'Kamera wyłączona' : 'Spokój')});
    }).join('');
    parts.cameras = this.block('Kamery','shield',cams ? `<div class="${(cfg.cameras || []).some(c=>this.row(c.entity)) ? 'cams' : 'entity-grid'}">${cams}</div>` : '');
    // baterie: domyślnie tylko słabe i bez odczytu; „Pokaż wszystkie” rozwija pełną listę
    const sorted = batteries.sort((a,b)=>Number(a.row?.state ?? 999) - Number(b.row?.state ?? 999));
    const needs = sorted.filter(({row})=>!available(row) || Number(row?.state) < this.batteryLow()), shown = this.batAll ? sorted : needs;
    const batHead = sorted.length > needs.length ? `<button class="quiet" data-act="bat-all" aria-pressed="${Boolean(this.batAll)}">${escapeHTML(this.batAll ? T('Pokaż tylko słabe') : T('Pokaż wszystkie ({n})',{n:sorted.length}))}</button>` : '';
    parts.batteries = sorted.length ? this.block('Baterie czujników','bolt',shown.length ? this.grid(shown,({item,row})=>this.entityTile(row,{...item,type:'battery',warn:!available(row) || Number(row?.state) < this.batteryLow()})) : `<p class="note-line">${T('Wszystkie baterie są naładowane.')}</p>`,batHead) : '';
    if (!this.securityConfig()) body += `<p class="empty">${T('Dodaj sekcję „security_page” w konfiguracji karty.')}</p>`;
    // kamery w osobnym miejscu: zmiana czujnika obok nie przerywa obrazu na żywo
    const visible = order.filter(x=>x.on).map(x=>x.key), at = visible.indexOf('cameras');
    const before = at < 0 ? visible : visible.slice(0,at), after = at < 0 ? [] : visible.slice(at + 1);
    for (const k of Object.keys(parts)) parts[k] = (parts[k] || '').replace('<section class="block">',`<section class="block" data-sec="${k}">`);
    this.setHTML('#security-body',body + before.map(k=>parts[k] || '').join(''));
    this.setHTML('#security-cams',at < 0 ? '' : parts.cameras || '');
    this.setHTML('#security-rest',after.map(k=>parts[k] || '').join(''));
  }

  /* ---------- zakładka F1 (integracja F1 Sensor, jak w Home Pulse; tylko odczyt) ---------- */
  f1E() { return {...F1_DEF,...(this.config?.f1 || {})}; }
  // obrys toru z F1 to mały obrazek (ok. 120 px): odczytujemy z niego środek toru i rysujemy gładką linią SVG;
  // wynik zapamiętujemy w przeglądarce; gdy się nie uda (inny obrazek, brak dostępu), zostaje zwykły obrazek
  trackArt(url,name,live) {
    const shape = this.trackShape(url);
    const alt = `${T('Obrys toru')} ${name || ''}`.trim();
    if (shape === null) return '<div class="track-wait"></div>';
    if (!shape) return `<img src="${escapeHTML(url)}" alt="${escapeHTML(alt)}" onerror="this.remove()">`;
    const {d,w,h} = shape, sw = Math.max(w,h) / 230;
    return `<svg class="track-svg" viewBox="${(-sw * 6).toFixed(1)} ${(-sw * 6).toFixed(1)} ${(w + sw * 12).toFixed(1)} ${(h + sw * 12).toFixed(1)}" role="img" aria-label="${escapeHTML(alt)}" fill="none">
      <path class="ribbon" d="${d}" stroke-width="${(sw * 7).toFixed(1)}"/><path class="line" d="${d}" stroke-width="${(sw * .8).toFixed(2)}"/>
      ${live ? `<circle class="car" r="${(sw * 3).toFixed(1)}" stroke-width="${(sw * 1.2).toFixed(1)}"><animateMotion dur="7s" repeatCount="indefinite" path="${d}"/></circle>` : ''}</svg>`;
  }
  trackShape(url) {
    this.tracks ||= new Map();
    if (this.tracks.has(url)) return this.tracks.get(url);
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(`aura-domu:track:${url}`) || 'null'); } catch {}
    if (cached?.d) { this.tracks.set(url,cached); return cached; }
    this.tracks.set(url,null);
    this.traceTrack(url).then(shape=>{
      this.tracks.set(url,shape || false);
      if (shape) try { localStorage.setItem(`aura-domu:track:${url}`,JSON.stringify(shape)); } catch {}
      this.queue();
    });
    return null;
  }
  async traceTrack(url) {
    try {
      // obrazki F1 (Cloudinary) można pobrać większe; inne adresy bierzemy bez zmian
      const src = /\/image\/upload\/f_auto,q_auto\//.test(url) ? url.replace('/image/upload/f_auto,q_auto/','/image/upload/f_auto,q_auto,w_600/') : url;
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.src = src;
      await img.decode();
      const W = img.naturalWidth, H = img.naturalHeight;
      if (!W || !H || W * H > 4e6) return false;
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const x = c.getContext('2d'); x.drawImage(img,0,0);
      const px = x.getImageData(0,0,W,H).data;
      const on = (i,j) => i >= 0 && j >= 0 && i < W && j < H && px[(j * W + i) * 4 + 3] > 128 ? 1 : 0;
      // marching squares: granice nieprzezroczystych pól jako zamknięte pętle
      const adj = new Map(), key = p => `${p[0]},${p[1]}`, link = (p,q) => { const a = key(p), b = key(q); (adj.get(a) || adj.set(a,[]).get(a)).push(b); (adj.get(b) || adj.set(b,[]).get(b)).push(a); };
      const cases = {1:[[3,2]],2:[[2,1]],3:[[3,1]],4:[[0,1]],5:[[3,0],[2,1]],6:[[0,2]],7:[[3,0]],8:[[3,0]],9:[[0,2]],10:[[0,1],[3,2]],11:[[0,1]],12:[[3,1]],13:[[2,1]],14:[[3,2]]};
      for (let j = -1; j < H; j++) for (let i = -1; i < W; i++) {
        const k = on(i,j) * 8 + on(i + 1,j) * 4 + on(i + 1,j + 1) * 2 + on(i,j + 1);
        if (!cases[k]) continue;
        const e = [[i * 2 + 2,j * 2 + 1],[i * 2 + 3,j * 2 + 2],[i * 2 + 2,j * 2 + 3],[i * 2 + 1,j * 2 + 2]];   // góra, prawo, dół, lewo (w połówkach piksela)
        for (const [a,b] of cases[k]) link(e[a],e[b]);
      }
      const seen = new Set(), loops = [];
      for (const start of adj.keys()) {
        if (seen.has(start)) continue;
        const loop = []; let cur = start, prev = null;
        for (let n = 0; n < 200000 && cur; n++) { seen.add(cur); loop.push(cur.split(',').map(v=>Number(v) / 2)); const next = adj.get(cur).find(v=>v !== prev && !seen.has(v)); prev = cur; cur = next; }
        if (loop.length > 40) loops.push(loop);
      }
      loops.sort((a,b)=>b.length - a.length);
      if (!loops.length) return false;
      // obrys F1 to wstęga z ciemną linią pośrodku (4 pętle): środek toru leży między pętlą 2 a 3
      let pts;
      if (loops.length >= 3 && loops[2].length > loops[0].length * .7) {
        const a = loops[1];
        pts = loops[2].filter((_,i)=>i % 3 === 0).map(p=>{ let best = a[0], bd = Infinity; for (let k = 0; k < a.length; k += 2) { const q = a[k], dd = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2; if (dd < bd) { bd = dd; best = q; } } return [(p[0] + best[0]) / 2,(p[1] + best[1]) / 2]; });
      } else pts = loops[0].filter((_,i)=>i % 3 === 0);
      const rdp = (list,eps) => {
        if (list.length < 3) return list;
        const s0 = list[0], e0 = list.at(-1), dx = e0[0] - s0[0], dy = e0[1] - s0[1], len = Math.hypot(dx,dy);
        let idx = 0, dm = 0;
        for (let i = 1; i < list.length - 1; i++) { const q = list[i], dist = len ? Math.abs(dy * q[0] - dx * q[1] + e0[0] * s0[1] - e0[1] * s0[0]) / len : Math.hypot(q[0] - s0[0],q[1] - s0[1]); if (dist > dm) { dm = dist; idx = i; } }
        return dm > eps ? [...rdp(list.slice(0,idx + 1),eps).slice(0,-1),...rdp(list.slice(idx),eps)] : [s0,e0];
      };
      let far = 0, fd = 0;
      pts.forEach((q,i)=>{ const dd = Math.hypot(q[0] - pts[0][0],q[1] - pts[0][1]); if (dd > fd) { fd = dd; far = i; } });
      const eps = Math.max(W,H) / 500;
      pts = [...rdp(pts.slice(0,far + 1),eps).slice(0,-1),...rdp([...pts.slice(far),pts[0]],eps).slice(0,-1)];
      if (pts.length < 6) return false;
      for (let it = 0; it < 3; it++) { const out = []; pts.forEach((q,i)=>{ const r = pts[(i + 1) % pts.length]; out.push([q[0] * .75 + r[0] * .25,q[1] * .75 + r[1] * .25],[q[0] * .25 + r[0] * .75,q[1] * .25 + r[1] * .75]); }); pts = out; }
      const xs = pts.map(q=>q[0]), ys = pts.map(q=>q[1]), minX = Math.min(...xs), minY = Math.min(...ys);
      const d = `M${pts.map(q=>`${(q[0] - minX).toFixed(1)} ${(q[1] - minY).toFixed(1)}`).join('L')}Z`;
      return {d,w:Math.round(Math.max(...xs) - minX),h:Math.round(Math.max(...ys) - minY)};
    } catch { return false; }
  }
  f1Sessions(A) {
    const now = Date.now();
    const list = F1_SES.map(([k,n,g,dur])=>A[k] ? {k,n:T(n),g,t:Date.parse(A[k]),end:Date.parse(A[k]) + dur * 60e3} : null).filter(s=>s && !Number.isNaN(s.t)).sort((a,b)=>a.t - b.t);
    list.forEach(s=>{ s.st = now >= s.end ? 'done' : now >= s.t ? 'now' : 'todo'; });
    const nx = list.find(s=>s.st !== 'done');
    if (nx) nx.next = true;
    return list;
  }
  f1Live() { const s = this.row(this.f1E().status), v = available(s) ? String(s.state).toLowerCase() : ''; return {live:['live','suspended','started'].includes(v),pre:v === 'pre'}; }
  f1Track() { const s = this.row(this.f1E().track); if (!available(s)) return null; const tr = F1_TRACK[String(s.state).toUpperCase().replace(/\s+/g,'_')]; return tr ? [tr[0],T(tr[1]),T(tr[2])] : ['warn',s.state,T('stan toru')]; }
  f1Until(ms) { if (ms <= 0) return ''; const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5), m = Math.round(ms / 6e4); return d >= 1 ? T('za {x}',{x:plN(d,'dzień','dni','dni')}) : h >= 1 ? T('za {n} godz.',{n:h}) : T('za {n} min',{n:Math.max(1,m)}); }
  f1Day(t,long = false) { return new Date(t).toLocaleDateString(loc(),long ? {weekday:'long',day:'numeric',month:'long',timeZone:this._hass?.config?.time_zone} : {weekday:'short',day:'numeric',month:'short',timeZone:this._hass?.config?.time_zone}).replace(/\./g,''); }
  f1SessionName(s) { const k = F1_SNAME[String(s || '').toLowerCase()]; return k ? T(k) : s || T('Sesja'); }
  // krótka informacja na ekran główny: w tygodniu wyścigowym i na żywo
  f1Chip() {
    if (!this.tabVisible('f1')) return null;
    const E = this.f1E(), nr = this.row(E.next), lv = this.f1Live(), wk = this.row(E.week);
    if (!nr || (!lv.live && !lv.pre && wk?.state !== 'on')) return null;
    if (lv.live) return `${T('Na żywo')} · ${this.f1SessionName(this.row(E.session)?.state)}${this.f1Track() ? ` · ${this.f1Track()[1]}` : ''}`;
    const nx = this.f1Sessions(nr.attrs).find(s=>s.next);
    return `${String(nr.attrs.race_name || 'F1').replace(/ Grand Prix$/,' GP')}${nx ? ` · ${nx.st === 'now' ? T('{s} trwa',{s:nx.n}) : `${nx.n} ${this.f1Until(nx.t - Date.now())}`}` : ''}`;
  }

  /* ---------- zakładka Piłka nożna: integracja Team Tracker (ESPN), tabela i terminarz z innej integracji, jeśli jest ---------- */
  footballCfg() { return isObj(this.config?.football) ? this.config.football : {}; }
  footballPrefs() { let v = null; try { v = JSON.parse(localStorage.getItem('aura-domu:football') || 'null'); } catch {} return isObj(v) ? v : {}; }
  setFootballPref(key,val) {
    const p = {...this.footballPrefs()};
    if (val == null) delete p[key]; else p[key] = val;
    try { localStorage.setItem('aura-domu:football',JSON.stringify(p)); } catch {}
    this.queue();
  }
  // czujniki drużyn piłkarskich: Team Tracker (sport „soccer”); bez atrybutu sportu rozpoznajemy integrację po rejestrze
  footballTeams() {
    return this.memo('footballTeams',()=>{
      const reg = this._hass?.entities || {}, want = strList(this.footballCfg().team);
      return this.getModel().rows.filter(r=>r.domain === 'sensor' && !r.hidden && (want.includes(r.id) ||
        String(r.attrs.sport || '').toLowerCase() === 'soccer' || reg[r.id]?.platform === 'teamtracker' && r.attrs.sport == null && (r.attrs.team_abbr || r.attrs.team_name)))
        .sort((a,b)=>want.indexOf(b.id) - want.indexOf(a.id) || collator.compare(a.name,b.name));
    });
  }
  footballTeam() { const list = this.footballTeams(), want = this.footballPrefs().team; return list.find(r=>r.id === want) || list[0] || null; }
  fbSide(a,who) {
    const name = String(a[`${who}_name`] || a[`${who}_abbr`] || ''), abbr = String(a[`${who}_abbr`] || fbAbbr(name)).toUpperCase().slice(0,4);
    return {name,abbr,logo:safePic(a[`${who}_logo`])};
  }
  fbMatch(row) {
    const a = row?.attrs || {}, t = Date.parse(a.date), num = v => v === '' || v == null || !Number.isFinite(Number(v)) ? null : Number(v);
    return {st:String(row?.state || '').toUpperCase(),t:Number.isFinite(t) ? t : null,team:this.fbSide(a,'team'),opp:this.fbSide(a,'opponent'),ts:num(a.team_score),os:num(a.opponent_score),
      clock:typeof a.clock === 'string' ? a.clock : '',venue:String(a.venue || ''),home:a.team_homeaway,league:String(a.league || ''),leagueName:String(a.league_name || a.league || '')};
  }
  // tarcza Aury: kontur w kolorze Aury ze skrótem drużyny (herby klubów są znakami towarowymi, więc ich nie rysujemy);
  // prawdziwe logo z integracji tylko po wybraniu w Ustawieniach
  fbCrest(side,size = 58) {
    if (this.footballPrefs().crest === 'logo' && side.logo) return `<img class="fb-logo" src="${escapeHTML(side.logo)}" alt="" width="${size}" height="${size}" loading="lazy" onerror="this.remove()">`;
    const abbr = escapeHTML(String(side.abbr || fbAbbr(side.name)).slice(0,3));
    return `<svg class="fb-shield" viewBox="0 0 40 46" width="${size}" aria-hidden="true"><path d="M20 3 36 8v14c0 11-8 17-16 21C12 39 4 33 4 22V8z"/><path class="in" d="M20 7.5 32 11.3v10.4c0 7.8-5.6 12.5-12 15.6-6.4-3.1-12-7.8-12-15.6V11.3z"/>${size >= 30 ? '<path class="in" d="M9 17h22"/>' : ''}<text x="20" y="${size >= 30 ? 29 : 28}" text-anchor="middle">${abbr}</text></svg>`;
  }
  fbSpoil() { return this.footballPrefs().spoil === true; }
  fbResult(ts,os) { return ts == null || os == null ? '' : ts > os ? 'w' : ts < os ? 'l' : 'd'; }
  // ostatnie mecze ulubionej drużyny z historii HA (stan POST z wynikiem), odświeżane co godzinę
  async loadFootballHistory(id) {
    if (!this._hass?.callWS || this.fbHistBusy || this.fbHistFor === id && Date.now() - this.fbHistAt < 36e5) return;
    this.fbHistBusy = true;
    try {
      const res = await this._hass.callWS({type:'history/history_during_period',start_time:new Date(Date.now() - 120 * 864e5).toISOString(),entity_ids:[id],minimal_response:false,no_attributes:false,significant_changes_only:false});
      const seen = new Map();
      let attrs = {};
      for (const p of res?.[id] || []) {
        if (isObj(p.a)) attrs = p.a;
        if (String(p.s).toUpperCase() !== 'POST') continue;
        const m = this.fbMatch({state:'POST',attrs});
        if (m.t != null && m.ts != null && m.os != null) seen.set(m.t,m);
      }
      this.fbHist = [...seen.values()].sort((a,b)=>b.t - a.t).slice(0,10);
    } catch { this.fbHist = this.fbHist || []; }
    this.fbHistFor = id; this.fbHistAt = Date.now(); this.fbHistBusy = false;
    this.queue();
  }
  // tabela ligi i terminarz: dowolna encja z listą (`football.standings`, `football.fixtures` albo wykryta po atrybucie)
  fbList(id,keys) {
    const row = this.row(id);
    return row ? keys.map(k=>row.attrs[k]).find(Array.isArray) || [] : [];
  }
  // lista wierszy tabeli z czujnika: `standings` / `table` / `entries` albo `standings_groups[].standings` (Soccer Live)
  fbStandingsOf(row) {
    if (!row) return [];
    const a = row.attrs, direct = ['standings','table','entries'].map(k=>a[k]).find(v=>Array.isArray(v) && v.some(x=>isObj(x) && (x.points ?? x.pts) != null));
    if (direct) return direct;
    return Array.isArray(a.standings_groups) ? a.standings_groups.flatMap(g=>isObj(g) && Array.isArray(g.standings) ? g.standings : []) : [];
  }
  footballTable() {
    const row = this.footballTableRow();
    const txt = v => isObj(v) ? String(v.name ?? v.displayName ?? v.shortDisplayName ?? '') : String(v ?? '');
    return this.fbStandingsOf(row).filter(isObj).map((x,i)=>({rank:Number(x.rank ?? x.position ?? x.pos ?? i + 1),name:txt(x.team_name ?? x.team ?? x.name ?? x.displayName),
      abbr:String(x.abbreviation ?? x.team_abbr ?? x.abbr ?? (isObj(x.team) ? x.team.abbreviation : '') ?? '').toUpperCase(),played:x.played ?? x.gp ?? x.games_played ?? x.gamesPlayed ?? '',points:Number(x.points ?? x.pts)}))
      .filter(x=>x.name && Number.isFinite(x.points)).sort((a,b)=>a.rank - b.rank);
  }
  footballFixtures(team) {
    const sl = this.soccerLiveFor(team);
    if (!this.footballCfg().fixtures && Array.isArray(sl?.attrs.upcoming_matches)) {
      const me = fold(sl.attrs.team_name || '');
      return sl.attrs.upcoming_matches.filter(isObj).map(x=>{ const home = fold(x.home_team || '') === me, w = home ? 'away' : 'home';
        return {t:fbTime(x.date_iso || x.date),opp:String(x[`${w}_team`] || ''),abbr:String(x[`${w}_abbrev`] || '').toUpperCase().slice(0,4),home}; })
        .filter(x=>Number.isFinite(x.t) && x.t > Date.now() && x.opp).sort((a,b)=>a.t - b.t).slice(0,3);
    }
    const cfg = this.footballCfg(), keys = ['fixtures','upcoming','matches','events'];
    const id = cfg.fixtures || this.getModel().rows.find(r=>r.domain === 'sensor' && r.id !== team?.id && keys.some(k=>Array.isArray(r.attrs[k]) && r.attrs[k].some(x=>isObj(x) && (x.date || x.datetime || x.kickoff))))?.id;
    const txt = v => isObj(v) ? String(v.name ?? v.displayName ?? '') : String(v ?? '');
    const me = [team?.attrs.team_name,team?.attrs.team_abbr].filter(Boolean).map(v=>fold(v));
    return this.fbList(id,keys).filter(isObj).map(x=>{
      const t = fbTime(x.date ?? x.datetime ?? x.kickoff), home = txt(x.home ?? x.home_team ?? x.homeTeam), away = txt(x.away ?? x.away_team ?? x.awayTeam);
      const meHome = me.some(n=>fold(home).includes(n)), opp = txt(x.opponent) || (meHome ? away : home);
      return {t,opp,abbr:String((meHome ? x.away_abbrev : x.home_abbrev) || '').toUpperCase().slice(0,4),home:x.home_away ? x.home_away === 'home' : meHome};
    }).filter(x=>Number.isFinite(x.t) && x.t > Date.now() && x.opp).sort((a,b)=>a.t - b.t).slice(0,3);
  }
  fbCountdown(t) {
    const left = Math.max(0,t - Date.now()), d = Math.floor(left / 864e5), h = Math.floor(left % 864e5 / 36e5), m = Math.floor(left % 36e5 / 6e4), sec = Math.floor(left % 6e4 / 1e3);
    const cell = (v,l,k) => `<div><b data-k="${k}">${v}</b><small>${T(l)}</small></div>`;
    return `<div class="f1-cd fb-cd" data-t="${t}" aria-label="${escapeHTML(T('Do meczu'))}">${d ? cell(d,d === 1 ? 'dzień' : 'dni','d') + cell(h,'godz.','h') + cell(m,'min','m') : cell(h,'godz.','h') + cell(m,'min','m') + cell(sec,'sek.','s')}</div>`;
  }
  // co sekundę tylko liczby w odliczaniu (bez przebudowy zakładki)
  fbTickStart() {
    if (this.fbTimer) return;
    this.fbTimer = setInterval(()=>{
      if (this.ui?.page !== 'football') return;
      const cd = this.shadowRoot?.querySelector('.fb-cd[data-t]');
      if (!cd) return;
      const left = Math.max(0,Number(cd.dataset.t) - Date.now()), v = {d:Math.floor(left / 864e5),h:Math.floor(left % 864e5 / 36e5),m:Math.floor(left % 36e5 / 6e4),s:Math.floor(left % 6e4 / 1e3)};
      cd.querySelectorAll('b[data-k]').forEach(b=>{ const x = String(v[b.dataset.k]); if (b.textContent !== x) b.textContent = x; });
    },1000);
    this.fbTimer?.unref?.();
  }
  footballChip() {
    const row = this.tabVisible('football') ? this.footballTeam() : null;
    if (!row) return null;
    const m = this.fbMatch(row), vs = `${m.team.abbr} – ${m.opp.abbr}`;
    if (m.st === 'IN') return `${T('Na żywo')} · ${vs}${this.fbSpoil() || m.ts == null ? '' : ` ${m.ts}:${m.os}`}${m.clock ? ` · ${m.clock}` : ''}`;
    if (m.st === 'PRE' && m.t && m.t - Date.now() < 864e5 && m.t > Date.now()) return `${vs} · ${this.time(m.t)}`;
    return null;
  }
  footballHomeCard() {
    const row = this.footballTeam();
    if (!row) return '';
    const m = this.fbMatch(row), live = m.st === 'IN';
    const value = live ? (this.fbSpoil() || m.ts == null ? T('Na żywo') : `${m.ts} – ${m.os}`) : `${m.team.abbr} – ${m.opp.abbr}`;
    const note = live ? `${m.team.abbr} – ${m.opp.abbr}${m.clock ? ` · ${m.clock}` : ''}` : m.st === 'PRE' && m.t ? `${this.f1Day(m.t)} · ${this.time(m.t)}` : m.st === 'POST' ? T('Mecz zakończony') : T('Brak zaplanowanego meczu');
    return this.card('football',live,`<span class="value">${escapeHTML(value)}</span><small>${escapeHTML(note)}</small>`,drawing('ball'),true);
  }
  // dzień meczu słowami: Dzisiaj / Jutro / data
  fbDay(t) { const d = this.dayDiff(this.dayKey(t)); return d === 0 ? T('Dzisiaj') : d === 1 ? T('Jutro') : this.f1Day(t); }
  renderFootball() {
    const row = this.footballTeam();
    if (!row) { this.setHTML('#football-pills',''); this.setHTML('#football-body',`<p class="empty">${T('Nie widzę integracji Team Tracker z drużyną piłkarską w Home Assistant.')}</p>`); return; }
    void this.loadFootballHistory(row.id);
    this.fbTickStart();
    const m = this.fbMatch(row), spoil = this.fbSpoil(), live = m.st === 'IN', table = this.footballTable(), hist = this.fbPrevious(row) || (this.fbHistFor === row.id ? this.fbHist || [] : []);
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    const mine = table.find(x=>[m.team.name,row.attrs.team_long_name,m.team.abbr].some(n=>n && (fold(x.name) === fold(n) || x.abbr === m.team.abbr)));
    const playedNow = Number(mine?.played), round = [row.attrs.round,this.footballTableRow()?.attrs.round,this.soccerLiveFor(row)?.attrs.next_match_week].find(v=>v != null && v !== '' && !isObj(v)) ?? (Number.isFinite(playedNow) && playedNow > 0 && m.st === 'PRE' ? playedNow + 1 : null);
    this.setHTML('#football-pills',[m.leagueName && chip('calendar',m.leagueName),round != null && chip('trophy',T('Kolejka {n}',{n:round})),chip('star',T('Ulubione: {n}',{n:m.team.name}))].filter(Boolean).join(''));
    const tile = (g,title,meta,body,cls = '') => `<article class="tile fb-card${cls ? ` ${cls}` : ''}"><span class="label">${icon(g)}<span class="fb-title-t">${escapeHTML(title)}</span>${meta ? `<small class="fb-meta">${escapeHTML(meta)}</small>` : ''}</span><div class="card-body">${body}</div></article>`;
    const muted = x => `<p class="note-line">${escapeHTML(T(x))}</p>`;
    const team = (s,size) => `<div class="fb-team">${this.fbCrest(s,size)}<span>${escapeHTML(s.name)}</span></div>`;
    // duża karta: najbliższy mecz (godzina i odliczanie), wynik na żywo albo koniec meczu; stadion po prawej
    const [left,right] = m.home === 'away' ? [m.opp,m.team] : [m.team,m.opp];
    const [ls,rs] = m.home === 'away' ? [m.os,m.ts] : [m.ts,m.os];
    let label = T('Najbliższy mecz'), mid, extra = '', badge = '';
    if (live) { badge = `<span class="f1-badge"><i></i>${escapeHTML(T('Na żywo'))}${m.clock ? ` · ${escapeHTML(m.clock)}` : ''}</span>`; label = T('Mecz trwa'); mid = spoil ? `<small>${T('wynik ukryty')}</small><b class="fb-big">–</b>` : `<small>${T('Na żywo')}</small><b class="fb-big">${ls ?? 0} – ${rs ?? 0}</b>`; }
    else if (m.st === 'PRE' && m.t) { mid = `<small>${escapeHTML(this.fbDay(m.t))}</small><b class="fb-big">${escapeHTML(this.time(m.t))}</b>`; extra = this.fbCountdown(m.t); }
    else if (m.st === 'POST') { label = T('Mecz zakończony'); mid = spoil || ls == null ? '<b class="fb-big">–</b>' : `<small>${escapeHTML(this.fbDay(m.t || Date.now()))}</small><b class="fb-big">${ls} – ${rs}</b>`; }
    else { label = T('Brak zaplanowanego meczu'); mid = '<b class="fb-big">–</b>'; }
    const vs = m.opp.name ? `<div class="fb-vs">${team(left,64)}<div class="fb-mid">${mid}</div>${team(right,64)}</div>` : `<div class="fb-vs one">${team(m.team,64)}</div>`;
    const sub = [m.venue,m.home === 'home' ? T('u siebie') : m.home === 'away' ? T('na wyjeździe') : ''].filter(Boolean).join(' · ');
    const top = `<div class="f1-hero sizeable-hero fb-hero"><div class="f1-copy"><span class="label fb-hero-label">${icon('calendar')}${escapeHTML(label)}</span>${badge}<span class="f1-name fb-title">${escapeHTML(m.opp.name ? `${left.name} – ${right.name}` : m.team.name)}</span>${vs}${extra}${sub ? `<span class="f1-sub">${escapeHTML(sub)}</span>` : ''}</div>${footballScene(live)}</div>`;
    // ostatni wynik i kolejny mecz (dwie mniejsze karty)
    const known = new Map();
    const sl = this.soccerLiveFor(row);
    for (const x of [...(sl?.attrs.upcoming_matches || []),...(sl?.attrs.previous_matches || [])].filter(isObj)) for (const w of ['home','away']) if (x[`${w}_team`] && x[`${w}_abbrev`]) known.set(fold(x[`${w}_team`]),String(x[`${w}_abbrev`]).toUpperCase());
    for (const s2 of [m.team,m.opp]) if (s2.name && s2.abbr) { known.set(fold(s2.name),s2.abbr); if (row.attrs[s2 === m.team ? 'team_long_name' : 'opponent_long_name']) known.set(fold(row.attrs[s2 === m.team ? 'team_long_name' : 'opponent_long_name']),s2.abbr); }
    const abbrOf = name => table.find(x=>fold(x.name) === fold(name))?.abbr || known.get(fold(name)) || fbAbbr(name);
    const lastM0 = hist[0] || (m.st === 'POST' && m.ts != null ? m : null);
    const lastM = lastM0 ? {...lastM0,opp:{...lastM0.opp,abbr:table.some(x=>fold(x.name) === fold(lastM0.opp.name)) ? abbrOf(lastM0.opp.name) : lastM0.opp.abbr}} : null;
    const pair = (a,b,mid) => `<div class="fb-pair">${team(a,46)}<b class="fb-pair-mid">${mid}</b>${team(b,46)}</div>`;
    const last = lastM ? tile('bullets',T('Ostatni wynik'),this.f1DayShort(lastM.t),spoil ? muted('Wynik ukryty, bo tryb bez spoilerów jest włączony.')
      : (()=>{ const [a,b,x,y] = lastM.home === 'away' ? [lastM.opp,lastM.team,lastM.os,lastM.ts] : [lastM.team,lastM.opp,lastM.ts,lastM.os]; return pair(a,b,`${x} – ${y}`); })()) : '';
    const fx = this.footballFixtures(row), later = fx.filter(x=>!m.t || x.t > m.t + 3 * 36e5);
    const nextM = later[0];
    const next = nextM ? tile('calendar',T('Kolejny mecz'),this.f1DayShort(nextM.t),(()=>{ const o = {name:nextM.opp,abbr:nextM.abbr || abbrOf(nextM.opp)}; return nextM.home ? pair(m.team,o,'–') : pair(o,m.team,'–'); })()) : '';
    // tabela: ulubiona drużyna i sąsiedzi (całość po rozwinięciu), herby i paski jak w klasyfikacji F1
    let tableTile = '';
    if (table.length) {
      const at = mine ? table.indexOf(mine) : 0, from = Math.max(0,Math.min(at - 1,table.length - 3)), rows = this.fbTableAll ? table : table.slice(from,from + 3), max = table[0].points || 1;
      tableTile = tile('trophy',T('Tabela – {n}',{n:m.leagueName || T('liga')}),'',spoil ? muted('Tabela ukryta, bo tryb bez spoilerów jest włączony.')
        : `<div class="fb-table"><div class="fb-row head"><span></span><span></span><span></span><span></span><span>${T('M')}</span><b>${T('Pkt')}</b></div>${rows.map(x=>`<div class="fb-row${x === mine ? ' me' : ''}"><span class="n">${x.rank}</span>${this.fbCrest({name:x.name,abbr:x.abbr || abbrOf(x.name)},26)}<span class="nm">${escapeHTML(x.name)}</span><span class="bar"><i style="width:${Math.round(x.points / max * 100)}%"></i></span><span class="pl">${escapeHTML(String(x.played))}</span><b>${x.points}</b></div>`).join('')}</div>
        ${table.length > 3 ? `<div class="device-actions"><button class="mini" data-act="fb-table">${T(this.fbTableAll ? 'Pokaż mniej' : 'Cała tabela')}</button></div>` : ''}`,'wide');
    }
    // ostatnie mecze ulubionej drużyny i terminarz
    const res = x => this.fbResult(x.ts,x.os);
    const form = hist.length ? tile('chart',T('Ostatnie mecze – {n}',{n:m.team.name}),'',spoil ? muted('Wyniki ukryte, bo tryb bez spoilerów jest włączony.')
      : `<div class="fb-form">${hist.slice(0,5).map(x=>`<div class="${res(x)}"><b>${T({w:'W',d:'R',l:'P'}[res(x)] || '–')}</b><small>${x.ts}–${x.os}</small></div>`).join('')}</div>`) : '';
    const fixtures = fx.length ? tile('ball',T('Terminarz'),T('następne {n}',{n:fx.length}),fx.map(x=>`<div class="fb-fix"><small>${escapeHTML(this.f1DayShort(x.t))}</small>${this.fbCrest({name:x.opp,abbr:x.abbr || abbrOf(x.opp)},26)}<span>${escapeHTML(x.opp)}</span><span class="fb-where" title="${escapeHTML(T(x.home ? 'u siebie' : 'na wyjeździe'))}" aria-label="${escapeHTML(T(x.home ? 'u siebie' : 'na wyjeździe'))}">${icon(x.home ? 'home' : 'plane')}</span></div>`).join('')) : '';
    const cards = [last,next,tableTile,form,fixtures].filter(Boolean).join('');
    const hint = !table.length && !fx.length ? `<p class="note-line">${escapeHTML(T('Tabela i terminarz pojawią się, gdy w Home Assistant jest integracja, która je podaje (np. Soccer Live), albo po wskazaniu encji w „football”.'))}</p>` : '';
    this.setHTML('#football-body',`${top}${cards ? `<div class="f1-grid fb-grid">${cards}</div>` : ''}${hint}`);
  }
  // Soccer Live (HACS): czujnik meczów tej samej drużyny, z listami `upcoming_matches` i `previous_matches`
  soccerLiveFor(team) {
    const names = [team?.attrs.team_name,team?.attrs.team_long_name,team?.attrs.team_abbr].filter(Boolean).map(v=>fold(v));
    return this.getModel().rows.find(r=>r.domain === 'sensor' && (Array.isArray(r.attrs.upcoming_matches) || Array.isArray(r.attrs.previous_matches)) && names.includes(fold(r.attrs.team_name || '')));
  }
  // ostatnie wyniki z Soccer Live (gotowa lista), zamiast historii HA
  fbPrevious(team) {
    const sl = this.soccerLiveFor(team), me = fold(sl?.attrs.team_name || '');
    if (!sl || !Array.isArray(sl.attrs.previous_matches)) return null;
    const num = v => v === '' || v == null || !Number.isFinite(Number(v)) ? null : Number(v);
    return sl.attrs.previous_matches.filter(isObj).map(x=>{
      const home = fold(x.home_team || '') === me, t = fbTime(x.date_iso || x.date);
      const side = w => ({name:String(x[`${w}_team`] || ''),abbr:String(x[`${w}_abbrev`] || fbAbbr(x[`${w}_team`])).toUpperCase().slice(0,4),logo:safePic(x[`${w}_logo`])});
      return {t,home:home ? 'home' : 'away',team:side(home ? 'home' : 'away'),opp:side(home ? 'away' : 'home'),ts:num(home ? x.home_score : x.away_score),os:num(home ? x.away_score : x.home_score)};
    }).filter(x=>Number.isFinite(x.t) && x.ts != null && x.os != null).sort((a,b)=>b.t - a.t).slice(0,10);
  }
  // czujnik tabeli: z `football.standings`, a bez tego wykryty; przy kilku ligach ten z ligą ulubionej drużyny
  footballTableRow() {
    const cfg = this.footballCfg();
    if (this.row(cfg.standings)) return this.row(cfg.standings);
    const all = this.getModel().rows.filter(r=>r.domain === 'sensor' && this.fbStandingsOf(r).length), team = this.footballTeam();
    const league = fold(team?.attrs.league_name || '');
    return all.find(r=>league && fold(r.attrs.league_name || '') === league) || all[0];
  }
  f1DayShort(t) { return new Date(t).toLocaleDateString(loc(),{day:'numeric',month:'short',timeZone:this._hass?.config?.time_zone}); }
  // Ustawienia → Sport: co śledzić, ulubiona drużyna, bez spoilerów, herby
  sportTile() {
    const f1 = this.tabAvailable('f1'), fb = this.tabAvailable('football'), hid = this.hiddenTabs(), on = k => !hid.includes(k);
    const now = on('f1') && on('football') ? 'both' : on('f1') ? 'f1' : on('football') ? 'football' : 'none';
    const pre = (act,mode,label,cur,glyph = '') => `<button class="preset" data-act="${act}" data-mode="${escapeHTML(mode)}" aria-pressed="${cur === mode}">${glyph ? icon(glyph) : ''}${escapeHTML(T(label))}</button>`;
    const P = this.footballPrefs(), teams = this.footballTeams(), team = this.footballTeam();
    // liga z drużyn śledzonych w HA (Team Tracker), a w niej ulubiona drużyna
    const leagues = [...new Map(teams.map(r=>{ const m = this.fbMatch(r); return [m.league || m.leagueName,m.leagueName || m.league]; })).entries()].filter(([k])=>k);
    const curLeague = team ? this.fbMatch(team).league || this.fbMatch(team).leagueName : '';
    const leagueBtns = leagues.map(([k,name])=>`<button class="preset" data-act="fb-league" data-val="${escapeHTML(k)}" aria-pressed="${curLeague === k}">${escapeHTML(name)}</button>`).join('');
    const teamBtns = teams.filter(r=>{ const m = this.fbMatch(r); return !curLeague || (m.league || m.leagueName) === curLeague; }).map(r=>{ const m = this.fbMatch(r); return `<button class="preset" data-act="fb-team" data-val="${escapeHTML(r.id)}" aria-pressed="${team?.id === r.id}">${escapeHTML(m.team.name || r.name)}</button>`; }).join('');
    return `<article class="tile wide-tile"><span class="label">${icon('ball')}${T('Sport')}</span><div class="card-body">
      <p class="note-line">${T('Co śledzić')}</p><div class="modes">${pre('sport','f1','Formuła 1',now,'flag')}${pre('sport','football','Piłka nożna',now,'ball')}${pre('sport','both','F1 i piłka nożna',now)}${pre('sport','none','Ukryj sport',now,'power')}</div>
      ${!f1 || !fb ? `<p class="note-line">${escapeHTML([!f1 && T('F1 wymaga integracji F1 Sensor.'),!fb && T('Piłka nożna wymaga integracji Team Tracker (HACS, za darmo) z drużyną piłkarską.')].filter(Boolean).join(' '))}</p>` : ''}
      ${leagues.length > 1 ? `<p class="note-line">${T('Liga')}</p><div class="modes">${leagueBtns}</div>` : ''}
      ${teams.length > 1 ? `<p class="note-line">${T('Ulubiona drużyna')}</p><div class="modes">${teamBtns}</div>` : ''}
      ${fb ? `<p class="note-line">${T('Ligi i drużyny dodajesz w integracji Team Tracker, np. Ekstraklasa, Premier League, La Liga, Bundesliga, Serie A, Ligue 1, Liga Portugal.')}</p>` : ''}
      ${fb ? `<p class="note-line">${T('Wyniki piłkarskie')}</p><div class="modes">${pre('fb-spoil','show','Pokazuj wyniki',P.spoil === true ? 'hide' : 'show')}${pre('fb-spoil','hide','Bez spoilerów',P.spoil === true ? 'hide' : 'show')}</div>
      <p class="note-line">${T('Herby drużyn')}</p><div class="modes">${pre('fb-crest','aura','Tarcze Aury',P.crest === 'logo' ? 'logo' : 'aura')}${pre('fb-crest','logo','Logo z integracji',P.crest === 'logo' ? 'logo' : 'aura')}</div>` : ''}
      <p class="note-line">${T('Wybór zapamiętuje to urządzenie.')}</p></div></article>`;
  }
  setSport(mode) {
    const prefs = this.tabPrefs();
    prefs.f1 = !['f1','both'].includes(mode);
    prefs.football = !['football','both'].includes(mode);
    try { localStorage.setItem('aura-domu:tabs',JSON.stringify(prefs)); } catch {}
    this.queue();
  }

  renderF1() {
    const E = this.f1E(), nr = this.row(E.next), A = nr?.attrs || {}, S = this.f1Sessions(A), lv = this.f1Live(), spoil = this.row(E.nospoil)?.state === 'on';
    const num = x => { const v = parseFloat(x); return Number.isNaN(v) ? null : v; };
    const tile = (g,title,sub,body,cls = '') => `<article class="tile${cls ? ` ${cls}` : ''}"><span class="label">${icon(g)}${escapeHTML(T(title))}${sub ? `<small style="font-weight:400;color:var(--muted);margin-left:4px">${escapeHTML(T(sub))}</small>` : ''}</span><div class="card-body">${body}</div></article>`;
    const muted = x => `<p class="note-line">${escapeHTML(T(x))}</p>`;
    // pigułki u góry
    const season = this.row(E.season), wk = this.row(E.week), ds = this.row(E.drivers), L = ds?.attrs.driver_standings || [];
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    const pills = [];
    if (A.round) pills.push(chip('flag',`${T('Runda')} ${A.round}${Array.isArray(season?.attrs.races) ? ` ${T('z')} ${season.attrs.races.length}` : ''}`));
    if (lv.live) pills.push(chip('bolt',`${T('Na żywo')} · ${this.f1SessionName(this.row(E.session)?.state)}`));
    else if (wk?.state === 'on') pills.push(chip('spark',T('Tydzień wyścigowy')));
    else if (S[0]) { const d = Math.floor((S[0].t - Date.now()) / 864e5); pills.push(chip('clock',d <= 0 ? T('Pierwszy trening już blisko') : T('Pierwszy trening za {x}',{x:plN(d,'dzień','dni','dni')}))); }
    if (!spoil && L.length > 1) pills.push(chip('trophy',T('Lider {n} +{p} pkt',{n:L[0].Driver?.familyName || L[0].Driver?.code || '',p:Math.round((num(L[0].points) || 0) - (num(L[1].points) || 0))})));
    this.setHTML('#f1-pills',pills.join(''));
    if (!nr) { this.setHTML('#f1-body',`<p class="empty">${T('Nie widzę integracji F1 Sensor w Home Assistant.')}</p>`); return; }

    // góra: odliczanie albo stan na żywo
    let top;
    if (lv.live) {
      const tk = this.f1Track() || ['ok',T('Brak danych'),T('czekam na stan toru')], col = {ok:'#3fcf7a',warn:'#ffae42',bad:'#ff5a4a'}[tk[0]];
      const lap = this.row(E.laps), tot = lap?.attrs.total_laps, rem = this.row(E.remain);
      const remTxt = available(rem) ? (/^\d+(\.\d+)?$/.test(rem.state) ? (s=>`${Math.floor(s / 3600) ? `${Math.floor(s / 3600)}:` : ''}${String(Math.floor(s % 3600 / 60)).padStart(Math.floor(s / 3600) ? 2 : 1,'0')}:${String(s % 60).padStart(2,'0')}`)(Math.round(+rem.state)) : rem.state) : null;
      const tw = this.row(E.tw), twA = available(tw) ? tw.attrs : null, air = twA ? num(twA.air_temperature ?? twA.air_temp) : null, trk = twA ? num(twA.track_temperature ?? twA.track_temp) : null;
      const asList = x => Array.isArray(x) ? x : x && typeof x === 'object' ? Object.entries(x).map(([k,v])=>v && typeof v === 'object' ? {_k:k,...v} : null).filter(Boolean) : [];
      const D = new Map(asList(this.row(E.list)?.attrs.drivers).map(d=>[String(d.racing_number ?? d._k ?? '').trim(),d]));
      const rows = asList(this.row(E.positions)?.attrs.drivers).map(p=>{ const rn = String(p.racing_number ?? (String(p._k || '').match(/\d+/) || [''])[0]).trim(), d = D.get(rn) || {}; const pos = parseInt(p.current_position ?? p.position ?? d.position,10); const c = String(d.team_color || p.team_color || '').replace(/^#?/,'#');
        return {pos:Number.isNaN(pos) ? null : pos,tla:p.tla || d.tla || rn,name:d.last_name || d.full_name || '',team:d.team || d.team_name || '',col:/^#[0-9a-f]{6}$/i.test(c) ? c : '',gap:pos === 1 ? T('lider') : String(p.gap_to_leader ?? p.interval ?? '').replace('.',decSep())}; }).filter(r=>r.pos != null).sort((a,b)=>a.pos - b.pos);
      const rc = this.row(E.rc), msgs = available(rc) ? (Array.isArray(rc.attrs.history) && rc.attrs.history.length ? rc.attrs.history.slice(-4).reverse() : [{message:rc.attrs.message || rc.state,utc:rc.attrs.utc}]) : [];
      const led = this.row(E.led), tvRoom = this.getModel().roomsCfg.find(r=>listOf(r.media).length);
      top = `<div class="f1-grid">
        ${tile('flag','Stan na torze',A.race_name || '',`<div class="flag-ring" style="--fc:${col}"><svg viewBox="0 0 300 300"><circle class="r0" cx="150" cy="150" r="140"/><circle class="r1" cx="150" cy="150" r="118"/><circle class="r0" cx="150" cy="150" r="98"/></svg><div><small>${T('Stan toru')}</small><b>${escapeHTML(tk[1])}</b><small>${escapeHTML(tk[2])}</small></div></div>
          <div class="device-rows">${available(lap) ? `<div><span>${T('Okrążenie')}</span><b>${escapeHTML(lap.state)}${tot ? ` / ${escapeHTML(tot)}` : ''}</b></div>` : ''}${remTxt ? `<div><span>${T('Do końca')}</span><b>${escapeHTML(remTxt)}</b></div>` : ''}${air != null ? `<div><span>${T('Na torze')}</span><b>${format(air,'°C')}${trk != null ? ` · ${T('tor')} ${format(trk,'°')}` : ''}</b></div>` : ''}</div>`,'active')}
        ${tile('trophy','Pozycje','',rows.length ? `<div class="std">${rows.slice(0,10).map(r=>`<div class="std-row"><span class="p">${r.pos}</span><span class="cd" style="--tc:${r.col || 'var(--hot)'}">${escapeHTML(r.tla)}</span><span class="n">${escapeHTML(r.name)}${r.team ? `<small>${escapeHTML(r.team)}</small>` : ''}</span><span class="pt">${escapeHTML(r.gap)}</span></div>`).join('')}</div>` : muted('Pozycje pojawią się, gdy sesja ruszy.'))}
        ${tile('bell','Dyrekcja wyścigu','',msgs.filter(m=>m?.message).length ? `<div class="rc">${msgs.filter(m=>m?.message).map(m=>`<div><time>${m.utc ? this.time(Date.parse(m.utc)) : ''}</time><span>${escapeHTML(m.message)}</span></div>`).join('')}</div>` : muted('Brak komunikatów.'))}
        ${led || tvRoom ? tile('home','Dom w trakcie wyścigu','tylko podgląd',`${led ? `<div class="f1-row"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="${glyphs.light}"/></svg><div><b>${escapeHTML(led.attrs.friendly_name || T('Automatyzacja F1'))}</b><small>${T(led.state === 'on' ? 'automatyzacja włączona' : 'automatyzacja wyłączona')}</small></div></div>` : ''}${tvRoom ? `<button class="f1-row" data-room="${escapeHTML(tvRoom.id)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45"><path d="${glyphs.film}"/></svg><div><b>${escapeHTML(tvRoom.name)}</b><small>${T('otwórz pokój z telewizorem')}</small></div></button>` : ''}`) : ''}</div>`;
    } else {
      const rs = Date.parse(A.race_start), left = rs - Date.now(), nx = S.find(s=>s.next);
      const badge = lv.pre ? `${T('Sesja zaraz się zacznie')}${nx ? ` · ${nx.n}` : ''}` : wk?.state === 'on' && nx ? `${T('Tydzień wyścigowy')} · ${T(nx.st === 'now' ? 'trwa' : 'najbliżej')} ${nx.n}` : '';
      const cd = left > 0 ? `<div class="f1-cd" aria-label="${T('Do wyścigu')}"><div><b>${Math.floor(left / 864e5)}</b><small>${T(Math.floor(left / 864e5) === 1 ? 'dzień' : 'dni')}</small></div><div><b>${Math.floor(left % 864e5 / 36e5)}</b><small>${LANG === 'en' && Math.floor(left % 864e5 / 36e5) === 1 ? 'hr' : T('godz.')}</small></div><div><b>${Math.floor(left % 36e5 / 6e4)}</b><small>min</small></div></div>` : '';
      const sub = [Number.isNaN(rs) ? '' : T('Wyścig {d} o {h}',{d:this.f1Day(rs,true),h:this.time(rs)}),num(A.scheduled_laps) ? T('{n} okrążeń',{n:A.scheduled_laps}) : '',A.sprint_start ? T('weekend ze sprintem') : ''].filter(Boolean).join(' · ');
      top = `<div class="f1-hero sizeable-hero"><div class="f1-copy">${badge ? `<span class="f1-badge"><i></i>${escapeHTML(badge)}</span>` : ''}<span class="f1-eye">${A.country_flag_url ? `<img src="${escapeHTML(A.country_flag_url)}" alt="" onerror="this.remove()">` : ''}${T('Runda')} ${escapeHTML(A.round || '—')} · ${escapeHTML(A.circuit_name || '')}</span>
        <span class="f1-name">${escapeHTML(A.race_name || T('Następny wyścig'))}</span><span class="f1-sub">${escapeHTML(sub)}</span>${cd}</div>${f1Scene()}</div>`;
    }
    // plan weekendu
    const plan = tile('clock','Plan weekendu','Twój czas',S.length ? S.map(s=>{ const rel = s.st === 'now' ? T('trwa') : s.st === 'done' ? T('zakończona') : s.next ? this.f1Until(s.t - Date.now()) : '';
      return `<div class="f1-row ${s.st}${s.next ? ' next' : ''}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[s.g]}"/></svg><div><b>${escapeHTML(s.n)}</b><small>${escapeHTML(this.f1Day(s.t))}</small></div><div class="t">${escapeHTML(this.time(s.t))}${rel ? `<small>${escapeHTML(rel)}</small>` : ''}</div></div>`; }).join('') : muted('Brak planu sesji.'));
    // ostatni wyścig
    const last = this.row(E.last), LA = last?.attrs || {}, R = Array.isArray(LA.results) ? LA.results : [];
    const where = `${(LA.circuit_country && country(LA.circuit_country)) || LA.race_name || ''}${LA.round ? ` · ${T('runda')} ${LA.round}` : ''}`;
    const podium = !available(last) ? muted('Brak wyników.') : spoil ? muted('Wyniki ukryte, bo tryb bez spoilerów jest włączony.')
      : `<div class="podium">${[[R[1],'p2'],[R[0],'p1'],[R[2],'p3']].map(([r,c])=>r ? `<div class="${c}"><b>${escapeHTML(r.driver?.code || '')}</b><small>${escapeHTML(r.constructor?.name || '')}</small><em>${escapeHTML(String(r.time || r.status || '').replace('.',decSep()))}</em><span class="step">${escapeHTML(r.position)}</span></div>` : '<div></div>').join('')}</div>`;
    // klasyfikacje
    const standings = kind => {
      const s = this.row(kind === 'd' ? E.drivers : E.teams), title = kind === 'd' ? 'Kierowcy' : 'Zespoły';
      if (!available(s)) return tile('trophy',title,'',muted('Brak klasyfikacji.'));
      const list = (kind === 'd' ? s.attrs.driver_standings : s.attrs.constructor_standings) || [];
      const sub = s.attrs.round ? T('po {x}',{x:plN(+s.attrs.round,'rundzie','rundach','rundach')}) : '';
      if (spoil) return tile('trophy',title,sub,muted('Klasyfikacja ukryta, bo tryb bez spoilerów jest włączony.'));
      const max = num(list[0]?.points) || 1;
      return tile('trophy',title,sub,`<div class="std">${list.slice(0,5).map(r=>{ const pts = num(r.points) || 0, team = kind === 'd' ? r.Constructors?.[0] : r.Constructor;
        const code = kind === 'd' ? r.Driver?.code : F1_TEAM[team?.constructorId] || (team?.name || '').slice(0,3).toUpperCase();
        return `<div class="std-row"><span class="p">${escapeHTML(r.position)}</span><span class="cd" style="--tc:${F1_TEAM_COL[team?.constructorId] || 'var(--hot)'}">${escapeHTML(code || '')}</span><span class="n">${escapeHTML(kind === 'd' ? r.Driver?.familyName || '' : team?.name || '')}${kind === 'd' && team?.name ? `<small>${escapeHTML(team.name)}</small>` : ''}<span class="bar"><i style="width:${Math.max(2,pts / max * 100).toFixed(1)}%"></i></span></span><span class="pt">${escapeHTML(r.points)}</span></div>`; }).join('')}</div>`);
    };
    // o torze
    const facts = [];
    if (A.defending_winner?.driver_name) facts.push(`<div><small>${T('Broni zwycięstwa')}</small><b>${escapeHTML(A.defending_winner.driver_name)}</b> · ${escapeHTML(A.defending_winner.constructor_name || '')}${A.defending_winner.grid ? `, ${T('start z')} P${escapeHTML(A.defending_winner.grid)}` : ''}</div>`);
    if (Array.isArray(A.last_5_winners) && A.last_5_winners.length) facts.push(`<div><small>${T('Ostatni zwycięzcy')}</small><span class="wins">${A.last_5_winners.map(w=>`<span>${escapeHTML(w.season)} ${escapeHTML(w.driver_code || '')}</span>`).join('')}</span></div>`);
    if (num(A.pole_to_win_conversion_last_5) != null) facts.push(`<div><small>${T('Pole position → zwycięstwo')}</small><b>${format(A.pole_to_win_conversion_last_5)}%</b> ${T('w ostatnich wyścigach tutaj')}</div>`);
    if (num(A.dnf_rate_last_5) != null) facts.push(`<div><small>${T('Nie dojeżdża do mety')}</small><b>${format(A.dnf_rate_last_5)}%</b> ${T('kierowców w ostatnich latach')}</div>`);
    const held = num(A.races_held_here);
    const about = tile('flag','O torze',[A.circuit_locality,held ? plN(held,'wyścig','wyścigi','wyścigów') : ''].filter(Boolean).join(' · '),`<div class="track-about">${A.circuit_outline_url ? this.trackArt(A.circuit_outline_url,A.circuit_name,lv.live) : ''}<div class="facts">${facts.join('') || muted('Brak danych o torze.')}</div></div>`,'wide');
    // pogoda na wyścig
    const fw = this.row(E.weather), FW = fw?.attrs || {}, rt = num(FW.race_temperature);
    const wmo = k => { k = +k; return k === 0 ? 'bezchmurnie' : k <= 2 ? 'małe zachmurzenie' : k === 3 ? 'pochmurno' : k === 45 || k === 48 ? 'mgła' : k >= 51 && k <= 57 ? 'mżawka' : k >= 61 && k <= 67 ? 'deszcz' : k >= 71 && k <= 77 ? 'śnieg' : k >= 80 && k <= 82 ? 'przelotny deszcz' : k >= 95 ? 'burza' : ''; };
    const fwGlyph = +FW.race_weather_code >= 51 ? 'rain' : +FW.race_weather_code >= 2 ? 'weather' : 'sun';
    const wx = tile(fwGlyph,'Pogoda na wyścig',FW.circuit_locality || '',rt == null ? muted('Prognoza pojawi się bliżej wyścigu.') : `<span class="big-value">${format(rt,'°C')}</span><small>${escapeHTML([T(wmo(FW.race_weather_code)),FW.race_precipitation_probability != null ? `${T('deszcz')} ${format(FW.race_precipitation_probability)}%` : '',num(FW.race_wind_speed) != null ? `${T('wiatr')} ${format(FW.race_wind_speed)} m/s` : ''].filter(Boolean).join(' · '))}</small>`);
    const rest = `<div class="f1-grid">${lv.live ? plan : ''}${tile('trophy','Ostatni wyścig',where,podium)}${standings('d')}${standings('t')}${wx}${about}</div>`;
    this.setHTML('#f1-body',`${top}<div class="block">${lv.live ? '' : `<div class="f1-grid">${plan}${tile('flag','Szybko',`${A.circuit_country ? country(A.circuit_country) : ''}`,`<div class="device-rows"><div><span>${T('Kwalifikacje')}</span><b>${A.qualifying_start ? `${escapeHTML(this.f1Day(Date.parse(A.qualifying_start)))} ${escapeHTML(this.time(Date.parse(A.qualifying_start)))}` : '—'}</b></div><div><span>${T('Wyścig')}</span><b>${A.race_start ? `${escapeHTML(this.f1Day(Date.parse(A.race_start)))} ${escapeHTML(this.time(Date.parse(A.race_start)))}` : '—'}</b></div><div><span>${T('Okrążenia')}</span><b>${escapeHTML(A.scheduled_laps || '—')}</b></div><div><span>${T('Tryb bez spoilerów')}</span><b>${T(spoil ? 'włączony' : 'wyłączony')}</b></div></div>`)}</div>`}</div><div class="block">${rest}</div>`);
  }

  /* ---------- zakładka Kosze (Waste Collection Schedule, jak w Home Pulse) ---------- */
  binSource() { return this.memo('binSource',()=>this.findBinSource()); }
  findBinSource() {
    const B = this.config?.bins || {}, S = this._hass?.states || {}, R = this._hass?.entities || {};
    const wcs = id => R[id]?.platform === 'waste_collection_schedule' || /waste_collection_schedule/.test(id);
    const calendar = this.uiPrefs().bins_calendar || B.calendar || Object.keys(S).find(id=>id.startsWith('calendar.') && wcs(id)) || '';
    const sensor = B.sensor || (S['sensor.waste_collection_schedule_bin'] ? 'sensor.waste_collection_schedule_bin' : '');
    const manual = Array.isArray(B.schedule) ? B.schedule.filter(x=>x && typeof x === 'object') : [];
    return (calendar && S[calendar]) || (sensor && S[sensor]) || manual.length ? {calendar:S[calendar] ? calendar : '',sensor:S[sensor] ? sensor : '',manual} : null;
  }
  binKind(text) {
    const txt = String(text || '').trim(), src = this.binSource();
    const types = this.config?.bins?.types || BIN_PRESETS.find(([re])=>re.test(src?.calendar || ''))?.[1] || {};
    const k = BIN_KIND.find(([re])=>re.test(txt));
    if (k) return {key:k[1],adj:T(k[1]),name:T('{c} kosz',{c:cap(T(k[1]))}),col:k[2],type:T(types[k[1]] || '')};
    const w = BIN_BY_NAME.find(([re])=>re.test(txt));
    return {key:txt.toLowerCase(),adj:txt,name:txt,col:w ? w[2] : '#8a8a8a',type:w ? T(w[1]) : ''};
  }
  binManual(item,i) {
    const text = String(item.color || item.colour || item.name || '');
    const kind = this.binKind(text), known = BIN_KIND.some(([re])=>re.test(text));
    const hex = /^#[0-9a-f]{3,8}$/i.test(String(item.color || '')) ? item.color : null;
    const named = item.name ? String(item.name) : null;
    return {key:`manual-${i}`,adj:known ? kind.adj : named || kind.adj,name:named || kind.name,col:hex || kind.col,type:item.type != null ? String(item.type) : kind.type};
  }
  // data RRRR-MM-DD w strefie HA; jeden formatter zamiast nowego przy każdym wywołaniu
  dayKey(d) {
    const tz = this._hass?.config?.time_zone;
    if (!this.dayFmt || this.dayFmtTz !== tz) { try { this.dayFmt = new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}); } catch { this.dayFmt = new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit'}); } this.dayFmtTz = tz; }
    return this.dayFmt.format(new Date(d));
  }
  dayDiff(k) { const n = s => { const [y,m,d] = s.split('-').map(Number); return Date.UTC(y,m - 1,d) / 864e5; }; return n(k) - n(this.dayKey(Date.now())); }
  async loadBinCalendar() {
    const src = this.binSource();
    if (!src?.calendar || !this._hass?.callApi || this.binBusy || (this.binCal && this.binCalFor === src.calendar && Date.now() - this.binCalAt < 30 * 60e3)) return;
    this.binBusy = true;
    try {
      const a = new Date(); a.setHours(0,0,0,0);
      const b = new Date(a.getTime() + 70 * 864e5);
      this.binCal = await this._hass.callApi('GET',`calendars/${src.calendar}?start=${encodeURIComponent(a.toISOString())}&end=${encodeURIComponent(b.toISOString())}`);
      this.binCalFor = src.calendar;
    } catch { this.binCal = this.binCal || []; }
    this.binCalAt = Date.now();
    this.binBusy = false;
    this.queue();
  }
  binCollections() {
    const src = this.binSource();
    if (!src) return [];
    void this.loadBinCalendar();
    const by = {};
    const add = (k,txt) => { if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return; String(txt).split(',').map(x=>x.trim()).filter(Boolean).forEach(t=>{ const b = this.binKind(t); (by[k] ||= {})[b.key] = b; }); };
    const s = this.row(src.sensor);
    if (s) Object.entries(s.attrs).forEach(([k,v])=>add(k,v));
    if (Array.isArray(this.binCal) && this.binCalFor === src.calendar) this.binCal.forEach(ev=>{ const st = ev.start?.date || ev.start?.dateTime; if (st) add(String(st).slice(0,10),ev.summary || ''); });
    // własny harmonogram (bins.schedule): kolor, rodzaj, pierwszy odbiór i co ile dni, albo lista dat
    src.manual.forEach((item,i)=>{
      const b = this.binManual(item,i), days = [];
      const ymd = v => { const m = String(v ?? '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? Date.UTC(+m[1],+m[2] - 1,+m[3]) : null; };
      const key = t => new Date(t).toISOString().slice(0,10);
      const step = Math.round(Number(item.every) || Number(item.weeks) * 7 || 0);
      const first = ymd(item.start), today = ymd(this.dayKey(Date.now()));
      if (first != null && step > 0) {
        const skip = Math.max(0,Math.ceil((today - first) / 864e5 / step));
        for (let n = skip; days.length < 12; n++) { const t = first + n * step * 864e5; if (t - today > 70 * 864e5) break; days.push(key(t)); }
      }
      (Array.isArray(item.dates) ? item.dates : []).map(ymd).filter(t=>t != null).forEach(t=>days.push(key(t)));
      days.forEach(k=>{ (by[k] ||= {})[b.key] = b; });
    });
    return Object.keys(by).filter(k=>this.dayDiff(k) >= 0).sort().map(k=>({k,n:this.dayDiff(k),bins:Object.values(by[k])}));
  }
  binRel(n) { return n === 0 ? T('dziś') : n === 1 ? T('jutro') : T('za {n} dni',{n}); }
  binDate(k,opts) { const [y,m,d] = k.split('-').map(Number); return new Date(Date.UTC(y,m - 1,d,12)).toLocaleDateString(loc(),{...opts,timeZone:'UTC'}); }
  binWhat(bins) { return bins.length > 1 ? cap(andList(bins.map(b=>b.adj))) : bins[0].name; }
  binDots(bins) { return `<span class="bin-dots">${bins.map(b=>`<span class="bin-dot" style="--bin:${b.col}">${icon('bin')}</span>`).join('')}</span>`; }

  binHomeCard(next) {
    const artwork = drawing('bins');
    if (!next) {
      const loading = this.binSource()?.calendar && (this.binBusy || !this.binCalAt);
      const status = T(loading ? 'Wczytuję harmonogram odbiorów…' : 'Kalendarz nie ma żadnych przyszłych odbiorów.');
      return this.card('bins',false,`<small>${escapeHTML(status)}</small>`,artwork,true);
    }
    const when = cap(this.binRel(next.n));
    const date = this.binDate(next.k,{day:'numeric',month:'short'});
    const bins = this.binWhat(next.bins);
    const body = `${this.binDots(next.bins)}<span class="value">${escapeHTML(when)}</span><small>${escapeHTML(`${bins} · ${date}`)}</small>`;
    return this.card('bins',next.n <= 1,body,artwork,true);
  }

  renderBins() {
    const src = this.binSource(), list = this.binCollections(), x = list[0];
    const sourceName = !src?.calendar && !src?.sensor ? T('Własny harmonogram') : String(this.row(src?.calendar)?.attrs.friendly_name || 'Waste Collection Schedule').replace(/^Waste Collection Schedule\s*/i,'') || 'Waste Collection Schedule';
    const title = 'Najbliższy odbiór';
    if (!x) this.renderPageScene('bins',title,T(src?.calendar && (this.binBusy || !this.binCalAt) ? 'Wczytuję harmonogram odbiorów…' : 'Brak nadchodzących odbiorów'),sourceName);
    if (!x) { this.setHTML('#bins-body',`<p class="empty">${T(src?.calendar && (this.binBusy || !this.binCalAt) ? 'Wczytuję harmonogram odbiorów…' : 'Kalendarz nie ma żadnych przyszłych odbiorów.')}</p>`); return; }
    const types = bins => cap(andList(bins.map(b=>b.type).filter(Boolean)));
    const [y,m,d] = x.k.split('-').map(Number);
    const eve = new Date(Date.UTC(y,m - 1,d - 1,12)).toLocaleDateString(loc(),{weekday:'long',timeZone:'UTC'});
    const tip = x.n === 0 ? T('Odbiór jest dziś. Kosze powinny już stać przy drodze.') : x.n === 1 ? T('Wystaw dziś wieczorem.') : LANG === 'pl' ? `Wystaw ${W_ACC[eve] || 'dzień wcześniej'} wieczorem.` : T('Wystaw {d} wieczorem.',{d:eve});
    this.renderPageScene('bins',title,cap(this.binRel(x.n)),cap(this.binDate(x.k,{weekday:'long',day:'numeric',month:'long'})),[
      ['bin',this.binWhat(x.bins)]
    ],x.n <= 1);
    const next = `<article class="tile bins-next${x.n <= 1 ? ' active' : ''}"><div class="bin-art">${x.bins.map((b,i)=>binArt(b,i)).join('')}</div><div class="card-body">
      <span class="label">${icon('bin')}${T('Co wystawić jako następne')} · ${escapeHTML(this.binRel(x.n))}</span>
      <span class="big-value">${escapeHTML(this.binWhat(x.bins))}</span>${types(x.bins) ? `<span class="bin-type">${escapeHTML(types(x.bins))}</span>` : ''}
      <small>${escapeHTML(cap(this.binDate(x.k,{weekday:'long',day:'numeric',month:'long'})))}</small><span class="bin-tip">${icon('clock')}${escapeHTML(tip)}</span></div></article>`;
    const kinds = {};
    list.forEach(d=>d.bins.forEach(b=>{ if (!kinds[b.key]) kinds[b.key] = {b,d}; }));
    const per = `<div class="bin-rows">${Object.values(kinds).map(({b,d})=>`<div class="bin-row${d.n <= 1 ? ' soon' : ''}">${this.binDots([b])}<div><b>${escapeHTML(b.name)}</b><small>${escapeHTML([b.type ? cap(b.type) : '',cap(this.binDate(d.k,{weekday:'long',day:'numeric',month:'long'}))].filter(Boolean).join(' · '))}</small></div><span class="when">${escapeHTML(this.binRel(d.n))}</span></div>`).join('')}</div>`;
    const later = list.slice(1,9);
    const upcoming = later.length ? `<div class="bin-rows">${later.map(d=>`<div class="bin-row"><span class="bin-date"><b>${escapeHTML(this.binDate(d.k,{day:'numeric'}))}</b><small>${escapeHTML(this.binDate(d.k,{month:'short'}).replace('.',''))}</small></span>${this.binDots(d.bins)}<div><b>${escapeHTML(this.binWhat(d.bins))}</b><small>${escapeHTML([types(d.bins),cap(this.binDate(d.k,{weekday:'long'})),this.binRel(d.n)].filter(Boolean).join(' · '))}</small></div></div>`).join('')}</div>` : `<p class="empty">${T('Kolejne terminy pojawią się, gdy rada je opublikuje.')}</p>`;
    this.setHTML('#bins-body',`${next}${this.block('Najbliższe terminy dla każdego kosza','bin',per)}${this.block('Nadchodzące odbiory','clock',upcoming)}<p class="note-line">${T('Źródło')}: ${escapeHTML(sourceName)}</p>`);
  }

  /* ---------- zakładka Kalendarz (kalendarze HA: Google, CalDAV, lokalny…) ---------- */
  // `calendar: {entities: [...], days: 14}` albo bez konfiguracji: wszystkie encje calendar.* poza harmonogramem koszy; `calendar: false` wyłącza
  calIds() { return this.memo('calIds',()=>this.findCalIds()); }
  findCalIds() {
    const C = this.config?.calendar;
    if (C === false) return [];
    const S = this._hass?.states || {}, R = this._hass?.entities || {};
    const chosen = strList(this.uiPrefs().calendars).map(entity=>({entity}));
    const own = chosen.length ? chosen : listOf(Array.isArray(C) ? C : C?.entities);
    if (own.length) return own.filter(x=>S[x.entity]);
    const bins = this.uiPrefs().bins_calendar || this.config?.bins?.calendar;
    // tryb automatyczny pomija kalendarze niedostępne (np. przywrócone po restarcie integracji) — HA odpowiada dla nich błędem
    return Object.keys(S).filter(id=>id.startsWith('calendar.') && id !== bins && available({state:S[id]?.state}) && R[id]?.platform !== 'waste_collection_schedule' && !/waste_collection_schedule/.test(id) && !R[id]?.hidden && !R[id]?.hidden_by && !R[id]?.disabled_by).sort().map(entity=>({entity}));
  }
  calDays() { return Math.min(60,Math.max(1,Number(this.config?.calendar?.days) || 14)); }
  async loadCalendar() {
    const ids = this.calIds(), key = `${ids.map(x=>x.entity).join(',')}|${this.calDays()}`;
    if (!ids.length || !this._hass?.callApi || this.calBusy || (this.calFor === key && Date.now() - this.calAt < 10 * 60e3)) return;
    this.calBusy = true;
    // doba zapasu z obu stron: dni i godziny liczymy potem w strefie czasowej HA, nie przeglądarki
    const a = new Date(Date.now() - 864e5), b = new Date(Date.now() + (this.calDays() + 1) * 864e5);
    let failed = 0;
    const res = await Promise.all(ids.map((x,i)=>Promise.resolve(this._hass.callApi('GET',`calendars/${x.entity}?start=${encodeURIComponent(a.toISOString())}&end=${encodeURIComponent(b.toISOString())}`))
      .then(list=>(Array.isArray(list) ? list : []).map(ev=>({...ev,cal:x,ci:i}))).catch(()=>{ failed++; return []; })));
    this.calEvents = res.flat(); this.calFailed = failed; this.calFor = key; this.calAt = Date.now(); this.calBusy = false;
    this.queue();
  }
  calEventsSorted() {
    void this.loadCalendar();
    if (this.calFor !== `${this.calIds().map(x=>x.entity).join(',')}|${this.calDays()}`) return null;
    const today = this.dayKey(Date.now()), now = Date.now();
    // słowa z Ustawień: wydarzenia z nimi w nazwie są ukryte (wielkość liter i polskie znaki bez znaczenia)
    const hide = String(this.uiPrefs().cal_hide || '').split(',').map(w=>fold(w)).filter(w=>w.length >= 2);
    return (this.calEvents || []).map(ev=>{
      const allDay = Boolean(ev.start?.date && !ev.start?.dateTime);
      if (allDay) { const k = String(ev.start.date).slice(0,10), ke = String(ev.end?.date || ev.start.date).slice(0,10); return {...ev,allDay,k:k < today ? today : k,ke,t:null}; }
      const t = Date.parse(ev.start?.dateTime), te = Date.parse(ev.end?.dateTime || ev.start?.dateTime);
      return {...ev,allDay,t,te,k:t < now ? today : this.dayKey(t)};
    }).filter(ev=>!hide.some(w=>fold(ev.summary || '').includes(w))).filter(ev=>(ev.allDay ? ev.ke > today || ev.k === ev.ke && ev.k === today : ev.te > now && Number.isFinite(ev.t)) && this.dayDiff(ev.k) < this.calDays())
      .sort((a,b)=>a.k.localeCompare(b.k) || (a.allDay ? -1 : b.allDay ? 1 : a.t - b.t));
  }
  hideCalendarDetails() {
    if (this.calendarDetailsHidden == null) {
      try { this.calendarDetailsHidden = localStorage.getItem('aura-domu:calendar-details-hidden') === 'true'; }
      catch { this.calendarDetailsHidden = false; }
    }
    return this.calendarDetailsHidden;
  }

  renderCalendar() {
    const hidden = this.hideCalendarDetails();
    const list = this.calEventsSorted(), days = this.calDays();
    if (!list) {
      const loading = T('Wczytuję kalendarz.');
      this.renderPageScene('calendar','Następne wydarzenie',loading);
      this.setHTML('#calendar-body',`<p class="empty">${loading}</p>`);
      return;
    }
    const total = this.calIds().length, failed = this.calFailed || 0;
    const warn = failed ? T('Brak odczytu: {n} z {m} kalendarzy',{n:failed,m:total}) : '';
    const first = list.find(ev=>ev.allDay ? this.dayDiff(ev.k) >= 0 : ev.t >= Date.now());
    const day = first ? this.dayDiff(first.k) : null;
    const date = first ? (day === 0 ? T('Dziś') : day === 1 ? T('Jutro') : cap(this.binDate(first.k,{weekday:'short',day:'numeric',month:'short'}))) : '';
    const eventCount = list.length ? T('{x} w najbliższych {d} dniach',{x:plN(list.length,'wydarzenie','wydarzenia','wydarzeń'),d:days}) : '';
    this.renderPageScene('calendar','Następne wydarzenie',first ? (first.allDay ? date : this.time(first.t)) : T(failed && failed === total ? 'Brak odczytu' : 'Brak kolejnych wydarzeń'),
      first?.summary || '',[['calendar',first && !first.allDay ? date : ''],['calendar',eventCount],['clock',warn]],Boolean(first));
    if (!list.length) { this.setHTML('#calendar-body',`<p class="empty">${failed === total ? T('Brak odczytu kalendarza z Home Assistant.') : T('Brak wydarzeń w najbliższych {d} dniach.',{d:days})}</p>`); return; }
    const colors = ['#e68768','#5b8def','#3fae7a','#b07ad6','#d4a13a','#4fb3bf'];
    const by = new Map();
    list.forEach(ev=>{ if (!by.has(ev.k)) by.set(ev.k,[]); by.get(ev.k).push(ev); });
    let html = '';
    for (const [k,evs] of by) {
      const n = this.dayDiff(k);
      const title = n === 0 ? T('Dziś') : n === 1 ? T('Jutro') : cap(this.binDate(k,{weekday:'long',day:'numeric',month:'long'}));
      const rows = evs.map(ev=>{
        const calName = hidden ? '' : this.displayText(ev.cal.name || this.row(ev.cal.entity)?.name || ev.cal.entity);
        const details = [calName,hidden ? '' : ev.location].filter(Boolean).join(' · ');
        const live = !hidden && !ev.allDay && ev.t <= Date.now();
        const time = ev.allDay ? `<b>${escapeHTML(T('cały dzień'))}</b>` : `<b>${escapeHTML(this.time(ev.t))}</b><small>${escapeHTML(this.time(ev.te))}</small>`;
        const color = /^#[0-9a-f]{3,8}$/i.test(String(ev.cal.color || '')) ? ev.cal.color : colors[ev.ci % colors.length];
        return `<div class="bin-row cal-row${live ? ' soon' : ''}"><span class="cal-time">${time}</span>${hidden ? '' : `<i class="cal-dot" style="--c:${color}"></i>`}<div><b>${escapeHTML(ev.summary || '—')}</b>${details ? `<small>${escapeHTML(details)}</small>` : ''}</div>${live ? `<span class="when">${escapeHTML(T('teraz'))}</span>` : ''}</div>`;
      }).join('');
      html += this.block(title,'calendar',`<div class="bin-rows cal-list">${rows}</div>`);
    }
    this.setHTML('#calendar-body',html);
  }

  /* ---------- jakość powietrza (zakładka Pogoda i ekran Dom) ---------- */
  // `air_quality: {entities: [...]}` albo bez konfiguracji: czujniki z integracji stacji pomiarowych (GIOŚ, Airly, NAM…); `air_quality: false` wyłącza
  airRows() {
    const C = this.config?.air_quality;
    if (C === false) return [];
    const S = this._hass?.states || {}, R = this._hass?.entities || {};
    // indeks: encja z wartościami very_good…very_bad albo z „aqi / index / indeks” w nazwie. Liczy się tylko indeks OGÓLNY stacji;
    // indeksy pojedynczych zanieczyszczeń (GIOŚ: osobne encje NO₂, SO₂, O₃, PM…) pomijamy, bo „bardzo dobry” ozon nie znaczy dobrego powietrza
    const POLLUTANT = /pm_?10|pm_?2_?5|pm_?1(?!\d)|no2|nitrogen|azot|o3|ozon|so2|sulph|sulfur|siark|(^|[_\s])co([_\s]|$)|carbon|wegl|c6h6|benzen|dust|pyl/;
    const isIndex = (row,id) => Array.isArray(row.attrs.options) && row.attrs.options.includes('very_good') || /(^|_)(aqi|caqi|index|indeks|iaqi)(_|$)/.test(id);
    const keyOf = row => {
      const dc = row.attrs.device_class, id = row.id.split('.')[1];
      if (dc && dc !== 'aqi' && AQ_KEYS.some(([k])=>k === dc)) return dc;
      if (dc === 'aqi' || isIndex(row,id)) return POLLUTANT.test(fold(`${id} ${row.attrs.friendly_name || ''}`)) ? null : 'aqi';
      const m = id.match(/(pm2_?5|pm10|pm1|no2|o3|so2|co)$/);
      return m ? {pm2_5:'pm25',pm25:'pm25',pm10:'pm10',pm1:'pm1',no2:'nitrogen_dioxide',o3:'ozone',so2:'sulphur_dioxide',co:'carbon_monoxide'}[m[1]] : null;
    };
    let rows;
    const own = listOf(Array.isArray(C) ? C : C?.entities);
    if (own.length) rows = own.map(i=>({...i,row:this.row(i.entity)})).filter(x=>x.row);
    else {
      const all = Object.keys(S).filter(id=>id.startsWith('sensor.') && AQ_PLATFORMS.test(R[id]?.platform || '') && !R[id]?.hidden_by && !R[id]?.disabled_by && !R[id]?.entity_category).map(id=>({entity:id,row:this.row(id)})).filter(x=>x.row);
      // jedna stacja (urządzenie HA), a nie cała integracja: dwie lokalizacje Airly to dwie stacje; wygrywa ta z największą
      // liczbą działających czujników powietrza, więc niedostępna integracja nie zasłania działającej
      const by = new Map();
      all.forEach(x=>{ const e = R[x.entity], st = e?.device_id || `${e?.platform}:${e?.config_entry_id || ''}`; if (!by.has(st)) by.set(st,[]); by.get(st).push(x); });
      const score = list => list.filter(x=>available(x.row) && keyOf(x.row)).length;
      rows = [...by.values()].filter(list=>score(list) > 0).sort((a,b)=>score(b) - score(a))[0] || [];
    }
    const overall = x => /(air_quality_index|(^|_)c?aqi$|indeks_jakosci)/.test(fold(x.row.id.split('.')[1])) ? 0 : 1;
    rows = [...rows].sort((a,b)=>overall(a) - overall(b));
    const seen = new Set(), out = [];
    for (const x of rows) {
      const key = x.type || keyOf(x.row);
      if (!key || seen.has(key) || !available(x.row)) continue;
      seen.add(key);
      out.push({key,row:x.row,name:x.name,platform:R[x.row.id]?.platform || ''});
    }
    return out.sort((a,b)=>AQ_KEYS.findIndex(([k])=>k === a.key) - AQ_KEYS.findIndex(([k])=>k === b.key));
  }
  airLevel(item) {
    const v = Number(item.row.state), st = String(item.row.state).toLowerCase();
    if (item.key === 'aqi') {
      if (st in AQ_ENUM) return AQ_ENUM[st];
      if (!Number.isFinite(v)) return null;
      const caqi = item.platform === 'airly' || /caqi/.test(item.row.id);
      return caqi ? (v < 25 ? 0 : v < 50 ? 1 : v < 75 ? 2 : v < 100 ? 4 : 5) : (v <= 50 ? 1 : v <= 100 ? 2 : v <= 150 ? 3 : v <= 200 ? 4 : 5);
    }
    const scale = AQ_SCALE[item.key];
    if (!scale || !Number.isFinite(v)) return null;
    const i = scale.findIndex(t=>v <= t);
    return i < 0 ? 5 : i;
  }
  airSummary() {
    const rows = this.airRows();
    if (!rows.length) return null;
    const levels = rows.map(x=>this.airLevel(x)), idx = rows.find(x=>x.key === 'aqi');
    const level = idx && this.airLevel(idx) != null ? this.airLevel(idx) : Math.max(-1,...levels.filter(l=>l != null));
    return {rows,levels,level:level >= 0 ? level : null};
  }
  airBlock() {
    const a = this.airSummary();
    if (!a) return '';
    const pf = {gios:'GIOŚ',airly:'Airly',nam:'Nettigo Air Monitor',sensor_community:'Sensor.Community',luftdaten:'Sensor.Community',waqi:'WAQI',airvisual:'AirVisual',openweathermap:'OpenWeatherMap',syngeos:'Syngeos',looko2:'LookO2',accuweather:'AccuWeather'};
    const src = a.rows.map(x=>pf[x.platform] || '').find(Boolean) || '';
    const lab = a.level != null ? T(AQ_LEVELS[a.level]) : '—', col = a.level != null ? AQ_COLORS[a.level] : 'var(--muted)';
    const idx = a.rows.find(x=>x.key === 'aqi');
    const sub = [idx && Number.isFinite(Number(idx.row.state)) ? `${/caqi/.test(idx.row.id) || idx.platform === 'airly' ? 'CAQI' : 'AQI'} ${format(idx.row.state)}` : '',src].filter(Boolean).join(' · ');
    const rows = a.rows.filter(x=>x.key !== 'aqi').map(x=>{
      const l = this.airLevel(x), scale = AQ_SCALE[x.key], v = Number(x.row.state);
      const pct = scale && Number.isFinite(v) ? Math.max(4,Math.min(100,v / scale[scale.length - 1] * 100)) : 0;
      const label = x.name ? this.displayText(x.name) : AQ_KEYS.find(([k])=>k === x.key)?.[1] || x.key;
      return `<div class="air-row" style="--aq:${l != null ? AQ_COLORS[l] : 'var(--muted)'}"><b>${escapeHTML(label)}</b><span class="air-bar"><i style="width:${pct.toFixed(0)}%"></i></span><small>${escapeHTML(this.stateText(x.row))}</small></div>`;
    }).join('');
    return this.block('Jakość powietrza','fan',`<div class="air"><article class="tile air-hero" style="--aq:${col}"><span class="label">${icon('fan')}${escapeHTML(T('Na zewnątrz'))}</span><span class="big-value"><i class="air-dot"></i>${escapeHTML(lab)}</span>${sub ? `<small>${escapeHTML(sub)}</small>` : ''}</article>${rows ? `<div class="air-rows">${rows}</div>` : ''}</div>`);
  }

  /* ---------- zakładka Pogoda ---------- */
  weatherRow() {
    const r = this.row(this.config?.weather_entity);
    return r?.domain === 'weather' ? r : this.getModel().rows.find(x=>x.domain === 'weather' && available(x));
  }
  isNight() {
    const sun = this.row('sun.sun');
    if (sun && available(sun)) return sun.state === 'below_horizon';
    const h = this.hour();
    return h < 7 || h >= 19;
  }
  subscribeForecast(w) {
    const conn = this._hass?.connection;
    // subskrypcja należy do pary encja + połączenie: po ponownym połączeniu z HA (nowy obiekt) zakładamy ją od nowa;
    // A successful subscription stays active. An unanswered initial request can retry.
    if (!w || !conn?.subscribeMessage) return;
    const supportedTypes = [Number(w.attrs.supported_features) & 2 && 'hourly',Number(w.attrs.supported_features) & 1 && 'daily'].filter(Boolean);
    if (this.fcFor === w.id && this.fcConn === conn &&
        (supportedTypes.every(type=>Object.hasOwn(this.forecast,type)) || Date.now() - this.fcStarted < 30000)) return;
    if (this.fcFailed === `${w.id}` && this.fcConn === conn && Date.now() - this.fcFailedAt < 30e3) return;
    this.unsubscribeForecast();
    this.fcFor = w.id; this.fcConn = conn;
    this.forecast = {};
    this.fcStarted = Date.now();
    const types = supportedTypes;
    const data = this.forecast;
    this.fcUnsubs = types.map(type=>{
      const fail = ()=>{
        if (this.forecast !== data) return null;
        data[type] = [];
        this.fcFor = null;
        this.fcFailed = w.id;
        this.fcFailedAt = Date.now();
        this.queue();
        return null;
      };
      try {
        return Promise.resolve(conn.subscribeMessage(ev=>{
          if (this.forecast !== data) return;
          data[type] = Array.isArray(ev?.forecast) ? ev.forecast.filter(x=>x && Number.isFinite(Date.parse(x.datetime))) : [];
          this.queue();
        },{type:'weather/subscribe_forecast',entity_id:w.id,forecast_type:type})).catch(()=>fail());
      } catch { return Promise.resolve(fail()); }
    });
    // On an unanswered request, update the loading label and retry on the next weather render.
    if (types.length && this.isConnected) {
      this.fcTimer = setTimeout(()=>this.queue(),15000);
      this.fcRetryTimer = setTimeout(()=>this.queue(),31000);
    }
  }
  unsubscribeForecast() {
    clearTimeout(this.fcTimer);
    clearTimeout(this.fcRetryTimer);
    (this.fcUnsubs || []).forEach(p=>p.then(u=>{ if (typeof u === 'function') u(); }).catch(()=>{}));
    this.fcUnsubs = [];
    this.fcFor = null;
  }

  renderWeather() {
    const w = this.weatherRow();
    if (!w) { this.setHTML('#weather-body',`<p class="empty">${T('Brak encji pogody w Home Assistant.')}</p>`); return; }
    this.subscribeForecast(w);
    const a = w.attrs, unit = a.temperature_unit || this.tempUnit(), night = this.isNight();
    const tz = this._hass?.config?.time_zone;
    const now = Date.now();
    const daily = this.forecast?.daily || [], hourly = (this.forecast?.hourly || []).filter(h=>Date.parse(h.datetime) + 3600e3 > now).slice(0,24);
    // met.no wylicza stan główny inaczej niż prognozę godzinową; gdy ta godzina ma opady, a stan ich nie ma, scena pokazuje opady z prognozy
    const wet = new Set(['rainy','pouring','snowy','snowy-rainy','hail','lightning','lightning-rainy']);
    const hourNow = hourly.find(h=>Date.parse(h.datetime) <= now);
    const fromHour = Boolean(hourNow && wet.has(hourNow.condition) && !wet.has(w.state));
    const base = fromHour ? hourNow.condition : w.state;
    const cond = base === 'sunny' && night ? 'clear-night' : base;
    const label = weatherLabels[cond] ? T(weatherLabels[cond]) : stl(cond);
    const today = daily[0];
    const deg = v => v == null || !Number.isFinite(Number(v)) ? '—' : `${format(v)}°`;
    const dir = Number.isFinite(Number(a.wind_bearing)) ? windNames()[Math.round(Number(a.wind_bearing) / 45) % 8] : '';
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;
    const date = new Intl.DateTimeFormat(loc(),{weekday:'long',day:'numeric',month:'long',timeZone:tz}).format(new Date());
    this.$('#weather-intro').textContent = `${label}, ${format(a.temperature,unit)}${a.wind_speed != null ? ` · ${T('wiatr')} ${format(a.wind_speed,a.wind_speed_unit || 'km/h')}${dir ? ` ${T('z kierunku {d}',{d:dir})}` : ''}` : ''}`;
    const hero = `<div class="weather-hero sizeable-hero" data-night="${night}"><div class="wx-copy"><span class="date">${escapeHTML(date)}</span><span class="wx-temp">${deg(a.temperature)}</span><span class="wx-cond">${escapeHTML(label)}</span>${fromHour ? `<small class="note-line">${escapeHTML(`${T('wg prognozy na tę godzinę')}${Number(hourNow.precipitation) > 0 ? ` · ${format(hourNow.precipitation,'mm')}` : ''}`)}</small>` : ''}
      <div class="chips">${today ? chip('thermo',`${deg(today.temperature)} / ${deg(today.templow)}`) : ''}${a.humidity != null ? chip('water',`${format(a.humidity)}%`) : ''}${a.wind_speed != null ? chip('wind',`${format(a.wind_speed,a.wind_speed_unit || 'km/h')}`) : ''}</div></div>
      ${weatherScene(cond,night,Number(a.temperature))}</div>`;
    const row = (k,v) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`;
    const tile = (g,title,value,rows,extra = '') => `<article class="tile"><span class="label">${icon(g)}${escapeHTML(T(title))}</span>${extra}<div class="card-body"><span class="big-value">${escapeHTML(value)}</span>${rows ? `<div class="device-rows">${rows}</div>` : ''}</div></article>`;
    const sun = this.row('sun.sun'), at = v => v && !Number.isNaN(Date.parse(v)) ? this.time(Date.parse(v)) : '—';
    const compass = Number.isFinite(Number(a.wind_bearing)) ? `<svg class="compass" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22" fill="none" stroke="currentColor" stroke-width="1"/><path d="M26 6v4M26 42v4M6 26h4M42 26h4" stroke="currentColor" stroke-width="1"/><path class="needle" style="transform:rotate(${(Number(a.wind_bearing) + 180).toFixed(0)}deg)" d="M26 10l5 16h-10z"/></svg>` : '';
    const stats = `<div class="wx-stats">
      ${tile('wind','Wiatr',a.wind_speed != null ? format(a.wind_speed,a.wind_speed_unit || 'km/h') : '—',dir ? row(T('Kierunek'),`${T('z kierunku {d}',{d:dir})} (${format(a.wind_bearing)}°)`) : '',compass)}
      ${tile('water','Wilgotność',a.humidity != null ? `${format(a.humidity)}%` : '—',a.dew_point != null ? row(T('Punkt rosy'),deg(a.dew_point)) : '')}
      ${tile('sensor','Ciśnienie',a.pressure != null ? format(a.pressure,a.pressure_unit || 'hPa') : '—',[a.cloud_coverage != null && row(T('Zachmurzenie'),`${format(a.cloud_coverage)}%`),a.uv_index != null && row(T('Indeks UV'),format(a.uv_index)),a.visibility != null && row(T('Widoczność'),format(a.visibility,a.visibility_unit || 'km'))].filter(Boolean).join(''))}
      ${tile(night ? 'moon' : 'sun','Słońce',sun ? (night ? `${T('wschód')} ${at(sun.attrs.next_rising)}` : `${T('zachód')} ${at(sun.attrs.next_setting)}`) : '—',sun ? row(T('Wschód'),at(sun.attrs.next_rising)) + row(T('Zachód'),at(sun.attrs.next_setting)) : '')}</div>`;
    let hours = '';
    if (hourly.length) {
      const temps = hourly.map(h=>Number(h.temperature)), min = Math.min(...temps), span = (Math.max(...temps) - min) || 1, step = 84;
      const pts = temps.map((t,i)=>[i * step + 37,52 - (t - min) / span * 40]);
      const d = pts.map(([x,y],i)=>`${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
      const fmt = new Intl.DateTimeFormat(loc(),{hour:'2-digit',minute:'2-digit',hour12:this.hour12(),timeZone:tz});
      hours = `<div class="hours"><div class="hours-track" style="width:${hourly.length * step - 10}px"><svg class="temp-curve" width="${hourly.length * step - 10}" viewBox="0 0 ${hourly.length * step - 10} 64"><path class="line" d="${d}"/>${pts.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6"/>`).join('')}</svg>
        <div class="hour-row">${hourly.map((h,i)=>`<div class="hour${i === 0 ? ' now' : ''}"><time>${i === 0 ? T('Teraz') : fmt.format(new Date(h.datetime))}</time>${icon(weatherGlyph[h.condition] || 'weather')}<b>${deg(h.temperature)}</b><small>${Number(h.precipitation) > 0 ? format(h.precipitation,'mm') : Number(h.precipitation_probability) > 0 ? `${format(h.precipitation_probability)}%` : ''}</small></div>`).join('')}</div></div></div>`;
    }
    let days = '';
    if (daily.length) {
      const list = daily.slice(0,7), lo = Math.min(...list.map(d=>Number(d.templow ?? d.temperature))), hi = Math.max(...list.map(d=>Number(d.temperature))), span = (hi - lo) || 1;
      const name = (d,i) => i === 0 ? T('Dziś') : i === 1 ? T('Jutro') : new Intl.DateTimeFormat(loc(),{weekday:'long',timeZone:tz}).format(new Date(d.datetime)).replace(/^./,ch=>ch.toUpperCase());
      days = `<div class="days">${list.map((d,i)=>{ const l = Number(d.templow ?? d.temperature), h = Number(d.temperature);
        return `<div class="day"><b>${escapeHTML(name(d,i))}</b>${icon(weatherGlyph[d.condition] || 'weather')}<span class="muted label-col">${escapeHTML(weatherLabels[d.condition] ? T(weatherLabels[d.condition]) : d.condition || '')}</span><span class="rain">${Number(d.precipitation) > 0 ? format(d.precipitation,'mm') : ''}</span><span class="lo">${deg(d.templow)}</span><span class="range"><i style="left:${((l - lo) / span * 100).toFixed(1)}%;right:${(100 - (h - lo) / span * 100).toFixed(1)}%"></i></span><b>${deg(d.temperature)}</b></div>`; }).join('')}</div>`;
    }
    const forecastEmpty = (type, flag) => {
      const pending = (Number(a.supported_features) & flag) && this._hass?.connection?.subscribeMessage &&
        !Object.hasOwn(this.forecast || {},type) && Date.now() - this.fcStarted < 15000;
      return `<p class="empty">${T(pending ? 'Czekam na prognozę z Home Assistant…' : 'Prognoza niedostępna w Home Assistant.')}</p>`;
    };
    this.setHTML('#weather-body',`${hero}<div class="block">${stats}</div>${this.airBlock()}${this.block('Najbliższe godziny','clock',hours || forecastEmpty('hourly',2))}${this.block('Kolejne dni','weather',days || forecastEmpty('daily',1))}<p class="note-line">${escapeHTML(a.attribution || '')}</p>`);
  }

  /* ---------- zakładka Ogrzewanie (jak w Home Pulse: kocioł, obiegi, tryby, czas pracy) ---------- */
  heatCfg() { const p = this.config?.heating_page || (this.getModel() && this.auto?.heating_page); return p && p.source ? p : null; }
  heatRooms() { return Array.isArray(this.heatCfg()?.rooms) ? this.heatCfg().rooms : []; }
  heatBoilerId() { const p = this.heatCfg(); return p.boiler && this.row(p.boiler) ? p.boiler : p.source; }
  // czujnik mocy (W, kW) liczy się jako „grzeje” dopiero od progu (`boiler_on_power`, domyślnie 30 W): kocioł
  // w spoczynku pobiera kilka watów na elektronikę
  heatOnState(domain,state,attrs = {}) {
    if (['unknown','unavailable','',undefined,null].includes(state)) return false;
    if (domain === 'climate' || domain === 'water_heater') return attrs.hvac_action === 'heating';
    if (domain === 'sensor' || domain === 'number') {
      const n = Number(state), unit = fold(attrs.unit_of_measurement || '');
      if (Number.isFinite(n) && unit in POWER_UNIT) { const t = Number(this.heatCfg()?.boiler_on_power); return n * POWER_UNIT[unit] > (Number.isFinite(t) && t >= 0 ? t : 30); }
      return Number.isFinite(n) ? n > 0 : /^(on|heating|burning|true)$/i.test(state);
    }
    return state === 'on';
  }
  heatOn() { const r = this.row(this.heatBoilerId()); return Boolean(r) && this.heatOnState(r.domain,r.state,r.attrs); }
  heatUnknown() { const r = this.row(this.heatBoilerId()); return !available(r); }
  // otwarcie zaworu w % (0–100) albo null: `valve` pokoju z konfiguracji, atrybut termostatu, encja zaworu tego samego
  // urządzenia (np. Shelly BLU TRV: number.…_valve_position), a dla grupy termostatów (climate_group_helper) najbardziej
  // otwarty zawór termostatów w grupie
  heatValve(r,row) {
    const pct = v => { const n = Number(v); return v != null && v !== '' && typeof v !== 'boolean' && Number.isFinite(n) ? Math.max(0,Math.min(100,n)) : null; };
    if (r?.valve) return pct(this.reading(r.valve));
    const own = id => {
      const x = this.row(id), a = x?.attrs || {};
      const attr = pct(a.valve_open_percent ?? a.valve_position ?? a.pi_heating_demand);
      if (attr != null) return attr;
      const reg = this._hass?.entities || {}, dev = reg[id]?.device_id;
      if (!dev) return null;
      const e = Object.values(reg).find(e=>e?.device_id === dev && /^(sensor|number)\./.test(e.entity_id) && /valve|ventil|zawor|heating_demand/.test(fold(`${e.entity_id} ${e.translation_key || ''} ${this.row(e.entity_id)?.name || ''}`)) && /%/.test(this.row(e.entity_id)?.attrs.unit_of_measurement || '') && available(this.row(e.entity_id)));
      return e ? pct(this.row(e.entity_id).state) : null;
    };
    const direct = own(row?.id);
    if (direct != null || !Array.isArray(row?.attrs.entity_id)) return direct;
    const all = row.attrs.entity_id.filter(id=>typeof id === 'string' && id !== row.id).map(own).filter(v=>v != null);
    return all.length ? Math.max(...all) : null;
  }
  heatRoomState(r) {
    const p = this.heatCfg(), row = this.row(r.climate), a = row?.attrs || {}, main = r.climate === p.source;
    const valve = this.heatValve(r,row);
    const wants = Boolean(row) && row.state !== 'off' && (main ? a.hvac_action === 'heating' : a.hvac_action === 'heating' || valve > 0);
    const boiler = this.heatOn(), flow = boiler && (main || wants), v = valve != null ? `${valve}% ` : '';
    const note = !available(row) ? T('brak połączenia') : row.state === 'off' ? T('wyłączone') : main ? T(boiler ? 'grzeje – kocioł pracuje' : 'temperatura osiągnięta')
      : wants && boiler ? T('zawór {v}otwarty – grzeje',{v}) : wants ? T('zawór {v}otwarty – czeka na kocioł',{v}) : T('zawór zamknięty');
    return {row,main,wants,flow,note,valve};
  }
  heatModesCfg() { const p = this.heatCfg(); return {comfort:{main:22,rooms:21,...p.comfort},eco:{main:18,rooms:18,...p.eco},boost:Number(p.boost) || 1}; }
  heatPresets(id) { return this.row(id)?.attrs.preset_modes || []; }
  heatModes() {
    const pr = this.heatPresets(this.heatCfg().source);
    return [['auto','Auto','clock'],['comfort','Komfort','sun'],['eco','Eco','moon'],['boost','Boost','fire']].filter(([k])=>k !== 'auto' || (pr.includes('none') && pr.includes('eco')));
  }
  heatCurrent() {
    const p = this.heatCfg(), M = this.heatModesCfg(), n = this.row(p.source);
    if (!n) return null;
    const near = (a,b) => Math.abs(Number(a) - Number(b)) < .05;
    const others = this.heatRooms().filter(r=>r.climate !== p.source).map(r=>this.row(r.climate)).filter(Boolean);
    const all = t => others.length && others.every(row=>near(row.attrs.temperature,t));
    const pr = this.heatPresets(p.source);
    const ecoMain = pr.includes('eco') ? n.attrs.preset_mode === 'eco' : near(n.attrs.temperature,M.eco.main);
    if (ecoMain && all(M.eco.rooms)) return 'eco';
    if (near(n.attrs.temperature,M.comfort.main) && all(M.comfort.rooms) && n.attrs.preset_mode !== 'eco') return 'comfort';
    if (pr.includes('none') && n.attrs.preset_mode !== 'eco') return 'auto';
    return null;
  }
  heatPlan(k) {
    const p = this.heatCfg(), M = this.heatModesCfg(), src = p.source, srcN = this.displayText(p.source_name || T('termostat główny'));
    const others = this.heatRooms().filter(r=>r.climate !== src), pr = this.heatPresets(src);
    const none = pr.includes('none') ? [['set_preset_mode',{entity_id:src,preset_mode:'none'}]] : [];
    const set = (id,t) => ['set_temperature',{entity_id:id,temperature:t}];
    if (k === 'auto') return [T('Auto: {s} wraca do swojego harmonogramu. Pokoje bez zmian.',{s:srcN}),none];
    if (k === 'comfort') return [T('Komfort: {s} {a}°, pozostałe pokoje {b}°.',{s:srcN,a:M.comfort.main,b:M.comfort.rooms}),[...none,set(src,M.comfort.main),...others.map(r=>set(r.climate,M.comfort.rooms))]];
    if (k === 'eco') return [T('Eco: {s} oszczędnie, pozostałe pokoje {b}°.',{s:srcN,b:M.eco.rooms}),[pr.includes('eco') ? ['set_preset_mode',{entity_id:src,preset_mode:'eco'}] : set(src,M.eco.main),...others.map(r=>set(r.climate,M.eco.rooms))]];
    return [T('Boost: wszystkie pokoje +{b}° od obecnej zadanej, bez automatycznego powrotu.',{b:M.boost}),[...none,...this.heatRooms().map(r=>{ const t = this.row(r.climate)?.attrs.temperature; return t != null ? set(r.climate,Math.round((Number(t) + M.boost) * 2) / 2) : null; }).filter(Boolean)]];
  }
  // tryb zmienia termostaty dopiero po drugim stuknięciu (jak w Home Pulse)
  async heatMode(k) {
    if (this.heatArm !== k) {
      this.heatArm = k;
      clearTimeout(this.heatArmTimer);
      this.heatArmTimer = setTimeout(()=>{ this.heatArm = null; this.queue(); },6000);
      return this.queue();
    }
    this.heatArm = null;
    clearTimeout(this.heatArmTimer);
    const [text,calls] = this.heatPlan(k);
    let ok = true;
    for (const [service,data] of calls) ok = await this.call(`heat:${k}`,'climate',service,data,'Termostat nie przyjął zmiany.') && ok;
    if (ok) this.toast(T('{m} ustawiony',{m:text.split(':')[0]}));
  }
  async heatHistory() {
    if (!this._hass?.callWS || Date.now() - (this.heatHistAt || 0) < 300000) return;
    this.heatHistAt = Date.now();
    const id = this.heatBoilerId(), domain = id.split('.')[0];
    const start = new Date(); start.setHours(0,0,0,0);
    try {
      const res = await this._hass.callWS({type:'history/history_during_period',start_time:start.toISOString(),entity_ids:[id],minimal_response:false,no_attributes:false,significant_changes_only:false});
      const list = res?.[id] || [];
      let ms = 0;
      list.forEach((p,i)=>{
        const t0 = Math.max(start.getTime(),(p.lu ?? p.lc) * 1000), t1 = i + 1 < list.length ? (list[i + 1].lu ?? list[i + 1].lc) * 1000 : Date.now();
        if (this.heatOnState(domain,p.s,p.a || {})) ms += Math.max(0,t1 - t0);
      });
      this.heatRunMs = list.length ? ms : null;
      this.queue();
    } catch { this.heatRunMs = null; }
  }

  renderHeating() {
    const unk = this.heatUnknown();
    const p = this.heatCfg(), on = this.heatOn(), src = this.row(p.source), sa = src?.attrs || {}, srcN = this.displayText(p.source_name || src?.name || T('Termostat'));
    void this.heatHistory();
    const unit = this.tempUnit();
    const weather = this.getModel().rows.find(row=>row.domain === 'weather' && available(row) && (!this.config?.weather_entity || row.id === this.config.weather_entity));
    const out = p.outdoor ? this.reading(p.outdoor) : weather ? Number(weather.attrs.temperature) : null;
    const mode = !src ? '—' : T(src.state === 'off' ? 'Wyłączone' : sa.preset_mode === 'eco' ? 'Eco' : 'Ogrzewanie');
    const chip = (g,t) => `<span class="state-chip">${icon(g)}${escapeHTML(t)}</span>`;

    const rooms = this.heatRooms(), states = rooms.map(r=>this.heatRoomState(r)), open = states.filter(x=>x.flow).length;
    this.renderPageScene('heating','Kocioł',T(unk ? 'Brak odczytu' : on ? 'Grzeje' : 'Czuwa'),
      [this.displayText(p.boiler_name),srcN].filter(Boolean).join(' · '),[
        ['fire',rooms.length ? `${T('Aktywne obiegi')} · ${open} / ${rooms.length}` : '']
      ],!unk && on);
    const row = (k,v) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`;
    const boiler = `<article class="tile boiler${on ? ' heating active' : ''}"><span class="label">${icon('fire')}${escapeHTML(this.displayText(p.boiler_name || T('Kocioł')))}</span><div class="card-body">
      ${boilerArt}<span class="big-value">${T(unk ? 'Brak odczytu' : on ? 'Grzeje' : 'Czuwa')}</span>${p.boiler && this.row(p.boiler) ? '' : `<small>${escapeHTML(T('stan wg: {s}',{s:srcN}))}</small>`}
      <div class="device-rows">${row(srcN,`${src ? format(sa.current_temperature,'°') : '—'} → ${src && sa.temperature != null ? format(sa.temperature,'°') : '—'}`)}${row(T('Żądanie ciepła'),unk ? '—' : T(on ? 'TAK – grzeje' : 'Nie – czuwa'))}${row(T('Aktywne obiegi'),`${open} / ${rooms.length}`)}${row(T('Pokoje proszą o ciepło'),`${states.filter(x=>x.wants).length} / ${rooms.length}`)}${(()=>{ const pump = this.row(p.pump), pumpName = p.pump_name ? this.displayText(p.pump_name) : T('Pompa obiegowa'); return pump ? row(pumpName,available(pump) ? T(this.heatOnState(pump.domain,pump.state,pump.attrs) ? 'pracuje' : 'stop') : '—') : row(T('Pompa obiegowa'),unk ? '—' : T(on ? 'pracuje' : 'stop')); })()}</div></div></article>`;
    const roomTiles = rooms.map((r,i)=>{
      const x = states[i], fl = this.row(r.floor_climate), flOn = Boolean(fl) && available(fl) && fl.state !== 'off';
      const ft = r.floor ? this.reading(r.floor) : fl?.attrs.current_temperature != null ? Number(fl.attrs.current_temperature) : null;
      const hum = this.reading(r.humidity) ?? (x.row?.attrs.current_humidity != null ? Number(x.row.attrs.current_humidity) : null);
      const sub = this.displayText(r.sub ?? (x.main ? p.source_name || T('termostat główny') : T('grzejnik')));
      const bar = x.valve != null && !x.main ? `<span class="valve-bar" style="--valve:${(x.valve / 100).toFixed(2)}" role="img" aria-label="${escapeHTML(T('Otwarcie zaworu {v}%',{v:Math.round(x.valve)}))}"><i></i></span>` : '';
      return `<article class="tile heat-room${x.flow ? ' flow active' : ''}${x.wants && !x.flow ? ' wait' : ''}${bar ? ' has-valve' : ''}">${bar}<span class="label">${icon(roomIcon(r.name))}${escapeHTML(this.displayText(r.name))}<small>${escapeHTML(sub)}</small></span><div class="card-body">
        ${available(x.row) ? this.climateBody(x.row) : '<span class="value">—</span>'}
        ${this.hvacModes(x.row)}<span class="heat-note">${escapeHTML(x.note)}${hum != null ? ` · ${T('wilgotność')} ${format(hum)}%` : ''}</span>
        ${ft != null || fl ? `<span class="floor${flOn ? ' on' : ''}">${icon('thermo')}${T('Podłogówka')}${ft != null ? ` ${escapeHTML(format(ft,unit))}` : ''} · ${T(flOn ? 'włączona' : 'wył.')}</span>` : ''}</div></article>`;
    }).join('') || `<p class="empty">${T('Dodaj pokoje w „heating_page → rooms”.')}</p>`;
    const gasKwh = this.row(p.gas_kwh || this.config?.energy_page?.gas_today_kwh), gasCost = this.row(p.gas_cost || this.config?.energy_page?.gas_cost);
    const cur = this.heatCurrent();
    const modes = this.heatModes().map(([k,n,g])=>`<button class="preset${this.heatArm === k ? ' arm' : ''}" data-act="heat-mode" data-mode="${k}" aria-pressed="${cur === k}" ${this.pending.has(`heat:${k}`) ? 'disabled' : ''}>${icon(g)}${T(n)}</button>`).join('');
    const note = this.heatArm ? `${this.heatPlan(this.heatArm)[0]} ${T('Stuknij ponownie, aby ustawić.')}` : T('Tryb zmienia termostaty dopiero po drugim stuknięciu.');
    const m = this.heatRunMs != null ? Math.round(this.heatRunMs / 60000) : null;
    const foot = `<div class="heat-foot">
      <article class="tile"><span class="label">${icon('fire')}${T('Gaz dziś')}</span><div class="card-body"><span class="big-value">${gasKwh ? escapeHTML(this.stateText(gasKwh)) : '—'}</span>${gasCost ? `<small>${T('koszt')} ${escapeHTML(money(gasCost))}</small>` : ''}</div></article>
      <article class="tile"><span class="label">${icon('thermo')}${T('Tryb ogrzewania')}</span><div class="card-body"><div class="modes">${modes}</div><p class="note-line">${escapeHTML(note)}</p></div></article>
      <article class="tile"><span class="label">${icon('clock')}${T('Praca kotła dziś')}</span><div class="card-body"><span class="big-value">${m == null ? '—' : `${Math.floor(m / 60)} h ${m % 60} min`}</span><small>${T(p.boiler && this.row(p.boiler) ? 'według kotła' : 'według żądań termostatu')}</small></div></article></div>`;
    const top = `<div class="heat-top">${chip('weather',`${T('Na zewnątrz')} ${out != null && Number.isFinite(out) ? format(out,unit) : '—'}`)}${chip('thermo',`${T('Tryb systemu')}: ${mode}`)}${chip('fire',`${T('Kocioł')}: ${T(unk ? 'brak odczytu' : on ? 'grzeje' : 'czuwa')}`)}</div>`;
    this.setHTML('#heating-body',`${top}<div class="heat-grid">${boiler}<div class="heat-rooms">${roomTiles}</div></div>${foot}`);
  }

  /* ---------- zakładka Ustawienia (jak w Home Pulse: wyjście do HA tylko stąd) ---------- */
  renderSettings(rooms,rows) {
    const user = this._hass?.user;
    const admin = Boolean(user?.is_admin);
    const online = Boolean(this._hass && this._hass.connected !== false);
    const lights = rows.filter(row=>this.isLight(row)).length;
    const devices = rooms.reduce((n,room)=>n + (room.cfg?.devices?.length || 0),0);
    const here = location.pathname;
    const mode = (key,label,glyph) => `<button class="preset" data-act="theme-mode" data-mode="${key}" aria-pressed="${this.themeMode === key}">${icon(glyph)}${T(label)}</button>`;
    const row = (k,v) => `<div><span>${escapeHTML(T(k))}</span><b>${escapeHTML(v)}</b></div>`;
    const tile = (glyph,title,body) => `<article class="tile"><span class="label">${icon(glyph)}${escapeHTML(T(title))}</span><div class="card-body">${body}</div></article>`;
    const navNow = this.navMode();
    const navBtn = (key,label,glyph) => `<button class="preset" data-act="nav-mode" data-mode="${key}" aria-pressed="${navNow === key}">${icon(glyph)}${T(label)}</button>`;
    const animNow = this.animMode();
    this.renderPageScene('settings','Wygląd Aury',T('Ten ekran'),'',[
      ['sun',T({light:'Jasny',dark:'Ciemny',auto:'Jak w systemie'}[this.themeMode] || 'Jak w systemie')],
      ['rooms',T({top:'Górne',side:'Boczne',bottom:'Dolne'}[navNow])]
    ]);
    const anim = (key,label,glyph) => `<button class="preset" data-act="anim-mode" data-mode="${key}" aria-pressed="${animNow === key}">${icon(glyph)}${T(label)}</button>`;
    const headNow = this.headerMode(), scaleNow = Math.round(this.screenScale() * 100);
    const zoomable = typeof CSS === 'undefined' || !CSS.supports || CSS.supports('zoom','0.9');
    const head = (key,label,glyph) => `<button class="preset" data-act="header-mode" data-mode="${key}" aria-pressed="${headNow === key}">${icon(glyph)}${T(label)}</button>`;
    const screen = tile('sun','Ten ekran',`<p class="note-line">${T('Te ustawienia zapamiętuje to urządzenie. Inne ekrany mają własny wybór.')}</p><div class="modes">${mode('light','Jasny','sun')}${mode('dark','Ciemny','moon')}${mode('auto','Jak w systemie','spark')}</div>
      <p class="note-line">${T('Język')}</p>${this.pickButton('lang','lang-pick')}
      <p class="note-line">${T('Zegar')}</p><div class="modes">${[['auto','Jak w Home Assistant'],['24','24 h'],['12','12 h (AM/PM)']].map(([k,l])=>`<button class="preset" data-act="clock-mode" data-mode="${k}" aria-pressed="${this.clockMode() === k}">${icon('clock')}${escapeHTML(T(l))}</button>`).join('')}</div>
      <p class="note-line">${T('Menu')}</p><div class="modes">${navBtn('top','Górne','arrow')}${navBtn('side','Boczne','rooms')}${navBtn('bottom','Dolne','more')}</div>
      <p class="note-line">${T('Animacje')}</p><div class="modes">${anim('on','Zawsze','spark')}${anim('idle',this.idleDelay() < 6e4 ? T('Stop po {n} s bez dotyku',{n:Math.round(this.idleDelay() / 1000)}) : T('Stop po {n} min bez dotyku',{n:Math.round(this.idleDelay() / 6e4 * 10) / 10}),'clock')}${anim('off','Wyłączone','power')}</div>
      <p class="note-line">${T('Szybkie menu w pokojach')}</p><div class="modes">${['off','on'].map(k=>`<button class="preset" data-act="room-menu" data-mode="${k}" aria-pressed="${this.roomMenu() === (k === 'on')}">${icon(k === 'on' ? 'spark' : 'power')}${T(k === 'on' ? 'Włączone' : 'Wyłączone')}</button>`).join('')}</div>
      <p class="note-line">${T('Dodaje ikony na kafelkach pokoi. Stuknij ikonę albo przytrzymaj żarówkę, aby otworzyć menu.')}</p>
      <p class="note-line">${T('Górna część Domu (zegar i kula)')}</p><div class="modes">${head('auto','Dopasuj do ekranu','spark')}${head('full','Duża','sun')}${head('compact','Mała','more')}${head('hidden','Ukryta','power')}</div>
      <p class="note-line">${T('Po ukryciu pokazuje się tylko przy zdarzeniu lub alarmie.')}</p>
      ${zoomable ? `<p class="note-line">${T('Wielkość wszystkiego na ekranie')}</p><div class="modes">${SCALES.map(n=>`<button class="preset" data-act="screen-scale" data-mode="${n}" aria-pressed="${scaleNow === n}">${n}%</button>`).join('')}</div>` : ''}
      <div class="device-actions"><button class="mini${this.lockArm === 'screen-reset' ? ' arm' : ''}" data-act="screen-reset">${icon('arrow')}${T(this.lockArm === 'screen-reset' ? 'Stuknij ponownie' : 'Przywróć domyślne')}</button></div>
      <p class="note-line">${T('Gdy ekran wygląda źle, a Ustawień nie widać: dopisz #reset na końcu adresu pulpitu.')}</p>`);
    const dash = tile('rooms','Pulpit',`<div class="device-rows">${row('Pokoje',String(rooms.length))}${row('Światła',String(lights))}${row('Urządzenia',String(devices))}</div>
      <p class="note-line">${T(admin ? 'Pokoje i urządzenia zmieniasz w konfiguracji karty (lista „rooms”).' : 'Pulpit może zmieniać tylko administrator.')}</p>
      <div class="device-actions">${admin ? `<button class="mini" data-act="ha-nav" data-to="${escapeHTML(here)}?disable_km&edit=1">${icon('arrow')}${T('Edytuj pulpit')}</button>` : ''}<button class="mini" data-act="ha-nav" data-to="${escapeHTML(here)}?disable_km">${icon('arrow')}${T('Pokaż menu HA')}</button></div>`);
    const ha = tile('settings','Home Assistant',`<div class="device-rows">${row('Konto',`${user?.name || '—'} · ${T(admin ? 'administrator' : 'użytkownik')}`)}${row('Połączenie',T(online ? 'Połączono' : 'Brak połączenia'))}${row('Wersja HA',this._hass?.config?.version || '—')}</div>
      <p class="note-line">${T('Urządzenia, integracje, użytkownicy i pozostałe pulpity ustawia się w Home Assistant.')}</p>
      <div class="device-actions"><button class="mini" data-act="ha-nav" data-to="/config/dashboard">${icon('settings')}${T('Otwórz ustawienia Home Assistant')}</button></div>`);
    const calendarTile = this.calIds().length ? tile('calendar','Kalendarz',`<div class="modes"><button class="preset" data-act="calendar-details" aria-pressed="${this.hideCalendarDetails()}">${icon('settings')}${T('Ukryj szczegóły wydarzeń')}</button></div>`) : '';
    const hidden = this.hiddenTabs();
    const order = this.tabOrder();
    const toggles = order.map((key,i)=>[key,tabNames[key],i]).map(([key,name,i])=>{
      const avail = this.tabAvailable(key), on = avail && !hidden.includes(key);
      return `<div class="f1-row${on ? '' : ' done'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[{rooms:'rooms',climate:'thermo',heating:'fire',covers:'blinds',media:'film',weather:'weather',calendar:'calendar',energy:'bolt',security:'shield',persons:'person',bins:'bin',f1:'flag',football:'ball'}[key]]}"/></svg><div><b>${escapeHTML(T(name))}</b><small>${T(avail ? (on ? 'widoczna w menu' : 'ukryta') : 'brak danych w Home Assistant')}</small></div>
        <button class="round" data-act="tab-up" data-val="${key}" aria-label="${escapeHTML(T('Przesuń wyżej: {n}',{n:T(name)}))}" ${i === 0 ? 'disabled' : ''}>▲</button><button class="round" data-act="tab-down" data-val="${key}" aria-label="${escapeHTML(T('Przesuń niżej: {n}',{n:T(name)}))}" ${i === order.length - 1 ? 'disabled' : ''}>▼</button>
        <button class="toggle" data-act="tab-toggle" data-tab="${key}" aria-pressed="${on}" aria-label="${T(on ? 'Ukryj zakładkę {n}' : 'Pokaż zakładkę {n}',{n:escapeHTML(T(name))})}" ${!avail ? 'disabled' : ''}>${icon('power')}</button></div>`;
    }).join('');
    const tabs = `<article class="tile wide-tile"><span class="label">${icon('rooms')}${T('Zakładki w menu')}</span><div class="card-body"><p class="note-line">${T('Wybierz, które zakładki mają być widoczne na tym urządzeniu. Wybór zapamiętuje przeglądarka, jak motyw. Dla wszystkich urządzeń ustawisz to w konfiguracji karty (<code>hidden_tabs</code>). Dom i Ustawienia są zawsze widoczne.')}</p><div class="tab-toggles">${toggles}</div></div></article>`;
    const homeList = this.homeCards(), noCovers = !this.coverSummary(), noBins = !this.tabAvailable('bins');
    const homeRows = homeList.map(({key,on},i)=>{
      const [glyph,label] = HOME_CARDS[key], name = escapeHTML(T(label));
      const empty = (key === 'covers' && noCovers) || (key === 'bins' && noBins);
      const note = empty ? T('Brak danych, karta się nie pokaże') : key === 'bins' && this.hiddenTabs().includes('bins') ? T('Pokaż zakładkę {n}',{n:T('Kosze')}) : '';
      const btn = (act,text,sign,off) => `<button class="round" data-act="${act}" data-val="${key}" aria-label="${escapeHTML(T(text,{n:T(label)}))}" ${off ? 'disabled' : ''}>${sign}</button>`;
      return `<div class="f1-row${on ? '' : ' done'}">${icon(glyph)}<div><b>${name}</b>${note ? `<small>${escapeHTML(note)}</small>` : ''}</div>
        ${btn('card-up','Przesuń wyżej: {n}','▲',i === 0)}${btn('card-down','Przesuń niżej: {n}','▼',i === homeList.length - 1)}
        <button class="toggle" data-act="card-toggle" data-val="${key}" aria-pressed="${on}" aria-label="${escapeHTML(T(on ? 'Ukryj kartę: {n}' : 'Pokaż kartę: {n}',{n:T(label)}))}">${icon('power')}</button></div>`;
    }).join('');
    const homeTile = `<article class="tile wide-tile"><span class="label">${icon('rooms')}${T('Karty na Domu')}</span><div class="card-body"><p class="note-line">${T('Wybierz karty w części „Teraz” i ich kolejność. Wybór zapamiętuje to urządzenie.')}</p><div class="card-list">${homeRows}</div></div></article>`;
    // Dom i domownicy: wybory z menu zamiast YAML (konto HA, wszystkie urządzenia)
    const U = this.uiPrefs();
    const pickBtn = (id,text) => `<button class="mini" data-act="pick" data-pick="ui" data-id="${id}" aria-haspopup="dialog">${escapeHTML(text)}</button>`;
    const entLabel = id => { const r = this.row(id); return r ? this.labelFor(r) : id; };
    const iconBtn = v => `<button class="round" data-act="pick" data-pick="ui" data-id="icon:${escapeHTML(v)}" aria-haspopup="dialog" aria-label="${escapeHTML(`${T('Ikona')}: ${entLabel(v)}`)}">${icon(U.quick_icons?.[v] || (['scene','script'].includes(v.split('.')[0]) ? presetIcon(entLabel(v)) : QUICK_GLYPH[v.split('.')[0]]) || 'spark')}</button>`;
    const ordered = (key,label) => strList(U[key]).map((v,i,list)=>`<div class="f1-row">${key === 'quick' ? iconBtn(v) : ''}<div><b>${escapeHTML(label(v))}</b></div>
      <button class="round" data-act="ui-move" data-key="${key}" data-val="${escapeHTML(v)}" data-dir="-1" aria-label="${escapeHTML(T('Przesuń wyżej: {n}',{n:label(v)}))}" ${i === 0 ? 'disabled' : ''}>▲</button><button class="round" data-act="ui-move" data-key="${key}" data-val="${escapeHTML(v)}" data-dir="1" aria-label="${escapeHTML(T('Przesuń niżej: {n}',{n:label(v)}))}" ${i === list.length - 1 ? 'disabled' : ''}>▼</button>
      <button class="round" data-act="ui-del" data-key="${key}" data-val="${escapeHTML(v)}" aria-label="${escapeHTML(T('Usuń: {n}',{n:label(v)}))}">×</button></div>`).join('');
    const roomLabel = id => { const r = (this.allRooms || []).find(x=>String(x.id) === id); return r ? String(this.displayText(r.name || r.id)) : id; };
    const names = (list,label,none) => list.length ? list.map(label).join(', ') : T(none);
    const single = id => { const p = this.pickOptions('ui',id); return (p.options.find(([v])=>v === p.value) || p.options[0])[1]; };
    const line = (title,note,body) => `<div class="ui-pref"><p>${escapeHTML(T(title))}</p>${note ? `<p class="note-line">${escapeHTML(note)}</p>` : ''}${body}</div>`;
    const homeData = `<article class="tile wide-tile"><span class="label">${icon('home')}${T('Dom i domownicy')}</span><div class="card-body"><p class="note-line">${T('Zamiast YAML. Zapis: Twoje konto HA, wszystkie urządzenia.')}</p>
      ${line('Szybkie akcje',T('Przyciski pod kulą na Domu: sceny, skrypty, światła, przełączniki. Nazwę zmienisz w oknie urządzenia.'),`<div class="card-list">${ordered('quick',entLabel)}</div>${pickBtn('quick',strList(U.quick).length ? T('Edytuj') : `+ ${T('Dodaj')}`)}`)}
      ${line('Pokoje na Domu',strList(U.home_rooms).length ? '' : T('Teraz: wszystkie pokoje. Zakładka Pokoje zawsze pokazuje wszystkie.'),`<div class="card-list">${ordered('home_rooms',roomLabel)}</div>${pickBtn('home_rooms',strList(U.home_rooms).length ? T('Edytuj') : T('Wybierz pokoje'))}`)}
      ${line('Domownicy',names(strList(U.people),entLabel,'Wszystkie osoby z Home Assistant'),pickBtn('people',T('Wybierz osoby')))}
      ${line('Adres na zakładce Osoby',T('Ulica i miasto z aplikacji HA na telefonie. Domyślnie ukryte, bo pulpit mogą widzieć goście.'),`<div class="modes">${[[false,'Ukryty'],[true,'Widoczny']].map(([v,l])=>`<button class="preset" data-act="ui-flag" data-key="persons_address" data-val="${v}" aria-pressed="${this.personAddressOn({}) === v}">${escapeHTML(T(l))}</button>`).join('')}</div>`)}
      ${line('Kalendarze',names(strList(U.calendars),entLabel,'Wszystkie kalendarze'),pickBtn('calendars',T('Wybierz kalendarze')))}
      ${line('Ukryj wydarzenia ze słowami',T('Np. urodziny, spotkanie. Oddziel przecinkami. Wydarzenie z którymkolwiek słowem w nazwie nie pokaże się w Aurze.'),`<div class="ui-words"><input class="ed-input cal-hide" value="${escapeHTML(U.cal_hide || '')}" maxlength="200" aria-label="${escapeHTML(T('Ukryj wydarzenia ze słowami'))}"><button class="mini" data-act="cal-hide-save">${T('Zapisz')}</button></div>`)}
      ${line('Kalendarz koszy','',pickBtn('bins_calendar',single('bins_calendar')))}
      ${line('Temperatura na zewnątrz','',pickBtn('outdoor_temp',single('outdoor_temp')))}</div></article>`;
    // czujniki energii: własne z Ustawień, a bez nich te z panelu Energia HA (do odwrócenia kierunku)
    const E = this.prefs().energy, src = this.energySources() || {grid:[],solar:[],battery:[],home:null};
    const flipped = new Set([...strList(this.config?.energy_page?.invert),...strList(E.invert)]);
    const detected = new Set(Object.values(this.detectedEnergySensors()).filter(Boolean));
    const fromHA = {grid_power:src.grid.map(g=>g.power?.rate),solar_power:src.solar.map(x=>x.power?.rate),battery_power:src.battery.map(b=>b.power?.rate),battery_soc:src.battery.map(b=>b.soc),home_power:[src.home?.power?.rate],usage_energy:this.usageEnergy({auto:true})?.ids || []};
    const energyRows = Object.entries(ENERGY_KEYS).map(([key,def])=>{
      const own = strList(E[key]), list = own.length ? own : fromHA[key].filter(Boolean);
      const items = list.map(id=>{
        const r = this.row(id), name = escapeHTML(r ? this.labelFor(r) : id), val = !available(r) ? T('Brak odczytu') : def.soc ? `${format(r.state)}%` : def.kwh ? this.meterText(r) : fmtW(this.powerOf({rate:id,inv:flipped.has(id)}));
        return `<span class="energy-pick"><span>${name}<small>${escapeHTML(val)}${own.length || detected.has(id) ? '' : ` · ${escapeHTML(T(def.kwh ? 'automatycznie' : 'z panelu Energia HA'))}`}</small></span>${def.soc || def.kwh ? '' : `<button class="round" data-act="energy-flip" data-id="${escapeHTML(id)}" aria-pressed="${flipped.has(id)}" aria-label="${escapeHTML(T('Odwróć kierunek: {n}',{n:r ? this.labelFor(r) : id}))}">⇅</button>`}${own.length ? `<button class="round" data-act="energy-del" data-key="${key}" data-id="${escapeHTML(id)}" aria-label="${escapeHTML(T('Usuń: {n}',{n:r ? this.labelFor(r) : id}))}">×</button>` : ''}</span>`;
      }).join('');
      const sum = def.kwh ? this.usageEnergy() : null;
      const note = def.kwh ? `<small>${escapeHTML(sum ? `${T('Razem')}: ${[format(sum.kwh,'kWh'),sum.label].filter(Boolean).join(' · ')}${sum.skipped ? ` · ${T('pominięte (inny okres albo podwójne liczenie): {n}',{n:sum.skipped})}` : ''}` : own.length ? T('Brak odczytu') : T('Bez wyboru Aura szuka liczników miesięcznych (np. z taryfami) i je sumuje.'))}</small>` : '';
      return `<div class="energy-key">${icon(def.glyph)}<div><b>${escapeHTML(T(def.label))}</b>${items || `<small>—</small>`}${note}</div>${def.multi || own.length < def.max ? `<button class="mini" data-act="energy-add" data-key="${key}" aria-haspopup="dialog">${def.multi && own.length ? T('Edytuj') : `+ ${T('Dodaj')}`}</button>` : ''}</div>`;
    }).join('');
    const rateOptions = ['pln','gbp'].map(currency=>{
      const key = `rate_${currency}`;
      const options = currency === 'pln' ? [['major','PLN/kWh'],['minor','gr/kWh'],['auto',T('Automatycznie')]] : [['major','GBP/kWh'],['minor','p/kWh']];
      return `<div class="chips">${options.map(([mode,label])=>`<button class="preset" data-act="rate-unit" data-key="${key}" data-val="${mode}" aria-pressed="${(E[key] || (currency === 'pln' ? 'auto' : 'minor')) === mode}">${escapeHTML(label)}</button>`).join('')}</div>`;
    }).join('');
    const energyTile = `<article class="tile wide-tile"><span class="label">${icon('bolt')}${T('Czujniki energii')}</span><div class="card-body"><p class="note-line">${T('Wybierz czujniki mocy, gdy panel Energia w HA ich nie ma. Możesz dodać kilka instalacji PV i magazynów. Zapis: Twoje konto HA.')}</p><p class="note-line">${T('Magazyn: plus to rozładowanie. Sieć: plus to pobór. Gdy czujnik liczy odwrotnie, stuknij ⇅.')}</p><div class="card-list">${energyRows}</div><p>${T('Cena prądu')}</p>${rateOptions}<p>${T('Wykres cen prądu')}</p><p class="note-line">${T('Ceny na dziś i jutro z Nord Pool, Octopus Energy, Energi Data Service, ENTSO-e, Amber i podobnych integracji. Wykres pojawia się na zakładce Energia.')}</p>${this.pickButton('price','price-pick')}</div></article>`;
    const flat = (this.allRooms || []).map(c=>({id:String(c.id),name:c.name || c.id,cfg:c})).filter(r=>r.id !== '__unassigned');
    const floorKeys = [...new Set(flat.map(r=>String(r.cfg?.floor ?? '')))];
    const roomList = floorKeys.flatMap(f=>flat.filter(r=>String(r.cfg?.floor ?? '') === f));
    const edge = (r,dir) => { const same = roomList.filter(x=>String(x.cfg?.floor ?? '') === String(r.cfg?.floor ?? '')); return same[dir < 0 ? 0 : same.length - 1] === r; };
    const hideBtn = (act,key,off,label) => `<button class="toggle" data-act="${act}" data-val="${escapeHTML(key)}" aria-pressed="${!off}" aria-label="${escapeHTML(T(off ? 'Pokaż: {n}' : 'Ukryj: {n}',{n:label}))}">${icon('power')}</button>`;
    let lastFloor = null;
    const roomRows = roomList.map((r,i)=>{
      const name = escapeHTML(this.displayText(r.name)), rawFloor = r.cfg?.floor != null && r.cfg.floor !== '' ? String(r.cfg.floor) : '', floor = rawFloor ? escapeHTML(this.displayText(rawFloor)) : '';
      const floorOff = rawFloor && this.roomPrefs(`@floor:${rawFloor.slice(0,56)}`).hidden === true, roomOff = this.roomPrefs(r.id).hidden === true;
      const head = rawFloor && rawFloor !== lastFloor ? `<div class="f1-row floor-row${floorOff ? ' done' : ''}">${icon('home')}<div><b>${floor}</b><small>${T('Piętro')}</small></div>${hideBtn('floor-hide',`@floor:${rawFloor.slice(0,56)}`,floorOff,this.displayText(rawFloor))}</div>` : '';
      lastFloor = rawFloor || lastFloor;
      return `${head}<div class="f1-row${roomOff || floorOff ? ' done' : ''}">${icon(roomIcon(r.name))}<div><b>${name}</b>${floor ? `<small>${floor}</small>` : ''}</div>
        <button class="round" data-act="room-up" data-val="${escapeHTML(r.id)}" aria-label="${escapeHTML(T('Przesuń wyżej: {n}',{n:this.displayText(r.name)}))}" ${edge(r,-1) ? 'disabled' : ''}>▲</button><button class="round" data-act="room-down" data-val="${escapeHTML(r.id)}" aria-label="${escapeHTML(T('Przesuń niżej: {n}',{n:this.displayText(r.name)}))}" ${edge(r,1) ? 'disabled' : ''}>▼</button>${hideBtn('room-hide',r.id,roomOff,this.displayText(r.name))}</div>`;
    }).join('');
    const groupsOn = this.roomPrefs('@options').group_members === true;
    const groupRow = `<div class="f1-row${groupsOn ? '' : ' done'}">${icon('light')}<div><b>${T('Ukryj żarówki z grup świateł')}</b><small>${T('Grupa zostaje, znikają jej pojedyncze żarówki.')}</small></div><button class="toggle" data-act="group-members" aria-pressed="${groupsOn}" aria-label="${escapeHTML(T('Ukryj żarówki z grup świateł'))}">${icon('power')}</button></div>`;
    const roomTile = roomList.length ? `<article class="tile wide-tile"><span class="label">${icon('rooms')}${T('Pokoje i piętra')}</span><div class="card-body"><p class="note-line">${T('Ustaw kolejność pokoi i ukryj pokoje albo całe piętra, których nie potrzebujesz. Zapis: Twoje konto HA.')}</p><div class="card-list">${roomRows}${groupRow}</div></div></article>` : '';
    // gotowa konfiguracja: to, co karta teraz pokazuje, jako YAML do skopiowania (karta nie zapisuje pulpitu sama)
    const eff = this.effective(), m = this.getModel();
    const yaml = `type: custom:aura-domu\n${toYaml(eff)}`;
    const autoParts = [m.autoRooms && T('pokoje'), !this.config?.security_page && !this.config?.security && eff.security_page && T('ochrona'), !this.config?.heating_page && eff.heating_page && T('ogrzewanie')].filter(Boolean);
    const count = eff.rooms.reduce((n,r)=>n + ['lights','climate','media','sensors','cameras','covers'].reduce((k,key)=>k + listOf(r[key]).length,0),0);
    const gen = `<article class="tile wide-tile"><span class="label">${icon('spark')}${T('Gotowa konfiguracja')}</span><div class="card-body">
      <p class="note-line">${autoParts.length ? T('Karta sama dobrała z obszarów Home Assistanta: {parts} ({rooms}, {ents}). Skopiuj YAML, wklej go w edytorze pulpitu (⋮ → Edytuj pulpit → ⋮ → Edytor kodu) w miejsce tej karty, popraw nazwy i dopisz urządzenia.',{parts:escapeHTML(andList(autoParts)),rooms:plN(eff.rooms.length,'pokój','pokoje','pokoi'),ents:plN(count,'encja','encje','encji')}) : T('Pulpit używa Twojej konfiguracji. Poniżej to, co karta z niej odczytała.')}</p>
      <div class="device-actions"><button class="mini" data-act="gen-toggle" aria-pressed="${Boolean(this.showGen)}">${icon('arrow')}${T(this.showGen ? 'Ukryj YAML' : 'Pokaż YAML')}</button><button class="mini" data-act="gen-copy">${icon('spark')}${T('Kopiuj')}</button></div>
      ${this.showGen ? `<pre class="gen-yaml">${escapeHTML(yaml)}</pre>` : ''}</div></article>`;
    this.genYaml = yaml;
    const store = this.ensureStore(), own = prefsCount(store.user), home = prefsCount(store.system);
    const exportText = JSON.stringify(store.user,null,2);
    this.prefsExport = exportText;
    const aura = `<article class="tile wide-tile"><span class="label">${icon('settings')}${T('Ustawienia Aura domu')}</span><div class="card-body">
      <div class="device-rows">${row('Zapis',T(store.status === 'synced' ? 'Twoje konto HA · wszystkie Twoje urządzenia' : 'Tylko ta przeglądarka'))}${row('Twoje zmiany',String(own))}${home ? row('Domyślne dla domu',String(home)) : ''}</div>
      <p class="note-line">${T('Ukryte, przemianowane i ręcznie wybrane urządzenia zapisują się na Twoim koncie Home Assistanta i działają na każdym Twoim urządzeniu. Kopia przenosi je na inne konto, np. tabletu na ścianie. Karta nie zmienia niczego w Home Assistant.')}</p>
      <p class="note-line">${T('Aktualizacja Aura domu zachowuje ustawienia z tej karty i konfigurację YAML pulpitu. Nadpisuje tylko plik aura-domu.js, więc nie zmieniaj go ręcznie.')}</p>
      <div class="device-actions"><button class="mini" data-act="prefs-export" aria-pressed="${this.prefsPanel === 'export'}">${icon('arrow')}${T('Kopia ustawień')}</button><button class="mini" data-act="prefs-import" aria-pressed="${this.prefsPanel === 'import'}">${icon('arrow')}${T('Wczytaj kopię')}</button>${this.prefsUndo ? `<button class="mini" data-act="prefs-undo">${icon('arrow')}${T('Cofnij wczytanie')}</button>` : ''}</div>
      ${this.prefsPanel === 'export' ? `<pre class="gen-yaml">${escapeHTML(exportText)}</pre>` : ''}
      ${this.prefsPanel === 'import' ? `<textarea class="prefs-in gen-yaml" rows="6" spellcheck="false" aria-label="${escapeHTML(T('Wklej kopię ustawień'))}" placeholder="{ &quot;v&quot;: 1, … }"></textarea><div class="device-actions"><button class="mini" data-act="prefs-apply">${icon('spark')}${T('Wczytaj')}</button></div>` : ''}
    </div></article>`;
    const devMode = this.devFilter || 'changed';
    const devs = `<article class="tile wide-tile"><span class="label">${icon('device')}${T('Urządzenia w Aura')}</span><div class="card-body">
      <p class="note-line">${T('Wyszukaj urządzenie, aby je ukryć, zmienić nazwę, kategorię albo pokój. W pokoju to samo zrobisz przyciskiem „Dostosuj”.')}</p>
      <div class="dev-tools"><input class="ed-input dev-search" type="search" placeholder="${escapeHTML(T('Szukaj urządzenia…'))}" aria-label="${escapeHTML(T('Szukaj urządzenia…'))}">
      <div class="modes">${[['changed','Zmienione'],['hidden','Ukryte'],['check','Do sprawdzenia']].map(([k,l])=>`<button class="preset" data-act="dev-filter" data-mode="${k}" aria-pressed="${devMode === k}">${T(l)}</button>`).join('')}</div></div>
      <div id="dev-list" class="dev-list"></div></div></article>`;
    // tekst wpisany w pola importu i wyszukiwania przeżywa odświeżenie ekranu
    const typed = this.$('.prefs-in')?.value, before = this.signatures['#settings-body'];
    const jump = (key,label,glyph) => `<button class="mini" data-act="settings-jump" data-val="${key}">${icon(glyph)}${escapeHTML(T(label))}</button>`;
    const section = (key,body) => `<section data-settings-section="${key}" tabindex="-1">${body}</section>`;
    this.setHTML('#settings-body',`<div class="cards settings-layout">
      <nav class="settings-links" aria-label="${escapeHTML(T('Ustawienia'))}">
        ${jump('screen','Ten ekran','sun')}${jump('home','Karty na Domu','home')}${jump('tabs','Zakładki w menu','rooms')}${jump('devices','Urządzenia w Aura','device')}
      </nav>
      <div class="settings-top">${section('screen',screen)}<div class="settings-side">${dash}${ha}${calendarTile}</div></div>
      ${section('home',homeTile + homeData)}${section('tabs',tabs)}${this.sportTile()}${roomTile}${this.houseTempTile()}${energyTile}${aura}${section('devices',devs)}${gen}
    </div>`);
    if (typed != null && this.$('.prefs-in') && !this.$('.prefs-in').value) this.$('.prefs-in').value = typed;
    if (this.signatures['#settings-body'] !== before) { delete this.signatures['#dev-list']; const box = this.$('.dev-search'); if (box) box.value = this.devQuery || ''; }
    this.renderDevList();
  }

  async copyText(text,done = 'Skopiowano YAML do schowka',fallback = () => { this.showGen = true; }) {
    try { await navigator.clipboard.writeText(text); this.toast(T(done)); }
    catch {
      // http bez HTTPS: schowek bywa zablokowany, wtedy pokazujemy tekst do zaznaczenia
      fallback(); this.queue();
      this.toast(T('Przeglądarka nie pozwala na schowek. Zaznacz tekst poniżej i skopiuj ręcznie.'));
    }
  }

  /* ---------- ustawienia Aura: konto HA (wszystkie urządzenia użytkownika) + kopia w przeglądarce ---------- */
  // klucz osobny dla każdego pulpitu, żeby dwa pulpity z kartą nie mieszały ustawień
  prefsKey() { return `aura-domu.${String(location.pathname.split('/')[1] || 'lovelace').replace(/[^\w-]/g,'') || 'lovelace'}`; }
  // kopia w przeglądarce osobno dla pulpitu i konta HA (dwa konta w jednej przeglądarce się nie mieszają)
  localKey() { return `${this.prefsKey()}:${String(this._hass?.user?.id || 'anon').replace(/[^\w-]/g,'')}`; }
  localPrefs() {
    try {
      const own = localStorage.getItem(`${this.localKey()}:prefs`);
      // przeniesienie kopii z poprzedniej wersji (klucz bez konta)
      if (own == null && this._hass?.user?.id) { const old = localStorage.getItem(`${this.prefsKey()}:prefs`); if (old != null) { localStorage.removeItem(`${this.prefsKey()}:prefs`); return normPrefs(JSON.parse(old)); } }
      return normPrefs(JSON.parse(own || 'null'));
    } catch { return normPrefs(null); }
  }
  // niezapisane zmiany (sekcja + klucz) też w przeglądarce: po przeładowaniu strony trafią do HA
  mirrorPrefs() {
    try {
      localStorage.setItem(`${this.localKey()}:prefs`,JSON.stringify(this.store.user));
      const d = [...new Map([...(this.prefsInflight || []),...(this.prefsDirty || [])])].map(([k,v])=>[k,v === undefined ? null : v]);
      if (d.length) localStorage.setItem(`${this.localKey()}:dirty`,JSON.stringify(d)); else localStorage.removeItem(`${this.localKey()}:dirty`);
    } catch {}
  }
  ensureStore() {
    if (this.store && this.storeFor !== this.localKey()) { this.store = null; this.prefsDirty = new Map(); this.prefsCache = null; }
    if (!this.store) {
      this.storeFor = this.localKey();
      this.store = {user:this.localPrefs(),system:normPrefs(null),status:'local'};
      try { this.prefsDirty = new Map((JSON.parse(localStorage.getItem(`${this.localKey()}:dirty`) || '[]') || []).filter(x=>Array.isArray(x) && x.length === 2).map(([k,v])=>[String(k),v === null ? undefined : v])); } catch { this.prefsDirty = new Map(); }
    }
    return this.store;
  }
  deviceId() { return this.device ||= Math.random().toString(36).slice(2,10); }
  // czy wersja ustawień zawiera nasze zmiany (sekcja + klucz → wartość; undefined = usunięte)
  hasChanges(value,dirty) { return !this.lostChanges(value,dirty).length; }
  // zmiany (sekcja/id/pole), których brak w danej wersji ustawień
  lostChanges(value,dirty) {
    const lost = [];
    for (const [k,v] of dirty || []) {
      const [sec,id,f] = k.split('\u0000');
      const cur = f ? value?.[sec]?.[id]?.[f] : value?.[sec]?.[id];
      if (JSON.stringify(cur) !== JSON.stringify(v)) lost.push([k,v]);
    }
    return lost;
  }
  scheduleVerify() { clearTimeout(this.prefsVerifyTimer); this.prefsVerifyTimer = setTimeout(()=>void this.verifyWrite(),300); }
  // sprawdzenie po możliwym nadpisaniu: aktualny stan z HA; brak naszych zmian = nakładamy je i zapisujemy jeszcze raz
  async verifyWrite() {
    const last = this.prefsLastWrite;
    if (!last || !this._hass?.callWS) return;
    if (this.prefsSaving || this.prefsTimer) { this.scheduleVerify(); return; }
    let cur;
    try { cur = (await this._hass.callWS({type:'frontend/get_user_data',key:this.prefsKey()}))?.value; } catch { return; }
    if (this.prefsLastWrite !== last) return;
    this.prefsLastWrite = null;
    const lost = this.lostChanges(cur,last.dirty);
    if (!lost.length) return;
    // nasz zapis jest w historii aktualnej wersji: późniejsze zmiany tych pól to świadoma decyzja innego urządzenia —
    // przyjmujemy. Nie ma go w historii: nasz zapis został nadpisany (np. przy spóźnionym potwierdzeniu) — nakładamy
    // nasze zmiany na aktualną wersję, najwyżej 3 razy z rzędu (każda kolejna próba jest już w historii, więc to się kończy)
    const seen = Array.isArray(cur?._log) && cur._log.includes(last.id);
    if (seen || (last.attempt || 0) >= 3) { this.gotPrefs('user',cur); return; }
    this.prefsAttempt = (last.attempt || 0) + 1;
    for (const [k,v] of lost) if (!this.prefsDirty.has(k)) this.prefsDirty.set(k,v);
    const store = this.ensureStore();
    store.user = this.applyDirty(normPrefs(cur),this.prefsDirty);
    this.prefsCache = null; this.mirrorPrefs();
    if (!this.prefsTimer) this.prefsTimer = setTimeout(()=>void this.savePrefs(),300);
    this.invalidate(); this.queue();
  }
  applyDirty(value,dirty) {
    for (const [k,v] of dirty) {
      const [sec,id,f] = k.split('\u0000');
      if (!PREF_SECTIONS.includes(sec)) continue;
      if (!f) { if (v === undefined) delete value[sec][id]; else value[sec][id] = v; continue; }
      const o = isObj(value[sec][id]) ? {...value[sec][id]} : {};
      if (v === undefined) delete o[f]; else o[f] = v;
      if (Object.keys(o).length) value[sec][id] = o; else delete value[sec][id];
    }
    return normPrefs(value);
  }
  startPrefs() {
    this.ensureStore();
    const conn = this._hass?.connection, key = this.prefsKey(), who = this.localKey();
    if (!conn?.subscribeMessage || !this.isConnected || this.prefsConn === conn && this.prefsFor === who) return;
    this.stopPrefs();
    this.prefsConn = conn; this.prefsFor = who;
    const sub = (scope,type) => Promise.resolve(conn.subscribeMessage(msg=>this.gotPrefs(scope,msg?.value),{type,key}))
      .then(unsub=>{ if (this.prefsConn === conn) this.prefsUnsubs.push(unsub); else unsub(); });
    sub('user','frontend/subscribe_user_data').then(()=>{ this.store.status = 'synced'; if (this.prefsDirty?.size && !this.prefsTimer && !this.prefsSaving) { this.prefsFailed = false; void this.savePrefs(); } this.queue(); }).catch(()=>{ this.store.status = 'local'; this.queue(); });
    sub('system','frontend/subscribe_system_data').catch(()=>{});
  }
  stopPrefs() { (this.prefsUnsubs || []).forEach(u=>{ try { u(); } catch {} }); this.prefsUnsubs = []; this.prefsConn = null; }
  gotPrefs(scope,value) {
    const store = this.ensureStore();
    if (scope === 'user') {
      // własny zapis czeka albo trwa: nie nadpisujemy go teraz, ale zapamiętujemy ostatnią wersję z HA — HA rozsyła zmianę
      // subskrybentom przed potwierdzeniem zapisu, więc nadpisanie przez drugie urządzenie może przyjść właśnie teraz
      if (this.prefsTimer || this.prefsSaving) { this.prefsIncoming = value; return; }
      // pierwszy raz na tym koncie, a w przeglądarce są ustawienia (np. zapisane bez połączenia): wysyłamy je do HA
      if (value == null && (prefsCount(store.user) || this.prefsDirty?.size)) { void this.savePrefs(); return; }
      // HA nie ma zapisu warunkowego: dwa urządzenia mogą zapisać tę samą wersję naraz i wygrywa ostatni. Każdy zapis ma
      // numer (_rev) i autora (_by). Gdy przychodzi wersja o naszym numerze, ale od innego urządzenia, to nasz zapis został
      // nadpisany: nakładamy nasze zmiany jeszcze raz i zapisujemy (wersja +1)
      // wersja od innego urządzenia bez naszych ostatnich zmian: może to być nadpisanie, ale też stare zdarzenie sprzed
      // naszego zapisu — rozstrzyga odczyt stanu z HA po chwili (verifyWrite), więc tylko faktycznie przegrany zapisuje ponownie
      const last = this.prefsLastWrite;
      if (last && isObj(value) && value._by !== this.deviceId() && !this.hasChanges(value,last.dirty)) this.scheduleVerify();
      // niezapisane zmiany (np. sprzed przeładowania strony) zostają na wierzchu i idą do HA
      store.user = this.prefsDirty?.size ? this.applyDirty(normPrefs(value),this.prefsDirty) : normPrefs(value);
      this.mirrorPrefs();
      if (this.prefsDirty?.size) this.prefsTimer = setTimeout(()=>void this.savePrefs(),600);
    } else store.system = normPrefs(value);
    this.prefsCache = null;
    this.invalidate(); this.queue();
  }
  prefs() { const s = this.ensureStore(); return this.prefsCache ||= mergePrefs(s.system,s.user); }
  // zmiana ustawień użytkownika: od razu w karcie i w przeglądarce, do HA z krótkim opóźnieniem (seria kliknięć = jeden zapis)
  setPrefs(change,replace = false) {
    const store = this.ensureStore();
    const before = store.user, next = normPrefs(JSON.parse(JSON.stringify(store.user)));
    store.user = normPrefs(change(next) || next);
    // zmienione klucze (sekcja + encja/pokój) — przy zapisie nakładane na najnowszą wersję z HA, więc zmiany z innego
    // urządzenia zrobione w międzyczasie nie giną; wczytanie kopii zastępuje całość
    this.prefsDirty ||= new Map();
    if (replace) this.prefsReplace = true;
    // starszy zapis może nie mieć nowej sekcji (np. „ui” z 0.18.9): traktujemy ją jak pustą
    for (const sec of PREF_SECTIONS) for (const k of new Set([...Object.keys(before[sec] || {}),...Object.keys(store.user[sec] || {})])) {
      const a = before[sec]?.[k], b = store.user[sec]?.[k];
      if (JSON.stringify(a) === JSON.stringify(b)) continue;
      if (FIELD_SECTIONS.includes(sec) && (isObj(a) || a === undefined) && (isObj(b) || b === undefined)) {
        for (const f of new Set([...Object.keys(a || {}),...Object.keys(b || {})])) if (JSON.stringify(a?.[f]) !== JSON.stringify(b?.[f])) this.prefsDirty.set(`${sec}\u0000${k}\u0000${f}`,b?.[f]);
      } else this.prefsDirty.set(`${sec}\u0000${k}\u0000`,b);
    }
    this.prefsCache = null;
    this.mirrorPrefs();
    clearTimeout(this.prefsTimer);
    this.prefsTimer = setTimeout(()=>void this.savePrefs(),600);
    this.invalidate(); this.queue();
  }
  async savePrefs() {
    clearTimeout(this.prefsTimer); this.prefsTimer = null;
    const store = this.ensureStore();
    if (!this._hass?.callWS) { store.status = 'local'; return; }
    if (this.prefsSaving) { this.prefsTimer = setTimeout(()=>void this.savePrefs(),300); return; }
    // zapis w toku: odpowiedzi subskrypcji są pomijane aż do potwierdzenia (wtedy przychodzi już nasza wersja)
    this.prefsSaving = true;
    const dirty = new Map(this.prefsDirty || []), replace = Boolean(this.prefsReplace);
    this.prefsDirty = new Map(); this.prefsReplace = false;
    this.prefsInflight = dirty;
    const key = this.prefsKey();
    try {
      // odczyt aktualnej wersji z HA; błąd odczytu przerywa zapis (nie nadpisujemy HA całą lokalną kopią)
      this.prefsIncoming = undefined;
      const remote = (await this._hass.callWS({type:'frontend/get_user_data',key}))?.value;
      let value = replace || remote == null ? normPrefs(JSON.parse(JSON.stringify(store.user))) : this.applyDirty(normPrefs(JSON.parse(JSON.stringify(remote))),dirty);
      const rev = (Number(remote?._rev) || 0) + 1;
      // historia zapisów: każdy zapis ma identyfikator i dopisuje go do listy ostatnich 20 z wersji, na której powstał.
      // Zapis jest „widziany” przez późniejszą wersję tylko wtedy, gdy jego identyfikator jest w jej historii
      const id = `${this.deviceId()}.${rev}.${Math.random().toString(36).slice(2,6)}`;
      const log = (Array.isArray(remote?._log) ? remote._log : []).filter(x=>typeof x === 'string').slice(-19);
      value = {...value,_rev:rev,_by:this.deviceId(),_log:[...log,id]};
      await this._hass.callWS({type:'frontend/set_user_data',key,value});
      this.prefsLastWrite = {rev,id,dirty,at:Date.now(),attempt:this.prefsAttempt || 0};
      this.prefsAttempt = 0;
      this.prefsFailed = false;
      this.prefsInflight = new Map();
      // ostatnia wersja z HA, która przyszła w trakcie zapisu: jeśli to wersja o naszym numerze od innego urządzenia,
      // nasz zapis przegrał — nakładamy nasze zmiany jeszcze raz; jeśli nowsza, bierzemy ją jako podstawę
      const inc = this.prefsIncoming;
      this.prefsIncoming = undefined;
      let base = normPrefs(JSON.parse(JSON.stringify(value)));
      if (isObj(inc) && inc._by !== this.deviceId()) {
        // nowsza wersja innego urządzenia (zapisana po naszej) jest podstawą widoku; brak w niej naszych zmian = sprawdzenie
        if (Number(inc._rev) > rev) base = normPrefs(inc);
        if (!this.hasChanges(inc,dirty)) this.scheduleVerify();
      }
      // zmiany zrobione w trakcie zapisu zostają na wierzchu i pójdą następnym zapisem
      store.user = this.applyDirty(base,this.prefsDirty);
      this.prefsCache = null; this.mirrorPrefs();
      store.status = 'synced';
      this.invalidate();
    } catch {
      // bez automatycznego ponawiania w kółko: zapis wróci przy następnej zmianie albo po ponownym połączeniu z HA
      for (const [k,v] of dirty) if (!this.prefsDirty.has(k)) this.prefsDirty.set(k,v);
      this.prefsInflight = new Map();
      if (replace) this.prefsReplace = true;
      this.prefsFailed = true;
      this.mirrorPrefs();
      store.status = 'local';
      this.toast(T('Nie udało się zapisać ustawień w Home Assistant. Zostały w tej przeglądarce.'));
    } finally {
      this.prefsSaving = false;
      if (this.prefsDirty.size && !this.prefsTimer && !this.prefsFailed) this.prefsTimer = setTimeout(()=>void this.savePrefs(),600);
    }
    this.queue();
  }
  // wczytanie kopii: najpierw sprawdzenie struktury (każda sekcja musi być obiektem), potem zastąpienie całości;
  // poprzednie ustawienia zostają w przeglądarce do cofnięcia; pusta kopia przy istniejących ustawieniach — po drugim stuknięciu
  importPrefs(text) {
    if (String(text || '').length > 512e3) { this.toast(T('Kopia ustawień jest za duża.')); return false; }
    let parsed;
    try { parsed = JSON.parse(String(text || '')); } catch { parsed = null; }
    if (!isObj(parsed) || !PREF_SECTIONS.some(k=>k in parsed) || PREF_SECTIONS.some(k=>k in parsed && !isObj(parsed[k]))) { this.toast(T('To nie jest kopia ustawień Aura domu.')); return false; }
    const given = PREF_SECTIONS.reduce((n,k)=>n + Object.keys(parsed[k] || {}).length,0), next = normPrefs(parsed), kept = prefsCount(next);
    if (given && !kept) { this.toast(T('Kopia nie zawiera poprawnych ustawień.')); return false; }
    const now = prefsCount(this.ensureStore().user);
    if (!kept && now && !this.armTap('prefs-empty')) { this.toast(T('Kopia jest pusta. Stuknij „Wczytaj” ponownie, aby usunąć {n}.',{n:plN(now,'ustawienie','ustawienia','ustawień')})); return false; }
    try { localStorage.setItem(`${this.localKey()}:backup`,JSON.stringify(this.store.user)); } catch {}
    this.prefsUndo = true;
    this.setPrefs(()=>next,true);
    this.prefsPanel = null;
    this.toast(given > kept ? T('Wczytano {n}, pominięto błędne: {m}.',{n:kept,m:given - kept}) : T('Ustawienia wczytane.'));
    return true;
  }
  undoImport() {
    let prev = null;
    try { prev = JSON.parse(localStorage.getItem(`${this.localKey()}:backup`) || 'null'); } catch {}
    if (!isObj(prev)) return;
    this.setPrefs(()=>normPrefs(prev),true);
    try { localStorage.removeItem(`${this.localKey()}:backup`); } catch {}
    this.prefsUndo = false;
    this.toast(T('Przywrócono ustawienia sprzed wczytania kopii.'));
  }

  // pełne przejście: kiosk-mode zostawia ukryte menu HA po nawigacji bez przeładowania,
  // a po przeładowaniu ustawienia HA otwierają się już z normalnym menu bocznym
  haNav(path) {
    if (path) location.assign(path);
  }

  /* ---------- nawigacja ---------- */
  // ustawienia tego ekranu (motyw, język, menu, animacje, zakładki) wracają do domyślnych; ustawienia konta HA bez zmian
  resetScreen() {
    for (const k of ['theme','lang','nav','anim','tabs','taborder','header','scale','cards','roommenu','mediapins']) try { localStorage.removeItem(`aura-domu:${k}`); } catch {}
    this.pageHeroSizes = undefined;
    for (const page of resizableHeroTabs) {
      try { localStorage.removeItem(`aura-domu:hero-size:${page}`); } catch {}
      this.applyPageHeroSize(page);
    }
    this.themeMode = 'auto';
    this.navOpen = false;
    this.applyLang();
    this.wake();
    this.invalidate(); this.queue();
    this.toast(T('Przywrócono domyślne ustawienia tego ekranu.'));
  }

  fromHash(initial = false) {
    if (this.lockArm) { this.lockArm = null; clearTimeout(this.lockArmTimer); }
    let hash = '';
    try { hash = decodeURIComponent(location.hash.replace(/^#/,'')); } catch { hash = ''; }
    // awaryjny reset z adresu (…/pulpit#reset): działa nawet wtedy, gdy Ustawień nie widać
    if (hash === 'reset' || hash === 'aura-reset') {
      this.resetScreen();
      try { history.replaceState(history.state,'',`${location.pathname}${location.search}`); } catch {}
      hash = '';
      initial = true;
    }
    const [head,sub] = hash.split('/');
    let page = pageOfHash[head] ?? (initial ? 'home' : null);
    if (page == null) return;
    let area = '';
    if (page === 'rooms' && sub) { page = 'room'; area = sub; }
    if (page === this.ui.page && area === this.ui.area) return;
    this.stopSectionEnter();
    this.playEnter = true;
    Object.assign(this.ui,{page,area,event:null});
    if (!initial) this.render();
  }

  navigate(page,area = '') {
    this.resetTileLight();
    if (this.lockArm) { this.lockArm = null; clearTimeout(this.lockArmTimer); }
    if (page !== this.ui.page || area !== this.ui.area) {
      this.stopSectionEnter();
      this.playEnter = true;
    }
    Object.assign(this.ui,{page,area,event:null});
    clearTimeout(this.eventTimer);
    const hash = page === 'room' ? `#pokoje/${encodeURIComponent(area)}` : pages[page] ? `#${pages[page]}` : '';
    if (location.hash !== hash) history.pushState(null,'',hash || location.pathname + location.search);
    this.render();
    this.scrollToCard();
  }

  // po zmianie zakładki pokaż początek karty, ale nie wsuwaj go pod pasek Home Assistanta
  // (bez kiosk-mode pasek HA ma 56 px i zasłaniał menu karty, więc nie dało się wybrać kolejnej zakładki)
  scrollToCard() {
    const head = this.headerOffset();
    if (this.getBoundingClientRect().top >= head) return;
    this.root.style.scrollMarginTop = `${head}px`;
    this.root.scrollIntoView({block:'start',behavior:'instant'});
  }

  click(ev) {
    // kliknięcie po puszczeniu przytrzymanego przycisku nie przełącza świateł
    if (this.ringSkip) { this.ringSkip = false; ev.preventDefault(); return; }
    if (this.navOpen && !ev.target.closest?.('.nav')) { ev.preventDefault(); ev.stopPropagation(); this.navOpen = false; this.queue(); return; }
    // tryb „Dostosuj” w pokoju: stuknięcie w urządzenie otwiera ustawienia Aura zamiast go przełączać
    // cel ustalamy tak samo jak dalej (także przycisk trafiony w trakcie animacji wejścia), dopiero potem blokujemy
    if (this.editMode && this.ui.page === 'room') {
      const btn = ev.target.closest?.('button') || this.hitDuringEnter(ev);
      const hit = (btn?.dataset?.id ? btn : null) || ev.target.closest?.('[data-id]');
      const body = this.$('#room-body');
      if (hit && body.contains(hit) && !['edit','edit-room-sensor'].includes(hit.dataset.act)) { ev.preventDefault(); ev.stopPropagation(); this.openEditor({type:'entity',id:hit.dataset.id}); return; }
      if (btn && body.contains(btn) && !['edit','edit-room-sensor'].includes(btn.dataset.act)) { ev.preventDefault(); ev.stopPropagation(); return; }
    }
    const button = ev.target.closest('button') || this.hitDuringEnter(ev);
    if (button?.dataset.act === 'nav-scroll') { const nav = this.$('.nav'); nav.scrollBy({left:Number(button.dataset.dir) * nav.clientWidth * .6,behavior:'smooth'}); return; }
    if (button && (button.dataset.go || button.dataset.room)) {
      if (this.navOpen && button.dataset.slot === 'more') requestAnimationFrame(()=>this.$('.nav-more')?.focus({preventScroll:true}));
      this.navOpen = false;
    }
    if (!button) {
      // rysunek Ochrony: okno, drzwi, domownicy, kamery przewijają do swojej sekcji
      const spot = ev.target.closest?.('[data-jump]');
      if (spot && this.ui.page === 'security') { this.secJump(spot.dataset.jump); return; }
      const card = ev.target.closest('[data-card]');
      if (card) this.openGroup(card.dataset.card);
      return;
    }
    const {go,room,group,index,act,id,step} = button.dataset;
    if (go) this.navigate(go);
    if (act === 'calendar-details') {
      this.calendarDetailsHidden = !this.hideCalendarDetails();
      try { localStorage.setItem('aura-domu:calendar-details-hidden',String(this.calendarDetailsHidden)); } catch {}
      button.setAttribute('aria-pressed',String(this.calendarDetailsHidden));
      return;
    }
    if (act === 'settings-jump') {
      const target = this.$(`#settings-body [data-settings-section="${button.dataset.val}"]`);
      target?.focus({preventScroll:true});
      target?.scrollIntoView({block:'start'});
      return;
    }
    if (room) this.navigate('room',room);
    if (group) this.openGroup(group);
    if (index != null && this.events[index]) this.showEvent(this.events[index]);
    if (act === 'theme' || act === 'theme-mode') {
      this.themeMode = act === 'theme' ? (this.theme === 'dark' ? 'light' : 'dark') : button.dataset.mode;
      try { localStorage.setItem('aura-domu:theme',this.themeMode); } catch {}
      this.queue();
    }
    if (act === 'nav-more') { this.navOpen = !this.navOpen; this.queue(); }
    if (act === 'clock-mode') { try { localStorage.setItem('aura-domu:clock',button.dataset.mode); } catch {} this.tick?.(); this.queue(); }
    if (act === 'nav-mode') {
      try { localStorage.setItem('aura-domu:nav',button.dataset.mode); } catch {}
      this.revealedTab = null;
      this.queue();
    }
    if (act === 'screen-reset') { if (this.armTap('screen-reset')) this.resetScreen(); else this.toast(T('Stuknij ponownie, aby przywrócić domyślne ustawienia tego ekranu.')); }
    if (act === 'anim-mode') {
      try { localStorage.setItem('aura-domu:anim',button.dataset.mode); } catch {}
      this.wake();
      this.queue();
    }
    if (act === 'ha-nav') this.haNav(button.dataset.to);
    if (act === 'heat-mode') void this.heatMode(button.dataset.mode);
    if (act === 'gen-toggle') { this.showGen = !this.showGen; this.queue(); }
    if (act === 'gen-copy') void this.copyText(this.genYaml);
    if (act === 'prefs-export') { this.prefsPanel = this.prefsPanel === 'export' ? null : 'export'; if (this.prefsPanel) void this.copyText(this.prefsExport || '{}','Skopiowano kopię ustawień do schowka',()=>{}); this.queue(); }
    if (act === 'prefs-import') { this.prefsPanel = this.prefsPanel === 'import' ? null : 'import'; this.queue(); }
    if (act === 'prefs-apply') this.importPrefs(this.$('.prefs-in')?.value);
    if (act === 'prefs-undo') this.undoImport();
    if (act === 'edit-mode') { this.editMode = !this.editMode; this.queue(); }
    if (act === 'edit') this.openEditor({type:'entity',id:button.dataset.id});
    if (act === 'edit-room-sensor') this.openEditor({type:'room',room:this.ui.area,kind:button.dataset.kind});
    if (act === 'dev-filter') { this.devFilter = button.dataset.mode; this.queue(); }
    if (act === 'ring') this.openRing(button.dataset.ring,id);
    if (act === 'media-quick') this.mediaQuick(id);
    if (act === 'media-pin') this.toggleMediaPin(id);
    if (act === 'media-kind') this.openPicker('media',id);
    if (act === 'media-show') this.mediaShow(id);
    if (act === 'ring-run') this.ringRun(button.dataset.val);
    if (act === 'ring-close' && this.ring?.ready) this.closeRing();
    if (act === 'room-menu') { try { localStorage.setItem('aura-domu:roommenu',button.dataset.mode); } catch {} this.queue(); }
    if (act === 'pick') this.openPicker(button.dataset.pick,button.dataset.id);
    if (act === 'pick-set') this.choosePicked(button.dataset.val,button);
    if (act === 'pick-save') this.savePowerSelection();
    if (act === 'pick-close') this.closePicker();
    if (act === 'ed-close') this.$('.aura-dialog').close();
    if (act === 'ed-ha') { const id = button.dataset.val || this.editing?.id; this.$('.aura-dialog').close(); if (id) this.details(id); }
    if (act && act.startsWith('ed-') && this.editing) this.editorAction(act,button.dataset.val);
    if (act === 'tab-toggle') this.toggleTab(button.dataset.tab);
    if (act === 'tab-up' || act === 'tab-down') this.moveTab(act,button.dataset.val);
    if (act === 'header-mode' || act === 'screen-scale') {
      try { localStorage.setItem(act === 'header-mode' ? 'aura-domu:header' : 'aura-domu:scale',button.dataset.mode); } catch {}
      this.queue();
    }
    if (['card-up','card-down','card-toggle'].includes(act)) this.editCards(act,button.dataset.val);
    if (act === 'cal-hide-save') { const v = String(this.$('.cal-hide')?.value || '').trim().slice(0,200); this.setPrefs(q=>{ if (v) q.ui.cal_hide = v; else delete q.ui.cal_hide; }); this.toast(T('Zapisano')); }
    if (act === 'ui-flag' && ['persons_address'].includes(button.dataset.key)) this.setPrefs(q=>{ q.ui[button.dataset.key] = button.dataset.val === 'true'; });
    if (act === 'ui-move' || act === 'ui-del') this.setPrefs(q=>{
      const key = button.dataset.key, list = strList(q.ui[key]), i = list.indexOf(button.dataset.val), j = i + Number(button.dataset.dir || 0);
      if (i < 0) return;
      if (act === 'ui-del') list.splice(i,1); else if (j >= 0 && j < list.length) [list[i],list[j]] = [list[j],list[i]];
      if (list.length) q.ui[key] = list; else delete q.ui[key];
    });
    if (['sec-up','sec-down','sec-toggle'].includes(act)) this.editSec(act,button.dataset.val);
    if (act === 'page-hero-size') {
      this.setPageHeroSize(button.closest('[data-hero-size]')?.id,button.dataset.mode);
      const menu = button.closest('details');
      if (menu) {
        menu.open = false;
        menu.querySelector('summary')?.focus({preventScroll:true});
      }
    }
    if (act === 'sec-edit') { this.secEdit = !this.secEdit; this.queue(); }
    if (act === 'sec-jump') this.secJump(button.dataset.val);
    if (act === 'sport' && ['f1','football','both','none'].includes(button.dataset.mode)) this.setSport(button.dataset.mode);
    if (act === 'fb-team') this.setFootballPref('team',button.dataset.val);
    if (act === 'fb-league') { const first = this.footballTeams().find(r=>{ const m = this.fbMatch(r); return (m.league || m.leagueName) === button.dataset.val; }); if (first) this.setFootballPref('team',first.id); }
    if (act === 'fb-spoil') this.setFootballPref('spoil',button.dataset.mode === 'hide' ? true : null);
    if (act === 'fb-crest') this.setFootballPref('crest',button.dataset.mode === 'logo' ? 'logo' : null);
    if (act === 'fb-table') { this.fbTableAll = !this.fbTableAll; this.queue(); }
    if (act === 'sec-hero') { try { localStorage.setItem('aura-domu:sechero',button.dataset.mode); } catch {} this.queue(); }
    if (act === 'bat-all') { this.batAll = !this.batAll; this.queue(); }
    if (act === 'cam-live') { try { localStorage.setItem('aura-domu:camlive',button.dataset.mode); } catch {} this.queue(); }
    if (act === 'room-up' || act === 'room-down') this.moveRoom(act,button.dataset.val);
    if (act === 'clim-mode' && ['thermostat','room','all','selected'].includes(button.dataset.mode)) this.setPrefs(p=>{ const o = {...(isObj(p.rooms['@climate']) ? p.rooms['@climate'] : {})}; if (button.dataset.mode === 'thermostat') delete o.mode; else o.mode = button.dataset.mode; if (Object.keys(o).length) p.rooms['@climate'] = o; else delete p.rooms['@climate']; });
    if (act === 'clim-room' && button.dataset.val) this.setPrefs(p=>{ p.rooms['@climate'] = {...(isObj(p.rooms['@climate']) ? p.rooms['@climate'] : {}),mode:'room',room:button.dataset.val.slice(0,64)}; });
    if (act === 'clim-avg' && button.dataset.val) this.setPrefs(p=>{ const k = button.dataset.val, o = {...(isObj(p.rooms[k]) ? p.rooms[k] : {})}; if (o.avg === false) delete o.avg; else o.avg = false; if (Object.keys(o).length) p.rooms[k] = o; else delete p.rooms[k]; });
    if (act === 'clim-settings') { this.navigate('settings'); setTimeout(()=>this.shadowRoot.querySelector('#house-temp')?.scrollIntoView({block:'start',behavior:'smooth'}),400); }
    if ((act === 'room-hide' || act === 'floor-hide') && button.dataset.val) this.toggleRoomPref(button.dataset.val);
    if (act === 'group-members') this.toggleRoomPref('@options','group_members');
    if (act === 'cost-stat') this.setCostStat(button.dataset.key,button.dataset.val);
    if (act === 'price-day') { this.priceDay = Number(button.dataset.val) === 1 ? 1 : 0; this.queue(); }
    if (act === 'cost-reset') {
      if (this.lockArm !== 'cost-reset') { this.lockArm = 'cost-reset'; clearTimeout(this.lockArmTimer); this.lockArmTimer = setTimeout(()=>{ this.lockArm = null; this.queue(); },5000); this.queue(); }
      else { this.lockArm = null; clearTimeout(this.lockArmTimer); this.setCostSince(Date.now()); }
    }
    if (act === 'cost-reset-undo') this.setCostSince(null);
    if (act === 'rate-unit' && ['rate_pln','rate_gbp'].includes(button.dataset.key) && ['major','minor','auto'].includes(button.dataset.val)) {
      this.setPrefs(p=>{ p.energy[button.dataset.key] = button.dataset.val; });
    }
    if (act === 'energy-add') this.openPicker('energy',button.dataset.key);
    if (act === 'energy-del') { const key = button.dataset.key, eid = button.dataset.id; this.setPrefs(p=>{ const rest = strList(p.energy[key]).filter(x=>x !== eid); if (rest.length) p.energy[key] = rest; else delete p.energy[key]; }); }
    if (act === 'energy-flip') { const eid = button.dataset.id; this.setPrefs(p=>{ const now = strList(p.energy.invert), on = now.includes(eid); const next = on ? now.filter(x=>x !== eid) : [...now,eid].slice(-10); if (next.length) p.energy.invert = next; else delete p.energy.invert; }); }
    if (act === 'orb') this.ui.event ? this.showEvent(null) : this.showEvent(this.events[0] || {title:T('Stan domu'),text:this.snapshot.brief,kind:'status'});
    if (act === 'power' && this.snapshot.power) this.showEvent({text:T('Chwilowy pobór mocy domu'),kind:'energy',livePower:true});
    if (act === 'close-event') this.showEvent(null);
    if (act === 'details') this.details(id);
    if (act === 'toggle') void this.toggle(id);
    if (act === 'room') void this.toggleRoom(id,ev);
    if (act === 'all-off') void this.allOff();
    if (act === 'temp') this.stepTemp(id,Number(step));
    if (act === 'scene') void this.activateScene(id);
    if (act === 'press') void this.call(id,'button','press',{entity_id:id},'Urządzenie nie przyjęło polecenia.');
    if (act === 'hvac') void this.call(`${id}:set_hvac_mode`,'climate','set_hvac_mode',{entity_id:id,hvac_mode:button.dataset.val},'Termostat nie przyjął zmiany.');
    if (act === 'ac') { const data = {entity_id:id}; if (button.dataset.field) data[button.dataset.field] = button.dataset.val; void this.call(`${id}:${button.dataset.cmd}`,'climate',button.dataset.cmd,data,'Klimatyzacja nie przyjęła polecenia.'); }
    if (act === 'cover') {
      // brama, drzwi i nieznane urządzenie: otwarcie zawsze po drugim stuknięciu, także gdy przycisk powstał przed zmianą rodzaju
      const row = this.row(id), cmd = button.dataset.cmd;
      if (cmd === 'open_cover' && this.coverGuarded(row) && !this.armTap(`${id}:open`)) return;
      void this.call(`${id}:${cmd}`,'cover',cmd,{entity_id:id},'Roleta nie przyjęła polecenia.');
    }
    if (act === 'covers') {
      const bit = {open_cover:1,close_cover:2,set_cover_position:4}[button.dataset.cmd] || 0, cmd = button.dataset.cmd;
      const list = this.shadeRows().filter(r=>{ const sf = Number(r.attrs.supported_features); return available(r) && (!bit || !Number.isFinite(sf) || (sf & bit) > 0); });
      if (list.length) void this.call('covers','cover',cmd,{entity_id:list.map(r=>r.id),...(cmd === 'set_cover_position' ? {position:Number(button.dataset.val) || 50} : {})},'Rolety nie przyjęły polecenia.');
    }
    if (act === 'lock') void this.lockCmd(id,button.dataset.cmd);
    if (act === 'gate-open' && this.armTap(`${id}:open`)) void this.call(`${id}:open_cover`,'cover','open_cover',{entity_id:id},'Brama nie przyjęła polecenia.');
    if (act === 'vacuum') void this.call(`${id}:${button.dataset.cmd}`,'vacuum',button.dataset.cmd,{entity_id:id},'Odkurzacz nie przyjął polecenia.');
    if (act === 'media') void this.call(`${id}:${button.dataset.cmd}`,'media_player',button.dataset.cmd,{entity_id:id},'Odtwarzacz nie przyjął polecenia.');
    if (act === 'select') void this.call(id,'select','select_option',{entity_id:id,option:button.dataset.option},'Nie udało się zmienić trybu.');
  }

  // w trakcie animacji kafelek jest przycięty (clip-path), więc kliknięcie trafia w tło: szukamy przycisku pod kursorem
  hitDuringEnter(ev) {
    const section = ev.target.closest?.('.enter') || (ev.target.querySelector?.('.enter') ? ev.target : null);
    if (!section) return null;
    const {clientX:x,clientY:y} = ev;
    const hits = [...section.querySelectorAll('button:not([disabled])')].filter(b=>{ const r = b.getBoundingClientRect(); return r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
    return hits.sort((a,b)=>{ const A = a.getBoundingClientRect(), B = b.getBoundingClientRect(); return A.width * A.height - B.width * B.height; })[0] || null;
  }

  // uzbrojenie drugiego stuknięcia: zamek (id) albo brama (id:open); kasowane po 5 s i po zmianie zakładki
  armTap(key) {
    if (this.lockArm === key) { this.lockArm = null; clearTimeout(this.lockArmTimer); return true; }
    this.lockArm = key;
    clearTimeout(this.lockArmTimer);
    this.lockArmTimer = setTimeout(()=>{ this.lockArm = null; this.queue(); },5000);
    // animacja wejścia wstrzymuje odświeżanie: bez jej przerwania „Stuknij ponownie” pokazałoby się za późno
    this.stopSectionEnter();
    this.queue();
    return false;
  }
  async lockCmd(id,cmd) {
    const key = cmd === 'open' ? `${id}#open` : id;
    if ((cmd === 'unlock' || cmd === 'open') && this.lockArm !== key) {
      this.lockArm = key;
      clearTimeout(this.lockArmTimer);
      this.lockArmTimer = setTimeout(()=>{ this.lockArm = null; this.queue(); },5000);
      this.stopSectionEnter();
      return this.queue();
    }
    this.lockArm = null;
    clearTimeout(this.lockArmTimer);
    await this.call(`${id}:${cmd}`,'lock',cmd,{entity_id:id},'Zamek nie przyjął polecenia.');
  }

  openGroup(group) { this.navigate({lights:'rooms',climate:'climate',energy:'energy',security:'security',covers:'covers',bins:'bins',football:'football'}[group] || 'home'); }

  details(id) {
    if (this.config?.demo) {
      const row = this.row(id);
      if (!row) return;
      this.$('.demo-dialog h2').textContent = row.name;
      this.$('.demo-dialog p').textContent = `${this.stateText(row)} · ${row.id}`;
      this.$('.demo-dialog').showModal();
      return;
    }
    this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:id},bubbles:true,composed:true}));
  }

  async call(key,domain,service,data,error) {
    // tryb „Dostosuj”: żadnych poleceń do urządzeń, niezależnie od ścieżki, którą przyszło kliknięcie
    if (this.editMode && this.ui.page === 'room') return false;
    // encja tylko do podglądu (wybór w oknie urządzenia): Aura nie wysyła do niej poleceń
    if (strList(data?.entity_id).some(id=>this.readOnly(id))) { this.toast(T('To urządzenie jest w Aurze tylko do podglądu.')); return false; }
    this.pending.add(key);
    this.queue();
    try { await this._hass.callService(domain,service,data); return true; }
    catch { this.toast(T(error)); return false; }
    finally { this.pending.delete(key); this.queue(); }
  }

  async toggle(id) {
    const entity = this._hass?.states?.[id];
    const domain = id.split('.')[0];
    if (!toggleDomains.has(domain) || !['on','off'].includes(entity?.state) || this.pending.has(id)) return;
    await this.call(id,domain,entity.state === 'on' ? 'turn_off' : 'turn_on',{entity_id:id},'Home Assistant nie przyjął polecenia.');
  }

  async dim(id,pct) {
    if (!id || !Number.isFinite(pct)) return;
    await this.call(id,'light','turn_on',{entity_id:id,brightness_pct:Math.max(1,Math.min(100,Math.round(pct)))},'Nie udało się zmienić jasności.');
  }

  async toggleRoom(id,ev) {
    const room = this.getModel().rooms.find(item=>item.id === id);
    const key = `room:${id}`;
    if (!room || this.pending.has(key)) return;
    const lights = this.roomLights(room);
    if (!lights.length) return this.navigate('room',id);
    const turnOn = !lights.some(row=>row.state === 'on');
    const ids = (turnOn ? lights : lights.filter(row=>row.state === 'on')).map(row=>row.id);
    const tile = ev?.target.closest('.room');
    if (turnOn && tile) {
      const box = tile.getBoundingClientRect();
      this.igniteAt = {id,x:Math.round((ev.clientX - box.left) / (this.zoomNow || 1)),y:Math.round((ev.clientY - box.top) / (this.zoomNow || 1))};
      setTimeout(()=>{ if (this.igniteAt?.id === id) this.igniteAt = null; },4000);
    }
    await this.call(key,'homeassistant',turnOn ? 'turn_on' : 'turn_off',{entity_id:ids},`${T(turnOn ? 'Nie udało się zapalić świateł' : 'Nie udało się zgasić świateł')}: ${this.displayText(room.name)}.`);
  }

  async allOff() {
    const ids = this.getModel().rows.filter(row=>this.isLight(row) && row.state === 'on').map(row=>row.id);
    if (!ids.length || this.pending.has('all-off')) return;
    if (await this.call('all-off','homeassistant','turn_off',{entity_id:ids},'Nie udało się zgasić świateł.')) this.toast(T('Zgaszono {n}',{n:plN(ids.length,'światło','światła','świateł')}));
  }

  stepTemp(id,dir) {
    const entity = this._hass?.states?.[id];
    if (!entity || !dir || ['off','unavailable','unknown'].includes(entity.state)) return;
    const a = entity.attributes || {};
    const step = a.target_temp_step || (this.tempUnit() === '°F' ? 1 : .5);
    const current = this.targets.get(id)?.value ?? a.temperature;
    if (current == null) return;
    const value = Math.min(a.max_temp ?? 35,Math.max(a.min_temp ?? 7,Math.round((Number(current) + dir * step) / step) * step));
    this.targets.set(id,{value,at:Date.now()});
    this.queue();
    // każdy termostat ma własne odliczanie: szybkie klikanie dwóch termostatów nie gubi pierwszej nastawy
    this.tempTimers ||= new Map();
    clearTimeout(this.tempTimers.get(id));
    this.tempTimers.set(id,setTimeout(async ()=>{
      this.tempTimers.delete(id);
      // termostat mógł się wyłączyć w trakcie odliczania: sprawdź stan tuż przed wysłaniem
      if (['off','unavailable','unknown',undefined].includes(this._hass?.states?.[id]?.state)) { this.targets.delete(id); this.queue(); return; }
      if (!await this.call(`temp:${id}`,'climate','set_temperature',{entity_id:id,temperature:value},'Termostat nie przyjął temperatury.')) { this.targets.delete(id); this.queue(); }
    },650));
  }

  async activateScene(id) {
    if (this.pending.has(id)) return;
    this.lastPreset = {id,at:Date.now()};
    this.queue();
    const domain = id.split('.')[0];
    if (domain === 'scene') await this.call(id,'scene','turn_on',{entity_id:id},'Nie udało się włączyć sceny.');
    else if (domain === 'script') await this.call(id,'script','turn_on',{entity_id:id},'Urządzenie nie przyjęło polecenia.');
    else if (['button','input_button'].includes(domain)) await this.call(id,domain,'press',{entity_id:id},'Urządzenie nie przyjęło polecenia.');
    else await this.call(id,'homeassistant','toggle',{entity_id:id},'Urządzenie nie przyjęło polecenia.');
  }

  toast(message) {
    const toast = this.$('.toast');
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(()=>{toast.hidden = true;},3200);
  }

  showEvent(event) {
    if (event) this.wake();   // dzwonek, alarm, koniec prania budzą animacje
    this.ui.event = event;
    clearTimeout(this.eventTimer);
    this.queue();
    if (event) this.eventTimer = setTimeout(()=>this.showEvent(null),12000);
  }

  // naciśnięcie dzwonka. Pewne: typ `doorbell` albo zdarzenie `ring` (UniFi Protect, Ring, Nest, DoorBird, Axis, HomeKit).
  // Nazwa („doorbell”, „dzwonek”, „visitor” z Reolinka) wystarcza tylko wtedy, gdy żadna encja w HA nie ma typu `doorbell`.
  // Wykrycia kamery z dzwonkiem (osoba, pojazd, ruch, paczka, dźwięk) nigdy nie są naciśnięciem.
  isDoorbellPress(id,state,current) {
    const a = state.attributes || {}, dc = a.device_class;
    if (dc === 'doorbell' || id.startsWith('event.') && a.event_type === 'ring') return true;
    if (dc && !['occupancy','sound'].includes(dc)) return false;
    const words = new Set(fold(`${id} ${a.friendly_name || ''}`).split(/[^a-z0-9]+/));
    if (!['doorbell','dzwonek','visitor'].some(w=>words.has(w)) || DOORBELL_NOT.some(w=>words.has(w))) return false;
    if (this.bellFor !== current) { this.bellFor = current; this.bellClass = Object.values(current).some(x=>x?.attributes?.device_class === 'doorbell'); }
    return !this.bellClass;
  }

  observeEvents(previous,current) {
    const next = [];
    for (const [id,state] of Object.entries(current)) {
      const before = previous[id];
      if (!before || before === state || before.state === state.state || !available(state)) continue;
      const domain = id.split('.')[0];
      const {device_class:deviceClass,friendly_name:name = id} = state.attributes || {};
      const custom = this.config?.event_entities?.[id];
      const detected = domain === 'binary_sensor' && state.state === 'on';
      const priority = (detected && criticalClasses.has(deviceClass)) || domain === 'alarm_control_panel' && state.state === 'triggered';
      const doorbell = (domain === 'event' || detected) && this.isDoorbellPress(id,state,current);
      const matched = typeof custom?.to === 'string' && fold(state.state) === fold(custom.to);
      const laundry = domain === 'sensor' && /pralka|washer|suszarka|dryer|zmywarka|dishwasher/.test(fold(`${id} ${name}`)) && /(?:^|[_. ])(?:status|state|stan|phase|faza|job_state)(?:[_. ]|$)/.test(fold(`${id} ${name}`)) && /^(finished|complete|completed|program_finished|end|ended|zakonczono|koniec)$/.test(fold(state.state));
      if ((!available(before) && !priority && !(domain === 'event' && doorbell)) || (!priority && !doorbell && !matched && !laundry)) continue;
      const at = Date.parse(state.last_changed) || Date.now();
      const laundryTitle = T(/dryer|suszarka/.test(fold(`${id} ${name}`)) ? 'Suszenie zakończone' : /dishwasher|zmywarka/.test(fold(`${id} ${name}`)) ? 'Zmywanie zakończone' : 'Pranie zakończone');
      const title = custom?.title || (doorbell ? T('Dzwonek do drzwi') : laundry ? laundryTitle : name);
      const details = priority ? T('Czujnik wykrył zdarzenie alarmowe') : doorbell ? T('Zarejestrowano naciśnięcie dzwonka') : laundry ? T('Program dobiegł końca') : `${name} · ${stl(state.state)}`;
      const kind = priority ? 'alert' : doorbell ? 'bell' : laundry || custom?.kind === 'laundry' ? 'laundry' : custom?.kind === 'energy' ? 'energy' : 'status';
      next.push({title,text:custom?.text || details,at,priority,kind});
    }
    if (!next.length) return;
    next.sort((a,b)=>b.at-a.at);
    this.events = [...next,...this.events].slice(0,24);
    if (next.some(event=>event.priority)) this.closeRing();
    if (this.ui.page === 'home') this.showEvent(next.find(event=>event.priority) || next[0]);
  }
}

console.info('%c AURA-DOMU %c v0.19.3 ','background:#e68768;color:#fff;border-radius:3px 0 0 3px','background:#20252a;color:#fff;border-radius:0 3px 3px 0');
if (!customElements.get('aura-domu')) {
  customElements.define('aura-domu',AuraDomu);
  window.customCards = window.customCards || [];
  window.customCards.push({type:'aura-domu',name:'Aura domu',description:'Full-screen dashboard: rooms, climate, heating, weather, energy, security, bins and F1.'});
}
