const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./account-dialog-0SUW7ntS.js","./preload-helper-Dp1pzeXC.js","./base-element-M0S_n-xP.js","./supabase-client-DKDuAVW4.js","./runtime-config-CYFrY--z.js"])))=>i.map(i=>d[i]);
var l=Object.defineProperty;var g=(t,e,o)=>e in t?l(t,e,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[e]=o;var n=(t,e,o)=>g(t,typeof e!="symbol"?e+"":e,o);import{_ as m}from"./preload-helper-Dp1pzeXC.js";import{e as a}from"./sanitize-C-6oEckY.js";const p=`
:host {
  display: block; max-width: 420px; margin: 2rem auto; box-sizing: border-box; color: #1a1a1a;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}
*, *::before, *::after { box-sizing: border-box; }
.card {
  background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 2rem; text-align: center;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, .05), 0 2px 4px -1px rgba(0, 0, 0, .03);
}
h2 { font-size: 1.35rem; font-weight: 700; margin: 0 0 .5rem; color: #0f172a; }
p { font-size: .95rem; line-height: 1.5; color: #475569; margin: 0 0 1.5rem; }
.actions { display: flex; flex-direction: column; gap: .6rem; }
button {
  width: 100%; padding: .75rem; border-radius: 6px; font: inherit; font-size: .95rem; font-weight: 600; cursor: pointer;
  transition: background-color .15s ease;
}
.primary { background: #0284c7; color: #fff; border: none; }
.primary:hover { background: #0369a1; }
.secondary { background: #fff; color: #0284c7; border: 1px solid #cbd5e1; }
.secondary:hover { background: #f1f5f9; }
`;class i extends HTMLElement{constructor(){super(...arguments);n(this,"root",this.attachShadow({mode:"open"}))}connectedCallback(){this.render()}attributeChangedCallback(){this.isConnected&&this.render()}render(){const o=this.getAttribute("heading")||"Sign in to continue",s=this.getAttribute("message")||"Sign in to your Real Good AI account, or create one. It only takes a minute.";this.root.innerHTML=`<style>${p}</style>
      <div class="card">
        <h2>${a(o)}</h2>
        <p>${a(s)}</p>
        <div class="actions">
          <button type="button" class="primary" data-mode="login">Sign in</button>
          <button type="button" class="secondary" data-mode="signup">Create an account</button>
        </div>
      </div>`,this.root.querySelectorAll("button[data-mode]").forEach(r=>r.addEventListener("click",async()=>{const{openAuthDialog:d}=await m(async()=>{const{openAuthDialog:c}=await import("./account-dialog-0SUW7ntS.js");return{openAuthDialog:c}},__vite__mapDeps([0,1,2,3,4]),import.meta.url);d(r.dataset.mode==="signup"?"signup":"login")}))}}n(i,"observedAttributes",["heading","message"]);customElements.get("rg-sign-in-prompt")||customElements.define("rg-sign-in-prompt",i);
//# sourceMappingURL=rg-sign-in-prompt-vsFzL4zs.js.map
