const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./auth-utils-CxzWdnK8.js","./supabase-client-DKDuAVW4.js","./runtime-config-CYFrY--z.js"])))=>i.map(i=>d[i]);
var A=Object.defineProperty;var T=(t,n,e)=>n in t?A(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e;var c=(t,n,e)=>T(t,typeof n!="symbol"?n+"":n,e);import{_ as x}from"./preload-helper-Dp1pzeXC.js";import{B as P}from"./base-element-M0S_n-xP.js";import{r as G,c as q}from"./runtime-config-CYFrY--z.js";import{e as L}from"./format-BnO-nmXC.js";import{A as E,p as u,s as z}from"./session-peek-C_Fawbl-.js";import"./rg-sign-in-prompt-vsFzL4zs.js";import"./sanitize-C-6oEckY.js";const H=1*1024*1024,S=["image/jpeg","image/png","image/webp"],O=10;function N(t){return t.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}function _(t){return t?S.includes(t.type)?t.size>H?"Image must be under 1MB.":null:"Image must be JPEG, PNG, or WebP.":"An image is required."}function M(t,n=Date.now()){if(!t)return null;const e=new Date(t);return isNaN(e.getTime())?"Invalid end date.":e.getTime()<=n?"Campaign end date must be in the future.":null}function W(t=Date.now()){return new Date(t+3600*1e3).toISOString().slice(0,16)}function $(t){const n=t.trim();if(!n)return null;try{if(new URL(n).protocol!=="https:")return"Webhook URL should use https:// for security."}catch{return"Invalid webhook URL."}return null}function B(t){const n=[];for(const e of t){const a=e.label.trim(),l=e.url.trim();a&&l&&n.push({label:a,url:l})}return n}const Y=`
:host { display: block; }
#campaign-form-root { max-width: 560px; margin: 0 auto; }
.cf-field { margin-bottom: 1.25em; display: flex; flex-direction: column; gap: 0.35em; }
.cf-field label, .cf-field legend { font-weight: 600; }
.cf-field input, .cf-field textarea { padding: 0.6em; border: 1px solid #ccc; border-radius: 4px; font: inherit; }
.cf-slug-row { display: flex; align-items: center; gap: 0.4em; }
.cf-slug-prefix { color: #666; white-space: nowrap; font-size: 0.9em; }
.cf-optional { font-weight: 400; color: #888; font-size: 0.85em; }
fieldset.cf-field { border: 1px solid #ddd; border-radius: 6px; padding: 1em; }
fieldset.cf-field input { margin-bottom: 0.5em; }
.cf-honeypot { position: absolute; left: -9999px; top: -9999px; }
.cf-error { color: #b00020; font-size: 0.9em; }
.cf-contact { color: #555; font-size: 0.9em; margin: 0 0 1.25em; }
#cf-other-links .cf-other-link-row { display: flex; gap: 0.5em; margin-bottom: 0.5em; }
#cf-submit { padding: 0.75em 1.5em; font-weight: 600; cursor: pointer; font-family: inherit; }
#cf-submit:disabled { opacity: 0.6; cursor: not-allowed; }
/* Not in production (it overflowed a phone, making the page 512px wide at a 390px viewport): on a
   narrow screen the URL prefix gets its own line and the field takes the full width below it.
   Wider than 480px nothing changes. */
@media (max-width: 480px) {
  .cf-slug-row { flex-wrap: wrap; }
  .cf-slug-prefix { white-space: normal; overflow-wrap: anywhere; }
  .cf-slug-row input { flex: 1 1 100%; min-width: 0; }
}
`;function j(){try{return new URL(q.siteUrl).host.replace(/^www\./,"")}catch{return""}}class J extends P{constructor(){super(Y);c(this,"otherLinkCount",0);c(this,"showing",null);c(this,"onStorage",e=>{(e.key===null||e.key===z())&&this.update()});c(this,"update",()=>{const e=u()?"form":"sign-in";if(e!==this.showing)if(this.showing=e,e==="form")this.render();else{this.setHtml("<rg-sign-in-prompt></rg-sign-in-prompt>");const a=this.$("rg-sign-in-prompt");a.setAttribute("heading","Sign in to start a campaign"),a.setAttribute("message","You need a Real Good AI account to start a campaign. Sign in, or create one: it only takes a minute.")}})}connectedCallback(){window.addEventListener(E,this.update),window.addEventListener("storage",this.onStorage),this.update(),u()&&x(()=>import("./auth-utils-CxzWdnK8.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>e.validateAndGetSession())}disconnectedCallback(){window.removeEventListener(E,this.update),window.removeEventListener("storage",this.onStorage)}render(){var e;this.otherLinkCount=0,this.setHtml(`
    <div id="campaign-form-root">
      <form id="campaign-form" novalidate>
        <div class="cf-field">
          <label for="cf-name">Campaign name</label>
          <input id="cf-name" name="name" type="text" maxlength="100" required />
        </div>
        <div class="cf-field">
          <label for="cf-organizer-name">Your name (shown publicly on the page)</label>
          <input id="cf-organizer-name" name="organizer_name" type="text" maxlength="100" required />
        </div>
        <div class="cf-field">
          <label for="cf-slug">Campaign URL</label>
          <div class="cf-slug-row">
            <span class="cf-slug-prefix">${L(j())}/fundraising-campaigns/p/</span>
            <input id="cf-slug" name="slug" type="text" maxlength="60" pattern="[a-z0-9-]+" />
          </div>
          <small>Leave blank to auto-generate from the campaign name.</small>
        </div>
        <div class="cf-field">
          <label for="cf-description">Description</label>
          <textarea id="cf-description" name="description" rows="5" maxlength="2000" required></textarea>
        </div>
        <div class="cf-field">
          <label for="cf-goal">Goal (USD)</label>
          <input id="cf-goal" name="goal_dollars" type="number" min="1" step="1" required />
        </div>
        <div class="cf-field">
          <label for="cf-target-date">Campaign end date <span class="cf-optional">(optional)</span></label>
          <input id="cf-target-date" name="target_date" type="datetime-local" />
          <small>Leave blank for an ongoing campaign with no end date. Shown to visitors as "X days left".</small>
          <p id="cf-target-date-error" class="cf-error" hidden></p>
        </div>
        <div class="cf-field">
          <label for="cf-image">Campaign image</label>
          <input id="cf-image" name="image" type="file" accept="${S.join(",")}" required />
          <small>JPEG, PNG or WebP. 1MB max. 16:9 aspect ratio recommended.</small>
          <p id="cf-image-error" class="cf-error" hidden></p>
        </div>
        <fieldset class="cf-field">
          <legend>Social links (optional)</legend>
          <input name="twitch_url" type="url" placeholder="Twitch URL" />
          <input name="youtube_url" type="url" placeholder="YouTube URL" />
          <input name="tiktok_url" type="url" placeholder="TikTok URL" />
          <input name="instagram_url" type="url" placeholder="Instagram URL" />
          <input name="discord_url" type="url" placeholder="Discord URL" />
        </fieldset>
        <div class="cf-field">
          <div id="cf-other-links"></div>
          <button type="button" id="cf-add-link">+ Add another link</button>
        </div>
        <div class="cf-field">
          <label for="cf-webhook-url">Donation webhook URL <span class="cf-optional">(optional)</span></label>
          <input id="cf-webhook-url" name="webhook_url" type="url" maxlength="2048" placeholder="https://example.com/hooks/abc123..." />
          <small>Get a notification (e.g. in-game via a Minecraft mod) whenever your campaign receives a donation. Use HTTPS, and include a long random token in the URL (rather than a guessable path) since anyone who has this URL can trigger it — treat it like a password.</small>
          <p id="cf-webhook-url-error" class="cf-error" hidden></p>
        </div>
        <p class="cf-contact">If we need to reach you about this campaign, we will write to your account's email,
          <b>${L(((e=u())==null?void 0:e.email)??"")}</b>. It is never shown publicly.</p>
        <!-- Honeypot: real visitors never see this field. Off-screen rather than display:none, since
             some bots skip display:none / visibility:hidden fields. -->
        <div class="cf-honeypot" aria-hidden="true">
          <label for="cf-website">Website</label>
          <input id="cf-website" name="website" type="text" tabindex="-1" autocomplete="off" />
        </div>
        <input type="hidden" name="form_rendered_at" id="cf-rendered-at" />
        <p id="cf-form-error" class="cf-error" hidden></p>
        <button type="submit" id="cf-submit">Create campaign</button>
      </form>
    </div>`),this.wire()}wire(){const e=r=>this.$(r),a=e("#campaign-form"),l=e("#cf-name"),C=e("#cf-slug"),p=e("#cf-image"),g=e("#cf-image-error"),d=e("#cf-target-date"),D=e("#cf-target-date-error"),I=e("#cf-webhook-url"),U=e("#cf-webhook-url-error"),h=e("#cf-form-error"),f=e("#cf-submit"),w=e("#cf-other-links"),o=(r,s)=>{r.hidden=!s,r.textContent=s??""};e("#cf-rendered-at").value=String(Date.now()),d.min=W(),l.addEventListener("input",()=>{C.placeholder=N(l.value)}),e("#cf-add-link").addEventListener("click",()=>{if(this.otherLinkCount>=O)return;this.otherLinkCount++;const r=document.createElement("div");r.className="cf-other-link-row",r.innerHTML='<input type="text" class="cf-other-link-label" placeholder="Label (e.g. Website)" maxlength="40" /><input type="url" class="cf-other-link-url" placeholder="https://..." /><button type="button" class="cf-remove-link">Remove</button>',r.querySelector(".cf-remove-link").addEventListener("click",()=>r.remove()),w.appendChild(r)}),p.addEventListener("change",()=>{var r;return o(g,_((r=p.files)==null?void 0:r[0]))}),a.addEventListener("submit",r=>{var k;r.preventDefault(),o(h,null);const s=_((k=p.files)==null?void 0:k[0]);if(o(g,s),s)return;const b=M(d.value);if(o(D,b),b)return;const v=$(I.value);if(o(U,v),v)return;const m=new FormData(a),R=[...w.querySelectorAll(".cf-other-link-row")].map(i=>({label:i.querySelector(".cf-other-link-label").value,url:i.querySelector(".cf-other-link-url").value}));m.set("other_links",JSON.stringify(B(R))),d.value?m.set("target_date",new Date(d.value).toISOString()):m.delete("target_date"),f.disabled=!0,f.textContent="Creating...",x(()=>import("./auth-utils-CxzWdnK8.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(i=>i.validateAndGetSession()).then(({session:i})=>{if(!i)throw new Error("Please sign in to create a campaign.");return fetch(`${G()}/functions/v1/create-campaign`,{method:"POST",headers:{Authorization:`Bearer ${i.access_token}`},body:m})}).then(async i=>{const y=await i.json();if(!i.ok)throw new Error(y.error||"Something went wrong");return y}).then(i=>{if(!i.url)throw new Error("Something went wrong");window.location.href=i.url}).catch(i=>{o(h,i instanceof Error&&i.message||"Something went wrong. Please try again."),f.disabled=!1,f.textContent="Create campaign"})})}}customElements.get("rg-campaign-form")||customElements.define("rg-campaign-form",J);export{J as RgCampaignForm};
//# sourceMappingURL=rg-campaign-form-ChWXFuXm.js.map
