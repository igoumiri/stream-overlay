const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./auth-utils-CxzWdnK8.js","./supabase-client-DKDuAVW4.js","./runtime-config-CYFrY--z.js"])))=>i.map(i=>d[i]);
var x=Object.defineProperty;var $=(i,o,e)=>o in i?x(i,o,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[o]=e;var u=(i,o,e)=>$(i,typeof o!="symbol"?o+"":o,e);import{_ as E}from"./preload-helper-Dp1pzeXC.js";import{B as C}from"./base-element-M0S_n-xP.js";import{g as f}from"./supabase-client-DKDuAVW4.js";import{f as v}from"./runtime-config-CYFrY--z.js";const S="https://js.hcaptcha.com/1/api.js?render=explicit&recaptchacompat=off&onload=__rgaiHcaptchaLoaded";let m=null;function w(){return window.hcaptcha?Promise.resolve(window.hcaptcha):m||(m=new Promise((i,o)=>{const e=setTimeout(()=>t(),2e4),t=()=>{clearTimeout(e),m=null,o(new b("script-error"))};window.__rgaiHcaptchaLoaded=()=>{clearTimeout(e),window.hcaptcha?i(window.hcaptcha):t()};const s=document.createElement("script");s.src=S,s.async=!0,s.onerror=t,document.head.appendChild(s)}),m)}class b extends Error{constructor(o){super(o==="challenge-closed"||o==="challenge-expired"?"Please finish the quick anti-spam check to continue.":o==="script-error"?"The anti-spam check (hCaptcha) could not load. Check your connection, or allow hcaptcha.com if you use a blocker, then try again.":"The anti-spam check did not work. Please try again."),this.code=o,this.name="CaptchaError"}}const k=()=>v()!=="";class T{constructor(o,e,t=()=>{}){u(this,"id",null);this.widgetBox=o,this.challengeBox=e,this.onChallenge=t}preload(){k()&&w().catch(()=>{})}async token(){const o=v();if(!o)return;const e=await w();this.id===null&&(this.id=e.render(this.widgetBox,{sitekey:o,size:"invisible",...this.challengeBox?{"challenge-container":this.challengeBox}:{},"open-callback":()=>this.onChallenge(!0),"close-callback":()=>this.onChallenge(!1)}));try{const{response:t}=await e.execute(this.id,{async:!0});return t}catch(t){throw new b(typeof t=="string"?t:"unknown")}finally{this.onChallenge(!1),e.reset(this.id)}}destroy(){var o;this.id!==null&&((o=window.hcaptcha)==null||o.remove(this.id)),this.id=null}}const P=`
:host {
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #1a1a1a;
  max-width: 420px;
  margin: 2rem auto;
  box-sizing: border-box;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.auth-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03);
}

.auth-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
  text-align: center;
  color: #0f172a;
}

.auth-subtitle {
  font-size: 0.875rem;
  color: #64748b;
  margin: 0 0 1.5rem 0;
  text-align: center;
}

.auth-tabs {
  display: flex;
  border-bottom: 2px solid #e2e8f0;
  margin-bottom: 1.5rem;
}

.auth-tab {
  flex: 1;
  padding: 0.5rem 0;
  background: none;
  border: none;
  font-size: 0.95rem;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all 0.15s ease;
}

.auth-tab.active {
  color: #0284c7;
  border-bottom-color: #0284c7;
}

.form-group {
  margin-bottom: 1.25rem;
}

label {
  display: block;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 0.35rem;
  color: #334155;
}

input[type="text"],
input[type="email"],
input[type="password"] {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

/* The password field has a show/hide button inside it, on the right. */
.password-wrap {
  position: relative;
}

.password-wrap input {
  padding-right: 2.75rem;
}

/* Edge draws its own reveal button: ours replaces it. */
.password-wrap input::-ms-reveal {
  display: none;
}

.btn-reveal {
  position: absolute;
  top: 50%;
  right: 0.35rem;
  transform: translateY(-50%);
  width: 2.1rem;
  height: 2.1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: none;
  color: #64748b;
  cursor: pointer;
}

.btn-reveal:hover {
  color: #0f172a;
  background: #f1f5f9;
}

.btn-reveal:focus-visible {
  outline: 2px solid #0284c7;
  outline-offset: 1px;
}

.btn-reveal svg {
  width: 1.2rem;
  height: 1.2rem;
}

input:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
}

.btn-primary {
  width: 100%;
  padding: 0.75rem;
  background-color: #0284c7;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;
  margin-top: 0.5rem;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0369a1;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.auth-msg {
  padding: 0.75rem;
  border-radius: 6px;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  display: none;
}

.auth-msg.error {
  display: block;
  background-color: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.auth-msg.success {
  display: block;
  background-color: #f0fdf4;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.forgot-link {
  display: inline-block;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #0284c7;
  text-decoration: none;
  cursor: pointer;
}
.forgot-link:hover {
  text-decoration: underline;
}
.resend { margin: -0.5rem 0 1rem; font-size: 0.875rem; text-align: center; }
.resend[hidden] { display: none; }
.link-btn { background: none; border: none; padding: 0; font: inherit; color: #0284c7; cursor: pointer; text-decoration: underline; }
.link-btn:disabled { color: #94a3b8; cursor: default; }
.captcha-note { margin: 1rem 0 0; font-size: 0.72rem; line-height: 1.4; color: #94a3b8; text-align: center; }
.captcha-note a { color: inherit; }
/* hCaptcha's picture challenge, when one is needed. Inside the modal sign-in dialog it has to live in the dialog (the
   rest of the page is inert), so it opens here as an overlay; closed, it is a 0×0 box (the iframe stays loaded). */
.hc-layer { position: fixed; top: 0; left: 0; width: 0; height: 0; overflow: hidden; }
.hc-layer.open {
  width: 100vw; height: 100vh; overflow: auto; z-index: 10;
  display: flex; align-items: center; justify-content: center; background: rgba(15, 23, 42, 0.45);
}
.hc-layer iframe { max-width: calc(100vw - 1rem); border-radius: 8px; }
`,g=()=>`${window.location.origin}${window.location.pathname}`,y='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',M='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></svg>';class L extends C{constructor(){super(P);u(this,"mode","login");u(this,"loading",!1);u(this,"unconfirmedEmail",null);u(this,"captcha",null)}connectedCallback(){const e=this.getAttribute("mode");if((e==="signup"||e==="new-password")&&(this.mode=e),this.$("#view")||this.setHtml('<div id="view"></div><div class="hc-layer" id="hc-layer"><div id="hc-challenge"></div></div><div id="hc-widget"></div>'),k()&&!this.captcha){const s=this.$("#hc-layer");this.captcha=new T(this.$("#hc-widget"),this.closest("dialog")?this.$("#hc-challenge"):void 0,a=>s.classList.toggle("open",a)),this.captcha.preload()}this.render();const t=this.getAttribute("notice");t&&this.showMsg(t,"error")}disconnectedCallback(){var e;(e=this.captcha)==null||e.destroy(),this.captcha=null}captchaToken(){return this.captcha?this.captcha.token():Promise.resolve(void 0)}setMode(e){this.mode=e,this.unconfirmedEmail=null,this.render()}render(){this.$("#view").innerHTML=`
      <div class="auth-card">
        <h2 class="auth-title">${this.mode==="login"?"Sign In":this.mode==="signup"?"Create Account":this.mode==="new-password"?"Choose a New Password":"Reset Password"}</h2>
        <p class="auth-subtitle">${this.mode==="new-password"?"You are signed in. Choose the password you will use from now on.":"One Real Good AI account for the whole site"}</p>

        <div class="auth-tabs" style="${this.mode==="reset"||this.mode==="new-password"?"display: none;":""}">
          <button type="button" class="auth-tab ${this.mode==="login"?"active":""}" id="tab-login">Sign In</button>
          <button type="button" class="auth-tab ${this.mode==="signup"?"active":""}" id="tab-signup">Sign Up</button>
        </div>

        <div id="msg" class="auth-msg"></div>
        <p class="resend" id="resend" hidden><button type="button" class="link-btn" id="btn-resend">Send the confirmation email again</button></p>

        <form id="auth-form">
          ${this.mode==="signup"?`
              <div class="form-group">
                <label for="display-name">Display Name</label>
                <input type="text" id="display-name" required placeholder="How you want to be known" />
              </div>
            `:""}
          ${this.mode!=="new-password"?`
          <div class="form-group">
            <label for="email">Email Address</label>
            <input type="email" id="email" required placeholder="you@example.com" />
          </div>`:""}

          ${this.mode!=="reset"?`
              <div class="form-group">
                <label for="password">${this.mode==="new-password"?"New Password":"Password"}</label>
                <div class="password-wrap">
                  <input type="password" id="password" required minlength="6" placeholder="••••••••" autocomplete="${this.mode==="login"?"current-password":"new-password"}" />
                  <button type="button" class="btn-reveal" id="btn-reveal" aria-label="Show password" aria-pressed="false">${y}</button>
                </div>
                ${this.mode==="login"?'<a class="forgot-link" id="link-forgot">Forgot password?</a>':""}
              </div>
            `:""}

          <button type="submit" class="btn-primary" id="btn-submit" ${this.loading?"disabled":""}>
            ${this.loading?"Processing...":this.mode==="login"?"Sign In":this.mode==="signup"?"Create Account":this.mode==="new-password"?"Save New Password":"Send Reset Link"}
          </button>
        </form>

        ${this.mode==="reset"?'<div style="text-align: center; margin-top: 1rem;"><a class="forgot-link" id="link-back-login">Back to Sign In</a></div>':""}
        ${this.captcha&&this.mode!=="new-password"?'<p class="captcha-note">Protected by <a href="https://www.hcaptcha.com" target="_blank" rel="noopener">hCaptcha</a>: its <a href="https://www.hcaptcha.com/privacy" target="_blank" rel="noopener">Privacy Policy</a> and <a href="https://www.hcaptcha.com/terms" target="_blank" rel="noopener">Terms of Service</a> apply.</p>':""}
      </div>
    `,this.bindEvents()}bindEvents(){var e,t,s,a,n,c,r;(e=this.$("#tab-login"))==null||e.addEventListener("click",()=>this.setMode("login")),(t=this.$("#tab-signup"))==null||t.addEventListener("click",()=>this.setMode("signup")),(s=this.$("#link-forgot"))==null||s.addEventListener("click",()=>this.setMode("reset")),(a=this.$("#link-back-login"))==null||a.addEventListener("click",()=>this.setMode("login")),(n=this.$("#btn-reveal"))==null||n.addEventListener("click",()=>this.togglePassword()),(c=this.$("#btn-resend"))==null||c.addEventListener("click",()=>this.resendConfirmation()),(r=this.$("#auth-form"))==null||r.addEventListener("submit",d=>{d.preventDefault(),this.handleSubmit()})}async handleSubmit(){var a,n,c;const e=(((a=this.$("#email"))==null?void 0:a.value)||"").trim(),t=((n=this.$("#password"))==null?void 0:n.value)||"",s=(((c=this.$("#display-name"))==null?void 0:c.value)||"").trim();if(!(!e&&this.mode!=="new-password")){this.setLoading(!0);try{const r=f();if(this.mode==="login"){const d=await this.captchaToken(),{error:l,data:h}=await r.auth.signInWithPassword({email:e,password:t,options:{captchaToken:d}});if(l){if(l.code==="email_not_confirmed"||/email not confirmed/i.test(l.message)){this.showMsg("Please confirm your email first: click the link in the email we sent you.","error"),this.offerResend(e);return}throw l}this.emit("rgai-auth-changed",{user:h.user,session:h.session})}else if(this.mode==="signup"){const d=await this.captchaToken(),{error:l,data:h}=await r.auth.signUp({email:e,password:t,options:{captchaToken:d,data:{display_name:s||e.split("@")[0]},emailRedirectTo:g()}});if(l)throw l;h.session?this.emit("rgai-auth-changed",{user:h.user,session:h.session}):(this.showMsg(`Almost done! We sent an email to ${e}: click the link in it to confirm your address. It brings you back here, signed in.`,"success"),this.offerResend(e))}else if(this.mode==="new-password"){const{error:d,data:l}=await r.auth.updateUser({password:t});if(d)throw d;this.showMsg("Your new password is saved. You are signed in.","success");const{data:h}=await r.auth.getSession();setTimeout(()=>this.emit("rgai-auth-changed",{user:l.user,session:h.session}),1500)}else if(this.mode==="reset"){const d=await this.captchaToken(),{error:l}=await r.auth.resetPasswordForEmail(e,{captchaToken:d,redirectTo:g()});if(l)throw l;this.showMsg("Password reset link sent! Check your inbox.","success")}}catch(r){const d=r instanceof Error?r.message:String(r);this.showMsg(d,"error")}finally{this.setLoading(!1)}}}setLoading(e){this.loading=e;const t=this.$("#btn-submit");t&&(t.disabled=e,e?(t.dataset.label=t.textContent??"",t.textContent="Processing..."):t.dataset.label!==void 0&&(t.textContent=t.dataset.label))}togglePassword(){const e=this.$("#password"),t=this.$("#btn-reveal");if(!e||!t)return;const s=e.type==="password",{selectionStart:a,selectionEnd:n}=e;e.type=s?"text":"password",t.innerHTML=s?M:y,t.setAttribute("aria-label",s?"Hide password":"Show password"),t.setAttribute("aria-pressed",String(s)),e.focus(),e.setSelectionRange(a,n)}offerResend(e){this.unconfirmedEmail=e;const t=this.$("#resend");t&&(t.hidden=!1)}async resendConfirmation(){const e=this.unconfirmedEmail,t=this.$("#btn-resend");if(!e||!t)return;t.disabled=!0;let s=!0;try{const a=await this.captchaToken(),{error:n}=await f().auth.resend({type:"signup",email:e,options:{emailRedirectTo:g(),captchaToken:a}});if(n)throw n;this.showMsg(`We sent the confirmation email to ${e} again. Check your spam folder too.`,"success")}catch(a){const n=a instanceof Error?a.message:String(a);a instanceof b&&(s=!1);const c=/after (\d+) seconds?/i.exec(n);this.showMsg(c?`We just sent one. You can ask again ${Number(c[1])>1?`in ${c[1]} seconds`:"in a moment"}.`:n,"error")}finally{s?setTimeout(()=>{t.disabled=!1},6e4):t.disabled=!1}}showMsg(e,t){const s=this.$("#msg");s&&(s.textContent=e,s.className=`auth-msg ${t}`)}}customElements.get("rgai-auth")||customElements.define("rgai-auth",L);const A=`
dialog.rg-auth-dialog {
  border: none; padding: 0; background: transparent; max-width: min(440px, calc(100vw - 2rem)); width: 100%;
  overflow: visible;
}
dialog.rg-auth-dialog::backdrop { background: rgba(15, 23, 42, 0.55); }
dialog.rg-auth-dialog .rg-auth-close {
  position: absolute; top: 0.6rem; right: 0.6rem; z-index: 1; width: 2rem; height: 2rem; border-radius: 999px;
  border: none; background: transparent; color: #64748b; font: 1.4rem/1 system-ui, sans-serif; cursor: pointer;
}
dialog.rg-auth-dialog .rg-auth-close:hover { background: #f1f5f9; color: #0f172a; }
dialog.rg-auth-dialog .rg-auth-wrap { position: relative; }
`;let p=null;function _(){if(!document.getElementById("rg-auth-dialog-css")){const o=document.createElement("style");o.id="rg-auth-dialog-css",o.textContent=A,document.head.appendChild(o)}const i=document.createElement("dialog");return i.className="rg-auth-dialog",i.setAttribute("aria-label","Sign in or create an account"),i.innerHTML='<div class="rg-auth-wrap"><button type="button" class="rg-auth-close" aria-label="Close">×</button></div>',i.querySelector(".rg-auth-close").addEventListener("click",()=>i.close()),i.addEventListener("click",o=>{o.target===i&&i.close()}),i.addEventListener("rgai-auth-changed",()=>i.close()),document.body.appendChild(i),i}function N(i="login",o){var t;(!p||!p.isConnected)&&(p=_());const e=document.createElement("rgai-auth");e.setAttribute("mode",i),o&&e.setAttribute("notice",o),e.style.cssText="margin:0;max-width:none",(t=p.querySelector("rgai-auth"))==null||t.remove(),p.querySelector(".rg-auth-wrap").appendChild(e),p.open||p.showModal()}async function j(){const{signOutAndClearSession:i}=await E(async()=>{const{signOutAndClearSession:o}=await import("./auth-utils-CxzWdnK8.js");return{signOutAndClearSession:o}},__vite__mapDeps([0,1,2]),import.meta.url);await i()}export{N as openAuthDialog,j as signOut};
//# sourceMappingURL=account-dialog-0SUW7ntS.js.map
