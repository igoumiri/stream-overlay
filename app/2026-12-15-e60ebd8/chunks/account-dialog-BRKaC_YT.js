const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./auth-utils-C8jBo-rO.js","./supabase-client-r6wCGkhh.js","./runtime-config-mAo62F1c.js"])))=>i.map(i=>d[i]);
var f=Object.defineProperty;var w=(o,i,e)=>i in o?f(o,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[i]=e;var h=(o,i,e)=>w(o,typeof i!="symbol"?i+"":i,e);import{_ as y}from"./preload-helper-Dp1pzeXC.js";import{B as v}from"./base-element-M0S_n-xP.js";import{g}from"./supabase-client-r6wCGkhh.js";import"./runtime-config-mAo62F1c.js";const k=`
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
`,m=()=>`${window.location.origin}${window.location.pathname}`,p='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',x='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16"/></svg>';class $ extends v{constructor(){super(k);h(this,"mode","login");h(this,"loading",!1);h(this,"unconfirmedEmail",null)}connectedCallback(){const e=this.getAttribute("mode");(e==="signup"||e==="new-password")&&(this.mode=e),this.render();const t=this.getAttribute("notice");t&&this.showMsg(t,"error")}setMode(e){this.mode=e,this.unconfirmedEmail=null,this.render()}render(){this.root.innerHTML=`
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
                  <button type="button" class="btn-reveal" id="btn-reveal" aria-label="Show password" aria-pressed="false">${p}</button>
                </div>
                ${this.mode==="login"?'<a class="forgot-link" id="link-forgot">Forgot password?</a>':""}
              </div>
            `:""}

          <button type="submit" class="btn-primary" id="btn-submit" ${this.loading?"disabled":""}>
            ${this.loading?"Processing...":this.mode==="login"?"Sign In":this.mode==="signup"?"Create Account":this.mode==="new-password"?"Save New Password":"Send Reset Link"}
          </button>
        </form>

        ${this.mode==="reset"?'<div style="text-align: center; margin-top: 1rem;"><a class="forgot-link" id="link-back-login">Back to Sign In</a></div>':""}
      </div>
    `,this.bindEvents()}bindEvents(){var e,t,s,d,a,u,n;(e=this.$("#tab-login"))==null||e.addEventListener("click",()=>this.setMode("login")),(t=this.$("#tab-signup"))==null||t.addEventListener("click",()=>this.setMode("signup")),(s=this.$("#link-forgot"))==null||s.addEventListener("click",()=>this.setMode("reset")),(d=this.$("#link-back-login"))==null||d.addEventListener("click",()=>this.setMode("login")),(a=this.$("#btn-reveal"))==null||a.addEventListener("click",()=>this.togglePassword()),(u=this.$("#btn-resend"))==null||u.addEventListener("click",()=>this.resendConfirmation()),(n=this.$("#auth-form"))==null||n.addEventListener("submit",r=>{r.preventDefault(),this.handleSubmit()})}async handleSubmit(){var d,a,u;const e=(((d=this.$("#email"))==null?void 0:d.value)||"").trim(),t=((a=this.$("#password"))==null?void 0:a.value)||"",s=(((u=this.$("#display-name"))==null?void 0:u.value)||"").trim();if(!(!e&&this.mode!=="new-password")){this.loading=!0,this.render();try{const n=g();if(this.mode==="login"){const{error:r,data:l}=await n.auth.signInWithPassword({email:e,password:t});if(r){if(r.code==="email_not_confirmed"||/email not confirmed/i.test(r.message)){this.showMsg("Please confirm your email first: click the link in the email we sent you.","error"),this.offerResend(e);return}throw r}this.emit("rgai-auth-changed",{user:l.user,session:l.session})}else if(this.mode==="signup"){const{error:r,data:l}=await n.auth.signUp({email:e,password:t,options:{data:{display_name:s||e.split("@")[0]},emailRedirectTo:m()}});if(r)throw r;l.session?this.emit("rgai-auth-changed",{user:l.user,session:l.session}):(this.showMsg(`Almost done! We sent an email to ${e}: click the link in it to confirm your address. It brings you back here, signed in.`,"success"),this.offerResend(e))}else if(this.mode==="new-password"){const{error:r,data:l}=await n.auth.updateUser({password:t});if(r)throw r;this.showMsg("Your new password is saved. You are signed in.","success");const{data:b}=await n.auth.getSession();setTimeout(()=>this.emit("rgai-auth-changed",{user:l.user,session:b.session}),1500)}else if(this.mode==="reset"){const{error:r}=await n.auth.resetPasswordForEmail(e,{redirectTo:m()});if(r)throw r;this.showMsg("Password reset link sent! Check your inbox.","success")}}catch(n){const r=n instanceof Error?n.message:String(n);this.showMsg(r,"error")}finally{this.loading=!1;const n=this.$("#btn-submit");n&&(n.disabled=!1)}}}togglePassword(){const e=this.$("#password"),t=this.$("#btn-reveal");if(!e||!t)return;const s=e.type==="password",{selectionStart:d,selectionEnd:a}=e;e.type=s?"text":"password",t.innerHTML=s?x:p,t.setAttribute("aria-label",s?"Hide password":"Show password"),t.setAttribute("aria-pressed",String(s)),e.focus(),e.setSelectionRange(d,a)}offerResend(e){this.unconfirmedEmail=e;const t=this.$("#resend");t&&(t.hidden=!1)}async resendConfirmation(){const e=this.unconfirmedEmail,t=this.$("#btn-resend");if(!(!e||!t)){t.disabled=!0;try{const{error:s}=await g().auth.resend({type:"signup",email:e,options:{emailRedirectTo:m()}});if(s)throw s;this.showMsg(`We sent the confirmation email to ${e} again. Check your spam folder too.`,"success")}catch(s){const d=s instanceof Error?s.message:String(s),a=/after (\d+) seconds?/i.exec(d);this.showMsg(a?`We just sent one. You can ask again ${Number(a[1])>1?`in ${a[1]} seconds`:"in a moment"}.`:d,"error")}finally{setTimeout(()=>{t.disabled=!1},6e4)}}}showMsg(e,t){const s=this.$("#msg");s&&(s.textContent=e,s.className=`auth-msg ${t}`)}}customElements.get("rgai-auth")||customElements.define("rgai-auth",$);const E=`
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
`;let c=null;function S(){if(!document.getElementById("rg-auth-dialog-css")){const i=document.createElement("style");i.id="rg-auth-dialog-css",i.textContent=E,document.head.appendChild(i)}const o=document.createElement("dialog");return o.className="rg-auth-dialog",o.setAttribute("aria-label","Sign in or create an account"),o.innerHTML='<div class="rg-auth-wrap"><button type="button" class="rg-auth-close" aria-label="Close">×</button></div>',o.querySelector(".rg-auth-close").addEventListener("click",()=>o.close()),o.addEventListener("click",i=>{i.target===o&&o.close()}),o.addEventListener("rgai-auth-changed",()=>o.close()),document.body.appendChild(o),o}function P(o="login",i){var t;(!c||!c.isConnected)&&(c=S());const e=document.createElement("rgai-auth");e.setAttribute("mode",o),i&&e.setAttribute("notice",i),e.style.cssText="margin:0;max-width:none",(t=c.querySelector("rgai-auth"))==null||t.remove(),c.querySelector(".rg-auth-wrap").appendChild(e),c.open||c.showModal()}async function R(){const{signOutAndClearSession:o}=await y(async()=>{const{signOutAndClearSession:i}=await import("./auth-utils-C8jBo-rO.js");return{signOutAndClearSession:i}},__vite__mapDeps([0,1,2]),import.meta.url);await o()}export{P as openAuthDialog,R as signOut};
//# sourceMappingURL=account-dialog-BRKaC_YT.js.map
