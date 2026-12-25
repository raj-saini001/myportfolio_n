// Pocket Portfolio adapted for Raj Saini.
// Layout, aesthetic & micro-interactions inspired by Pocket Portfolio by Kedhareswer Naidu (MIT License).
import * as React from "react"
import type { RajPortfolioData, RajProject, SkillGroup } from "@/data/raj"
import { Arrow, ClientMark, DrawnPortrait, LogoMark, MoonIcon, PlusMinus, ProjectArt, SunIcon } from "./artwork"

type SectionId = "info" | "work" | "contact"
type LangCode = "EN" | "HI"

interface Labels {
  info: string
  work: string
  contact: string
  skills: string
  allSkills: string
  experience: string
  education: string
  achievements: string
  certifications: string
  interests: string
  objective: string
  showAll: string
  showLess: string
  copy: string
  copied: string
  copyPortfolio: string
  hello: string
  liveDemo: string
  sourceCode: string
  year: string
  role: string
  category: string
  client: string
  features: string
  packages: string
  sendTitle: string
  namePh: string
  emailPh: string
  msgPh: string
  sendBtn: string
  sentMsg: string
  resume: string
  toggleTheme: string
}

const LABELS: Record<LangCode, Labels> = {
  EN: {
    info: "Info",
    work: "Work",
    contact: "Contact",
    skills: "Skills",
    allSkills: "All",
    experience: "Experience",
    education: "Education",
    achievements: "Achievements",
    certifications: "Certifications",
    interests: "Interests",
    objective: "Career objective",
    showAll: "All projects",
    showLess: "Show less",
    copy: "Copy email",
    copied: "Copied",
    copyPortfolio: "Copy link",
    hello: "Say hello",
    liveDemo: "Live site",
    sourceCode: "GitHub",
    year: "Year",
    role: "Role",
    category: "Category",
    client: "Client",
    features: "Key features",
    packages: "Packages",
    sendTitle: "Send a message",
    namePh: "Your name",
    emailPh: "Your email",
    msgPh: "Hi Raj, let's build something together...",
    sendBtn: "Draft message",
    sentMsg: "Ready! Reach out via LinkedIn or GitHub below.",
    resume: "Resume PDF",
    toggleTheme: "Toggle color theme",
  },
  HI: {
    info: "परिचय",
    work: "प्रोजेक्ट्स",
    contact: "संपर्क",
    skills: "कौशल",
    allSkills: "सभी",
    experience: "अनुभव",
    education: "शिक्षा",
    achievements: "उपलब्धियाँ",
    certifications: "प्रमाणपत्र",
    interests: "रुचियाँ",
    objective: "करियर उद्देश्य",
    showAll: "सभी प्रोजेक्ट्स",
    showLess: "कम दिखाएँ",
    copy: "ईमेल कॉपी करें",
    copied: "कॉपी हुआ",
    copyPortfolio: "लिंक कॉपी",
    hello: "संपर्क करें",
    liveDemo: "लाइव साइट",
    sourceCode: "GitHub",
    year: "वर्ष",
    role: "भूमिका",
    category: "श्रेणी",
    client: "क्लाइंट",
    features: "मुख्य फीचर्स",
    packages: "पैकेज",
    sendTitle: "संदेश भेजें",
    namePh: "आपका नाम",
    emailPh: "आपका ईमेल",
    msgPh: "नमस्ते राज, आइए साथ काम करें...",
    sendBtn: "संदेश तैयार करें",
    sentMsg: "संदेश तैयार! नीचे LinkedIn या GitHub पर भेजें।",
    resume: "रिज़्यूमे PDF",
    toggleTheme: "थीम बदलें",
  },
}

function formatClock(date: Date, timeZone: string, hour12: boolean): string {
  const opts: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12,
  }
  let out: string
  try {
    out = new Intl.DateTimeFormat("en-GB", { ...opts, timeZone }).format(date)
  } catch {
    out = new Intl.DateTimeFormat("en-GB", opts).format(date)
  }
  return out.replace(/\s?(am|pm)$/i, (m) => " " + m.trim().toUpperCase())
}

function toggleSection(open: SectionId[], id: SectionId): SectionId[] {
  const order: SectionId[] = ["info", "work", "contact"]
  const next = open.includes(id) ? open.filter((s) => s !== id) : [...open, id]
  return order.filter((s) => next.includes(s))
}

const PPF_CSS = `
.ppf-root{--ppf-page:#e7e7e7;--ppf-card:#ffffff;--ppf-inner:#f1f1f1;--ppf-ink:#0f0f0f;--ppf-soft:#777777;--ppf-line:rgba(0,0,0,.08);--ppf-pill:#efefef;--ppf-pill-hover:#e4e4e4;
  width:100%;min-height:100svh;box-sizing:border-box;background:var(--ppf-page);color:var(--ppf-ink);container-type:inline-size;overflow-x:clip;transition:background-color .25s ease,color .25s ease;
  font-family:"Inter","Noto Sans Devanagari","Neue Haas Grotesk Text","Helvetica Neue",Helvetica,Arial,system-ui,sans-serif;-webkit-font-smoothing:antialiased;letter-spacing:-.01em;line-height:1.3}
.ppf-root[data-theme="dark"]{--ppf-page:#0c0c0c;--ppf-card:#181818;--ppf-inner:#212121;--ppf-ink:#f3f3f3;--ppf-soft:#969696;--ppf-line:rgba(255,255,255,.09);--ppf-pill:#262626;--ppf-pill-hover:#303030}
.ppf-root *,.ppf-root *::before,.ppf-root *::after{box-sizing:border-box}
.ppf-root :where(svg,img){max-width:none;display:block}
.ppf-root :where(button){font:inherit;color:inherit;letter-spacing:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit}
.ppf-root :where(a){color:inherit;text-decoration:none}
.ppf-root :focus-visible{outline:2px solid var(--ppf-accent);outline-offset:2px}
.ppf-shell{margin:0 auto;max-width:460px;padding:16px 12px 28px;display:flex;flex-direction:column;gap:8px}
.ppf-col{display:contents}
.ppf-card{background:var(--ppf-card);border-radius:22px;padding:12px;position:relative;animation:ppf-in .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i,0) * 70ms);transition:background-color .25s ease}
@keyframes ppf-in{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}

.ppf-nav{order:1;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 7px 7px 14px;border-radius:999px;position:sticky;top:8px;z-index:10;box-shadow:0 1px 0 var(--ppf-line)}
.ppf-logo{width:22px;height:22px;flex:none;transition:transform .6s cubic-bezier(.3,1.6,.5,1)}
.ppf-logo:hover,.ppf-logo:focus-visible{transform:rotate(180deg)}
.ppf-pills{display:flex;gap:5px}
.ppf-pill{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 7px 0 12px;border-radius:999px;background:var(--ppf-pill);font-size:15px;white-space:nowrap;transition:background-color .25s,color .25s,transform .2s}
.ppf-pill:hover{background:var(--ppf-pill-hover)}
.ppf-pill:active{transform:scale(.96)}
.ppf-pill[aria-expanded="true"]{background:var(--ppf-accent);color:var(--ppf-accent-ink)}
.ppf-pm{width:18px;height:18px;flex:none}
.ppf-pm-v{transform-origin:9px 9px;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.ppf-root [aria-expanded="true"] .ppf-pm-v{transform:rotate(90deg) scaleX(0)}

.ppf-fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s cubic-bezier(.2,.8,.2,1)}
.ppf-fold.is-open{grid-template-rows:1fr}
.ppf-fold>div{min-height:0;overflow:hidden}
.ppf-fold>div>*{transition:opacity .3s,transform .4s cubic-bezier(.2,.8,.2,1);opacity:0;transform:translateY(6px)}
.ppf-fold.is-open>div>*{opacity:1;transform:none;transition-delay:.06s}

.ppf-info{order:2;scroll-margin-top:64px}
.ppf-top{display:flex;gap:12px;align-items:flex-start}
.ppf-portrait{width:120px;height:120px;flex:none;border-radius:12px;overflow:hidden;background:var(--ppf-inner);position:relative}
.ppf-portrait img{width:120px;height:120px;object-fit:cover;filter:grayscale(1)}
.ppf-meta{flex:1;display:flex;justify-content:space-between;align-items:flex-start;font-size:12px;min-width:0;gap:6px}
.ppf-meta-left{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.ppf-controls{display:flex;align-items:center;gap:8px}
.ppf-langs{display:flex;gap:7px}
.ppf-lang{color:var(--ppf-soft);transition:color .2s;font-weight:500}
.ppf-lang:hover{color:var(--ppf-ink)}
.ppf-lang[aria-pressed="true"]{color:var(--ppf-ink);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.ppf-theme-btn{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:999px;background:var(--ppf-inner);color:var(--ppf-soft);transition:background-color .2s,color .2s}
.ppf-theme-btn:hover{background:var(--ppf-accent);color:var(--ppf-accent-ink)}
.ppf-id-head{display:flex;flex-direction:column;gap:2px;margin-top:6px}
.ppf-name{font-size:13px;font-weight:600;letter-spacing:-.02em;color:var(--ppf-ink)}
.ppf-role{font-size:11px;color:var(--ppf-soft)}
.ppf-clock{font-variant-numeric:tabular-nums;text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex:none}
.ppf-clock small{font-size:10px;color:var(--ppf-soft);opacity:.85;transition:opacity .25s}
.ppf-clock:hover small{opacity:1;color:var(--ppf-ink)}

.ppf-bio{font-size:16.5px;line-height:1.28;letter-spacing:-.02em;margin:32px 2px 4px;text-wrap:pretty;font-weight:450}
.ppf-bio span{display:inline-block;animation:ppf-word .5s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--w) * 14ms)}
@keyframes ppf-word{from{opacity:0;transform:translateY(6px);filter:blur(3px)}to{opacity:1;transform:none;filter:none}}

.ppf-sub{margin:20px 2px 2px;display:grid;gap:18px}
.ppf-h-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap}
.ppf-h{font-size:11px;color:var(--ppf-soft);margin:0;font-weight:500;letter-spacing:0}
.ppf-filter-bar{display:flex;gap:4px;flex-wrap:wrap}
.ppf-ftab{font-size:10px;padding:3px 7px;border-radius:999px;color:var(--ppf-soft);background:transparent;transition:background-color .2s,color .2s}
.ppf-ftab:hover{color:var(--ppf-ink);background:var(--ppf-inner)}
.ppf-ftab[aria-pressed="true"]{background:var(--ppf-ink);color:var(--ppf-card)}
.ppf-chips{display:flex;flex-wrap:wrap;gap:5px}
.ppf-chip{font-size:11.5px;padding:4px 9px;border-radius:999px;background:var(--ppf-inner);transition:background-color .2s,color .2s}
.ppf-chip:hover{background:var(--ppf-accent);color:var(--ppf-accent-ink)}

.ppf-xp{list-style:none;margin:0;padding:0;font-size:12px}
.ppf-xp li{border-top:1px solid var(--ppf-line)}
.ppf-xp-btn{width:100%;display:grid;grid-template-columns:82px 1fr auto;gap:8px;padding:8px 0;align-items:center;text-align:left;transition:opacity .2s}
.ppf-xp-btn:hover{opacity:.8}
.ppf-xp-btn span:first-child,.ppf-xp-btn span:last-child{color:var(--ppf-soft);font-size:11px}
.ppf-xp-detail{margin:0 0 10px 82px;padding:0;list-style:none;display:grid;gap:4px;font-size:11px;color:var(--ppf-soft);line-height:1.4}
.ppf-xp-detail li::before{content:"— ";color:var(--ppf-accent);font-weight:700}

.ppf-acc-list{display:grid;gap:6px}
.ppf-acc{background:var(--ppf-inner);border-radius:14px;padding:0 10px}
.ppf-acc-btn{width:100%;display:flex;align-items:center;justify-content:space-between;padding:9px 0;font-size:12px;font-weight:500}
.ppf-acc-meta{display:inline-flex;align-items:center;gap:6px;color:var(--ppf-soft);font-size:11px;font-weight:400}
.ppf-acc-body{padding-bottom:10px;display:grid;gap:8px}
.ppf-edu-row{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;padding-top:8px;border-top:1px solid var(--ppf-line);font-size:11.5px}
.ppf-edu-row strong{display:block;font-weight:600;color:var(--ppf-ink)}
.ppf-edu-row small{display:block;color:var(--ppf-soft);font-size:11px;margin-top:1px}
.ppf-edu-yr{color:var(--ppf-soft);font-size:10.5px;white-space:nowrap;font-variant-numeric:tabular-nums}
.ppf-ach-card{padding-top:8px;border-top:1px solid var(--ppf-line);font-size:11.5px;display:grid;gap:4px}
.ppf-ach-head{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.ppf-badge{font-size:10px;padding:2px 7px;border-radius:999px;background:var(--ppf-accent);color:var(--ppf-accent-ink);font-weight:600}
.ppf-ach-list{margin:2px 0 0;padding:0;list-style:none;display:grid;gap:3px;font-size:11px;color:var(--ppf-soft)}
.ppf-ach-list li::before{content:"· ";color:var(--ppf-ink);font-weight:700}
.ppf-ach-note{font-size:10.5px;color:var(--ppf-soft);font-style:italic;margin:2px 0 0}
.ppf-cert-row{display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;padding-top:7px;border-top:1px solid var(--ppf-line);font-size:11.5px}
.ppf-cert-row small{display:block;color:var(--ppf-soft);font-size:10.5px}
.ppf-objective{font-size:11.5px;line-height:1.45;color:var(--ppf-soft);margin:0;padding-top:6px;border-top:1px solid var(--ppf-line)}

.ppf-clients{order:3;padding:0;overflow:hidden;height:52px;display:flex;align-items:center;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.ppf-track{display:flex;width:max-content;animation:ppf-marquee var(--ppf-mq,26s) linear infinite}
.ppf-clients:hover .ppf-track{animation-play-state:paused}
@keyframes ppf-marquee{to{transform:translateX(-50%)}}
.ppf-client{display:inline-flex;align-items:center;gap:6px;padding:0 14px;font-size:16px;font-weight:700;letter-spacing:-.04em;white-space:nowrap;color:var(--ppf-ink);opacity:.9;transition:opacity .25s,color .25s}
.ppf-clients:hover .ppf-client{opacity:.35}
.ppf-clients .ppf-client:hover{opacity:1;color:var(--ppf-accent)}
.ppf-client svg{width:19px;height:19px;flex:none}

.ppf-work{order:4;padding:6px;scroll-margin-top:64px}
.ppf-list{display:flex;flex-direction:column;gap:6px;list-style:none;margin:0;padding:0}
.ppf-item{background:var(--ppf-inner);border-radius:16px;transition:background-color .3s}
.ppf-row{display:flex;gap:12px;width:100%;padding:10px;align-items:flex-start;border-radius:16px}
.ppf-thumb{width:96px;height:96px;flex:none;border-radius:10px;overflow:hidden;position:relative;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.ppf-thumb svg,.ppf-thumb img,.ppf-hero svg,.ppf-hero img{width:100%;height:100%;object-fit:cover}
.ppf-row:hover .ppf-thumb{transform:scale(1.04) rotate(-1.5deg)}
.ppf-row-t{flex:1;min-width:0;padding-top:3px;display:flex;flex-direction:column;gap:8px}
.ppf-title-wrap{display:flex;flex-direction:column;gap:2px}
.ppf-title{font-size:13px;font-weight:600;display:flex;justify-content:space-between;gap:8px;align-items:center}
.ppf-cat{font-size:10.5px;color:var(--ppf-soft)}
.ppf-arrow{width:14px;height:14px;flex:none;opacity:0;transform:translateX(-4px);transition:opacity .25s,transform .35s}
.ppf-row:hover .ppf-arrow,.ppf-row:focus-visible .ppf-arrow,.ppf-row[aria-expanded="true"] .ppf-arrow{opacity:1;transform:none}
.ppf-row[aria-expanded="true"] .ppf-arrow{transform:rotate(90deg)}
.ppf-desc{font-size:11.5px;line-height:1.38;color:var(--ppf-soft);margin:0}

.ppf-detail{padding:0 10px 12px}
.ppf-hero{aspect-ratio:16/10;border-radius:12px;overflow:hidden;width:100%}
.ppf-facts{display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:11px;margin:10px 2px 10px}
.ppf-facts dt{color:var(--ppf-soft)}
.ppf-facts dd{margin:2px 0 0;font-weight:500}
.ppf-feat-block{margin:10px 2px;padding-top:8px;border-top:1px solid var(--ppf-line)}
.ppf-feat-list{margin:6px 0 0;padding:0;list-style:none;display:grid;gap:4px;font-size:11.5px;color:var(--ppf-ink)}
.ppf-feat-list li::before{content:"→ ";color:var(--ppf-accent);font-weight:700}
.ppf-pkgs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}
.ppf-pkg{background:var(--ppf-card);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:2px}
.ppf-pkg small{font-size:10px;color:var(--ppf-soft)}
.ppf-pkg strong{font-size:12.5px;font-weight:700;color:var(--ppf-ink)}
.ppf-status-note{font-size:11px;color:var(--ppf-soft);background:var(--ppf-card);border-radius:10px;padding:6px 9px;margin:8px 0}
.ppf-detail-foot{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px}
.ppf-cta{display:inline-flex;align-items:center;gap:6px;font-size:12px;height:30px;padding:0 12px;border-radius:999px;background:var(--ppf-ink);color:var(--ppf-card);transition:background-color .25s,color .25s;font-weight:500}
.ppf-cta:hover{background:var(--ppf-accent);color:var(--ppf-accent-ink)}
.ppf-more{margin:6px auto 2px;display:flex;align-items:center;gap:6px;font-size:12px;padding:7px 12px;border-radius:999px;color:var(--ppf-soft);transition:color .2s,background-color .2s}
.ppf-more:hover{color:var(--ppf-ink);background:var(--ppf-inner)}

.ppf-contact{order:5;min-height:96px;display:flex;flex-direction:column;justify-content:space-between;padding:14px;scroll-margin-top:64px}
.ppf-avail{display:flex;align-items:center;gap:7px;font-size:11px;color:var(--ppf-soft)}
.ppf-dot{width:7px;height:7px;border-radius:50%;background:#2fd06f;position:relative;flex:none}
.ppf-dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:inherit;animation:ppf-ping 2s cubic-bezier(0,0,.2,1) infinite}
@keyframes ppf-ping{75%,100%{transform:scale(2.6);opacity:0}}
.ppf-id{font-size:12px;color:var(--ppf-soft);margin-top:22px;display:flex;flex-direction:column;align-items:flex-start;gap:2px}
.ppf-email{position:relative;transition:color .2s}
.ppf-email:hover{color:var(--ppf-ink)}
.ppf-toast{position:absolute;left:calc(100% + 8px);top:50%;font-size:10px;padding:2px 7px;border-radius:999px;background:var(--ppf-accent);color:var(--ppf-accent-ink);white-space:nowrap;transform:translateY(-50%) scale(.6);opacity:0;transition:opacity .2s,transform .3s cubic-bezier(.3,1.6,.5,1);pointer-events:none}
.ppf-toast.is-on{opacity:1;transform:translateY(-50%) scale(1)}
.ppf-socials{list-style:none;margin:14px 0 0;padding:0;font-size:13px}
.ppf-socials a{display:grid;grid-template-columns:1fr auto 14px;gap:10px;align-items:center;padding:9px 0;border-top:1px solid var(--ppf-line);transition:padding .3s cubic-bezier(.2,.8,.2,1)}
.ppf-socials a:hover{padding-left:6px}
.ppf-socials a span:nth-child(2){color:var(--ppf-soft);font-size:11px}
.ppf-socials svg{width:14px;height:14px;transition:transform .3s}
.ppf-socials a:hover svg{transform:translate(2px,-2px)}

.ppf-form{margin-top:14px;padding:10px;border-radius:14px;background:var(--ppf-inner);display:grid;gap:7px}
.ppf-input{width:100%;border:1px solid var(--ppf-line);border-radius:10px;background:var(--ppf-card);color:var(--ppf-ink);font:inherit;font-size:12px;padding:8px 10px;outline:none;transition:border-color .2s}
.ppf-input:focus{border-color:var(--ppf-accent)}
.ppf-textarea{min-height:68px;resize:vertical}
.ppf-form-note{font-size:11px;color:var(--ppf-ink);background:var(--ppf-card);border-radius:10px;padding:7px 10px;display:flex;align-items:center;gap:6px}
.ppf-actions{display:flex;gap:6px;margin-top:12px;flex-wrap:wrap}
.ppf-ghost{display:inline-flex;align-items:center;font-size:12px;height:30px;padding:0 12px;border-radius:999px;background:var(--ppf-pill);transition:background-color .2s}
.ppf-ghost:hover{background:var(--ppf-pill-hover)}
.ppf-copy{font-size:10px;color:var(--ppf-soft);position:absolute;right:14px;bottom:14px}

.ppf-eyes{animation:ppf-blink 5.5s infinite;transform-origin:60px 52px}
@keyframes ppf-blink{0%,94%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}
.ppf-pupils{transition:transform .25s ease-out}
.ppf-glint{transform:translateX(-40px);transition:transform 0s}
.ppf-portrait:hover .ppf-glint{transform:translateX(40px);transition:transform .8s ease}

.ppf-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

@container (max-width:420px){
  .ppf-nav{padding-left:12px}
  .ppf-pills{gap:4px}
  .ppf-pill{font-size:13.5px;height:30px;padding:0 6px 0 10px;gap:5px}
  .ppf-pm{width:16px;height:16px}
  .ppf-bio{font-size:15.5px}
  .ppf-thumb{width:84px;height:84px}
  .ppf-pkgs{grid-template-columns:1fr}
  .ppf-xp-btn{grid-template-columns:72px 1fr auto}
  .ppf-xp-detail{margin-left:0}
}

@container (min-width:880px){
  .ppf-shell{max-width:1080px;flex-direction:row;align-items:flex-start;gap:8px;padding:20px}
  .ppf-col{display:flex;flex-direction:column;gap:8px;flex:1;min-width:0}
  .ppf-col-a{flex:0 0 432px;position:sticky;top:20px}
  .ppf-nav{position:relative;top:0}
  .ppf-work .ppf-thumb{width:124px;height:124px}
  .ppf-desc{font-size:12px}
  .ppf-title{font-size:14px}
}

@media (prefers-reduced-motion:reduce){
  .ppf-root *,.ppf-root *::before,.ppf-root *::after{animation:none !important;transition-duration:0s !important;transition-delay:0s !important}
  .ppf-clients{overflow-x:auto}
}
`

function useInert(ref: React.RefObject<HTMLDivElement | null>, inert: boolean) {
  React.useEffect(() => {
    const el = ref.current as (HTMLDivElement & { inert?: boolean }) | null
    if (!el) return
    el.inert = inert
    if (inert) el.setAttribute("aria-hidden", "true")
    else el.removeAttribute("aria-hidden")
  }, [ref, inert])
}

function Fold({ open, id, children }: { open: boolean; id?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement | null>(null)
  useInert(ref, !open)
  return (
    <div className={"ppf-fold" + (open ? " is-open" : "")} id={id}>
      <div ref={ref}>{children}</div>
    </div>
  )
}

function Cover({
  project,
  accent,
  uid,
}: {
  project: RajProject
  accent: string
  uid: string
}) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.title}
        width={160}
        height={160}
        loading="lazy"
        decoding="async"
      />
    )
  }
  return <ProjectArt preset={project.art} accent={accent} uid={uid} label={project.title} />
}

export interface PocketPortfolioProps {
  data: RajPortfolioData
  accent?: string
  accentForeground?: string
  collapsedProjects?: number
}

export default function PocketPortfolio({
  data,
  accent = "#f65ee3",
  accentForeground = "#0f0f0f",
  collapsedProjects = 3,
}: PocketPortfolioProps) {
  const uid = "ppf" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const [code, setCode] = React.useState<LangCode>("EN")
  const [theme, setTheme] = React.useState<"light" | "dark">("light")
  const [open, setOpen] = React.useState<SectionId[]>(["info"])
  const [openProject, setOpenProject] = React.useState<number | null>(null)
  const [openXp, setOpenXp] = React.useState<number | null>(null)
  const [openAcc, setOpenAcc] = React.useState<"edu" | "ach" | "cert" | null>(null)
  const [skillFilter, setSkillFilter] = React.useState<"All" | SkillGroup>("All")
  const [now, setNow] = React.useState<Date | null>(null)
  const [hour12, setHour12] = React.useState(false)
  const [copied, setCopied] = React.useState(false)
  const [look, setLook] = React.useState({ x: 0, y: 0 })

  // Frontend-only enquiry form state
  const [formName, setFormName] = React.useState("")
  const [formEmail, setFormEmail] = React.useState("")
  const [formMsg, setFormMsg] = React.useState("")
  const [formDone, setFormDone] = React.useState(false)

  const infoRef = React.useRef<HTMLElement | null>(null)
  const workRef = React.useRef<HTMLElement | null>(null)
  const contactRef = React.useRef<HTMLElement | null>(null)
  const portraitRef = React.useRef<HTMLDivElement | null>(null)

  const lang = data.languages.find((l) => l.code === code) ?? data.languages[0]
  const t = LABELS[code]

  // Sync .dark class on documentElement for body background consistency
  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
  }, [theme])

  // Live IST clock
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const tick = () => {
      const d = new Date()
      setNow(d)
      timer = setTimeout(tick, 1000 - d.getMilliseconds())
    }
    tick()
    return () => clearTimeout(timer)
  }, [])

  // Pointer-tracking eyes for the drawn portrait
  React.useEffect(() => {
    if (data.portrait) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = portraitRef.current?.getBoundingClientRect()
        if (!r) return
        const dx = e.clientX - (r.left + r.width / 2)
        const dy = e.clientY - (r.top + r.height * 0.43)
        const len = Math.hypot(dx, dy) || 1
        const k = Math.min(1, len / 240)
        setLook({ x: (dx / len) * 1.4 * k, y: (dy / len) * 0.8 * k })
      })
    }
    window.addEventListener("pointermove", onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
    }
  }, [data.portrait])

  // Escape closes an expanded project
  React.useEffect(() => {
    if (openProject == null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenProject(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [openProject])

  React.useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(id)
  }, [copied])

  const refs: Record<SectionId, React.RefObject<HTMLElement | null>> = {
    info: infoRef,
    work: workRef,
    contact: contactRef,
  }

  const onPill = (id: SectionId) => {
    const opening = !open.includes(id)
    setOpen((prev) => toggleSection(prev, id))
    if (id === "work" && !opening) {
      setOpenProject((p) => (p != null && p >= collapsedProjects ? null : p))
    }
    if (opening) {
      const reduce = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches
      requestAnimationFrame(() =>
        refs[id].current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" }),
      )
    }
  }

  const copyText = (text: string, e?: React.MouseEvent) => {
    if (!navigator.clipboard) return
    if (e) e.preventDefault()
    navigator.clipboard.writeText(text).then(
      () => setCopied(true),
      () => {},
    )
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formName.trim() || !formMsg.trim()) return
    if (data.email) {
      const subject = encodeURIComponent(`Portfolio inquiry from ${formName.trim()}`)
      const body = encodeURIComponent(
        `Name: ${formName.trim()}\nEmail: ${formEmail.trim() || "Not provided"}\n\n${formMsg.trim()}`,
      )
      window.location.href = `mailto:${data.email}?subject=${subject}&body=${body}`
    }
    setFormDone(true)
  }

  const workOpen = open.includes("work")
  const shownProjects = workOpen ? data.projects : data.projects.slice(0, collapsedProjects)
  const words = lang.bio.split(/\s+/).filter(Boolean)
  const skillKeys = Object.keys(data.skills) as SkillGroup[]
  const shownSkills =
    skillFilter === "All"
      ? skillKeys.flatMap((k) => data.skills[k]).slice(0, 14)
      : data.skills[skillFilter]

  const primaryCopyLabel = data.email || data.portfolioUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
  const primaryCopyValue = data.email || data.portfolioUrl
  const socials = [
    ...(data.email ? [{ label: "Email", href: `mailto:${data.email}`, handle: data.email }] : []),
    ...(data.phone ? [{ label: "Phone", href: `tel:${data.phone.replace(/\s+/g, "")}`, handle: data.phone }] : []),
    ...data.socials,
  ]
  const marqueeLoop = [...data.marquee, ...data.marquee]

  const rootStyle = {
    "--ppf-accent": accent,
    "--ppf-accent-ink": accentForeground,
    "--ppf-mq": "28s",
  } as React.CSSProperties

  const sections: SectionId[] = ["info", "work", "contact"]

  return (
    <div className="ppf-root" data-theme={theme} style={rootStyle}>
      <style>{PPF_CSS}</style>
      <h1 className="ppf-sr">
        {data.name} — {data.title}
      </h1>

      <div className="ppf-shell">
        {/* LEFT COLUMN */}
        <div className="ppf-col ppf-col-a">
          {/* Sticky pill nav */}
          <nav className="ppf-card ppf-nav" aria-label="Sections" style={{ "--i": 0 } as React.CSSProperties}>
            <button
              type="button"
              aria-label={"Back to top — " + data.name}
              onClick={() => infoRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })}
            >
              <LogoMark />
            </button>
            <div className="ppf-pills">
              {sections.map((id) => (
                <button
                  key={id}
                  type="button"
                  className="ppf-pill"
                  aria-expanded={open.includes(id)}
                  aria-controls={uid + "-" + id}
                  onClick={() => onPill(id)}
                >
                  {t[id]}
                  <PlusMinus />
                </button>
              ))}
            </div>
          </nav>

          {/* Info card */}
          <section
            ref={infoRef}
            className="ppf-card ppf-info"
            aria-label={t.info}
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <div className="ppf-top">
              <div className="ppf-portrait" ref={portraitRef}>
                {data.portrait ? (
                  <img src={data.portrait} alt={data.name} width={120} height={120} />
                ) : (
                  <DrawnPortrait uid={uid} look={look} />
                )}
              </div>
              <div className="ppf-meta">
                <div className="ppf-meta-left">
                  <div className="ppf-controls">
                    <div className="ppf-langs" role="group" aria-label="Language">
                      {data.languages.map((l) => (
                        <button
                          key={l.code}
                          type="button"
                          className="ppf-lang"
                          aria-pressed={l.code === lang.code}
                          onClick={() => setCode(l.code)}
                        >
                          {l.code}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="ppf-theme-btn"
                      aria-label={t.toggleTheme}
                      title={t.toggleTheme}
                      onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
                    >
                      {theme === "light" ? <MoonIcon /> : <SunIcon />}
                    </button>
                  </div>
                  <div className="ppf-id-head">
                    <span className="ppf-name">{data.name}</span>
                    <span className="ppf-role">{data.title}</span>
                  </div>
                </div>
                <button
                  type="button"
                  className="ppf-clock"
                  onClick={() => setHour12((h) => !h)}
                  aria-label={
                    "Local time in " + data.location + ", switch to " + (hour12 ? "24" : "12") + "-hour"
                  }
                >
                  <time suppressHydrationWarning>
                    {now ? formatClock(now, data.timeZone, hour12) : "--:--:--"}
                  </time>
                  <small>{data.locationShort}</small>
                </button>
              </div>
            </div>

            <Fold open={open.includes("info")} id={uid + "-info"}>
              <p className="ppf-bio" lang={lang.lang} key={lang.code}>
                {words.map((w, i) => (
                  <React.Fragment key={i}>
                    <span style={{ "--w": i } as React.CSSProperties}>{w}</span>{" "}
                  </React.Fragment>
                ))}
              </p>

              <div className="ppf-sub">
                {/* Skills with subtle filter */}
                <div>
                  <div className="ppf-h-row">
                    <h2 className="ppf-h">{t.skills}</h2>
                    <div className="ppf-filter-bar" role="group" aria-label="Filter skills">
                      <button
                        type="button"
                        className="ppf-ftab"
                        aria-pressed={skillFilter === "All"}
                        onClick={() => setSkillFilter("All")}
                      >
                        {t.allSkills}
                      </button>
                      {skillKeys.map((k) => (
                        <button
                          key={k}
                          type="button"
                          className="ppf-ftab"
                          aria-pressed={skillFilter === k}
                          onClick={() => setSkillFilter(k)}
                        >
                          {k}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="ppf-chips">
                    {shownSkills.map((s) => (
                      <span key={s} className="ppf-chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <h2 className="ppf-h" style={{ marginBottom: 4 }}>
                    {t.experience}
                  </h2>
                  <ul className="ppf-xp">
                    {data.experience.map((x, idx) => {
                      const isExp = openXp === idx
                      return (
                        <li key={x.years + x.org}>
                          <button
                            type="button"
                            className="ppf-xp-btn"
                            aria-expanded={isExp}
                            onClick={() => setOpenXp(isExp ? null : idx)}
                          >
                            <span>{x.years}</span>
                            <span>{x.role}</span>
                            <span>{x.org}</span>
                          </button>
                          <Fold open={isExp}>
                            <ul className="ppf-xp-detail">
                              {x.details.map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                          </Fold>
                        </li>
                      )
                    })}
                  </ul>
                </div>

                {/* Compact expandable Education, Achievements, Certifications */}
                <div className="ppf-acc-list">
                  {/* Education */}
                  <div className="ppf-acc">
                    <button
                      type="button"
                      className="ppf-acc-btn"
                      aria-expanded={openAcc === "edu"}
                      onClick={() => setOpenAcc(openAcc === "edu" ? null : "edu")}
                    >
                      <span>{t.education}</span>
                      <span className="ppf-acc-meta">
                        <span>{data.education.length}</span>
                        <PlusMinus />
                      </span>
                    </button>
                    <Fold open={openAcc === "edu"}>
                      <div className="ppf-acc-body">
                        {data.education.map((ed) => (
                          <div key={ed.school} className="ppf-edu-row">
                            <div>
                              <strong>{ed.degree}</strong>
                              <small>{ed.school}</small>
                              <small>{ed.detail}</small>
                            </div>
                            <span className="ppf-edu-yr">{ed.years}</span>
                          </div>
                        ))}
                        <p className="ppf-objective">
                          <strong>{t.objective}: </strong>
                          {data.careerObjective[code]}
                        </p>
                      </div>
                    </Fold>
                  </div>

                  {/* Achievements */}
                  <div className="ppf-acc">
                    <button
                      type="button"
                      className="ppf-acc-btn"
                      aria-expanded={openAcc === "ach"}
                      onClick={() => setOpenAcc(openAcc === "ach" ? null : "ach")}
                    >
                      <span>{t.achievements}</span>
                      <span className="ppf-acc-meta">
                        <span>{data.achievements.length}</span>
                        <PlusMinus />
                      </span>
                    </button>
                    <Fold open={openAcc === "ach"}>
                      <div className="ppf-acc-body">
                        {data.achievements.map((a) => (
                          <div key={a.title} className="ppf-ach-card">
                            <div className="ppf-ach-head">
                              <strong>{a.title}</strong>
                              <span className="ppf-badge">{a.badge}</span>
                            </div>
                            <small style={{ color: "var(--ppf-soft)", fontSize: 10.5 }}>
                              {a.org} · {a.period}
                            </small>
                            <ul className="ppf-ach-list">
                              {a.points.map((pt) => (
                                <li key={pt}>{pt}</li>
                              ))}
                            </ul>
                            {a.note ? <p className="ppf-ach-note">{a.note}</p> : null}
                          </div>
                        ))}
                      </div>
                    </Fold>
                  </div>

                  {/* Certifications */}
                  <div className="ppf-acc">
                    <button
                      type="button"
                      className="ppf-acc-btn"
                      aria-expanded={openAcc === "cert"}
                      onClick={() => setOpenAcc(openAcc === "cert" ? null : "cert")}
                    >
                      <span>{t.certifications}</span>
                      <span className="ppf-acc-meta">
                        <span>{data.certifications.length}</span>
                        <PlusMinus />
                      </span>
                    </button>
                    <Fold open={openAcc === "cert"}>
                      <div className="ppf-acc-body">
                        {data.certifications.map((c) => (
                          <div key={c.title} className="ppf-cert-row">
                            <div>
                              <strong style={{ fontWeight: 500 }}>{c.title}</strong>
                              <small>{c.org}</small>
                            </div>
                            <span className="ppf-edu-yr">{c.year}</span>
                          </div>
                        ))}
                      </div>
                    </Fold>
                  </div>
                </div>
              </div>
            </Fold>
          </section>

          {/* Marquee strip */}
          <div className="ppf-card ppf-clients" style={{ "--i": 2 } as React.CSSProperties}>
            <ul className="ppf-sr">
              {data.marquee.map((m) => (
                <li key={m.name}>{m.name}</li>
              ))}
            </ul>
            <div className="ppf-track" aria-hidden="true">
              {marqueeLoop.map((m, i) => (
                <span key={m.name + i} className="ppf-client">
                  <ClientMark mark={m.mark} />
                  {m.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="ppf-col ppf-col-b">
          {/* Work card */}
          <section
            ref={workRef}
            className="ppf-card ppf-work"
            aria-label={t.work}
            id={uid + "-work"}
            style={{ "--i": 3 } as React.CSSProperties}
          >
            <ul className="ppf-list">
              {shownProjects.map((p, i) => {
                const isOpen = openProject === i
                return (
                  <li key={p.id} className="ppf-item">
                    <button
                      type="button"
                      className="ppf-row"
                      aria-expanded={isOpen}
                      aria-controls={uid + "-p" + i}
                      onClick={() => setOpenProject(isOpen ? null : i)}
                    >
                      <span className="ppf-thumb">
                        <Cover project={p} accent={accent} uid={uid + "t" + i} />
                      </span>
                      <span className="ppf-row-t">
                        <span className="ppf-title-wrap">
                          <span className="ppf-title">
                            <span>{p.title}</span>
                            <Arrow className="ppf-arrow" />
                          </span>
                          <span className="ppf-cat">{p.category}</span>
                        </span>
                        <span className="ppf-desc">{p.description[code]}</span>
                      </span>
                    </button>

                    <Fold open={isOpen} id={uid + "-p" + i}>
                      <div className="ppf-detail">
                        <div className="ppf-hero">
                          <Cover project={p} accent={accent} uid={uid + "h" + i} />
                        </div>

                        <dl className="ppf-facts">
                          <div>
                            <dt>{t.role}</dt>
                            <dd>{p.role}</dd>
                          </div>
                          <div>
                            <dt>{p.client ? t.client : p.year ? t.year : t.category}</dt>
                            <dd>{p.client ?? p.year ?? p.category}</dd>
                          </div>
                        </dl>

                        {p.status ? <p className="ppf-status-note">{p.status[code]}</p> : null}

                        {p.features?.length ? (
                          <div className="ppf-feat-block">
                            <h3 className="ppf-h">{t.features}</h3>
                            <ul className="ppf-feat-list">
                              {p.features.map((f) => (
                                <li key={f}>{f}</li>
                              ))}
                            </ul>
                          </div>
                        ) : null}

                        {p.packages?.length ? (
                          <div className="ppf-feat-block">
                            <h3 className="ppf-h">{t.packages}</h3>
                            <div className="ppf-pkgs">
                              {p.packages.map((pkg) => (
                                <div key={pkg.name} className="ppf-pkg">
                                  <small>{pkg.name}</small>
                                  <strong>{pkg.price}</strong>
                                </div>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        <div className="ppf-detail-foot">
                          <div className="ppf-chips">
                            {p.tags.map((tag) => (
                              <span
                                key={tag}
                                className="ppf-chip"
                                style={{ background: "var(--ppf-card)" }}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <div style={{ display: "flex", gap: 6 }}>
                            {p.repoUrl ? (
                              <a className="ppf-ghost" href={p.repoUrl} target="_blank" rel="noreferrer">
                                {t.sourceCode}
                              </a>
                            ) : null}
                            {p.liveUrl ? (
                              <a className="ppf-cta" href={p.liveUrl} target="_blank" rel="noreferrer">
                                {t.liveDemo}
                                <Arrow />
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </Fold>
                  </li>
                )
              })}
            </ul>

            {data.projects.length > collapsedProjects ? (
              <button
                type="button"
                className="ppf-more"
                aria-expanded={workOpen}
                onClick={() => onPill("work")}
              >
                {workOpen ? t.showLess : `${t.showAll} (${data.projects.length})`}
                <PlusMinus />
              </button>
            ) : null}
          </section>

          {/* Contact card */}
          <section
            ref={contactRef}
            className="ppf-card ppf-contact"
            aria-label={t.contact}
            style={{ "--i": 4 } as React.CSSProperties}
          >
            <div className="ppf-avail">
              <span className="ppf-dot" aria-hidden="true" />
              <span>{data.availability[code]}</span>
            </div>

            <Fold open={open.includes("contact")} id={uid + "-contact"}>
              <div>
                <ul className="ppf-socials">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                      >
                        <span>{s.label}</span>
                        <span>{s.handle}</span>
                        <Arrow />
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Frontend-only contact form */}
                <form className="ppf-form" onSubmit={handleFormSubmit}>
                  <span className="ppf-h">{t.sendTitle}</span>
                  <input
                    className="ppf-input"
                    type="text"
                    placeholder={t.namePh}
                    value={formName}
                    onChange={(e) => {
                      setFormName(e.target.value)
                      if (formDone) setFormDone(false)
                    }}
                    required
                  />
                  <input
                    className="ppf-input"
                    type="email"
                    placeholder={t.emailPh}
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                  />
                  <textarea
                    className="ppf-input ppf-textarea"
                    placeholder={t.msgPh}
                    value={formMsg}
                    onChange={(e) => {
                      setFormMsg(e.target.value)
                      if (formDone) setFormDone(false)
                    }}
                    required
                  />
                  {formDone ? (
                    <div className="ppf-form-note" role="status">
                      <span className="ppf-dot" aria-hidden="true" />
                      <span>{t.sentMsg}</span>
                    </div>
                  ) : null}
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <button type="submit" className="ppf-cta">
                      {t.sendBtn}
                      <Arrow />
                    </button>
                    {data.resumeUrl ? (
                      <a
                        className="ppf-ghost"
                        href={data.resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.resume}
                      </a>
                    ) : null}
                  </div>
                </form>

                <div className="ppf-actions">
                  <a className="ppf-cta" href={data.linkedInUrl} target="_blank" rel="noreferrer">
                    LinkedIn
                    <Arrow />
                  </a>
                  <a className="ppf-ghost" href={data.githubUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  <button
                    type="button"
                    className="ppf-ghost"
                    onClick={() => copyText(data.email || data.portfolioUrl)}
                  >
                    {data.email ? t.copy : t.copyPortfolio}
                  </button>
                </div>
              </div>
            </Fold>

            <div className="ppf-id">
              <span>{data.handle}</span>
              <a
                className="ppf-email"
                href={data.email ? `mailto:${data.email}` : data.portfolioUrl}
                onClick={(e) => copyText(primaryCopyValue, e)}
                title={data.email ? t.copy : t.copyPortfolio}
              >
                {primaryCopyLabel}
                <span
                  className={"ppf-toast" + (copied ? " is-on" : "")}
                  role="status"
                  aria-live="polite"
                >
                  {copied ? t.copied : ""}
                </span>
              </a>
            </div>
            <span className="ppf-copy" aria-hidden="true">
              © {now ? now.getFullYear() : "2026"}
            </span>
          </section>
        </div>
      </div>
    </div>
  )
}
