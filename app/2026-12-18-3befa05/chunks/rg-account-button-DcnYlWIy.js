const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./account-dialog-0SUW7ntS.js","./preload-helper-Dp1pzeXC.js","./base-element-M0S_n-xP.js","./supabase-client-DKDuAVW4.js","./runtime-config-CYFrY--z.js"])))=>i.map(i=>d[i]);
var h=Object.defineProperty;var g=(n,t,e)=>t in n?h(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var i=(n,t,e)=>g(n,typeof t!="symbol"?t+"":t,e);import{_ as l}from"./preload-helper-Dp1pzeXC.js";import{e as a}from"./sanitize-C-6oEckY.js";import{s as p,A as d,p as m,i as f}from"./session-peek-C_Fawbl-.js";import"./runtime-config-CYFrY--z.js";const u=`
:host { display: inline-flex; position: relative; color: inherit; font-family: inherit; line-height: 1; }
*, *::before, *::after { box-sizing: border-box; }
/* Works on any page colour: a light pastel disc inside a black ring, with a black icon (signed out) or black
   initials (signed in). Each page of the site has its own colours, so nothing here follows the theme.
   The disc is four flat diagonal bands (light apricot, yellow, green, cyan). A 135° gradient runs corner to corner of
   the square box, but the circle only covers its middle 70.7% (14.64%–85.36%), so the stops are spread over
   that part: every band shows at the same width inside the circle. */
.trigger {
  --rg-account-bands: linear-gradient(135deg, #ffe8b3 0 32.32%, #fdffb6 32.32% 50%, #caffbf 50% 67.68%, #9bf6ff 67.68% 100%);
  width: var(--rg-account-size, 34px); height: var(--rg-account-size, 34px); border-radius: 999px; padding: 0; margin: 0;
  display: inline-flex; align-items: center; justify-content: center; cursor: pointer;
  border: none; background: #fff var(--rg-account-bands); color: #000; font: inherit; box-shadow: 0 0 0 1.5px #000, 0 0 0 3px rgba(255, 255, 255, .55);
  transition: background-color .15s ease, transform .1s ease;
}
.trigger:hover { background-image: linear-gradient(rgba(0, 0, 0, .08), rgba(0, 0, 0, .08)), var(--rg-account-bands); }
.trigger:active { transform: scale(.96); }
.trigger:focus-visible { outline: 2px solid #000; outline-offset: 4px; }
.trigger { overflow: hidden; }
.trigger svg.avatar { width: 100%; height: 100%; }
.trigger span { font-weight: 700; font-size: calc(var(--rg-account-size, 34px) * .4); letter-spacing: .02em; }
.menu {
  position: absolute; top: calc(100% + 10px); right: 0; z-index: 1000; min-width: 220px; max-width: 280px;
  background: #fff; color: #0f172a; border-radius: 12px; padding: .4rem;
  box-shadow: 0 12px 32px rgba(15, 23, 42, .22), 0 2px 6px rgba(15, 23, 42, .12);
  font: 15px/1.35 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; text-align: left;
}
.menu[hidden] { display: none; }
.who { padding: .55rem .7rem .65rem; border-bottom: 1px solid #e2e8f0; margin-bottom: .3rem; }
.who b { display: block; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.who small { display: block; color: #64748b; font-size: 13px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.item {
  display: block; width: 100%; padding: .55rem .7rem; border: none; border-radius: 8px; background: none;
  color: inherit; font: inherit; text-align: left; text-decoration: none; cursor: pointer;
}
.item:hover, .item:focus-visible { background: #f1f5f9; outline: none; }
`,b='<svg class="avatar" viewBox="0 0 34 34" fill="currentColor" aria-hidden="true"><circle cx="17" cy="13" r="6"/><path d="M4 34c0-7.5 5.8-12.5 13-12.5S30 26.5 30 34z"/></svg>';class v extends HTMLElement{constructor(){super();i(this,"root");i(this,"user",null);i(this,"menuOpen",!1);i(this,"refresh",()=>this.update());i(this,"onStorage",e=>{(e.key===null||e.key===p())&&this.update()});i(this,"onOutside",e=>{this.menuOpen&&!e.composedPath().includes(this)&&this.setMenu(!1)});i(this,"onKey",e=>{var o;e.key==="Escape"&&this.menuOpen&&(this.setMenu(!1),(o=this.root.querySelector(".trigger"))==null||o.focus())});this.root=this.attachShadow({mode:"open"})}connectedCallback(){window.addEventListener(d,this.refresh),window.addEventListener("storage",this.onStorage),document.addEventListener("click",this.onOutside,!0),document.addEventListener("keydown",this.onKey),this.update()}disconnectedCallback(){window.removeEventListener(d,this.refresh),window.removeEventListener("storage",this.onStorage),document.removeEventListener("click",this.onOutside,!0),document.removeEventListener("keydown",this.onKey)}update(){this.user=m(),this.menuOpen=!1,this.render()}setMenu(e){var s;this.menuOpen=e;const o=this.root.querySelector(".menu"),r=this.root.querySelector(".trigger");o&&(o.hidden=!e),r==null||r.setAttribute("aria-expanded",String(e)),e&&((s=this.root.querySelector(".item"))==null||s.focus())}render(){var r;const e=this.user,o=this.getAttribute("account-href")||"/my-account";this.root.innerHTML=e?`<style>${u}</style>
         <button type="button" class="trigger" aria-haspopup="menu" aria-expanded="false" aria-label="Account menu for ${a(e.name)}" title="${a(e.name)}"><span>${a(f(e.name))}</span></button>
         <div class="menu" role="menu" hidden>
           <div class="who"><b>${a(e.name)}</b>${e.email?`<small>${a(e.email)}</small>`:""}</div>
           <a class="item" role="menuitem" href="${a(o)}">Account settings</a>
           <button type="button" class="item" role="menuitem" data-action="sign-out">Sign out</button>
         </div>`:`<style>${u}</style>
         <button type="button" class="trigger" aria-haspopup="dialog" aria-label="Sign in or create an account" title="Sign in">${b}</button>`,this.root.querySelector(".trigger").addEventListener("click",async()=>{if(this.user)this.setMenu(!this.menuOpen);else{const{openAuthDialog:s}=await l(async()=>{const{openAuthDialog:c}=await import("./account-dialog-0SUW7ntS.js");return{openAuthDialog:c}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);s()}}),(r=this.root.querySelector('[data-action="sign-out"]'))==null||r.addEventListener("click",async()=>{this.setMenu(!1);const{signOut:s}=await l(async()=>{const{signOut:c}=await import("./account-dialog-0SUW7ntS.js");return{signOut:c}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);await s()})}}customElements.get("rg-account-button")||customElements.define("rg-account-button",v);export{v as RgAccountButton};
//# sourceMappingURL=rg-account-button-DcnYlWIy.js.map
