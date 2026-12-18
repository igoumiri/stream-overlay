var Ce=Object.defineProperty;var Ne=(n,s,e)=>s in n?Ce(n,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[s]=e;var c=(n,s,e)=>Ne(n,typeof s!="symbol"?s+"":s,e);import"./chunks/rg-sign-in-prompt-vsFzL4zs.js";import{B as Y}from"./chunks/base-element-M0S_n-xP.js";import{e as p,r as U}from"./chunks/sanitize-C-6oEckY.js";import{g as j}from"./chunks/supabase-client-DKDuAVW4.js";import{validateAndGetSession as Me}from"./chunks/auth-utils-CxzWdnK8.js";import"./chunks/preload-helper-Dp1pzeXC.js";import"./chunks/runtime-config-CYFrY--z.js";function qe(n){return`
      <div class="account-card">
        <div class="header">
          <h2 class="title">My Account</h2>
        </div>

        <div id="status-msg" class="msg"></div>

        <form id="account-form">
          <div class="section">
            <div class="form-group">
              <label for="display-name">Display Name</label>
              <input type="text" id="display-name" value="${p(n.display_name||"")}" required />
              <p class="section-desc">How you appear to the organizers. Judges and authors never see each other's names.</p>
            </div>
          </div>

          <button type="submit" class="btn-save" id="btn-save">Save</button>
        </form>
      </div>
    `}const De=`
:host {
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #1a1a1a;
  max-width: 600px;
  margin: 2rem auto;
  box-sizing: border-box;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.account-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
}

.title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.btn-secondary {
  background: #f1f5f9;
  border: 1px solid #cbd5e1;
  color: #475569;
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
}

.btn-secondary:hover {
  background: #e2e8f0;
  color: #1e293b;
}

.section {
  margin-bottom: 1.5rem;
}

.section-title {
  font-size: 1.1rem;
  font-weight: 600;
  color: #334155;
  margin: 0 0 0.5rem 0;
}

.section-desc {
  font-size: 0.875rem;
  color: #64748b;
  margin: 0 0 1rem 0;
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

input[type="text"] {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
  outline: none;
}

input[type="text"]:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
}

.trigger-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.trigger-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #f1f5f9;
}

.trigger-item:hover {
  background: #f8fafc;
}

.trigger-info {
  flex: 1;
}

.trigger-label {
  font-weight: 600;
  font-size: 0.9rem;
  color: #1e293b;
}

.trigger-desc {
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 0.15rem;
}

.checkbox-row {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  margin-top: 0.75rem;
}

.btn-save {
  padding: 0.75rem 1.5rem;
  background-color: #0284c7;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.btn-save:hover {
  background-color: #0369a1;
}

.msg {
  padding: 0.75rem;
  border-radius: 6px;
  font-size: 0.875rem;
  margin-bottom: 1rem;
  display: none;
}
.msg.success {
  display: block;
  background-color: #f0fdf4;
  color: #166534;
  border: 1px solid #bbf7d0;
}
.msg.error {
  display: block;
  background-color: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
}
`;class Ie extends Y{constructor(){super(De);c(this,"profile",null);c(this,"loading",!0)}async connectedCallback(){await this.loadData()}async loadData(){const e=j();this.loading=!0,this.render();try{const{data:t}=await e.auth.getUser();if(!t.user){this.emit("rgai-unauthenticated");return}const{data:i,error:r}=await e.from("profiles").select("*").eq("id",t.user.id).single();if(r)throw r;this.profile=i}catch(t){console.error("Failed to load profile:",t)}finally{this.loading=!1,this.render()}}render(){var e;if(this.loading){this.root.innerHTML='<div class="account-card"><p>Loading profile...</p></div>';return}if(!this.profile){this.root.innerHTML=`
        <div class="account-card" style="text-align: center; padding: 2.5rem 1rem;">
          <h2 class="title" style="margin-bottom: 0.5rem; font-size: 1.3rem;">Not Signed In or Session Expired</h2>
          <p style="color: #64748b; margin-bottom: 1.5rem; max-width: 420px; margin-left: auto; margin-right: auto;">
            We couldn't load your account profile. Your session may have expired or been reset. Try again, or sign out
            and back in with the account button at the top of the page.
          </p>
          <button type="button" class="btn-save" id="btn-retry-profile" style="padding: 0.65rem 1.5rem; cursor: pointer;">
            Try again
          </button>
        </div>
      `,(e=this.$("#btn-retry-profile"))==null||e.addEventListener("click",()=>void this.loadData());return}this.root.innerHTML=qe(this.profile),this.bindEvents()}bindEvents(){var e;(e=this.$("#account-form"))==null||e.addEventListener("submit",async t=>{t.preventDefault(),await this.saveProfile()})}async saveProfile(){var i;if(!this.profile)return;const e=(((i=this.$("#display-name"))==null?void 0:i.value)||"").trim(),t=this.$("#status-msg");try{const r=j(),{error:a}=await r.from("profiles").update({display_name:e}).eq("id",this.profile.id);if(a)throw a;this.profile.display_name=e,t&&(t.textContent="Saved.",t.className="msg success")}catch(r){t&&(t.textContent=r instanceof Error?r.message:String(r),t.className="msg error")}}}customElements.get("rgai-account")||customElements.define("rgai-account",Ie);function Q(n){return n.status==="withdrawn"?{cls:"badge-withdrawn",text:"Withdrawn · not reviewed"}:n.status==="submitted"&&n.locked?{cls:"badge-locked",text:"🔒 Locked · In Review"}:n.status==="submitted"?{cls:"badge-submitted",text:"Submitted"}:{cls:"badge-draft",text:"Draft"}}const V=`
.event-picker { max-width: 380px; margin-bottom: 1.25rem; }
.event-picker label { display: block; font-size: 0.875rem; font-weight: 600; color: #1e293b; margin: 0 0 0.35rem; text-transform: none; letter-spacing: normal; }
.event-picker select,
select.select-field {
  display: block; width: 100%; box-sizing: border-box; margin: 0;
  height: 2.75rem; padding: 0 2.5rem 0 0.85rem; /* a fixed height, so buttons beside it can match (the admin's event bar) */
  border: 1.5px solid #cbd5e1; border-radius: 6px;
  font-size: 0.95rem; font-family: inherit; line-height: 1.3; color: #0f172a;
  outline: none; transition: border-color 0.15s ease;
  appearance: none; -webkit-appearance: none;
  background: #ffffff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%2364748b' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") no-repeat right 0.85rem center / 12px 8px;
}
.event-picker select:focus, select.select-field:focus { border-color: #0284c7; box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15); }
.event-picker select:disabled, select.select-field:disabled { opacity: 0.6; }
`;function K(n,s,{id:e,attrs:t="",suffix:i}){return`<div class="event-picker"><label for="${e}">Event</label>
    <select id="${e}" ${t}>${n.map(r=>`<option value="${p(r.id)}" ${r.id===s?"selected":""}>${p(r.title)}${i?p(i(r)):""}</option>`).join("")}</select></div>`}const He=[[/jwt expired|invalid jwt|not authenticated|authentication required/i,"Your session has expired. Please sign in again."],[/failed to fetch|networkerror|load failed/i,"Could not reach the server. Check your connection and try again."],[/permission denied|row-level security|violates row-level/i,"You do not have permission to do that."],[/duplicate key/i,"That already exists."]];function x(n,s="Something went wrong. Please try again."){const e=typeof n=="string"?n:n&&typeof n=="object"&&"message"in n?String(n.message):"";if(!e)return s;for(const[t,i]of He)if(t.test(e))return i;return e}async function m(n,s={}){const{data:e,error:t}=await j().rpc(n,s);if(t)throw new Error(x(t));return e}const Ye=(n,s,e=null)=>m("answer_round",{p_round_id:n,p_yes:s,p_blocked_triggers:e}),Fe=n=>m("unregister_as_judge",{p_event_id:n}),Oe=(n,s)=>m("register_as_judge",{p_event_id:n,p_blocked_triggers:s}),We=(n,s)=>m("submit_review",{p_assignment_id:n,p_answers:s}),Ge=(n,s,e,t)=>m("skip_story",{p_assignment_id:n,p_reason:s,p_note:e,p_flagged_triggers:t}),Be=(n,s,e)=>m("mark_did_not_finish",{p_assignment_id:n,p_reason:s,p_note:e}),Pe=n=>m("admin_delete_event",{p_event_id:n}),Je=n=>m("withdraw_story",{p_story_id:n}),Ue=n=>m("close_event_submissions",{p_event_id:n}),Qe=(n,s)=>m("draft_story_groups",{p_round_id:n,p_method:s}),ve=n=>m("preview_story_groups",{p_round_id:n}),Ve=n=>m("confirm_story_groups",{p_round_id:n}),Ke=n=>m("propose_first_pass_seats",{p_round_id:n}),Xe=n=>m("release_first_pass_seats",{p_round_id:n}),Ze=n=>m("admin_seed_round_questions",{p_round_id:n}),et=n=>m("admin_close_round",{p_round_id:n}),tt=n=>m("admin_create_next_round",{p_from_round_id:n}),ye=n=>m("admin_get_groups",{p_round_id:n}),J=async n=>E("admin_get_seats",{p_round_id:n}),we=async n=>E("admin_get_judges",{p_round_id:n}),st=async n=>E("admin_get_judge_candidates",{p_round_id:n}),it=(n,s,e)=>m("admin_set_round_judge",{p_round_id:n,p_user_id:s,p_include:e}),rt=async n=>E("admin_get_triggers",{p_event_id:n}),nt=async(n=50)=>E("admin_get_trigger_changes",{p_limit:n}),at=(n,s)=>m("admin_add_trigger",{p_label:n,p_description:s}),ee=(n,s)=>m("admin_update_trigger",{p_slug:n,...s.label!==void 0&&{p_label:s.label},...s.description!==void 0&&{p_description:s.description},...s.position!==void 0&&{p_position:s.position}}),te=(n,s)=>m("admin_set_trigger_active",{p_slug:n,p_active:s}),ot=n=>m("admin_delete_trigger",{p_slug:n}),dt=(n,s,e,t)=>m("admin_add_to_blocklist",{p_event_id:n,p_judge_id:s,p_slugs:e,p_opened_seats:t}),$e=n=>m("admin_get_question_form",{p_round_id:n}),lt=async(n,s=30)=>E("admin_get_question_changes",{p_round_id:n,p_limit:s}),ut=(n,s)=>m("admin_add_question",{p_round_id:n,p_label:s.label,p_help_text:s.help_text,p_type:s.type,p_config:s.config,p_required:s.required,p_weight:s.weight}),ct=(n,s,e)=>m("admin_update_question",{p_question_id:n,p_expected_updated_at:s,p_changes:e}),ht=(n,s,e)=>m("admin_set_question_archived",{p_question_id:n,p_expected_updated_at:s,p_archived:e}),gt=(n,s)=>m("admin_delete_question",{p_question_id:n,p_expected_updated_at:s}),pt=(n,s)=>m("admin_reorder_questions",{p_round_id:n,p_ids:s}),bt=async n=>E("admin_get_unregistrations",{p_event_id:n}),mt=()=>m("admin_get_outbox_summary"),ft=()=>m("admin_retry_failed_emails"),vt=(n,s)=>m("admin_nudge_judge",{p_round_id:n,p_judge_id:s}),yt=n=>m("admin_remind_unopened",{p_round_id:n});async function wt(n=50){var t;const{data:s,error:e}=await j().functions.invoke("send-emails",{body:{limit:n}});if(e){const i=(t=e.context)==null?void 0:t.status;throw i===401?new Error("Only an administrator can send the emails. Sign in again and retry."):i===500?new Error("The sending failed. The email settings may be missing or wrong: see docs/email-setup.md, and look at the function logs."):new Error(x(e,"The emails could not be sent. Check that the send-emails function is deployed."))}return s}const $t=async n=>E("admin_get_review_export",{p_round_id:n}),X=async n=>E("get_group_results",{p_round_id:n}),_t=async n=>E("propose_advancement",{p_round_id:n}),F=(n,s,e,t)=>m("set_advancement",{p_round_id:n,p_story_ids:s,p_advances:e,p_note:t}),kt=(n,s,e)=>m("admin_move_story",{p_round_id:n,p_story_id:s,p_to_group_id:e}),_e=(n,s)=>m("admin_release_seat",{p_seat_id:n,p_note:s}),xt=(n,s)=>m("admin_assign_seat",{p_group_id:n,p_judge_id:s}),St=async n=>E("admin_get_seatable_judges",{p_round_id:n}),jt=async n=>E("admin_get_judge_exclusions",{p_round_id:n}),se=(n,s)=>m("admin_review_trigger_report",{p_assignment_id:n,p_action:s}),Et=n=>m("admin_force_complete_group",{p_group_id:n});async function E(n,s){return await m(n,s)??[]}const q=n=>n.trim().split(/\s+/).filter(Boolean).length,ke=(n,s)=>{const e=new Set(s);return n.filter(t=>t.active||e.has(t.slug))},xe=n=>n.active?n.label:`${n.label} (retired)`,Tt=`${V}
:host {
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #0f172a;
  max-width: 820px;
  margin: 2rem auto;
  box-sizing: border-box;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.submit-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1.25rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.title-group {
  flex: 1;
}

.title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.25rem 0;
}

.subtitle {
  font-size: 0.875rem;
  color: #64748b;
  margin: 0;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.55rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  border: 1px solid transparent;
  font-family: inherit;
}

.btn-primary {
  background-color: #0284c7;
  color: #ffffff;
}
.btn-primary:hover:not(:disabled) {
  background-color: #0369a1;
}

.btn-success {
  background-color: #059669;
  color: #ffffff;
}
.btn-success:hover:not(:disabled) {
  background-color: #047857;
}

.btn-secondary {
  background: #f1f5f9;
  border-color: #cbd5e1;
  color: #334155;
}
.btn-secondary:hover:not(:disabled) {
  background: #e2e8f0;
  color: #0f172a;
}

.btn-danger {
  background: #fef2f2;
  border-color: #fecaca;
  color: #b91c1c;
}
.btn-danger:hover:not(:disabled) {
  background: #fee2e2;
  color: #991b1b;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ── Story List ── */
.story-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.story-item {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
  background: #ffffff;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.story-item:hover {
  border-color: #cbd5e1;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.03);
}

.story-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 0.5rem;
}

.story-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.badge {
  display: inline-block;
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.badge-draft { background: #f1f5f9; color: #475569; }
.badge-submitted { background: #e0f2fe; color: #0369a1; }
.badge-locked { background: #f3e8ff; color: #7e22ce; }
.badge-withdrawn { background: #fee2e2; color: #b91c1c; }

.story-summary {
  font-size: 0.9rem;
  color: #475569;
  line-height: 1.5;
  margin: 0 0 0.85rem 0;
}

.tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-bottom: 1rem;
}

.tag {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  color: #64748b;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  font-weight: 500;
}

.story-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
  border-top: 1px solid #f1f5f9;
  padding-top: 0.85rem;
}

/* ── Form Styles ── */
.form-group {
  margin-bottom: 1.35rem;
}

label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 0.35rem;
}

.help-text {
  font-size: 0.8rem;
  color: #64748b;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}

input[type="text"],
textarea,
select {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 1.5px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.95rem;
  font-family: inherit;
  color: #0f172a;
  outline: none;
  background: #ffffff;
  transition: border-color 0.15s ease;
}

/* Our own chevron: the native one sits against the right border, whatever the padding. */
select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 2.5rem;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%2364748b' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.85rem center;
  background-size: 12px 8px;
}

input[type="text"]:focus,
textarea:focus,
select:focus {
  border-color: #0284c7;
  box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.15);
}

.trigger-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 0.5rem;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 0.85rem;
  border-radius: 8px;
}

.trigger-checkbox-label {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.82rem;
  font-weight: 500;
  color: #334155;
  cursor: pointer;
  padding: 0.35rem;
  border-radius: 4px;
}

.trigger-checkbox-label:hover {
  background: #f1f5f9;
}

.trigger-checkbox-label input {
  margin-top: 0.15rem;
  cursor: pointer;
}

/* ── Editor Tabs & Markdown Preview ── */
.editor-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.editor-tabs {
  display: inline-flex;
  background: #f1f5f9;
  padding: 3px;
  border-radius: 6px;
  gap: 2px;
}

.editor-tab-btn {
  background: none;
  border: none;
  padding: 0.35rem 0.75rem;
  font-size: 0.8rem;
  font-weight: 600;
  color: #64748b;
  border-radius: 4px;
  cursor: pointer;
}

.editor-tab-btn.active {
  background: #ffffff;
  color: #0f172a;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.word-count {
  font-size: 0.78rem;
  color: #64748b;
}

.content-textarea {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.9rem;
  line-height: 1.6;
  min-height: 320px;
  resize: vertical;
}

.markdown-preview {
  border: 1.5px solid #e2e8f0;
  border-radius: 6px;
  padding: 1.25rem 1.75rem;
  min-height: 320px;
  background: #ffffff;
  line-height: 1.7;
  font-size: 1rem;
  color: #1e293b;
  overflow-y: auto;
}

.markdown-preview p {
  margin: 0 0 1.2em 0;
}

.markdown-preview h1,
.markdown-preview h2,
.markdown-preview h3 {
  color: #0f172a;
  margin-top: 1.5em;
  margin-bottom: 0.5em;
}

.markdown-preview blockquote {
  border-left: 3px solid #0284c7;
  padding-left: 1rem;
  color: #475569;
  margin: 1em 0;
}

.empty-state {
  text-align: center;
  padding: 3rem 1.5rem;
  color: #64748b;
}

.empty-icon {
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
}

.alert {
  padding: 0.85rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;
  margin-bottom: 1.25rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.alert-success { background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; }
.alert-error { background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; }
.alert-warning { background: #fffbeb; border: 1px solid #fde68a; color: #92400e; }
`;class At extends Y{constructor(){super(Tt);c(this,"stories",[]);c(this,"openEvents",[]);c(this,"selectedEventId","");c(this,"roundOneStatus",new Map);c(this,"triggers",[]);c(this,"mode","list");c(this,"editorTab","write");c(this,"editingStory",null);c(this,"loading",!0);c(this,"saving",!1);c(this,"statusMessage",null)}get eventStories(){return this.stories.filter(e=>e.event_id===this.selectedEventId)}get selectedEvent(){return this.openEvents.find(e=>e.id===this.selectedEventId)}get submissionsClosed(){const e=this.selectedEvent;return e?!!e.submissions_closed||!!e.submissions_close_at&&Date.parse(e.submissions_close_at)<=Date.now():!0}get canWithdraw(){const e=this.roundOneStatus.get(this.selectedEventId);return this.submissionsClosed&&(e===void 0||e==="planned")}closedBanner(){const e=this.selectedEvent;if(!e)return'<div class="alert alert-warning">There is no event open for submissions right now.</div>';if(this.submissionsClosed)return this.canWithdraw?`<div class="alert alert-warning">🔒 Submissions for “${p(e.title)}” are closed, and your stories can no longer be edited. Until the stories are grouped for review you can still withdraw a submitted one.</div>`:`<div class="alert alert-warning">🔒 Submissions for “${p(e.title)}” are closed and the stories are being reviewed. To withdraw your story, please contact the organizers.</div>`;if(e.submissions_close_at){const t=new Date(e.submissions_close_at).toLocaleString(void 0,{dateStyle:"long",timeStyle:"short"});return`<div class="alert alert-success">Submissions are open until ${p(t)}. You can edit a submitted story until then.</div>`}return""}async connectedCallback(){await this.loadInitialData()}async loadInitialData(){var e;this.loading=!0,this.render();try{const t=j(),{data:i}=await t.auth.getUser(),{data:r}=await t.from("events").select("*").eq("status","open").order("created_at",{ascending:!1});this.openEvents=r??[],this.openEvents.some(u=>u.id===this.selectedEventId)||(this.selectedEventId=((e=this.openEvents[0])==null?void 0:e.id)??"");const{data:a}=await t.from("triggers").select("*").order("position").order("label");this.triggers=a??[];const{data:o}=await t.from("rounds").select("event_id, status").eq("number",1).in("event_id",this.openEvents.map(u=>u.id));if(this.roundOneStatus=new Map((o??[]).map(u=>[u.event_id,u.status])),i!=null&&i.user){const{data:u}=await t.from("stories").select("*").eq("author_id",i.user.id).order("updated_at",{ascending:!1});this.stories=u??[]}}catch(t){console.warn("Error loading the submission portal:",t),this.statusMessage={text:x(t,"The submission portal could not be loaded."),type:"error"}}finally{this.loading=!1,this.render()}}render(){if(this.loading){this.root.innerHTML=`
        <div class="submit-card">
          <p style="text-align:center; color:#64748b;">Loading story submission portal...</p>
        </div>
      `;return}this.mode==="editor"?this.renderEditor():this.renderList()}renderList(){this.root.innerHTML=`
      <div class="submit-card">
        <div class="header">
          <div class="title-group">
            <h2 class="title">My Stories</h2>
            <p class="subtitle">Draft, preview, and submit stories for blind peer review</p>
          </div>
          <div style="display:flex; gap:0.5rem; align-items:center;">
            ${this.submissionsClosed?"":`<button type="button" class="btn btn-primary" id="btn-create-story">
              + Write a New Story
            </button>`}
          </div>
        </div>

        ${this.openEvents.length>1?K(this.openEvents,this.selectedEventId,{id:"event-select"}):this.selectedEvent?`<p class="subtitle" style="margin-top:0;">For <b>${p(this.selectedEvent.title)}</b></p>`:""}
        ${this.closedBanner()}
        ${this.statusMessage?`<div class="alert alert-${this.statusMessage.type}">${p(this.statusMessage.text)}</div>`:""}

        <!-- Story List -->
        ${this.eventStories.length===0?`
            <div class="empty-state">
              <div class="empty-icon">✍️</div>
              <p>You haven't written a story for this event yet.</p>
              ${this.submissionsClosed?"":`<button type="button" class="btn btn-primary" id="btn-empty-create" style="margin-top: 0.5rem;">
                Write Your First Story
              </button>`}
            </div>
          `:`
            <div class="story-list">
              ${this.eventStories.map(e=>{const t=q(e.content),{cls:i,text:r}=Q(e);return`
                  <div class="story-item" data-id="${e.id}">
                    <div class="story-header">
                      <div>
                        <h3 class="story-title">${p(e.title)}</h3>
                        <span class="badge ${i}" style="margin-top: 0.35rem;">${r}</span>
                      </div>
                      <span class="word-count">
                        ${t} words
                      </span>
                    </div>

                    <p class="story-summary">${p(e.summary)}</p>

                    <div class="tag-list">
                      ${e.trigger_slugs.length>0?e.trigger_slugs.map(a=>{const o=this.triggers.find(u=>u.slug===a);return`<span class="tag">⚠️ ${p(o?o.label:a)}</span>`}).join(""):'<span class="tag" style="color:#059669;">No content warnings</span>'}
                    </div>

                    <div class="story-actions">
                      ${this.submissionsClosed?`<button type="button" class="btn btn-secondary btn-view" data-id="${e.id}">View Story</button>
                             ${e.status==="submitted"&&this.canWithdraw?`<button type="button" class="btn btn-danger btn-withdraw" data-id="${e.id}">Withdraw</button>`:""}`:e.status==="draft"?`
                          <button type="button" class="btn btn-secondary btn-edit" data-id="${e.id}">Edit</button>
                          <button type="button" class="btn btn-success btn-quick-submit" data-id="${e.id}">Submit for Review</button>
                          <button type="button" class="btn btn-danger btn-delete" data-id="${e.id}">Delete</button>
                        `:e.status==="submitted"?`
                          <button type="button" class="btn btn-secondary btn-edit" data-id="${e.id}">Edit</button>
                          <button type="button" class="btn btn-secondary btn-unsubmit" data-id="${e.id}">Un-submit</button>
                        `:`
                          <button type="button" class="btn btn-secondary btn-view" data-id="${e.id}">View Story</button>
                        `}
                    </div>
                  </div>
                `}).join("")}
            </div>
          `}
      </div>
    `,this.bindListEvents()}renderEditor(){var h,b,g,f,v,w,_,k;const e=!!((h=this.editingStory)!=null&&h.id),t=((b=this.editingStory)==null?void 0:b.status)==="withdrawn",i=!!((g=this.editingStory)!=null&&g.locked)||this.submissionsClosed||t,r=((f=this.editingStory)==null?void 0:f.title)||"",a=((v=this.editingStory)==null?void 0:v.summary)||"",o=((w=this.editingStory)==null?void 0:w.content)||"",u=new Set(((_=this.editingStory)==null?void 0:_.trigger_slugs)||[]),l=q(o);this.root.innerHTML=`
      <div class="submit-card">
        <div class="header">
          <div class="title-group">
            <h2 class="title">${t?"View Story (Withdrawn)":i?"View Story (Locked)":e?"Edit Story":"New Story"}</h2>
            <p class="subtitle">Stories lock when submissions close</p>
          </div>
          <button type="button" class="btn btn-secondary" id="btn-back">
            ← Back to Stories
          </button>
        </div>

        ${this.statusMessage?`<div class="alert alert-${this.statusMessage.type}">${p(this.statusMessage.text)}</div>`:""}

        ${i?`<div class="alert alert-warning">${t?"You withdrew this story: it is not part of the review. You can still read it here.":"🔒 This story is locked: submissions are closed. Edits are disabled."}</div>`:""}

        <form id="story-form">
          <div class="form-group">
            <label for="input-title">Story Title</label>
            <input
              type="text"
              id="input-title"
              required
              maxlength="150"
              placeholder="Give your story a title..."
              value="${p(r)}"
              ${i?"disabled":""}
            />
          </div>

          <div class="form-group">
            <label for="input-summary">Synopsis / Hook</label>
            <p class="help-text">A 1–2 sentence summary shown to peer reviewers before they accept the assignment.</p>
            <textarea
              id="input-summary"
              rows="3"
              required
              maxlength="400"
              placeholder="Brief summary of the story hook..."
              ${i?"disabled":""}
            >${p(a)}</textarea>
          </div>

          <div class="form-group">
            <label>Content & Trigger Warnings</label>
            <p class="help-text">
              Select all triggers present in your story. Reviewers who have added these to their blocklist will not be assigned your story.
            </p>
            <div class="trigger-grid">
              ${ke(this.triggers,u).map($=>`
                <label class="trigger-checkbox-label">
                  <input
                    type="checkbox"
                    name="trigger-tag"
                    value="${p($.slug)}"
                    ${u.has($.slug)?"checked":""}
                    ${i?"disabled":""}
                  />
                  <div>
                    <strong>${p(xe($))}</strong>
                    ${$.description?`<div style="font-size:0.75rem; color:#64748b;">${p($.description)}</div>`:""}
                  </div>
                </label>
              `).join("")}
            </div>
          </div>

          <div class="form-group">
            <div class="editor-toolbar">
              <div class="editor-tabs">
                <button type="button" class="editor-tab-btn ${this.editorTab==="write"?"active":""}" id="tab-write">Write</button>
                <button type="button" class="editor-tab-btn ${this.editorTab==="preview"?"active":""}" id="tab-preview">Preview</button>
              </div>
              <span class="word-count" id="editor-word-count">${l} words</span>
            </div>

            <div id="editor-container">
              ${this.editorTab==="write"?`
                  <textarea
                    id="input-content"
                    class="content-textarea"
                    rows="16"
                    placeholder="Write or paste your story here in Markdown..."
                    ${i?"disabled":""}
                  >${p(o)}</textarea>
                `:`
                  <div class="markdown-preview" id="preview-box">
                    ${o?U(o):'<em style="color:#94a3b8;">Nothing to preview yet.</em>'}
                  </div>
                `}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1.5rem; padding-top:1rem; border-top:1px solid #e2e8f0;">
            <button type="button" class="btn btn-secondary" id="btn-cancel">Cancel</button>

            ${i?"":`
                <div style="display:flex; gap:0.5rem;">
                  ${((k=this.editingStory)==null?void 0:k.status)==="submitted"?`<button type="button" class="btn btn-success" id="btn-save-submitted" ${this.saving?"disabled":""}>
                    ${this.saving?"Saving...":"Save changes"}
                  </button>`:`<button type="button" class="btn btn-secondary" id="btn-save-draft" ${this.saving?"disabled":""}>
                    ${this.saving?"Saving...":"Save Draft"}
                  </button>
                  <button type="button" class="btn btn-success" id="btn-submit-story" ${this.saving?"disabled":""}>
                    Submit for Review
                  </button>`}
                </div>
              `}
          </div>
        </form>
      </div>
    `,this.bindEditorEvents()}bindListEvents(){var e,t,i;(e=this.$("#btn-create-story"))==null||e.addEventListener("click",()=>this.openEditor(null)),(t=this.$("#btn-empty-create"))==null||t.addEventListener("click",()=>this.openEditor(null)),(i=this.$("#event-select"))==null||i.addEventListener("change",r=>{this.selectedEventId=r.target.value,this.statusMessage=null,this.render()}),this.$$(".btn-edit").forEach(r=>{r.addEventListener("click",()=>{const a=r.getAttribute("data-id"),o=this.stories.find(u=>u.id===a);o&&this.openEditor(o)})}),this.$$(".btn-view").forEach(r=>{r.addEventListener("click",()=>{const a=r.getAttribute("data-id"),o=this.stories.find(u=>u.id===a);o&&this.openEditor(o)})}),this.$$(".btn-quick-submit").forEach(r=>{r.addEventListener("click",async()=>{const a=r.getAttribute("data-id");a&&await this.submitStoryDirect(a)})}),this.$$(".btn-delete").forEach(r=>{r.addEventListener("click",async()=>{const a=r.getAttribute("data-id");a&&confirm("Are you sure you want to delete this draft?")&&await this.deleteStory(a)})}),this.$$(".btn-unsubmit").forEach(r=>{r.addEventListener("click",async()=>{const a=r.getAttribute("data-id");a&&confirm("Take your story out of the submissions? It becomes a draft again: submit it again before the deadline, or it will not be reviewed.")&&await this.unsubmitStory(a)})}),this.$$(".btn-withdraw").forEach(r=>{r.addEventListener("click",async()=>{const a=r.getAttribute("data-id");a&&confirm("Withdraw your story from this event? It will not be reviewed, and this cannot be undone.")&&await this.withdrawStory(a)})})}bindEditorEvents(){var t,i,r,a,o,u,l;(t=this.$("#btn-back"))==null||t.addEventListener("click",()=>this.closeEditor()),(i=this.$("#btn-cancel"))==null||i.addEventListener("click",()=>this.closeEditor());const e=this.$("#input-content");e==null||e.addEventListener("input",()=>{this.editingStory&&(this.editingStory.content=e.value);const h=q(e.value),b=this.$("#editor-word-count");b&&(b.textContent=`${h} words`)}),(r=this.$("#tab-write"))==null||r.addEventListener("click",()=>{this.syncEditorState(),this.editorTab="write",this.render()}),(a=this.$("#tab-preview"))==null||a.addEventListener("click",()=>{this.syncEditorState(),this.editorTab="preview",this.render()}),(o=this.$("#btn-save-draft"))==null||o.addEventListener("click",async()=>{await this.saveStory("draft")}),(u=this.$("#btn-save-submitted"))==null||u.addEventListener("click",async()=>{await this.saveStory("submitted")}),(l=this.$("#btn-submit-story"))==null||l.addEventListener("click",async()=>{confirm("Submit your story for review? You can still edit it until submissions close.")&&await this.saveStory("submitted")})}syncEditorState(){const e=this.$("#input-title"),t=this.$("#input-summary"),i=this.$("#input-content"),r=[];this.$$('input[name="trigger-tag"]:checked').forEach(a=>{r.push(a.value)}),this.editingStory||(this.editingStory={}),e&&(this.editingStory.title=e.value),t&&(this.editingStory.summary=t.value),i&&(this.editingStory.content=i.value),this.editingStory.trigger_slugs=r}openEditor(e){this.editingStory=e?{...e}:{event_id:this.selectedEventId,trigger_slugs:[]},this.editorTab="write",this.mode="editor",this.saving=!1,this.statusMessage=null,this.render()}closeEditor(){this.mode="list",this.editingStory=null,this.saving=!1,this.render()}async saveStory(e){var u,l,h,b,g,f;const t=e==="submitted"&&((u=this.editingStory)==null?void 0:u.status)!=="submitted";this.syncEditorState();const i=(((l=this.editingStory)==null?void 0:l.title)||"").trim(),r=(((h=this.editingStory)==null?void 0:h.summary)||"").trim(),a=(((b=this.editingStory)==null?void 0:b.content)||"").trim(),o=((g=this.editingStory)==null?void 0:g.trigger_slugs)||[];if(!i||!r||!a){this.statusMessage={text:"Title, summary, and story content are all required.",type:"error"},this.render();return}this.saving=!0,this.render();try{const v=j(),{data:w}=await v.auth.getUser(),_={event_id:this.selectedEventId,title:i,summary:r,content:a,trigger_slugs:o,status:e};if(!(w!=null&&w.user))throw new Error("Please sign in to save a story.");if(_.author_id=w.user.id,(f=this.editingStory)!=null&&f.id){const{error:k}=await v.from("stories").update(_).eq("id",this.editingStory.id);if(k)throw k}else{const{error:k}=await v.from("stories").insert(_);if(k)throw k}this.statusMessage={text:t?"Story submitted for review.":e==="submitted"?"Changes saved. Your story is still submitted.":"Draft saved.",type:"success"},this.closeEditor(),await this.loadInitialData()}catch(v){this.statusMessage={text:x(v),type:"error"},this.render()}finally{this.saving=!1}}async submitStoryDirect(e){try{const t=j(),{data:i}=await t.auth.getUser();if(!(i!=null&&i.user))throw new Error("Please sign in to submit a story.");const{error:r}=await t.from("stories").update({status:"submitted"}).eq("id",e);if(r)throw r;this.statusMessage={text:"Story submitted for review!",type:"success"},await this.loadInitialData()}catch(t){this.statusMessage={text:x(t),type:"error"},this.render()}}async deleteStory(e){try{const t=j(),{data:i}=await t.auth.getUser();if(!(i!=null&&i.user))throw new Error("Please sign in to delete a story.");const{error:r}=await t.from("stories").delete().eq("id",e);if(r)throw r;this.statusMessage={text:"Draft deleted.",type:"warning"},await this.loadInitialData()}catch(t){this.statusMessage={text:x(t),type:"error"},this.render()}}async unsubmitStory(e){try{const{error:t}=await j().from("stories").update({status:"draft"}).eq("id",e);if(t)throw t;this.statusMessage={text:"Your story is a draft again. Submit it again before the deadline for it to be reviewed.",type:"warning"},await this.loadInitialData()}catch(t){this.statusMessage={text:x(t),type:"error"},this.render()}}async withdrawStory(e){try{await Je(e),this.statusMessage={text:"Your story is withdrawn: it will not be reviewed.",type:"warning"},await this.loadInitialData()}catch(t){this.statusMessage={text:x(t),type:"error"},this.render()}}}customElements.get("rgai-submit")||customElements.define("rgai-submit",At);function H(n){const s=n.config;return{min:Number.isFinite(s==null?void 0:s.min)?s.min:0,max:Number.isFinite(s==null?void 0:s.max)?s.max:10,minLabel:(s==null?void 0:s.min_label)??"",maxLabel:(s==null?void 0:s.max_label)??""}}function R(n){var e;const s=(e=n.config)==null?void 0:e.options;return Array.isArray(s)?s.map(String):[]}function Se(n,s){return s==null?!0:typeof s=="string"&&(n.type==="short_text"||n.type==="long_text")?s.trim()==="":Array.isArray(s)&&n.type==="multi_choice"?s.length===0:!1}function Rt(n,s){if(Se(n,s))return n.required?"Please answer this question.":null;switch(n.type){case"scale":{const{min:e,max:t}=H(n);return typeof s=="number"&&s>=e&&s<=t?null:`Choose a score from ${e} to ${t}.`}case"single_choice":return typeof s=="string"&&R(n).includes(s)?null:"Choose one of the options.";case"multi_choice":return Array.isArray(s)&&s.every(e=>R(n).includes(String(e)))?null:"Choose from the options.";case"boolean":return typeof s=="boolean"?null:"Choose yes or no.";case"short_text":case"long_text":return typeof s=="string"&&s.length<=2e4?null:"That answer is too long.";default:return"This question type is not supported."}}function ie(n,s){const e={};for(const t of n){if(t.archived)continue;const i=Rt(t,s[t.id]);i&&(e[t.id]=i)}return e}const zt=n=>({id:n.id,position:n.position,label:n.label,help_text:n.help_text??null,type:n.type,config:n.config,required:n.required});function Lt(n,s){const e=t=>JSON.stringify([...t].filter(i=>!i.archived).sort((i,r)=>i.id.localeCompare(r.id)).map(zt));return e(n)!==e(s)}function Ct(n,s){const e=new Set(n.filter(t=>!t.archived).map(t=>t.id));return Object.fromEntries(Object.entries(s).filter(([t])=>e.has(t)))}function Nt(n,s){const e={};for(const t of n){if(t.archived)continue;const i=s[t.id];Se(t,i)||(e[t.id]=typeof i=="string"?i.trim():i)}return e}const Mt=[{value:"too_long",label:"It is too long for me"},{value:"lost_interest",label:"I lost interest"},{value:"unreadable",label:"It is hard to read or broken"},{value:"other",label:"Another reason"}],O=[{value:"undeclared_trigger",label:"It has a trigger the author did not declare",kind:"skip",needsTriggers:!0},{value:"conflict_of_interest",label:"I know who wrote it (conflict of interest)",kind:"skip",needsTriggers:!1},...Mt.map(n=>({value:n.value,label:n.label,kind:"dnf",needsTriggers:!1}))];function re(n,s){const e=new Set(s);return n.filter(t=>t.active&&!e.has(t.slug))}const je="rgai_review_draft:",Ee=720*60*60*1e3,Z=n=>`${je}${n}`;function ne(n,s,e,t=Date.now()){if(n)try{n.setItem(Z(s),JSON.stringify({v:1,savedAt:t,answers:e}))}catch{}}function qt(n,s,e,t=Date.now()){if(!n)return{};try{const i=n.getItem(Z(s));if(!i)return{};const r=JSON.parse(i);if((r==null?void 0:r.v)!==1||typeof r.savedAt!="number"||t-r.savedAt>Ee||typeof r.answers!="object"||!r.answers)return{};const a=new Set(e.filter(o=>!o.archived).map(o=>o.id));return Object.fromEntries(Object.entries(r.answers).filter(([o])=>a.has(o)))}catch{return{}}}function ae(n,s){try{n==null||n.removeItem(Z(s))}catch{}}function Dt(n,s=Date.now()){if(n)try{const e=[];for(let t=0;t<n.length;t++){const i=n.key(t);if(i!=null&&i.startsWith(je))try{const r=JSON.parse(n.getItem(i)??"").savedAt;(typeof r!="number"||s-r>Ee)&&e.push(i)}catch{e.push(i)}}e.forEach(t=>n.removeItem(t))}catch{}}function L(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}const Te=`
.form-section {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.5rem;
}

.form-section-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 1rem 0;
}

.question-block {
  margin-bottom: 1.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.question-block:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.question-label {
  display: block;
  font-weight: 600;
  font-size: 0.925rem;
  color: #0f172a;
  margin-bottom: 0.35rem;
}

.question-weight {
  display: inline-block;
  background: #fef3c7;
  color: #92400e;
  font-size: 0.7rem;
  font-weight: 700;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  margin-left: 0.5rem;
}

.question-help {
  font-size: 0.8rem;
  color: #64748b;
  margin-bottom: 0.65rem;
}

.scale-buttons {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-top: 0.5rem;
}

.scale-btn {
  flex: 1;
  min-width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.15s ease;
}

.scale-btn:hover {
  background: #f1f5f9;
  border-color: #94a3b8;
}

.scale-btn.selected {
  background: #0284c7;
  color: #ffffff;
  border-color: #0284c7;
}

.scale-labels {
  display: flex;
  justify-content: space-between;
  font-size: 0.75rem;
  color: #64748b;
  margin-top: 0.35rem;
}

.textarea-field {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-family: inherit;
  font-size: 0.875rem;
  line-height: 1.5;
  resize: vertical;
  min-height: 100px;
}
.textarea-field:focus {
  outline: none;
  border-color: #0284c7;
  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.15);
}

.radio-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.radio-option {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  cursor: pointer;
}

.choice-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.q-error { color: #b91c1c; font-size: 0.8rem; margin-top: 0.35rem; font-weight: 600; }
.question-block.has-error { border-color: #fca5a5; }
`;function It(n,s,e){const t=e?"disabled":"",i=p(n.id);switch(n.type){case"scale":{const{min:r,max:a,minLabel:o,maxLabel:u}=H(n),l=[];for(let h=r;h<=a;h++)l.push(`<button type="button" class="scale-btn ${s===h?"selected":""}" data-qid="${i}" data-val="${h}" ${t}>${h}</button>`);return`<div class="scale-buttons">${l.join("")}</div><div class="scale-labels"><span>${p(o)}</span><span>${p(u)}</span></div>`}case"single_choice":return`<div class="radio-group">${R(n).map(r=>`<label class="radio-option"><input type="radio" class="radio-input" name="${i}" value="${p(r)}" ${s===r?"checked":""} ${t} /><span>${p(r)}</span></label>`).join("")}</div>`;case"multi_choice":{const r=Array.isArray(s)?s.map(String):[];return`<div class="choice-list">${R(n).map(a=>`<label class="radio-option"><input type="checkbox" class="multi-input" data-qid="${i}" value="${p(a)}" ${r.includes(a)?"checked":""} ${t} /><span>${p(a)}</span></label>`).join("")}</div>`}case"boolean":return`<div class="radio-group">${[["yes",!0],["no",!1]].map(([r,a])=>`<label class="radio-option"><input type="radio" class="bool-input" name="${i}" data-qid="${i}" value="${r}" ${s===a?"checked":""} ${t} /><span>${r==="yes"?"Yes":"No"}</span></label>`).join("")}</div>`;case"short_text":return`<input type="text" class="textarea-field text-input" style="min-height:auto; height: 40px;" data-qid="${i}" maxlength="500" value="${p(String(s??""))}" ${t} />`;default:return`<textarea class="textarea-field text-input" data-qid="${i}" placeholder="${e?"":"Thoughtful, constructive feedback helps the author…"}" ${t}>${p(String(s??""))}</textarea>`}}function Ae(n,s,{readOnly:e=!1,problems:t={}}={}){return n.map(i=>`
            <div class="question-block ${t[i.id]?"has-error":""}" data-qid="${p(i.id)}">
              <label class="question-label">${p(i.label)} ${i.required?'<span style="color: #dc2626;">*</span>':""}</label>
              ${i.help_text?`<div class="question-help">${p(i.help_text)}</div>`:""}
              ${It(i,s[i.id],e)}
              ${t[i.id]?`<div class="q-error">${p(t[i.id])}</div>`:""}
            </div>`).join("")}const Ht=`${V}${Te}

:host {
  display: block;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #0f172a;
  max-width: 900px;
  margin: 2rem auto;
  box-sizing: border-box;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.review-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1.25rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.title-group {
  flex: 1;
}

.title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0 0 0.25rem 0;
}

.subtitle {
  font-size: 0.875rem;
  color: #64748b;
  margin: 0;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.badge-info { background: #e0f2fe; color: #0369a1; }
.badge-success { background: #dcfce7; color: #15803d; }
.badge-warning { background: #fef3c7; color: #b45309; }
.badge-danger { background: #fee2e2; color: #b91c1c; }
.badge-secondary { background: #f1f5f9; color: #475569; }

.status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 0.85rem 1.25rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.status-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.more-switch { display: inline-flex; align-items: center; gap: 0; }
.more-switch .more-label { font-size: 0.875rem; font-weight: 600; color: #334155; margin-right: 0.6rem; }
.more-switch .seg { border: 1px solid #cbd5e1; background: #ffffff; color: #334155; font: inherit; font-size: 0.85rem; font-weight: 600; padding: 0.4rem 0.9rem; cursor: pointer; }
.more-switch .seg:first-of-type { border-radius: 6px 0 0 6px; }
.more-switch .seg:last-of-type { border-radius: 0 6px 6px 0; border-left: none; }
.more-switch .seg.on { background: #0284c7; border-color: #0284c7; color: #ffffff; }
.more-switch .seg:disabled { opacity: 0.6; cursor: default; }
.round-question { border: 1px solid #bae6fd; background: #f0f9ff; border-radius: 10px; padding: 0.9rem 1rem; margin-bottom: 1.25rem; }
.round-question-head { display: flex; justify-content: space-between; align-items: center; gap: 0.75rem 1rem; flex-wrap: wrap; }
.round-question-text { font-size: 0.85rem; color: #475569; margin-top: 0.2rem; }
.round-question-hint { font-size: 0.85rem; color: #64748b; margin: 0.6rem 0 0; }
.more-ask { display: flex; align-items: center; justify-content: space-between; gap: 0.75rem; flex-wrap: wrap; border: 1px solid #e2e8f0; border-radius: 10px; padding: 0.75rem 1rem; margin-bottom: 1.25rem; font-size: 0.9rem; font-weight: 600; color: #334155; }
.more-hint { font-size: 0.85rem; color: #64748b; margin: -1rem 0 1.25rem; }

.status-actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.55rem 1rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;
  border: 1px solid transparent;
  font-family: inherit;
  text-decoration: none;
}

.btn-sm {
  padding: 0.35rem 0.75rem;
  font-size: 0.8rem;
}

.btn-primary {
  background-color: #0284c7;
  color: #ffffff;
}
.btn-primary:hover:not(:disabled) { background-color: #0369a1; }

.btn-success {
  background-color: #059669;
  color: #ffffff;
}
.btn-success:hover:not(:disabled) { background-color: #047857; }

.btn-secondary {
  background: #f1f5f9;
  border-color: #cbd5e1;
  color: #334155;
}
.btn-secondary:hover:not(:disabled) {
  background: #e2e8f0;
  color: #0f172a;
}

.btn-danger-outline {
  background: transparent;
  border-color: #fca5a5;
  color: #dc2626;
}
.btn-danger-outline:hover:not(:disabled) {
  background: #fef2f2;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.alert {
  padding: 1rem;
  border-radius: 8px;
  font-size: 0.875rem;
  margin-bottom: 1.25rem;
  line-height: 1.5;
}

.alert-info { background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af; }
.alert-success { background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; }
.alert-warning { background: #fffbeb; border: 1px solid #fde68a; color: #92400e; }

.trigger-tag {
  display: inline-flex;
  align-items: center;
  background: #fef2f2;
  color: #991b1b;
  border: 1px solid #fecaca;
  border-radius: 4px;
  padding: 0.15rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 500;
  margin-right: 0.35rem;
  margin-bottom: 0.35rem;
}

.trigger-tag-neutral {
  background: #f1f5f9;
  color: #475569;
  border-color: #e2e8f0;
}

.stories-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.story-card {
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.25rem;
  transition: all 0.15s ease;
  background: #ffffff;
}

.story-card:hover {
  border-color: #cbd5e1;
  box-shadow: 0 2px 4px rgba(0,0,0,0.04);
}

.story-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.5rem;
  gap: 1rem;
}

.story-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
}

.story-summary {
  font-size: 0.875rem;
  color: #475569;
  margin: 0.5rem 0;
  line-height: 1.45;
}

/* Reader & Form Screen */
.reader-screen {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.reader-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 1rem;
  gap: 1rem;
  flex-wrap: wrap;
}

.story-content-box {
  background: #fdfdfd;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 2rem;
  max-height: 500px;
  overflow-y: auto;
  line-height: 1.7;
  font-size: 1rem;
  color: #1e293b;
}

.story-content-box p {
  margin-top: 0;
  margin-bottom: 1.25rem;
}

/* Modals */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 1rem;
}

.modal {
  background: #ffffff;
  border-radius: 12px;
  padding: 1.75rem;
  max-width: 500px;
  width: 100%;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
}

.modal-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
  color: #0f172a;
}

.modal-desc {
  font-size: 0.875rem;
  color: #475569;
  margin-bottom: 1.25rem;
  line-height: 1.45;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.badge-dnf { background: #ede9fe; color: #6d28d9; }
.link-btn { background: none; border: none; padding: 0; color: #475569; text-decoration: underline; cursor: pointer; font-size: 0.8rem; }
.readonly-answer { font-weight: 600; color: #0f172a; }
.choice-list { display: flex; flex-direction: column; gap: 0.5rem; }
`;class Yt extends Y{constructor(){super(Ht);c(this,"event",null);c(this,"openEvents",[]);c(this,"selectedEventId","");c(this,"round",null);c(this,"triggers",[]);c(this,"isRegistered",!1);c(this,"judgeNumber",null);c(this,"blockedTriggers",[]);c(this,"roundQuestions",[]);c(this,"inRound",!1);c(this,"editingFilters",!1);c(this,"activeGroupData",null);c(this,"detail",null);c(this,"answers",{});c(this,"problems",{});c(this,"modal",null);c(this,"judgeExit",null);c(this,"loading",!0);c(this,"loadError",null);c(this,"busy",!1);c(this,"feedback",null);this.root.addEventListener("change",e=>{const t=e.target;t.id==="event-select"&&(this.selectedEventId=t.value,this.feedback=null,this.editingFilters=!1,this.load())})}connectedCallback(){this.load()}async load(){var e;this.loading=!0,this.loadError=null,this.render();try{const t=j(),i=await t.from("triggers").select("*").order("position").order("label");if(i.error)throw i.error;this.triggers=i.data??[];const r=await t.from("events").select("*").eq("status","open").order("created_at",{ascending:!1});if(r.error)throw r.error;if(this.openEvents=r.data??[],this.event=this.openEvents.find(a=>a.id===this.selectedEventId)??this.openEvents[0]??null,this.selectedEventId=((e=this.event)==null?void 0:e.id)??"",this.round=null,this.activeGroupData=null,this.roundQuestions=[],this.inRound=!1,this.event){const a=await m("get_my_judge_profile",{p_event_id:this.event.id});this.round=(a==null?void 0:a.round)??null,this.isRegistered=!!(a!=null&&a.is_registered),this.judgeNumber=(a==null?void 0:a.judge_number)??null,this.blockedTriggers=(a==null?void 0:a.blocked_triggers)??[],this.roundQuestions=(a==null?void 0:a.round_questions)??[],this.judgeExit=(a==null?void 0:a.judge_exit)??null,this.inRound=!!(a!=null&&a.round_judge&&a.round_judge.accepted_at),this.isRegistered&&this.round&&this.inRound&&(this.activeGroupData=await m("get_my_active_group",{p_round_id:this.round.id}))}}catch(t){console.warn("Error loading the review dashboard:",t),this.loadError=x(t,"The review dashboard could not be loaded.")}finally{this.loading=!1,this.render()}}async act(e){this.busy=!0,this.render();try{await e()}catch(t){this.feedback={type:"error",text:x(t)}}finally{this.busy=!1,this.render()}}register(e){return this.act(async()=>{this.event&&(await Oe(this.event.id,e),this.editingFilters=!1,this.feedback={type:"success",text:this.isRegistered?"Your content filters are saved.":"You are registered as a judge!"},await this.load())})}answer(e,t){return this.act(async()=>{await Ye(e.round_id,t);const i=e.name;this.feedback=t?{type:"success",text:"Thank you! You are in "+i+". Your group will appear here when the round starts."}:{type:"info",text:"You won't get stories in "+i+". If you change your mind, switch to Yes."},await this.load()})}async openStory(e){this.loading=!0,this.render();try{const t=await m("get_assignment_detail",{p_assignment_id:e});if(this.detail=t,this.answers={...t.assignment.answers??{}},this.problems={},this.feedback=null,t.assignment.status==="assigned"){Dt(L());const i=qt(L(),e,t.questions);Object.keys(i).length&&(this.answers={...this.answers,...i},this.feedback={type:"info",text:"Your unfinished answers were restored."})}}catch(t){this.detail=null,this.feedback={type:"error",text:x(t,"This story could not be opened.")}}finally{this.loading=!1,this.render()}}async backToGroup(e=!0){this.detail=null,this.modal=null,this.problems={},e?await this.load():this.render()}submit(){if(this.detail){if(this.problems=ie(this.detail.questions,this.answers),Object.keys(this.problems).length){this.feedback={type:"error",text:"Please fix the highlighted questions."},this.render();return}this.act(async()=>{try{await We(this.detail.assignment.id,Nt(this.detail.questions,this.answers))}catch(e){if(await this.reloadChangedForm())return;throw e}ae(L(),this.detail.assignment.id),this.feedback={type:"success",text:"Review submitted. Thank you!"},await this.backToGroup()})}}async reloadChangedForm(){const e=this.detail;if(!e)return!1;let t;try{t=await m("get_assignment_detail",{p_assignment_id:e.assignment.id})}catch{return!1}return Lt(e.questions,t.questions)?(this.detail={...e,questions:t.questions},this.answers=Ct(t.questions,this.answers),ne(L(),e.assignment.id,this.answers),this.problems=ie(t.questions,this.answers),this.feedback={type:"info",text:"The organizers changed the review form while you were working. Your answers are kept; please check the highlighted questions and submit again."},!0):!1}setMoreGroups(e,t=!1){this.act(async()=>{if(!this.round)return;const i=await m("set_more_groups",{p_round_id:this.round.id,p_wants:e,p_give_back:t});this.modal=null,this.feedback=e?i.seated?{type:"success",text:"Another group of stories is on your dashboard."}:i.waiting?{type:"info",text:"You're in line for another group. It will appear here as soon as one is free."}:{type:"success",text:"When you finish this group, the next one comes to you."}:i.groups_given_back?{type:"info",text:"No more groups for you, and the stories you had not reviewed went to other judges. Your submitted reviews stay. Switch to Yes whenever you like."}:{type:"info",text:"No more groups for you after this. You can change that here whenever you like."},await this.load()})}render(){var e;if(this.loading){this.root.innerHTML='<div class="review-card" style="text-align: center; padding: 3rem 1rem;"><div style="font-size: 1.1rem; color: #64748b; font-weight: 500;">Loading…</div></div>';return}if(this.loadError){this.root.innerHTML=`<div class="review-card" style="text-align: center; padding: 3rem 1rem;"><h2 style="color: #991b1b;">The review dashboard could not be loaded</h2><p style="color: #64748b;">${p(this.loadError)}</p><button type="button" class="btn btn-secondary btn-retry">Try again</button></div>`,(e=this.$(".btn-retry"))==null||e.addEventListener("click",()=>void this.load());return}if(!this.event){this.root.innerHTML='<div class="review-card"><div class="alert alert-info">There is no event open for judging right now. Please check back later.</div></div>';return}this.detail?this.renderReader():!this.isRegistered||this.editingFilters?this.renderRegistration():this.renderDashboard()}eventPickerHtml(){var e;return this.openEvents.length<2?"":K(this.openEvents,(e=this.event)==null?void 0:e.id,{id:"event-select",attrs:this.busy?"disabled":""})}feedbackHtml(){return this.feedback?`<div class="alert alert-${this.feedback.type}">${p(this.feedback.text)}</div>`:""}get filtersEditable(){return!this.round||this.round.status==="planned"||this.round.status==="closed"}renderRegistration(){var t,i,r;const e=this.filtersEditable||!this.isRegistered;this.root.innerHTML=`
      <div class="review-card">
        <div class="header">
          <div class="title-group">
            <h1 class="title">${this.isRegistered?"My content filters":"Judge Registration"}</h1>
            <p class="subtitle">${p(((t=this.event)==null?void 0:t.title)||"Story Crowd-Review")}</p>
          </div>
          <span class="badge badge-info">${this.isRegistered?"Registered judge":"Open for judges"}</span>
        </div>
        ${this.eventPickerHtml()}
        ${this.feedbackHtml()}
        ${this.isRegistered?"":`<div class="alert alert-info"><strong>How crowd-reviewing works:</strong>
          <p style="margin: 0.5rem 0 0 0;">Volunteer judges get a group of 5 stories to read and score once submissions close. Reviews are blind: author names are never shown. Your scores decide which stories move on.</p></div>`}
        <div style="margin: 1.5rem 0;">
          <label style="display: block; font-weight: 700; margin-bottom: 0.5rem; color: #0f172a;">Triggers I do not want to read (my blocklist)</label>
          <p style="font-size: 0.85rem; color: #64748b; margin-top: 0; margin-bottom: 1rem;">
            You will never get a group that contains these triggers.
            ${e?"You can change this until the stories of a round are grouped.":"Grouping has started, so you can no longer change the filters yourself until this round is over. If you need to avoid another trigger, ask an organizer: they can add it for you."}
          </p>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            ${ke(this.triggers,this.blockedTriggers).map(a=>`
              <label style="display: flex; align-items: flex-start; gap: 0.65rem; ${e?"cursor: pointer;":""}">
                <input type="checkbox" class="trigger-cb" value="${p(a.slug)}" ${this.blockedTriggers.includes(a.slug)?"checked":""} ${e?"":"disabled"} style="margin-top: 0.2rem;" />
                <div><div style="font-weight: 600; font-size: 0.9rem; color: #0f172a;">${p(xe(a))}</div>
                ${a.description?`<div style="font-size: 0.8rem; color: #64748b;">${p(a.description)}</div>`:""}</div>
              </label>`).join("")}
          </div>
        </div>
        <div style="border-top: 1px solid #e2e8f0; padding-top: 1.25rem; display: flex; justify-content: flex-end; gap: 0.75rem;">
          ${this.isRegistered?'<button type="button" class="btn btn-secondary btn-cancel-filters">Back</button>':""}
          ${e?`<button type="button" class="btn btn-primary btn-register" ${this.busy?"disabled":""}>${this.isRegistered?"Save my filters":this.busy?"Registering…":"Register as a judge"}</button>`:""}
        </div>
      </div>`,(i=this.$(".btn-register"))==null||i.addEventListener("click",()=>{this.blockedTriggers=Array.from(this.$$(".trigger-cb:checked")).map(a=>a.value),this.register(this.blockedTriggers)}),(r=this.$(".btn-cancel-filters"))==null||r.addEventListener("click",()=>{this.editingFilters=!1,this.feedback=null,this.render()})}statusBadge(e){switch(e.status){case"submitted":return'<span class="badge badge-success">Reviewed</span>';case"skipped":return'<span class="badge badge-warning">Skipped</span>';case"dnf":return'<span class="badge badge-dnf">Did not finish</span>';default:return'<span class="badge badge-secondary">Not started</span>'}}waitingMessage(){var t,i;const e=(t=this.round)==null?void 0:t.status;if(!this.round)return"The review round has not been set up yet. Please check back soon.";if(!this.inRound&&this.round.number>1){const r=this.roundQuestions.find(a=>{var o;return a.round_id===((o=this.round)==null?void 0:o.id)});return r!=null&&r.left_out?`The organizers have picked the judges for ${this.round.name}, and you are not among them this time. Thank you for your reviews!`:(r==null?void 0:r.answer)==="no"?`You are not judging ${this.round.name}. Thank you for your earlier reviews!`:`Will you judge ${this.round.name}? Answer above.`}if(this.inRound&&this.round.number>1&&e!=="reviewing"&&e!=="closed")return e==="assigning"?`You are in ${this.round.name}. Your group will appear here as soon as the organizers release the groups.`:`You are in ${this.round.name}. Your group will appear here once the organizers have grouped the stories and released the groups.`;if(e==="closed")return"This round of reviewing is closed. Thank you for your help!";if(e==="reviewing"){const r=(i=this.activeGroupData)==null?void 0:i.round_judge;return r!=null&&r.more_requested_at?"You're in line for a group. It will appear here as soon as one is free.":r!=null&&r.wants_more&&r.intake==="open"?"No group for you right now. It will appear here as soon as one is free.":"No group for you right now."}return"Submissions are still underway. Once the stories are grouped and the groups are released, your group will appear here."}waitingActionsHtml(e){var t;return e?`<p class="more-hint">You're in line for another group: it will appear here as soon as one is free.
        <button type="button" class="link-btn btn-more-off">Don't send me another group</button></p>`:(t=this.activeGroupData)!=null&&t.can_request_more?`<div class="more-ask"><span>Would you like to read more stories?</span>
      <button type="button" class="btn btn-primary btn-sm btn-more-on" ${this.busy?"disabled":""}>Send me another group</button></div>`:""}emptyHeading(){var e;if(this.round&&this.round.number>1&&!this.inRound){const t=this.roundQuestions.find(i=>{var r;return i.round_id===((r=this.round)==null?void 0:r.id)});return t&&!t.left_out&&t.answer===null?"Your answer is needed":"Not judging this round"}return((e=this.round)==null?void 0:e.status)==="reviewing"&&this.inRound?"Waiting for a group":"You're all set"}renderDashboard(){var l,h,b,g,f,v,w,_,k;const e=(l=this.activeGroupData)==null?void 0:l.round_judge,t=!!(e!=null&&e.wants_more)&&(e==null?void 0:e.intake)==="open",i=(h=this.activeGroupData)==null?void 0:h.progress,r=this.activeGroupData,a=!!(r!=null&&r.has_group&&r.group),o=((b=r==null?void 0:r.group_assignment)==null?void 0:b.status)==="assigned",u=((g=this.round)==null?void 0:g.status)==="reviewing"&&this.inRound;this.root.innerHTML=`
      <div class="review-card">
        <div class="header">
          <div class="title-group">
            <h1 class="title">Judge Dashboard</h1>
            <p class="subtitle">${p(((f=this.event)==null?void 0:f.title)||"")}${this.round&&this.round.number>1?` · ${p(this.round.name)}`:""}</p>
          </div>
          <span class="badge badge-success">Judge #${this.judgeNumber??""}</span>
        </div>
        ${this.eventPickerHtml()}
        ${this.feedbackHtml()}
        ${this.roundQuestionsHtml()}
        <div class="status-bar">
          <div class="status-info">
            ${this.inRound?"":'<span class="badge badge-secondary">Not in this round</span>'}
            ${i?`<span style="font-size: 0.875rem; font-weight: 600; color: #334155;">${i.done} of ${i.total} stories done</span>`:""}
          </div>
          ${u&&o?`<div class="more-switch" role="group" aria-label="More groups after this one?">
            <span class="more-label">More groups after this one?</span>
            <button type="button" class="seg ${t?"on":""}" data-more="yes" aria-pressed="${t}" ${this.busy?"disabled":""}>Yes</button>
            <button type="button" class="seg ${t?"":"on"}" data-more="no" aria-pressed="${!t}" ${this.busy?"disabled":""}>No</button>
          </div>`:""}
        </div>
        ${u&&o?`<p class="more-hint">${t?"Yes: when you finish a group, the next one comes to you (as soon as one is free).":"No: you get no new group. Switch to Yes any time if you would like more stories to read."}</p>`:""}
        ${u&&!o?this.waitingActionsHtml(t):""}
        ${a?this.groupHtml():`
          <div style="text-align: center; padding: 2rem 1rem;">
            <div style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-bottom: 0.5rem;">${this.emptyHeading()}</div>
            <p style="color: #64748b; font-size: 0.95rem; max-width: 520px; margin: 0 auto 1.25rem auto; line-height: 1.5;">${p(this.waitingMessage())}</p>
          </div>`}
        <div style="border-top: 1px solid #e2e8f0; margin-top: 1rem; padding-top: 1rem; font-size: 0.85rem; color: #475569;">
          My content filters:
          ${this.blockedTriggers.length?this.blockedTriggers.map($=>{var S;return`<span class="trigger-tag">${p(((S=this.triggers.find(A=>A.slug===$))==null?void 0:S.label)??$)}</span>`}).join(""):'<span style="color:#059669; font-weight:600;">none, every trigger is fine</span>'}
          <button type="button" class="link-btn btn-edit-filters" style="margin-left: 0.5rem;">${this.filtersEditable?"Change":"View"}</button>
          ${this.judgeExit==="unregister"?`<div style="margin-top: 0.6rem;">Not able to judge after all?
            <button type="button" class="link-btn btn-exit" style="margin-left: 0.25rem;">Unregister as a judge</button></div>`:""}
        </div>
      </div>
      <div id="modal-container"></div>`,this.renderModal(),this.$$(".round-switch .seg").forEach($=>$.addEventListener("click",()=>{const S=this.roundQuestions.find(D=>D.round_id===$.getAttribute("data-round"));if(!S)return;const A=$.getAttribute("data-answer")==="yes";S.answer!==(A?"yes":"no")&&this.answer(S,A)})),this.$$(".more-switch .seg").forEach($=>$.addEventListener("click",()=>{const S=$.getAttribute("data-more")==="yes";if(S!==t){if(!S&&o){this.modal="no-more",this.renderModal();return}this.setMoreGroups(S)}})),(v=this.$(".btn-more-on"))==null||v.addEventListener("click",()=>this.setMoreGroups(!0)),(w=this.$(".btn-more-off"))==null||w.addEventListener("click",()=>this.setMoreGroups(!1)),(_=this.$(".btn-exit"))==null||_.addEventListener("click",()=>{this.modal="unregister",this.renderModal()}),(k=this.$(".btn-edit-filters"))==null||k.addEventListener("click",()=>{this.editingFilters=!0,this.feedback=null,this.render()}),this.$$(".btn-open-story").forEach($=>$.addEventListener("click",()=>{const S=$.getAttribute("data-id");S&&this.openStory(S)}))}roundQuestionsHtml(){return this.roundQuestions.filter(e=>!e.seated).map(e=>{if(e.left_out)return`<div class="alert alert-info">The organizers have picked the judges for ${p(e.name)}, and you are not among them this time. Thank you for your reviews!</div>`;const t=e.answer==="yes"?e.status==="reviewing"?"You are in. A group will appear here as soon as one is free.":"You are in. Your group will appear here when the round starts.":e.answer==="no"?"You will not get stories in this round. Switch to Yes if you change your mind.":"Please answer, so the organizers know who they can count on.";return`<div class="round-question">
        <div class="round-question-head">
          <div><strong>Will you judge ${p(e.name)} too?</strong>
            <div class="round-question-text">${p(e.name)} reads the stories that made it through the first round, in sets of 10.</div></div>
          <div class="more-switch round-switch" role="group" aria-label="Will you judge ${p(e.name)} too?">
            <button type="button" class="seg ${e.answer==="yes"?"on":""}" data-round="${p(e.round_id)}" data-answer="yes" aria-pressed="${e.answer==="yes"}" ${this.busy?"disabled":""}>Yes</button>
            <button type="button" class="seg ${e.answer==="no"?"on":""}" data-round="${p(e.round_id)}" data-answer="no" aria-pressed="${e.answer==="no"}" ${this.busy?"disabled":""}>No</button>
          </div>
        </div>
        <p class="round-question-hint">${p(t)}</p>
      </div>`}).join("")}groupHtml(){var t,i,r;const e=this.activeGroupData;return`
      <div style="margin-bottom: 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">
          <h2 style="font-size: 1.15rem; font-weight: 700; margin: 0; color: #0f172a;">Story group #${(t=e.group)==null?void 0:t.number}</h2>
          <div style="font-size: 0.8rem; color: #64748b;">Content warnings in this group:
            ${(r=(i=e.group)==null?void 0:i.trigger_slugs)!=null&&r.length?e.group.trigger_slugs.map(a=>{var o;return`<span class="trigger-tag">${p(((o=this.triggers.find(u=>u.slug===a))==null?void 0:o.label)??a)}</span>`}).join(""):'<span class="trigger-tag trigger-tag-neutral">none</span>'}
          </div>
        </div>
        <div class="stories-list">
          ${(e.stories??[]).map((a,o)=>`
            <div class="story-card">
              <div class="story-header">
                <div><div style="font-size: 0.8rem; font-weight: 700; color: #64748b; margin-bottom: 0.2rem;">STORY ${o+1}</div><h3 class="story-title">${p(a.title)}</h3></div>
                ${this.statusBadge(a)}
              </div>
              <p class="story-summary">${p(a.summary)}</p>
              <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem; flex-wrap: wrap; gap: 0.5rem;">
                <div>${a.trigger_slugs.map(u=>{var l;return`<span class="trigger-tag">${p(((l=this.triggers.find(h=>h.slug===u))==null?void 0:l.label)??u)}</span>`}).join("")}</div>
                ${a.status==="assigned"?`<button type="button" class="btn btn-primary btn-sm btn-open-story" data-id="${p(a.assignment_id)}">Read &amp; score</button>`:a.status==="submitted"?`<button type="button" class="btn btn-secondary btn-sm btn-open-story" data-id="${p(a.assignment_id)}">View my review</button>`:""}
              </div>
            </div>`).join("")}
        </div>

      </div>`}renderReader(){var r,a,o;const e=this.detail,t=e.assignment.status!=="assigned",i=[...e.questions].sort((u,l)=>u.position-l.position);this.root.innerHTML=`
      <div class="review-card">
        <div class="reader-header">
          <button type="button" class="btn btn-secondary btn-sm btn-back">← Back to my group</button>
          ${t?"":`<div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary btn-sm btn-cant">I can't review this story</button></div>`}
        </div>
        ${this.feedbackHtml()}
        <div style="margin: 1.5rem 0;">
          <h2 style="font-size: 1.4rem; font-weight: 700; color: #0f172a; margin: 0 0 0.5rem 0;">${p(e.story.title)}</h2>
          <div style="margin-bottom: 1rem;">${e.story.trigger_slugs.map(u=>{var l;return`<span class="trigger-tag">${p(((l=this.triggers.find(h=>h.slug===u))==null?void 0:l.label)??u)}</span>`}).join("")}</div>
          <div class="story-content-box">${U(e.story.content)}</div>
        </div>
        <div class="form-section">
          <h3 class="form-section-title">Your review</h3>
          ${Ae(i,this.answers,{readOnly:t,problems:this.problems})}
          ${t?"":`<div style="margin-top: 1.5rem; display: flex; justify-content: flex-end;">
            <button type="button" class="btn btn-primary btn-submit-review" ${this.busy?"disabled":""}>${this.busy?"Submitting…":"Submit review"}</button></div>`}
        </div>
      </div>
      <div id="modal-container"></div>`,this.renderModal(),(r=this.$(".btn-back"))==null||r.addEventListener("click",()=>void this.backToGroup()),(a=this.$(".btn-cant"))==null||a.addEventListener("click",()=>{this.modal="cant",this.renderModal()}),(o=this.$(".btn-submit-review"))==null||o.addEventListener("click",()=>this.submit()),t||this.bindQuestionInputs()}bindQuestionInputs(){const e=(t,i)=>{t&&(this.answers[t]=i,delete this.problems[t],this.detail&&ne(L(),this.detail.assignment.id,this.answers))};this.$$(".scale-btn").forEach(t=>t.addEventListener("click",()=>{var i;e(t.getAttribute("data-qid"),Number(t.getAttribute("data-val"))),(i=t.closest(".question-block"))==null||i.querySelectorAll(".scale-btn").forEach(r=>r.classList.remove("selected")),t.classList.add("selected")})),this.$$(".radio-input").forEach(t=>t.addEventListener("change",()=>e(t.name,t.value))),this.$$(".bool-input").forEach(t=>t.addEventListener("change",()=>e(t.getAttribute("data-qid"),t.value==="yes"))),this.$$(".multi-input").forEach(t=>t.addEventListener("change",()=>{const i=t.getAttribute("data-qid");e(i,Array.from(this.$$(".multi-input:checked")).filter(r=>r.getAttribute("data-qid")===i).map(r=>r.value))})),this.$$(".text-input").forEach(t=>t.addEventListener("input",()=>e(t.getAttribute("data-qid"),t.value)))}renderModal(){var u,l,h;const e=this.$("#modal-container");if(!e)return;if(!this.modal){e.innerHTML="";return}const t=(b,g,f,v,w=!1)=>`
      <div class="modal-overlay"><div class="modal">
        <h3 class="modal-title">${b}</h3><p class="modal-desc">${g}</p>
        ${f}
        <div id="modal-error" class="q-error"></div>
        <div class="modal-footer"><button type="button" class="btn btn-secondary btn-sm btn-cancel-modal">Cancel</button>
        <button type="button" class="btn ${w?"btn-danger-outline":"btn-primary"} btn-sm btn-confirm-modal">${v}</button></div>
      </div></div>`,i=(b,g,f=!0)=>`<div style="display:flex; flex-direction:column; gap:0.6rem; margin-bottom: 1rem;">${g.map((v,w)=>`<label style="display:flex; gap:0.5rem; align-items:flex-start; cursor:pointer;"><input type="radio" name="${b}" value="${v.value}" ${f&&w===0?"checked":""} /><span style="font-size:0.9rem; font-weight:600;">${p(v.label)}</span></label>`).join("")}</div>`,r=(b,g)=>`<textarea class="textarea-field" id="${b}" placeholder="${p(g)}"></textarea>`;if(this.modal==="cant"){const b=re(this.triggers,((u=this.detail)==null?void 0:u.story.trigger_slugs)??[]);e.innerHTML=t("I can't review this story","It counts as done for you. Tell us why: a trigger the author did not declare goes to the organizers, who check it; the other reasons help them read the results.",i("reason",O)+`<div id="flag-box"><div style="font-size:0.85rem; font-weight:600; margin-bottom:0.4rem;">Which triggers?</div><div style="display:flex; flex-wrap:wrap; gap:0.5rem 1rem; margin-bottom:1rem;">${b.length?b.map(g=>`<label style="font-size:0.85rem;"><input type="checkbox" class="flag-cb" value="${p(g.slug)}" /> ${p(g.label)}</label>`).join(""):'<span style="font-size:0.85rem; color:#64748b;">This story already declares every trigger on the list. If something else is missing, say what in the note: the organizers can add a trigger.</span>'}</div></div>`+r("note","Optional note for the organizers"),"Set it aside")}else this.modal==="unregister"?e.innerHTML=t("Unregister as a judge","Reviewing has not started, so nobody has read anything yet. Your registration for this event, your content filters for it and any group proposed for you are removed, and you will get no stories. Your own stories are not touched. You can register again until reviewing starts; you would get a new judge number.","","Unregister",!0):this.modal==="no-more"&&(e.innerHTML=t("No more groups after this one","You will not be given a new group. What about the stories in your group that you have not reviewed yet?",i("current",[{value:"keep",label:"Keep them: I will finish this group"},{value:"give",label:"Give them back, so other judges can read them (my submitted reviews stay)"}]),"Confirm"));const a=e.querySelector("#flag-box"),o=()=>{var g,f;const b=(g=e.querySelector('input[name="reason"]:checked'))==null?void 0:g.value;a&&(a.style.display=(f=O.find(v=>v.value===b))!=null&&f.needsTriggers?"block":"none")};e.querySelectorAll('input[name="reason"]').forEach(b=>b.addEventListener("change",o)),o(),(l=e.querySelector(".btn-cancel-modal"))==null||l.addEventListener("click",()=>{this.modal=null,this.renderModal()}),(h=e.querySelector(".btn-confirm-modal"))==null||h.addEventListener("click",()=>void this.confirmModal(e))}async confirmModal(e){var o,u,l;const t=((o=e.querySelector('input[name="reason"]:checked'))==null?void 0:o.value)??"",i=((u=e.querySelector("#note"))==null?void 0:u.value.trim())||null,r=e.querySelector("#modal-error"),a=e.querySelector(".btn-confirm-modal");a&&(a.disabled=!0);try{const h=this.modal;if(h==="cant"&&this.detail){const b=O.find(g=>g.value===t);if(!b)throw new Error("Please choose a reason.");if(b.kind==="skip"){const g=Array.from(e.querySelectorAll(".flag-cb:checked")).map(f=>f.value);if(b.needsTriggers&&g.length===0){if(!(re(this.triggers,this.detail.story.trigger_slugs).length===0))throw new Error("Please tick the trigger(s) you mean.");if(!i)throw new Error("Please say in the note what is missing.")}await Ge(this.detail.assignment.id,t,i,b.needsTriggers?g:[])}else await Be(this.detail.assignment.id,t,i);ae(L(),this.detail.assignment.id),this.feedback={type:"success",text:b.needsTriggers?"Set aside, and your trigger report is with the organizers. Thank you.":"Set aside. Thank you for telling us."},await this.backToGroup()}else h==="unregister"&&this.event?(await Fe(this.event.id),this.modal=null,this.feedback={type:"success",text:"You are no longer registered as a judge. You can register again until reviewing starts."},await this.load()):h==="no-more"&&this.setMoreGroups(!1,((l=e.querySelector('input[name="current"]:checked'))==null?void 0:l.value)==="give")}catch(h){r&&(r.textContent=x(h)),a&&(a.disabled=!1)}}}customElements.get("rgai-review")||customElements.define("rgai-review",Yt);const Ft=`
:host { display: block; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; color: #0f172a; max-width: 1040px; margin: 2rem auto; box-sizing: border-box; }
*, *::before, *::after { box-sizing: border-box; }
.admin-card { background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 2rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
.header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #e2e8f0; padding-bottom: 1.25rem; margin-bottom: 1.25rem; flex-wrap: wrap; gap: 1rem; }
.title { font-size: 1.5rem; font-weight: 700; margin: 0 0 0.25rem 0; }
.subtitle { font-size: 0.875rem; color: #64748b; margin: 0; }
h3 { font-size: 1.05rem; margin: 0 0 0.75rem 0; }
.badge { display: inline-flex; align-items: center; padding: 0.2rem 0.6rem; border-radius: 9999px; font-size: 0.75rem; font-weight: 600; background: #f1f5f9; color: #475569; }
.badge-admin { background: #fee2e2; color: #991b1b; } .badge-info { background: #e0f2fe; color: #0369a1; } .badge-success { background: #dcfce7; color: #15803d; } .badge-warning { background: #fef3c7; color: #b45309; }
.tabs { display: flex; gap: 0.25rem; border-bottom: 1px solid #e2e8f0; margin-bottom: 1.5rem; flex-wrap: wrap; }
.tab-btn { background: none; border: none; border-bottom: 2px solid transparent; padding: 0.6rem 1rem; font-size: 0.9rem; font-weight: 600; color: #64748b; cursor: pointer; }
.tab-btn:hover { color: #0f172a; } .tab-btn.active { color: #0284c7; border-bottom-color: #0284c7; }
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 0.4rem; padding: 0.5rem 1rem; border-radius: 8px; border: 1px solid transparent; font-size: 0.85rem; font-weight: 600; cursor: pointer; font-family: inherit; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-sm { padding: 0.3rem 0.65rem; font-size: 0.78rem; }
.btn-primary { background: #0284c7; color: #fff; } .btn-primary:hover:not(:disabled) { background: #0369a1; }
.btn-success { background: #059669; color: #fff; } .btn-success:hover:not(:disabled) { background: #047857; }
.btn-danger { background: #fff; border-color: #fca5a5; color: #b91c1c; } .btn-danger:hover:not(:disabled) { background: #fef2f2; }
.btn-secondary { background: #f1f5f9; border-color: #cbd5e1; color: #334155; } .btn-secondary:hover:not(:disabled) { background: #e2e8f0; }
.alert { padding: 0.75rem 1rem; border-radius: 8px; margin-bottom: 1rem; font-size: 0.875rem; line-height: 1.45; }
.alert-info { background: #eff6ff; border: 1px solid #bfdbfe; color: #1e40af; } .alert-success { background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; }
.alert-error { background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; } .alert-warning { background: #fffbeb; border: 1px solid #fde68a; color: #92400e; }
.section { border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.25rem; margin-bottom: 1.25rem; }
.section.done { background: #f8fafc; }
.step-head { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; }
.step-num { width: 1.75rem; height: 1.75rem; border-radius: 50%; background: #e2e8f0; color: #334155; display: inline-flex; align-items: center; justify-content: center; font-weight: 700; font-size: 0.85rem; flex: none; }
.step-num.ok { background: #059669; color: #fff; } .step-num.now { background: #0284c7; color: #fff; }
.form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.9rem 1.25rem; }
.field label { display: block; font-size: 0.78rem; font-weight: 700; color: #475569; margin-bottom: 0.25rem; }
.field input, .field select, .field textarea { width: 100%; padding: 0.5rem 0.65rem; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; font-size: 0.875rem; background-color: #fff; }
select { appearance: none; -webkit-appearance: none; padding: 0.4rem 2.1rem 0.4rem 0.65rem; border: 1px solid #cbd5e1; border-radius: 8px; font: inherit; font-size: 0.875rem; background-color: #fff; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%2364748b' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 0.7rem center; background-size: 12px 8px; }
.field select { padding-right: 2.1rem; }
.field .hint { font-size: 0.75rem; color: #64748b; margin-top: 0.2rem; }
.row { display: flex; gap: 0.6rem; align-items: center; flex-wrap: wrap; }
.metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 0.75rem; margin-bottom: 1.25rem; }
.metric { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 0.85rem 1rem; }
.metric b { display: block; font-size: 1.5rem; line-height: 1.2; } .metric span { font-size: 0.78rem; color: #64748b; }
table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
th { text-align: left; font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.03em; color: #64748b; padding: 0.5rem 0.6rem; border-bottom: 1px solid #e2e8f0; white-space: nowrap; }
td { padding: 0.55rem 0.6rem; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
td.num, th.num { text-align: right; font-variant-numeric: tabular-nums; }
.table-wrap { overflow-x: auto; }
.tag { display: inline-block; padding: 0.1rem 0.45rem; margin: 0 0.25rem 0.25rem 0; border-radius: 6px; background: #fff7ed; color: #9a3412; border: 1px solid #fed7aa; font-size: 0.72rem; font-weight: 600; }
.tag-none { background: #f1f5f9; color: #64748b; border-color: #e2e8f0; }
.group-card { border: 1px solid #e2e8f0; border-radius: 10px; margin-bottom: 0.75rem; }
.group-card > header { display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; padding: 0.65rem 0.9rem; background: #f8fafc; border-bottom: 1px solid #e2e8f0; flex-wrap: wrap; border-radius: 10px 10px 0 0; }
.group-card .story { display: flex; justify-content: space-between; gap: 0.75rem; padding: 0.5rem 0.9rem; border-bottom: 1px solid #f1f5f9; flex-wrap: wrap; align-items: center; }
.group-card .story:last-child { border-bottom: none; }
.empty { text-align: center; color: #64748b; padding: 1.5rem; }
.event-img { max-width: 220px; max-height: 120px; border-radius: 8px; border: 1px solid #e2e8f0; display: block; margin-top: 0.5rem; }
.muted { color: #64748b; font-size: 0.82rem; }
.good { color: #15803d; font-weight: 600; } .bad { color: #b91c1c; font-weight: 600; }
.modal-overlay { position: fixed; inset: 0; background: rgba(15,23,42,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999; padding: 1rem; }
.modal { background: #fff; border-radius: 12px; padding: 1.5rem; max-width: 520px; width: 100%; max-height: 90vh; overflow-y: auto; }
/* a fixed width: a select is otherwise as wide as its longest option (a judge's name), row by row */
.seat-select { width: 10rem; max-width: 100%; text-overflow: ellipsis; }
details.exclusions { margin-top: 0.4rem; }
details.exclusions > summary { cursor: pointer; }
details.exclusions ul { margin: 0.3rem 0 0 1.2rem; padding: 0; }
details.exclusions li { margin: 0.2rem 0; }
details.exclusions li ul { margin: 0.1rem 0 0.3rem 1.1rem; list-style: circle; }
.th-hint { border-bottom: 1px dotted #94a3b8; cursor: help; }
/* wide tables: headers may wrap and cells are tighter, so the table fits the page instead of scrolling sideways */
.judges-table th, .compact-table th { white-space: normal; vertical-align: bottom; }
.judges-table th, .judges-table td, .compact-table th, .compact-table td { padding-left: 0.45rem; padding-right: 0.45rem; }
.judges-table td { vertical-align: middle; }
.nowrap { white-space: nowrap; }
/* takes the width left over, on one line; max-width: 0 lets the cell shrink so the ellipsis can show */
.trigger-list { width: 100%; max-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.row-actions { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }
.link-action { background: none; border: none; padding: 0; font: inherit; font-size: 0.8rem; font-weight: 600; color: #0284c7; cursor: pointer; white-space: nowrap; }
.link-action:hover { text-decoration: underline; } .link-action:disabled { color: #94a3b8; cursor: default; }
.block-picks { display: flex; flex-wrap: wrap; gap: 0.5rem 1rem; margin: 0.75rem 0 1.25rem; font-size: 0.875rem; }
.block-picks label.already { color: #64748b; }
details.history { margin-top: 2rem; font-size: 0.85rem; color: #64748b; }
details.history > summary { cursor: pointer; }
details.history .table-wrap { margin-top: 0.75rem; }
`,d=n=>p(n==null?"":String(n));function T(n){if(!n)return"";const s=new Date(n);return Number.isNaN(s.getTime())?"":s.toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"})}function oe(n){if(!n)return"";const s=new Date(n);if(Number.isNaN(s.getTime()))return"";const e=t=>String(t).padStart(2,"0");return`${s.getFullYear()}-${e(s.getMonth()+1)}-${e(s.getDate())}T${e(s.getHours())}:${e(s.getMinutes())}`}function de(n){if(!n)return null;const s=new Date(n);return Number.isNaN(s.getTime())?null:s.toISOString()}const N=(n,s)=>n.length?n.map(e=>{var t;return`<span class="tag">${d(((t=s.find(i=>i.slug===e))==null?void 0:t.label)??e)}</span>`}).join(""):'<span class="tag tag-none">none</span>',y=(n,s,e=!0)=>`<th class="${e?"num":""}"><span class="th-hint" title="${d(s)}">${d(n)}</span></th>`,Ot=n=>{if(!n.length)return 0;const s=[...n].sort((t,i)=>t-i),e=Math.floor(s.length/2);return s.length%2?s[e]:(s[e-1]+s[e])/2},Wt=[["already_given","was given one of its stories before"],["trigger","avoids one of its triggers"],["own_story","wrote one of its stories"],["seated_before","already had a seat in it"]];class Gt{constructor(){c(this,"id","capacity");c(this,"label","Capacity");c(this,"groups",[]);c(this,"seats",[]);c(this,"judges",[]);c(this,"results",new Map);c(this,"preview",new Map);c(this,"seatable",new Map);c(this,"exclusions",new Map)}async load(s){if(this.groups=[],this.seats=[],this.judges=[],this.results.clear(),this.preview.clear(),this.seatable.clear(),this.exclusions.clear(),!s.round)return;const e=s.round.id,[t,i,r,a,o,u,l]=await Promise.all([we(e),ye(e),J(e),X(e),ve(e),St(e),jt(e)]);this.judges=t,this.groups=i,this.seats=r;for(const h of a)this.results.set(h.group_id,h);for(const h of o.groups??[])this.preview.set(h.group_id,h);for(const h of u)this.seatable.has(h.group_id)||this.seatable.set(h.group_id,new Set),this.seatable.get(h.group_id).add(h.user_id);for(const h of l)this.exclusions.has(h.user_id)||this.exclusions.set(h.user_id,[]),this.exclusions.get(h.user_id).push(h)}exclusionHtml(s){const e=this.exclusions.get(s.user_id)??[],t=Wt.map(([i,r])=>{const a=e.filter(l=>l.reason===i).sort((l,h)=>l.group_number-h.group_number);if(!a.length)return"";const o=a.length<=3,u=a.map(l=>{const h=l.detail?d(l.detail):"";return o&&h?`group ${l.group_number} (${h})`:`<span title="${h}">group ${l.group_number}</span>`}).join(", ");return`<li>${d(r)}: ${u}</li>`}).filter(Boolean);return`<li><b>${d(s.display_name)}</b><ul>${t.length?t.join(""):"<li>no group is open yet</li>"}</ul></li>`}render(s){var o,u;if(!s.round)return'<div class="empty">Create the round on the “Round setup” tab first.</div>';const e=(o=s.dashboard)==null?void 0:o.capacity,t=(u=s.dashboard)==null?void 0:u.stats,i=s.round.target_judges_per_group,r=[...this.preview.values()].map(l=>l.eligible_judges_count),a=this.judges.filter(l=>l.accepted_at&&l.eligible_groups===0&&l.groups_held===0&&(l.groups_completed+l.groups_left===0||l.wants_more)&&this.groups.some(h=>h.status!=="draft"));return`
      <div class="metrics">
        <div class="metric"><b>${(e==null?void 0:e.seats_filled)??0} / ${(e==null?void 0:e.seats_needed)??0}</b><span>seats filled / needed</span></div>
        <div class="metric"><b class="${((e==null?void 0:e.shortfall_seats)??0)>0?"bad":"good"}">${(e==null?void 0:e.shortfall_seats)??0}</b><span>seats short</span></div>
        <div class="metric"><b>${(e==null?void 0:e.registered_judges)??0}</b><span>judges (${(e==null?void 0:e.unrestricted_judges)??0} unrestricted)</span></div>
        <div class="metric"><b>${(e==null?void 0:e.waiting_more)??0}</b><span>waiting for another group</span></div>
        <div class="metric"><b>${(e==null?void 0:e.paused_judges)??0}</b><span>paused</span></div>
        <div class="metric"><b>${(t==null?void 0:t.complete_groups)??0} / ${(t==null?void 0:t.total_groups)??0}</b><span>groups complete</span></div>
        <div class="metric"><b>${(t==null?void 0:t.total_reviews)??0}</b><span>reviews (${(t==null?void 0:t.total_skips)??0} skipped, ${(t==null?void 0:t.total_dnfs)??0} did not finish)</span></div>
        ${r.length?`<div class="metric"><b>${Math.min(...r)} / ${Ot(r)}</b><span>eligible judges per group, min / median</span></div>`:""}
      </div>
      ${a.length?`<div class="alert alert-warning"><b>${a.length} judge${a.length===1?"":"s"} cannot be seated on any group:</b> ${a.map(l=>d(l.display_name)).join(", ")}.
        <details class="exclusions"><summary>Why, judge by judge</summary><ul>${a.map(l=>this.exclusionHtml(l)).join("")}</ul></details></div>`:""}
      <div class="section"><h3>Groups</h3>${this.groupsTable(s,i)}</div>
      <div class="section"><h3>Judges</h3>${this.judgesTable()}</div>
      <div class="section"><h3>Seats</h3>${this.seatsTable(s)}</div>`}groupsTable(s,e){if(!this.groups.length)return'<div class="empty">No groups yet. Draft them on the “Round setup” tab.</div>';const t=i=>this.judges.filter(r=>{var a;return(a=this.seatable.get(i))==null?void 0:a.has(r.user_id)}).map(r=>{const a=r.intake==="paused"?" (paused)":r.waiting_since?" (waiting for more)":"";return`<option value="${d(r.user_id)}">#${d(r.judge_number??"?")} ${d(r.display_name)}${a}</option>`}).join("");return`<div class="table-wrap"><table class="compact-table"><thead><tr><th>Group</th><th>Status</th><th>Warnings</th><th class="num">Seats</th><th class="num">Eligible judges</th><th class="num">Reviews per story</th><th>Actions</th></tr></thead><tbody>
      ${this.groups.map(i=>{var h;const r=this.results.get(i.group_id),a=(r==null?void 0:r.stories.map(b=>b.submitted_count))??[],o=(h=this.preview.get(i.group_id))==null?void 0:h.eligible_judges_count,u=i.status==="open"||i.status==="complete",l=u?t(i.group_id):"";return`<tr><td><b>${i.number}</b></td><td><span class="badge ${i.status==="complete"?"badge-success":i.status==="open"?"badge-info":""}">${d(i.status)}</span></td>
          <td>${N(i.trigger_slugs,s.triggers)}</td>
          <td class="num ${i.seats<e?"bad":"good"}">${i.seats} / ${e}</td><td class="num ${o!==void 0&&o<e?"bad":""}">${o??""}</td>
          <td class="num">${a.length?`${Math.min(...a)}–${Math.max(...a)} (min ${s.round.min_reviews_per_story})`:""}</td>
          <td>${u?`<div class="row">${l?`<select class="seat-select" aria-label="Seat a judge in group ${i.number}" data-action="assign-seat" data-group="${d(i.group_id)}" ${s.busy?"disabled":""}><option value="">Seat a judge…</option>${l}</select>`:'<span class="muted no-seatable" title="Every judge either wrote a story here, blocked one of its triggers, already sat in it or still has an unfinished group">No judge can take it now</span>'}
            ${i.status==="open"?`<button type="button" class="btn btn-secondary btn-sm" data-action="force-complete" data-group="${d(i.group_id)}" ${s.busy?"disabled":""}>Mark complete</button>`:""}</div>`:""}</td></tr>`}).join("")}</tbody></table></div>`}judgesTable(){return this.judges.length?`<div class="table-wrap"><table class="compact-table"><thead><tr><th class="num">#</th><th>Judge</th>${y("Triggers","How many triggers they do not want to read (hover a number for the list)")}${y("Reviewing","Active, or paused because they stopped judging (they get no new group)",!1)}${y("Wants more","Their answer to “More groups after this one?” When they finish a group with this ticked, they are given another one, or wait in line until one has room (hover a tick to see since when).",!1)}${y("Held","Groups they are reading now")}${y("Done","Groups they finished")}${y("Gave back","Groups they left before finishing")}${y("Reviews","Reviews they submitted")}${y("Skipped","Stories they skipped (could not review)")}${y("Didn’t finish","Stories they marked as not finished")}${y("Could still take","Groups they could still be seated in: open, without their own story, a trigger they avoid, or a story they already read. Room and the daily limit are not counted.")}</tr></thead><tbody>
      ${this.judges.map(s=>`<tr><td class="num">${d(s.judge_number??"")}</td><td class="nowrap">${d(s.display_name)}</td>
        <td class="num" title="${d((s.blocked_triggers??[]).join(", "))}">${s.blocked_count??0}</td>
        <td>${s.intake==="paused"?`<span class="badge badge-warning">paused${s.pause_reason?`: ${d(s.pause_reason)}`:""}</span>`:"active"}</td>
        <td title="${s.waiting_since?`In line for a group since ${d(T(s.waiting_since))}`:""}"><input type="checkbox" class="wants-more" disabled ${s.wants_more?"checked":""} aria-label="${s.wants_more?"Wants more groups":"Does not want more groups"}"></td>
        <td class="num">${s.groups_held}</td><td class="num">${s.groups_completed}</td><td class="num">${s.groups_left}</td><td class="num">${s.submitted_count}</td><td class="num">${s.skipped_count}</td><td class="num">${s.dnf_count}</td>
        <td class="num ${s.eligible_groups===0&&s.accepted_at?"bad":""}">${s.eligible_groups}</td></tr>`).join("")}</tbody></table></div>`:'<div class="empty">No judges have registered yet.</div>'}seatsTable(s){if(!this.seats.length)return'<div class="empty">No seats yet.</div>';const e=s.round.reminder_after_days;return`<div class="table-wrap"><table class="compact-table"><thead><tr><th>Group</th><th>Judge</th><th>Status</th><th>Source</th><th class="num">Progress</th><th>Since</th><th></th></tr></thead><tbody>
      ${this.seats.map(t=>{const i=t.assigned_count+t.submitted_count+t.skipped_count+t.dnf_count,r=(Date.now()-Date.parse(t.assigned_at))/864e5,a=t.status==="assigned"&&!t.first_opened_at&&r>=e;return`<tr><td>${t.group_number}</td><td>${d(t.judge_name)}</td>
          <td>${d(t.status)}${t.release_reason?` (${d(t.release_reason)})`:""}${t.left_reason?` (${d(t.left_reason)})`:""}${a?` <span class="badge badge-warning">not opened for ${Math.floor(r)} days</span>`:""}</td>
          <td>${d(t.source)}</td><td class="num">${t.submitted_count+t.skipped_count+t.dnf_count} / ${i}</td><td>${d(T(t.assigned_at))}</td>
          <td>${t.status==="assigned"?`<div class="row"><button type="button" class="btn btn-secondary btn-sm" data-action="nudge" data-judge="${d(t.judge_id)}" title="Queue a reminder email" ${s.busy?"disabled":""}>Nudge</button>
            <button type="button" class="btn btn-danger btn-sm" data-action="release-seat" data-seat="${d(t.seat_id)}" ${s.busy?"disabled":""}>Release</button></div>`:""}</td></tr>`}).join("")}</tbody></table></div>`}async onAction(s,e,t){var i,r;switch(s){case"assign-seat":{const a=e.getAttribute("data-group")??"",o=e.value;if(!o)return;const u=((i=this.judges.find(h=>h.user_id===o))==null?void 0:i.display_name)??"The judge",l=((r=this.groups.find(h=>h.group_id===a))==null?void 0:r.number)??"";return t.run(async()=>{const h=await xt(a,o);return u+` is seated in group ${l}${h.released?": the stories are on their dashboard and an email is queued":""}.`})}case"force-complete":return confirm("Mark this group complete? It will count as done even if some stories have fewer reviews than the minimum.")?t.run(async()=>(await Et(e.getAttribute("data-group")??""),"Group marked complete.")):void 0;case"release-seat":return confirm("Release this seat? The stories the judge has not reviewed go back to the pool; their submitted reviews stay.")?t.run(async()=>(await _e(e.getAttribute("data-seat")??"",null),"Seat released.")):void 0;case"nudge":{const a=e.getAttribute("data-judge")??"";return t.run(async()=>(await vt(t.round.id,a)).queued?"A reminder is queued. Send the queued emails on the Emails tab.":"A reminder was already queued for this seat today.")}}}}const W=[{id:"all",label:"All",test:()=>!0},{id:"yes",label:"Said Yes",test:n=>n.answer==="yes"&&!n.left_out},{id:"none",label:"No answer yet",test:n=>n.answer===null},{id:"no",label:"Said No",test:n=>n.answer==="no"},{id:"left-out",label:"Left out",test:n=>n.left_out}];class Bt{constructor(){c(this,"id","judges");c(this,"label","Judges");c(this,"candidates",[]);c(this,"unregistered",[]);c(this,"filter","all");c(this,"blockFor",null)}async load(s){this.candidates=s.round?await st(s.round.id):[],this.unregistered=s.event?await bt(s.event.id):[]}render(s){const e=s.round;if(!e)return'<div class="empty">Create the round on the “Setup” tab first.</div>';const t=e.number>1,i=this.candidates.filter(o=>o.in_round).length,r=e.name,a=t?"Every registered judge is asked “Will you judge "+r+" too?” on their judge page, and by email (send it from the Emails tab). Those who say Yes are in. To leave someone out, use “Leave out”: their record from the earlier rounds is beside each name.":"Everyone who registers as a judge is in round 1.";return`
      <div class="metrics">
        <div class="metric"><b>${this.candidates.length}</b><span>registered judges</span></div>
        ${t?`<div class="metric"><b class="${i?"good":""}">${i}</b><span>in ${d(e.name)}</span></div>`:""}
      </div>
      <p class="muted">${d(a)} A judge who needs to avoid another trigger can ask you: use “Add triggers”.</p>
      <div class="section">
        ${t?this.filterTabs():""}
        ${this.table(s)}
      </div>
      ${this.blockDialog(s)}
      ${this.unregisteredSection()}`}filterTabs(){return`<div class="tabs" role="group" aria-label="Which judges">${W.map(s=>{const e=this.candidates.filter(s.test).length;return`<button type="button" class="tab-btn ${this.filter===s.id?"active":""}" data-action="judge-filter" data-filter="${s.id}" aria-pressed="${this.filter===s.id}">${d(s.label)} (${e})</button>`}).join("")}</div>`}visible(s){var t;if((((t=s.round)==null?void 0:t.number)??1)===1)return this.candidates;const e=W.find(i=>i.id===this.filter)??W[0];return this.candidates.filter(e.test)}table(s){const e=s.round,t=e.number>1,i=e.status==="closed",r=e.status!=="planned";if(!this.candidates.length)return'<div class="empty">Nobody has registered as a judge yet.</div>';const a=this.visible(s);if(!a.length)return'<div class="empty">Nobody here.</div>';const o=g=>(g.blocked_triggers??[]).map(f=>{var v;return((v=s.triggers.find(w=>w.slug===f))==null?void 0:v.label)??f}).join(", "),u=e.name,l="Their answer to “Will you judge "+u+" too?”",h=r?"How many of the sets of "+u+" they could take: their triggers, their own stories and stories they already reviewed rule out the others":"How many sets they could take, once the stories are grouped";return`<div class="table-wrap"><table class="judges-table"><thead><tr>${t?`<th class="num">#</th><th>Judge</th>${y("Answer",l,!1)}
         ${y("Reviews","Reviews they submitted in the earlier rounds")}
         ${y("Didn’t finish","Stories they set aside without a review in the earlier rounds (too long, lost interest…): “did not finish”")}
         ${y("Skipped","Stories they skipped in the earlier rounds: a trigger the author did not declare, or a conflict of interest")}
         ${y("Gave back","Groups they gave back before finishing them, in the earlier rounds")}
         ${y("Comment","Average length of their written comments, in characters")}
         ${y("Triggers","How many triggers they do not want to read (hover a number for the list)")}
         ${y("Sets",h)}
         <th></th>`:`<th class="num">#</th><th>Judge</th>${y("Triggers","The triggers they do not want to read (hover a list cut short to see all of it)",!1)}<th></th>`}</tr></thead><tbody>
      ${a.map(g=>{const f=g.left_out?'<span class="badge badge-warning">left out</span>':g.answer==="yes"?'<span class="badge badge-success">Yes</span>':g.answer==="no"?'<span class="badge">No</span>':'<span class="muted" title="No answer yet">—</span>',v=[t&&!i&&g.answer==="yes"&&!g.left_out&&g.seats===0?`<button type="button" class="link-action" data-action="leave-out" data-judge="${d(g.user_id)}" ${s.busy?"disabled":""}>Leave out</button>`:"",t&&!i&&g.left_out?`<button type="button" class="link-action" data-action="include" data-judge="${d(g.user_id)}" ${s.busy?"disabled":""}>Include again</button>`:"",`<button type="button" class="link-action" data-action="block-more" data-judge="${d(g.user_id)}" title="Add triggers to this judge's list, at their request">Add triggers</button>`].filter(Boolean).join(""),w=`<td class="num" title="${d(o(g))}">${g.blocked_count}</td>`,_=o(g),k=_?`<td class="trigger-list" title="${d(_)}">${d(_)}</td>`:'<td class="trigger-list muted">none</td>';return t?`<tr><td class="num">${d(g.judge_number)}</td><td class="nowrap">${d(g.display_name)}</td><td class="nowrap">${f}</td>
              <td class="num">${g.earlier_reviews}</td><td class="num">${g.earlier_dnf}</td><td class="num">${g.earlier_skips}</td><td class="num">${g.earlier_groups_left}</td>
              <td class="num">${g.avg_comment_length||""}</td>${w}
              <td class="num ${r&&g.eligible_sets===0?"bad":""}">${r?g.eligible_sets:"–"}</td>
              <td><div class="row-actions">${v}</div></td></tr>`:`<tr><td class="num">${d(g.judge_number)}</td><td class="nowrap">${d(g.display_name)}</td>${k}<td><div class="row-actions">${v}</div></td></tr>`}).join("")}
      </tbody></table></div>`}blockDialog(s){const e=this.blockFor,t=e&&this.candidates.find(u=>u.user_id===e.judgeId);if(!e||!t)return"";const i=new Set(t.blocked_triggers??[]),r=s.triggers.filter(u=>u.active||i.has(u.slug)),a=r.some(u=>!i.has(u.slug)),o=e.ask;return`<div class="modal-overlay" data-action="block-cancel"><div class="modal" role="dialog" aria-modal="true" aria-label="Add triggers">
      <h3 style="margin-top:0;">Add triggers for ${d(t.display_name)}</h3>
      <p class="muted">Judges cannot change their triggers while a round is being grouped or read. When a judge asks, you can <b>add</b> triggers here; nothing is ever taken off. Their seats on groups with an added trigger are released (the stories go back to the pool), unless they already opened a story of the seat: then you choose.</p>
      ${o?`<div class="alert alert-warning"><b>${d(o.seats_opened??0)}</b> of the seats affected ${o.seats_opened===1?"has":"have"} a story the judge already opened${o.seats_unopened?`; ${d(o.seats_unopened)} more ${o.seats_unopened===1?"seat is":"seats are"} unopened and will be released either way`:""}. Release the opened ${o.seats_opened===1?"seat":"seats"} too (the opened story stays unreviewed by this judge), or keep ${o.seats_opened===1?"it":"them"}?
        <div class="row" style="margin-top:0.6rem;"><button type="button" class="btn btn-danger btn-sm" data-action="block-confirm" data-choice="release" ${s.busy?"disabled":""}>Release the opened seats too</button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="block-confirm" data-choice="keep" ${s.busy?"disabled":""}>Keep the opened seats</button></div></div>`:""}
      <div class="block-picks">${r.map(u=>i.has(u.slug)?`<label class="already" title="They avoid it already (triggers are never taken off)"><input type="checkbox" checked disabled data-slug="${d(u.slug)}" /> ${d(u.label)}</label>`:`<label><input type="checkbox" data-action="block-pick" data-slug="${d(u.slug)}" ${e.picked.has(u.slug)?"checked":""} ${o?"disabled":""} /> ${d(u.label)}</label>`).join("")}</div>
      ${a?"":'<p class="muted">They already avoid every active trigger.</p>'}
      <div class="row" style="justify-content:flex-end;"><button type="button" class="btn btn-secondary" data-action="block-cancel">Cancel</button>
        <button type="button" class="btn btn-primary" data-action="block-add" ${s.busy||!e.picked.size||o?"disabled":""}>Add ${e.picked.size||""} ${e.picked.size===1?"trigger":"triggers"}</button></div>
    </div></div>`}unregisteredSection(){return this.unregistered.length?`<details class="history"><summary>${this.unregistered.length} ${this.unregistered.length===1?"judge":"judges"} unregistered <span class="muted">(this is why some judge numbers are missing: they are not reused)</span></summary>
      <div class="table-wrap"><table><thead><tr><th>When</th><th>Judge</th><th class="num">#</th><th>Round 1 was</th><th class="num">Seats removed</th></tr></thead><tbody>
        ${this.unregistered.map(s=>`<tr><td>${d(T(s.unregistered_at))}</td><td>${d(s.display_name??"(account deleted)")}</td><td class="num">${d(s.judge_number)}</td><td>${d(s.round_status??"not created yet")}</td><td class="num">${s.seats_removed}</td></tr>`).join("")}
      </tbody></table></div></details>`:""}async addBlocks(s,e){var r;const t=this.blockFor,i=(r=s.event)==null?void 0:r.id;if(!(!t||!i))return s.run(async()=>{const a=await dt(i,t.judgeId,[...t.picked],e);if(a.needs_choice){t.ask=a;return}this.blockFor=null;const o=a.seats_released??0,u=a.seats_kept??0;return`Triggers added. ${o} ${o===1?"seat":"seats"} released${u?`, ${u} kept (a story was already opened)`:""}.`})}async onAction(s,e,t){var r;const i=t.round;if(i)switch(s){case"judge-filter":return this.filter=e.getAttribute("data-filter")??"all",t.rerender();case"leave-out":case"include":{const a=e.getAttribute("data-judge")??"",o=((r=this.candidates.find(l=>l.user_id===a))==null?void 0:r.display_name)??"The judge",u=s==="include";return t.run(async()=>{await it(i.id,a,u);const l=i.name;return o+(u?" is in "+l+" again.":" is left out of "+l+". Their page says so; “Include again” undoes it.")})}case"block-more":return this.blockFor={judgeId:e.getAttribute("data-judge")??"",picked:new Set,ask:null},t.rerender();case"block-cancel":return this.blockFor=null,t.rerender();case"block-pick":{const a=e.getAttribute("data-slug")??"";return this.blockFor?(e.checked?this.blockFor.picked.add(a):this.blockFor.picked.delete(a),t.rerender()):void 0}case"block-add":return this.addBlocks(t,"ask");case"block-confirm":return this.addBlocks(t,e.getAttribute("data-choice")==="release"?"release":"keep")}}}class Pt{constructor(){c(this,"id","emails");c(this,"label","Emails");c(this,"summary",null);c(this,"lastSend",null)}async load(){this.summary=await mt()}render(s){const e=this.summary,t=this.lastSend;return`
      <div class="metrics">
        <div class="metric"><b class="${e&&e.due_now?"bad":""}">${(e==null?void 0:e.due_now)??0}</b><span>ready to send now</span></div>
        <div class="metric"><b>${(e==null?void 0:e.waiting_later)??0}</b><span>waiting for a later try</span></div>
        <div class="metric"><b class="${e&&e.failed?"bad":""}">${(e==null?void 0:e.failed)??0}</b><span>given up on</span></div>
        <div class="metric"><b class="${e&&e.sent_last_day?"good":""}">${(e==null?void 0:e.sent_last_day)??0}</b><span>sent in the last 24 hours</span></div>
      </div>
      <div class="section">
        <h3>Send the queued emails</h3>
        <p class="muted">The messages are written when something happens (the groups are released, a judge finishes a group, a new round asks the judges whether they will judge it) and wait here. Each press sends up to 50 of the ones that are ready. Check your provider's daily limit first: a free plan allows 100 to 300 a day.</p>
        <div class="row">
          <button type="button" class="btn btn-primary" data-action="send-emails" ${s.busy||!(e!=null&&e.due_now)?"disabled":""}>Send ${e!=null&&e.due_now?`${Math.min(e.due_now,50)} of the ${e.due_now} `:""}ready emails</button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="refresh-emails" ${s.busy?"disabled":""}>Refresh</button>
        </div>
        ${t?`<p style="margin-bottom:0;">Last press: <b>${t.sent}</b> sent${t.failed?`, <b class="bad">${t.failed}</b> failed (they are tried again later)`:""}.</p>`:""}
        ${e&&e.waiting_later?`<div class="alert alert-info" style="margin-top: 1rem; margin-bottom: 0;"><b>${e.waiting_later}</b> ${e.waiting_later===1?"message is":"messages are"} waiting for a later try${e.next_try_at?`, the first one from ${d(T(e.next_try_at))}`:""}.
          After a failure the wait grows (5 minutes, 30 minutes, 2 hours, 8 hours, then a day).${e.throttled?` ${e.throttled} failed because the provider's sending limit was reached; those are kept for up to 48 hours, so a daily limit has time to clear.`:""}</div>`:""}
      </div>
      ${e&&e.failed?`<div class="section">
        <h3>Messages given up on</h3>
        <p class="muted">${e.failed} ${e.failed===1?"message was":"messages were"} given up on (five failures, or the provider's limit for 48 hours). The usual causes are a wrong or missing email setting (docs/email-setup.md) or a daily limit that was reached. After fixing the cause, put them back in the queue.</p>
        <button type="button" class="btn btn-secondary" data-action="retry-failed" ${s.busy?"disabled":""}>Retry the ${e.failed} failed ${e.failed===1?"message":"messages"}</button>
      </div>`:""}
      <div class="section">
        <h3>Remind judges who have not opened their group</h3>
        ${s.round?`<p class="muted">Queues one reminder (once a day at most) for every judge of ${d(s.round.name)} who has held a group for ${d(s.round.reminder_after_days)} days without opening it. Reminders for one judge are on the Capacity tab (Nudge).</p>
             <button type="button" class="btn btn-secondary" data-action="remind-unopened" ${s.busy?"disabled":""}>Queue the reminders</button>`:'<p class="muted">There is no round yet.</p>'}
      </div>`}async onAction(s,e,t){switch(s){case"refresh-emails":return t.reload();case"send-emails":return t.run(async()=>(this.lastSend=await wt(50),this.lastSend.claimed?void 0:"Nothing was waiting."));case"retry-failed":return confirm("Put every failed message back in the queue? They will be ready to send at once.")?t.run(async()=>{const i=await ft();return`${i.requeued} ${i.requeued===1?"message":"messages"} back in the queue. Send them when your provider's limit allows.`}):void 0;case"remind-unopened":return t.run(async()=>{const i=await yt(t.round.id);return i.queued?`${i.queued} reminder${i.queued===1?"":"s"} queued. Send them with the button above.`:"Nobody needs a reminder right now."})}}}const Jt={undeclared_trigger:"has a warning that was not declared",misdeclared_trigger:"does not have a warning that was declared"};class Ut{constructor(){c(this,"id","reports");c(this,"label","Trigger reports");c(this,"judges",[]);c(this,"toReview",null)}async load(s){this.judges=s.round?await we(s.round.id):[]}render(s){var t;const e=((t=s.dashboard)==null?void 0:t.trigger_queue)??[];return`
      ${this.toReview?this.toReviewHtml(s):""}
      <div class="section"><h3>Reports waiting for you (${e.length})</h3>
        ${e.length===0?'<div class="empty">No open trigger reports.</div>':`<div class="table-wrap"><table><thead><tr><th>Story</th><th>The judge says it…</th><th>Triggers</th><th>Note</th><th></th></tr></thead><tbody>
          ${e.map(i=>`<tr><td><b>${d(i.story_title)}</b></td><td>${d(Jt[i.skip_reason]??i.skip_reason)}</td><td>${N(i.flagged_triggers??[],s.triggers)}</td><td>${d(i.skip_note??"")}</td>
            <td><div class="row"><button type="button" class="btn btn-secondary btn-sm" data-action="read-story" data-story-id="${d(i.story_id)}">Read the story</button>
            <button type="button" class="btn btn-success btn-sm" data-action="confirm-report" data-id="${d(i.assignment_id)}" data-story="${d(i.story_title)}" ${s.busy||!(i.flagged_triggers??[]).length?"disabled":""}>Confirm</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="dismiss-report" data-id="${d(i.assignment_id)}" ${s.busy?"disabled":""}>Dismiss</button>
            <button type="button" class="btn btn-secondary btn-sm" data-action="new-trigger-from-report" data-note="${d(i.skip_note??"")}" title="The list has no trigger for this: add one, filled in from the note">Add as a new trigger</button></div></td></tr>`).join("")}
        </tbody></table></div>`}
        <p class="muted">Confirm: the story's content warnings change as the judge says and its group's warnings follow. Dismiss: nothing changes. Either way the report leaves this list.</p>
      </div>`}toReviewHtml(s){const e=this.toReview;return e.seats.length?`<div class="alert alert-warning"><b>Confirmed for “${d(e.story)}”.</b> These judges hold the group and blocked one of its triggers. Release their seat so another judge can take it:
      <ul>${e.seats.map(t=>{var i;return`<li>${d(((i=this.judges.find(r=>r.user_id===t.judge_id))==null?void 0:i.display_name)??t.judge_id)}
        <button type="button" class="btn btn-danger btn-sm" data-action="release-seat" data-seat="${d(t.seat_id)}" ${s.busy?"disabled":""}>Release seat</button></li>`}).join("")}</ul></div>`:`<div class="alert alert-success">Confirmed for “${d(e.story)}”. No judge holding that group blocked the new trigger.</div>`}async onAction(s,e,t){const i=e.getAttribute("data-id")??"";switch(s){case"confirm-report":return t.run(async()=>{const r=await se(i,"confirm");this.toReview={story:e.getAttribute("data-story")??"",seats:r.seats_to_review??[]}});case"new-trigger-from-report":{const r=(e.getAttribute("data-note")??"").trim();return t.draftTrigger={label:r.slice(0,80),description:r.slice(0,300)},t.go("triggers")}case"dismiss-report":return t.run(async()=>(await se(i,"dismiss"),this.toReview=null,"Report dismissed."));case"release-seat":return t.run(async()=>(await _e(e.getAttribute("data-seat")??"","trigger confirmed"),this.toReview&&(this.toReview.seats=this.toReview.seats.filter(r=>r.seat_id!==e.getAttribute("data-seat"))),"Seat released."))}}}const Qt=/^[=+\-@\t\r]/;function Vt(n){if(n==null)return"";let s;return typeof n=="number"?s=Number.isFinite(n)?String(n):"":typeof n=="boolean"?s=n?"yes":"no":(s=Array.isArray(n)?n.map(e=>String(e)).join("; "):String(n),Qt.test(s)&&(s=`'${s}`)),/[",\r\n]/.test(s)?`"${s.replace(/"/g,'""')}"`:s}function Re(n){return n.map(s=>s.map(Vt).join(",")).join(`\r
`)+`\r
`}function Kt(n,s){const e=[...s].filter(r=>!r.archived).sort((r,a)=>r.position-a.position),t=["Group","Story","Judge number","Judge","Outcome","Submitted at","Skip reason","DNF reason","Note",...e.map(r=>r.label)],i=n.map(r=>[r.group_number,r.story_title,r.judge_number,r.judge_name,r.status,r.submitted_at,r.skip_reason,r.dnf_reason,r.note,...e.map(a=>{var o;return((o=r.answers)==null?void 0:o[a.id])??""})]);return Re([t,...i])}function Xt(n){const s=["Group","Rank","Story","Centered score","Raw score","Scored reviews","Submitted","DNF","Skipped","Positive recommendations","Recommendations","Positive share","Advances","Group margin","Close call","Close-call reasons"],e=n.flatMap(t=>t.stories.map(i=>[t.group_number,i.rank,i.title,i.weighted_score,i.raw_score,i.review_count,i.submitted_count,i.dnf_count,i.skip_count,i.positive_recommendations,i.recommendations,i.positive_share,i.advances,t.margin,t.close_call,t.close_call_reasons]));return Re([s,...e])}function le(n,s){const e=URL.createObjectURL(new Blob(["\uFEFF",s],{type:"text/csv;charset=utf-8"})),t=document.createElement("a");t.href=e,t.download=n,document.body.appendChild(t),t.click(),t.remove(),setTimeout(()=>URL.revokeObjectURL(e),1e3)}const ue={tie:"the top two are tied",second_has_more_positive_recommendations:"second place has more positive recommendations",raw_mean_differs:"the plain average (no centering) picks a different winner"},ce="Recommendations that count as positive (set on the review form), out of all recommendations",he=n=>n==null?"–":`${Math.round(n*100)}%`,I=n=>n==null?"–":n.toFixed(2);class Zt{constructor(){c(this,"id","results");c(this,"label","Results");c(this,"results",[]);c(this,"proposed",[]);c(this,"form",null)}async load(s){this.results=[],this.proposed=[],this.form=null,s.round&&([this.results,this.proposed,this.form]=await Promise.all([X(s.round.id),_t(s.round.id),$e(s.round.id)]))}render(s){var u;if(!s.round)return'<div class="empty">Create the round on the “Round setup” tab first.</div>';const e=this.results.filter(l=>l.scored_stories>0),t=e.filter(l=>l.close_call),i=this.results.flatMap(l=>l.stories).filter(l=>l.advances).length,r=s.round.status==="reviewing"||s.round.status==="closed",a=this.proposed.filter(l=>l.kind==="winner"),o=this.proposed.filter(l=>l.kind==="wildcard_candidate");return`
      <div class="metrics">
        <div class="metric"><b>${e.length} / ${this.results.length}</b><span>groups with a result</span></div>
        <div class="metric"><b>${t.length}</b><span>close calls</span></div>
        <div class="metric"><b>${o.length}</b><span>wildcard candidates</span></div>
        <div class="metric"><b class="${i?"good":""}">${i}</b><span>stories confirmed to advance</span></div>
      </div>
      <div class="row" style="margin-bottom: 1.25rem;">
        <button type="button" class="btn btn-secondary" data-action="export-reviews" ${s.busy?"disabled":""}>Download reviews (CSV)</button>
        <button type="button" class="btn btn-secondary" data-action="export-results" ${s.busy||!this.results.length?"disabled":""}>Download group results (CSV)</button>
        <span class="muted">Judge number and name only, no emails. Titles and names that look like formulas are made safe for spreadsheets.</span>
      </div>
      ${(u=this.form)!=null&&u.scoring_changed_after_advancement?`<div class="alert alert-warning"><b>The scoring changed after ${d(this.form.advancing_count)} ${this.form.advancing_count===1?"advancement was":"advancements were"} confirmed.</b> A weight, the recommendations that count as positive, or a scored question was changed (${d(T(this.form.scoring_changed_at))}). The scores and proposals below use the current form; the confirmed advancements stay as you set them. Look at the proposal again and confirm again if you want it to follow.</div>`:""}
      ${r?"":'<div class="alert alert-info">Advancement can be set once reviewing has started.</div>'}
      ${e.length===0?'<div class="empty">No story has a score yet. Scores need at least two reviews from a judge in the same group.</div>':`
        <div class="section"><h3>Wildcard candidates, strongest first (${o.length})</h3>
          <p class="muted">The runner-up of a close call. The strongest have the larger share of positive recommendations, then the smaller margin behind their group's winner.</p>
          ${o.length?this.proposalTable(s,o,r,"wildcard"):'<div class="empty">None: no group is a close call.</div>'}</div>
        <div class="section"><h3>Group winners (${a.length})</h3>
          <div class="row" style="margin-bottom:0.75rem;"><button type="button" class="btn btn-success btn-sm" data-action="confirm-clear-winners" ${s.busy||!r?"disabled":""}>Confirm all winners that are not close calls</button>
          <span class="muted">Close calls stay for you to decide.</span></div>
          ${this.proposalTable(s,a,r,"winner")}</div>
        <div class="section"><h3>All groups</h3>${this.results.map(l=>this.groupCard(s,l,r)).join("")}</div>`}`}proposalTable(s,e,t,i){const r=i==="winner"?y("Ahead of second","How far its score is ahead of the second story in its group"):y("Behind winner","How far its score is behind its group’s winner");return`<div class="table-wrap"><table class="compact-table"><thead><tr><th class="num">Group</th><th>Story</th>${y("Positive",ce)}${r}${y("Why","Clear winner, or why the group is a close call",!1)}<th></th></tr></thead><tbody>
      ${e.map(a=>`<tr><td class="num">${a.group_number}</td><td class="nowrap"><b>${d(a.story_title)}</b></td>
        <td class="num nowrap">${a.positive_recommendations} of ${a.recommendations} (${he(a.positive_share)})</td><td class="num">${I(a.margin)}</td>
        <td>${a.close_call?a.close_call_reasons.map(o=>d(ue[o]??o)).join("; "):'<span class="muted">clear winner</span>'}</td>
        <td class="nowrap">${this.advanceButton(s,a.story_id,a.currently_advances,a.kind==="winner"?"winner":"wildcard",t)}</td></tr>`).join("")}
    </tbody></table></div>`}advanceButton(s,e,t,i,r){return t?`<button type="button" class="btn btn-danger btn-sm" data-action="unconfirm" data-story="${d(e)}" ${s.busy||!r?"disabled":""}>Unconfirm</button> <span class="badge badge-success">advances</span>`:`<button type="button" class="btn btn-success btn-sm" data-action="confirm" data-story="${d(e)}" data-note="${d(i)}" ${s.busy||!r?"disabled":""}>Confirm</button>`}groupCard(s,e,t){return`<div class="group-card"><header>
        <div><b>Group ${e.group_number}</b> <span class="badge ${e.group_status==="complete"?"badge-success":""}">${d(e.group_status)}</span>
          ${e.close_call?'<span class="badge badge-warning">close call</span>':e.scored_stories>1?'<span class="badge badge-success">clear</span>':""}</div>
        <div class="muted">${e.margin!==null?`margin ${I(e.margin)}`:""}</div></header>
      ${e.close_call?`<div class="story muted">${e.close_call_reasons.map(i=>d(ue[i]??i)).join("; ")}</div>`:""}
      <div class="table-wrap"><table class="compact-table"><thead><tr>${y("Rank","Place in the group by score (ties: the plain average, then positive recommendations)")}<th>Story</th>${y("Score","The weighted average of the scored questions, centered per judge: each judge’s own average in this group is taken away from their answers, so a harsh or a generous judge does not tilt it")}${y("Plain avg","The same weighted average without centering. If it picks a different winner, the group is a close call")}${y("Scored","Reviews that count toward the score (a judge counts once they have reviewed at least 2 stories of the group)")}${y("Reviews","Reviews submitted")}${y("Didn’t finish","Judges who did not finish it (never scored)")}${y("Skipped","Judges who skipped it (could not review it; never scored)")}${y("Positive",ce)}<th></th></tr></thead><tbody>
        ${e.stories.map(i=>`<tr><td class="num">${i.rank??"–"}</td><td>${d(i.title)}${i.meets_min_reviews?"":' <span class="badge badge-warning">too few reviews</span>'}</td>
          <td class="num">${I(i.weighted_score)}</td><td class="num">${I(i.raw_score)}</td><td class="num">${i.review_count}</td><td class="num">${i.submitted_count}</td><td class="num">${i.dnf_count}</td><td class="num">${i.skip_count}</td>
          <td class="num">${i.positive_recommendations}/${i.recommendations} (${he(i.positive_share)})</td>
          <td class="nowrap">${this.advanceButton(s,i.story_id,i.advances,"manual",t)}</td></tr>`).join("")}
      </tbody></table></div></div>`}async onAction(s,e,t){const i=e.getAttribute("data-story")??"";switch(s){case"confirm":return t.run(async()=>{await F(t.round.id,[i],!0,e.getAttribute("data-note"))});case"unconfirm":return t.run(async()=>{await F(t.round.id,[i],!1,null)});case"confirm-clear-winners":{const r=this.proposed.filter(a=>a.kind==="winner"&&!a.close_call&&!a.currently_advances).map(a=>a.story_id);return r.length?confirm(`Confirm ${r.length} clear winners as advancing?`)?t.run(async()=>(await F(t.round.id,r,!0,"winner"),`${r.length} winners confirmed.`)):void 0:t.flash("info","Every clear winner is already confirmed.")}case"export-reviews":return t.run(async()=>{const r=await $t(t.round.id);return le(`round-${t.round.number}-reviews-${new Date().toISOString().slice(0,10)}.csv`,Kt(r,t.questions)),`Downloaded ${r.length} reviews.`});case"export-results":le(`round-${t.round.number}-group-results-${new Date().toISOString().slice(0,10)}.csv`,Xt(this.results));return}}}const G={scale:"Scale (a number)",single_choice:"One choice",multi_choice:"Several choices",boolean:"Yes / no",short_text:"Short text",long_text:"Long text"},es={created:"added",deleted:"deleted",label:"question",help_text:"help text",type:"type",config:"settings",positive:"counts as positive",required:"required",weight:"weight",archived:"archived",position:"place"},C=n=>n.config??{},ts=n=>C(n).purpose==="recommendation",ge=n=>Array.isArray(C(n).positive)?C(n).positive.map(String):[],B=(n,s=70)=>n===null?"":n.length>s?`${n.slice(0,s)}…`:n;class ss{constructor(){c(this,"form",null);c(this,"changes",[]);c(this,"editing",null);c(this,"previewing",!1);c(this,"draftType","scale");c(this,"typed",null)}async load(s){this.form=null,this.changes=[],s.round&&([this.form,this.changes]=await Promise.all([$e(s.round.id),lt(s.round.id,30)]),this.editing&&this.editing!=="new"&&!s.questions.some(e=>e.id===this.editing)&&(this.editing=null))}get state(){var s;return((s=this.form)==null?void 0:s.state)??"before"}reviews(){var e;const s=((e=this.form)==null?void 0:e.submitted_reviews)??0;return`${s} ${s===1?"review is":"reviews are"} submitted in this round`}locked(s){if(this.state==="closed")return"This round is closed, so its review form is read-only.";if(this.state==="started"){if(s==="type")return`${this.reviews()}, so the type cannot change.`;if(s==="scale")return`${this.reviews()}, so the ends of the scale cannot change (a 7 would mean something else). The end labels can.`;if(s==="option-text")return`${this.reviews()}; answers store an option's text, so options cannot be renamed or removed. You can add options.`;if(s==="purpose")return`${this.reviews()}, so which question is the recommendation cannot change.`;if(s==="new-weight")return`${this.reviews()}; earlier reviews lack an answer to a new question, so it cannot be scored.`}return""}lastScoredReason(s,e){var i;const t=r=>r.type==="scale"&&r.weight>0&&!r.archived;return((i=s.round)==null?void 0:i.status)!=="reviewing"||!t(e)?"":s.questions.filter(t).length<=1?"A round that is reviewing must keep at least one scored question.":""}render(s){const e=[...s.questions].sort((r,a)=>r.position-a.position),t=e.filter(r=>!r.archived),i=this.state==="closed";return!e.length&&!this.editing?`<div class="section"><h3>Review form</h3><div class="alert alert-warning">This round has no questions yet, so judges cannot review.</div>
        <div class="row"><button type="button" class="btn btn-primary" data-action="seed-questions" ${s.busy||i?"disabled":""}>Add the default review form</button>
        <button type="button" class="btn btn-secondary" data-action="edit-question" data-id="new" ${s.busy||i?"disabled":""}>Start with an empty form</button></div>
        <p class="muted">The default is last year's nine 0–10 scores (“How scary is it?” counts 5×, the others 1×) and the four-option recommendation.</p></div>`:`
      <div class="section">
        <div class="row" style="justify-content: space-between; margin-bottom: 0.5rem;">
          <h3 style="margin:0;">Review form <span class="muted" style="font-weight:400;">(${t.length} ${t.length===1?"question":"questions"}${e.length>t.length?`, ${e.length-t.length} archived`:""})</span></h3>
          <button type="button" class="btn btn-secondary btn-sm" data-action="toggle-preview">${this.previewing?"Back to the questions":"Preview as a judge"}</button>
        </div>
        ${this.stateNote()}
        ${this.previewing?this.preview(t):`<div class="table-wrap"><table><thead><tr><th>Order</th><th>Question</th><th class="num">Weight</th><th>Required</th><th></th></tr></thead><tbody>
          ${e.map((r,a)=>this.editing===r.id?`<tr><td></td><td colspan="4">${this.editForm(s,r)}</td></tr>`:this.row(s,r,a,e.length)).join("")}
        </tbody></table></div>
        ${this.editing==="new"?this.editForm(s,null):`<div class="row" style="margin-top: 0.75rem;"><button type="button" class="btn btn-primary btn-sm" data-action="edit-question" data-id="new" ${s.busy||i?"disabled":""} ${i?`title="${d(this.locked("any"))}"`:""}>+ Add a question</button></div>`}`}
        ${this.changes.length?`<details style="margin-top: 1rem;"><summary class="muted" style="cursor:pointer;">Recent changes to this form (${this.changes.length})</summary>
          <div class="table-wrap"><table><thead><tr><th>When</th><th>Who</th><th>Question</th><th>What</th><th>From</th><th>To</th></tr></thead><tbody>
            ${this.changes.map(r=>`<tr><td>${d(T(r.changed_at))}</td><td>${d(r.changed_by_name??"")}</td><td>${d(B(r.question_label,40))}</td><td>${d(es[r.field]??r.field)}</td><td>${d(B(r.old_value))}</td><td>${d(B(r.new_value))}</td></tr>`).join("")}
          </tbody></table></div></details>`:""}
      </div>`}stateNote(){return this.state==="closed"?'<div class="alert alert-info">This round is closed, so its review form is a record and cannot be changed.</div>':this.state==="started"?`<div class="alert alert-warning"><b>${d(this.reviews())}.</b> You can still change the weights (scores are re-computed at once), the wording, the order, whether a question is required, which recommendations count as positive, add options, add questions that are not scored, and archive questions. You cannot change types, scale ends, option texts or add a scored question. When you edit wording, fix the wording, not the meaning: earlier answers were given to the old words.</div>`:'<div class="alert alert-info">No review is submitted yet, so everything can change. Once the first review is submitted, types, scales, option texts and new scored questions are locked.</div>'}row(s,e,t,i){const r=this.state==="closed",a=this.lastScoredReason(s,e),o=[G[e.type]??e.type];if(e.type==="scale"){const l=H(e);o.push(`${l.min} to ${l.max}${l.minLabel||l.maxLabel?` (${l.minLabel} … ${l.maxLabel})`:""}`)}(e.type==="single_choice"||e.type==="multi_choice")&&o.push(R(e).map(l=>ge(e).includes(l)?`${l} ✓`:l).join(" · "));const u=l=>l?`title="${d(l)}"`:"";return`<tr style="${e.archived?"opacity: 0.6;":""}">
      <td style="white-space:nowrap;"><button type="button" class="btn btn-secondary btn-sm" data-action="move-question" data-id="${d(e.id)}" data-dir="-1" aria-label="Move up" ${s.busy||r||t===0?"disabled":""} ${u(r?this.locked("any"):"")}>↑</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="move-question" data-id="${d(e.id)}" data-dir="1" aria-label="Move down" ${s.busy||r||t===i-1?"disabled":""} ${u(r?this.locked("any"):"")}>↓</button></td>
      <td><b>${d(e.label)}</b> ${e.required?'<span class="muted">*</span>':""} ${e.archived?'<span class="badge badge-warning">archived</span>':""} ${ts(e)?'<span class="badge badge-info">recommendation</span>':""}
        ${e.help_text?`<div class="muted">${d(e.help_text)}</div>`:""}<div class="muted">${d(o.join(" · "))}</div></td>
      <td class="num">${e.type==="scale"?d(e.weight):""}</td><td>${e.required?"yes":"no"}</td>
      <td><div class="row">
        <button type="button" class="btn btn-secondary btn-sm" data-action="edit-question" data-id="${d(e.id)}" ${s.busy||r?"disabled":""} ${u(r?this.locked("any"):"")}>Edit</button>
        ${e.archived?`<button type="button" class="btn btn-secondary btn-sm" data-action="archive-question" data-id="${d(e.id)}" data-archived="false" ${s.busy||r?"disabled":""} ${u(r?this.locked("any"):"")}>Restore</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="archive-question" data-id="${d(e.id)}" data-archived="true" ${s.busy||r||a?"disabled":""} ${u(r?this.locked("any"):a||"Hides it from judges and stops scoring it; the answers are kept")}>Archive</button>`}
        ${this.state==="before"?`<button type="button" class="btn btn-danger btn-sm" data-action="delete-question" data-id="${d(e.id)}" data-label="${d(e.label)}" ${s.busy||a?"disabled":""} ${u(a)}>Delete</button>`:`<button type="button" class="btn btn-danger btn-sm" disabled title="${d(r?this.locked("any"):`${this.reviews()}: archive it instead, the answers are kept.`)}">Delete</button>`}
      </div></td></tr>`}editForm(s,e){var _,k;const t=e?e.type:this.draftType,i=this.state==="started",r=e?C(e):{},a=e?H(e):{min:0,max:10,minLabel:"",maxLabel:""},o=e?R(e):[],u=e?ge(e):[],l=$=>$?`<div class="hint bad">${d($)}</div>`:"",h=$=>$?"disabled":"",b=e?this.locked("type"):"",g=e?this.locked("scale"):"",f=!e&&i?this.locked("new-weight"):"",v=e?this.lastScoredReason(s,e):"",w=t==="single_choice"||t==="multi_choice";return`
      <div class="section" style="margin: 0.75rem 0;">
        <h3>${e?"Edit the question":"Add a question"}</h3>
        ${i&&e?'<div class="alert alert-warning">Earlier reviews answered the old wording. Change the wording to be clearer, not to mean something else.</div>':""}
        <div class="form-grid">
          <div class="field" style="grid-column: 1 / -1;"><label for="qe-label">Question</label><input id="qe-label" maxlength="300" value="${d(((_=this.typed)==null?void 0:_.label)??(e==null?void 0:e.label)??"")}" /></div>
          <div class="field" style="grid-column: 1 / -1;"><label for="qe-help">Help text (optional, shown under the question)</label><input id="qe-help" maxlength="1000" value="${d(((k=this.typed)==null?void 0:k.help)??(e==null?void 0:e.help_text)??"")}" /></div>
          <div class="field"><label for="qe-type">Type</label>
            <select id="qe-type" data-action="question-type" ${h(b)}>${Object.keys(G).map($=>`<option value="${$}" ${$===t?"selected":""}>${d(G[$])}</option>`).join("")}</select>${l(b)}</div>
          <div class="field"><label for="qe-required">Required</label><select id="qe-required"><option value="yes" ${!e||e.required?"selected":""}>Yes</option><option value="no" ${e&&!e.required?"selected":""}>No</option></select>
            ${i?'<div class="hint">Turning it on applies to reviews submitted from now on; earlier reviews stay valid.</div>':""}</div>
          ${t==="scale"?`
            <div class="field"><label for="qe-weight">Weight (0 = not scored)</label><input id="qe-weight" type="number" min="0" step="0.5" value="${d((e==null?void 0:e.weight)??0)}" ${h(f)} />${l(f)}
              ${v?`<div class="hint bad">${d(v)}</div>`:'<div class="hint">A weight changes every score in the round at once.</div>'}</div>
            <div class="field"><label for="qe-min">Lowest score</label><input id="qe-min" type="number" value="${d(a.min)}" ${h(g)} />${l(g)}</div>
            <div class="field"><label for="qe-max">Highest score</label><input id="qe-max" type="number" value="${d(a.max)}" ${h(g)} /></div>
            <div class="field"><label for="qe-minlabel">Label of the lowest score</label><input id="qe-minlabel" maxlength="40" value="${d(a.minLabel)}" /></div>
            <div class="field"><label for="qe-maxlabel">Label of the highest score</label><input id="qe-maxlabel" maxlength="40" value="${d(a.maxLabel)}" /></div>`:""}
          ${w?this.optionFields(e,t,o,u,i,r):""}
        </div>
        <div class="row" style="margin-top: 0.9rem;">
          <button type="button" class="btn btn-primary" data-action="save-question" data-id="${d((e==null?void 0:e.id)??"new")}" ${s.busy?"disabled":""}>${e?"Save":"Add the question"}</button>
          <button type="button" class="btn btn-secondary" data-action="cancel-question">Cancel</button>
        </div>
      </div>`}optionFields(s,e,t,i,r,a){const o=s?this.locked("option-text"):"",u=s?this.locked("purpose"):r?this.locked("purpose"):"";return`
      <div class="field" style="grid-column: 1 / -1;">
        ${r&&s?`<label>Options (cannot be renamed or removed)</label><div>${t.map(l=>`<span class="tag">${d(l)}</span>`).join("")}</div>
            <label for="qe-newoptions" style="margin-top:0.5rem;">Add options (one per line)</label><textarea id="qe-newoptions" rows="2"></textarea>
            <div class="hint bad">${d(o)}</div>`:`<label for="qe-options">Options (one per line, at least two)</label><textarea id="qe-options" rows="4">${d(t.join(`
`))}</textarea>`}
      </div>
      ${e==="single_choice"?`
        <div class="field" style="grid-column: 1 / -1;">
          <label><input type="checkbox" id="qe-purpose" ${a.purpose==="recommendation"?"checked":""} ${u?"disabled":""} /> This is the recommendation question (the results count its positive options)</label>${is(u)}
          ${t.length?`<div style="margin-top:0.4rem;"><span class="muted">Counts as a positive recommendation:</span> ${t.map(l=>`<label style="margin-right:0.75rem; font-weight:400;"><input type="checkbox" class="qe-positive" value="${d(l)}" ${i.includes(l)?"checked":""} /> ${d(l)}</label>`).join("")}</div>`:""}
        </div>`:""}`}preview(s){return`<div class="form-section review-preview" style="margin-top: 0.5rem;">
      <h3 class="form-section-title">Your review</h3>
      ${s.length?`<div>${Ae(s,{})}</div>`:'<div class="empty">No active question.</div>'}
      <p class="muted" style="margin: 1.25rem 0 0;">This is the form exactly as a judge sees it under a story. Try it: nothing is saved.</p></div>`}async onAction(s,e,t,i){var o,u;const r=e.getAttribute("data-id")??"",a=t.questions.find(l=>l.id===r);switch(s){case"toggle-preview":return this.previewing=!this.previewing,t.rerender(),!0;case"edit-question":return this.typed=null,this.previewing=!1,this.editing=r,this.draftType=(a==null?void 0:a.type)??"scale",t.rerender(),!0;case"cancel-question":return this.typed=null,this.editing=null,t.rerender(),!0;case"question-type":return this.typed={label:((o=i.querySelector("#qe-label"))==null?void 0:o.value)??"",help:((u=i.querySelector("#qe-help"))==null?void 0:u.value)??""},this.draftType=e.value,t.rerender(),!0;case"save-question":return await this.save(t,i,a??null),!0;case"archive-question":return a!=null&&a.updated_at&&await t.run(async()=>{const l=e.getAttribute("data-archived")==="true";return await ht(a.id,a.updated_at,l),l?"Archived: judges no longer see it and it is no longer scored. The answers are kept.":"Restored."}),!0;case"delete-question":return!(a!=null&&a.updated_at)||!confirm(`Delete “${e.getAttribute("data-label")??""}”? No review is submitted yet, so nothing is lost. This cannot be undone.`)||await t.run(async()=>(await gt(a.id,a.updated_at),"Deleted.")),!0;case"move-question":{const l=[...t.questions].sort((g,f)=>g.position-f.position),h=l.findIndex(g=>g.id===r),b=h+Number(e.getAttribute("data-dir"));return h<0||b<0||b>=l.length||!t.round||([l[h],l[b]]=[l[b],l[h]],await t.run(async()=>(await pt(t.round.id,l.map(g=>g.id)),"Order saved."))),!0}}return!1}async save(s,e,t){var g;const i=f=>{var v;return(((v=e.querySelector(`#${f}`))==null?void 0:v.value)??"").trim()},r=f=>!!e.querySelector(`#${f}`),a=r("qe-type")?i("qe-type"):(t==null?void 0:t.type)??"scale",o=i("qe-label");if(!o)return s.flash("error","Type the question first.");const u=i("qe-required")!=="no",l={...t&&t.type===a?C(t):{}};let h=(t==null?void 0:t.weight)??0;if(a==="scale")r("qe-min")&&(l.min=Number(i("qe-min"))),r("qe-max")&&(l.max=Number(i("qe-max"))),l.min_label=i("qe-minlabel"),l.max_label=i("qe-maxlabel"),r("qe-weight")&&(h=Number(i("qe-weight"))||0);else{h=0;for(const f of["min","max","min_label","max_label"])delete l[f]}if(a==="single_choice"||a==="multi_choice"){const f=w=>i(w).split(`
`).map(_=>_.trim()).filter(Boolean),v=r("qe-options")?f("qe-options"):[...R(t),...f("qe-newoptions").filter(w=>!R(t).includes(w))];if(l.options=v,a==="single_choice"){const w=Array.from(e.querySelectorAll(".qe-positive:checked")).map(_=>_.value).filter(_=>v.includes(_));r("qe-purpose")&&!e.querySelector("#qe-purpose:disabled")&&((g=e.querySelector("#qe-purpose"))!=null&&g.checked?l.purpose="recommendation":delete l.purpose),l.purpose==="recommendation"?l.positive=w:delete l.positive}else delete l.purpose,delete l.positive}else delete l.options,delete l.purpose,delete l.positive;if(!t)return s.run(async()=>(await ut(s.round.id,{label:o,help_text:i("qe-help")||null,type:a,config:l,required:u,weight:h}),this.editing=null,this.typed=null,"Question added at the end of the form."));const b={};return o!==t.label&&(b.label=o),i("qe-help")!==(t.help_text??"")&&(b.help_text=i("qe-help")),a!==t.type&&(b.type=a),(JSON.stringify(pe(l))!==JSON.stringify(pe(C(t)))||a!==t.type)&&(b.config=l),u!==t.required&&(b.required=u),h!==t.weight&&(b.weight=h),Object.keys(b).length?t.updated_at?s.run(async()=>(await ct(t.id,t.updated_at,b),this.editing=null,this.typed=null,"Saved.")):s.flash("error","Reload the page and try again."):(this.editing=null,s.rerender())}}const is=n=>n?`<div class="hint bad">${d(n)}</div>`:"";function pe(n){return Object.fromEntries(Object.entries(n).sort(([s],[e])=>s.localeCompare(e)))}const be=`<p class="muted">A <b>round</b> is one pass of reviewing. The stories are put into groups, each group is read by a few judges,
  and when the reviews are in, the best story of each group (plus any you pick) advances. Round 1 takes every submitted story.
  Once it is reviewing, the bottom of this tab lets you close it and create round 2 from the stories that advance; an event has
  one round at a time.</p>`,z=(n,s)=>{var e;return(((e=n.querySelector(`#${s}`))==null?void 0:e.value)??"").trim()},M=(n,s)=>Number(z(n,s));class rs{constructor(){c(this,"id","setup");c(this,"label","Round setup");c(this,"groups",[]);c(this,"preview",new Map);c(this,"proposal",null);c(this,"method","trigger_aware");c(this,"advancingOut",0);c(this,"advancingIn",0);c(this,"editor",new ss)}async load(s){var r,a;await this.editor.load(s),this.groups=[],this.preview.clear(),((r=s.round)==null?void 0:r.status)!=="assigning"&&(this.proposal=null),this.advancingOut=0,this.advancingIn=0;const e=(a=s.round)==null?void 0:a.status,t=async o=>(await X(o)).flatMap(u=>u.stories).filter(u=>u.advances).length;s.round&&(e==="reviewing"||e==="closed")&&(this.advancingOut=await t(s.round.id));const i=s.round?s.rounds.find(o=>o.number===s.round.number-1):void 0;if(i&&(this.advancingIn=await t(i.id)),s.round&&(e==="grouping"||e==="assigning")){this.groups=await ye(s.round.id);const o=await ve(s.round.id);for(const u of o.groups??[])this.preview.set(u.group_id,u)}if(s.round&&e==="assigning"){const o=(await J(s.round.id)).filter(u=>u.status==="assigned");this.proposal=o.length?o:this.proposal}}render(s){return`${this.eventSection(s)}${this.roundSection(s)}${s.round?this.formSection(s)+this.stepsSection(s)+this.nextRoundSection(s):""}`}eventSection(s){const e=s.event;return e?`
      <div class="section">
        <h3>Event</h3>
        <div class="form-grid">
          <div class="field"><label for="ev-title">Title</label><input id="ev-title" maxlength="150" value="${d(e.title)}" /></div>
          <div class="field"><label for="ev-status">Status</label>
            <select id="ev-status">${["draft","open","archived"].map(t=>`<option value="${t}" ${e.status===t?"selected":""}>${t}</option>`).join("")}</select>
            <div class="hint">Judges and authors only see an <b>open</b> event. Archive an event that is over.</div></div>
          <div class="field"><label for="ev-deadline">Submissions close at</label><input id="ev-deadline" type="datetime-local" value="${d(oe(e.submissions_close_at))}" />
            <div class="hint">After this time authors can no longer write or edit. Leave empty to close by hand (step 1 below).</div></div>
          <div class="field" style="grid-column: 1 / -1;"><label for="ev-desc">Description</label><textarea id="ev-desc" rows="3">${d(e.description??"")}</textarea>
            <div class="hint">Shown to authors and judges.</div></div>
        </div>
        <div class="row" style="margin-top: 1rem;"><button type="button" class="btn btn-primary" data-action="save-event" ${s.busy?"disabled":""}>Save event</button>
        ${e.submissions_closed?'<span class="badge badge-warning">Submissions closed</span>':""}</div>
      </div>`:'<div class="section"><div class="empty">No event yet. Create one with “+ New event” above.</div></div>'}roundSection(s){if(!s.event)return"";const e=s.round;if(!e)return`<div class="section"><h3>Round 1</h3>${be}<p class="muted">This event has no round yet.</p><button type="button" class="btn btn-primary" data-action="create-round" ${s.busy?"disabled":""}>Create round 1</button></div>`;const t=e.status==="planned"||e.status==="grouping",i=(r,a,o,u="")=>`<div class="field"><label for="${r}">${a}</label><input id="${r}" type="number" min="1" value="${d(o)}" ${t?"":"disabled"} />${u?`<div class="hint">${u}</div>`:""}</div>`;return`
      <div class="section">
        <div class="step-head"><h3 style="margin:0;">${d(e.name)}</h3><span class="badge badge-info">${d(e.status)}</span></div>
        ${be}
        <div class="form-grid">
          <div class="field"><label for="rd-name">Name</label><input id="rd-name" value="${d(e.name)}" ${t?"":"disabled"} /><div class="hint">Judges see it on their dashboard.</div></div>
          ${i("rd-group-size","Stories per group",e.group_size,`How many stories a judge reads as one set. 2 to 20; ${e.number===1?"last year 5":"the default for a later round is 10"}.`)}
          ${i("rd-target","Judges per group (target)",e.target_judges_per_group,"How many judges each group should get. Seating aims for this; more can join later.")}
          ${i("rd-min","Reviews per story (minimum)",e.min_reviews_per_story,"A group is “complete” once each of its stories has this many reviews; until then it keeps taking judges.")}
          ${i("rd-per-judge","Groups per judge at first",e.groups_per_judge,"How many groups each judge gets when reviewing starts. A judge who finishes can ask for more.")}
          ${i("rd-throttle","New judges per group per day",e.max_new_judges_per_group_per_day,"When groups take in more judges, at most this many join a group per day, so the fastest judges don’t all end up in the same few groups.")}
          <div class="field"><label for="rd-due">Reviews due by</label><input id="rd-due" type="datetime-local" value="${d(oe(e.review_due_at))}" ${t?"":"disabled"} /><div class="hint">Shown to judges as the deadline. Optional.</div></div>
        </div>
        ${t?`<div class="row" style="margin-top:1rem;"><button type="button" class="btn btn-primary" data-action="save-round" ${s.busy?"disabled":""}>Save round settings</button></div>`:'<p class="muted" style="margin-bottom:0;">Settings are locked once the groups are confirmed.</p>'}
      </div>`}formSection(s){return this.editor.render(s)}stepsSection(s){var $,S;const e=s.round,t=s.event,i=($=s.dashboard)==null?void 0:$.stats,r=(S=s.dashboard)==null?void 0:S.capacity,a=t.submissions_closed,o=e.status,u=o==="assigning"||o==="reviewing"||o==="closed",l=o==="reviewing"||o==="closed",h=s.questions.some(A=>!A.archived),b=(A,D,Le)=>`<span class="step-num ${D?"ok":Le?"now":""}">${D?"✓":A}</span>`,g=e.number>1,f=g?`
      <div class="section done">
        <div class="step-head">${b(1,!0,!1)}<h3 style="margin:0;">The stories</h3></div>
        <p class="muted" style="margin-bottom:0;">${this.advancingIn} ${this.advancingIn===1?"story":"stories"} advanced from round ${e.number-1}. They are read again, in new sets, by the judges who say Yes to this round.</p>
      </div>`:`
      <div class="section ${a?"done":""}">
        <div class="step-head">${b(1,a,!a)}<h3 style="margin:0;">Close submissions</h3></div>
        <p class="muted">${i?`${i.submitted_stories} submitted stories (${i.total_stories-i.submitted_stories} drafts or withdrawn).`:""}
          ${a?"Submissions are closed and the submitted stories are locked. Until you draft the groups, an author can still withdraw their story.":"Closing locks every submitted story: authors can no longer edit them (they can still withdraw until you draft the groups). The groups are drafted from what is submitted then."}</p>
        ${a?"":`<button type="button" class="btn btn-primary" data-action="close-submissions" ${s.busy?"disabled":""}>Close submissions &amp; lock stories</button>`}
      </div>`,v=o==="planned"||o==="grouping",w=!g&&!a,_=`
      <div class="section ${u?"done":""}">
        <div class="step-head">${b(2,u,v&&!w)}<h3 style="margin:0;">Group the stories</h3></div>
        <p class="muted">${r?`${r.registered_judges} ${g?"judges said Yes to this round":"judges registered"} (${r.unrestricted_judges} with no blocklist). `:""}Stories with the same content warnings are put together so that more judges can read each group.${g?" Every registered judge is asked on their page whether they will judge this round: only those who said Yes (and were not left out on the Judges tab) are counted and seated. A judge never gets a story they already read in an earlier round.":""}</p>
        ${v?`
          <div class="row">
            <div class="field"><label for="draft-method">Method</label><select id="draft-method" data-action="pick-method"><option value="trigger_aware" ${this.method==="trigger_aware"?"selected":""}>Cluster by content warnings (recommended)</option><option value="random" ${this.method==="random"?"selected":""}>Random (for comparison)</option></select></div>
            <button type="button" class="btn btn-primary" data-action="draft-groups" ${s.busy||!h||w?"disabled":""} style="align-self:flex-end;">${o==="grouping"?"Draft again":"Draft groups"}</button>
          </div>
          ${w?'<p class="muted">Close submissions first (step 1): the groups are drafted from the final set of stories.</p>':""}
          ${h?"":'<p class="bad">Add the review form first.</p>'}`:""}
        ${o==="grouping"||o==="assigning"?this.groupsHtml(s,o==="grouping"):""}
        ${o==="grouping"?`<div class="row" style="margin-top:1rem;"><button type="button" class="btn btn-success" data-action="confirm-groups" ${s.busy?"disabled":""}>Confirm these groups</button><span class="muted">Moving stories is no longer possible after this.</span></div>`:""}
      </div>`,k=`
      <div class="section ${l?"done":""}">
        <div class="step-head">${b(3,l,o==="assigning")}<h3 style="margin:0;">Seat the first judges and start reviewing</h3></div>
        ${o==="assigning"?`
          <p class="muted">First the system proposes who reads which group: each judge gets ${d(e.groups_per_judge)} ${e.groups_per_judge===1?"group":"groups"}, never one with their own story or a content warning they avoid, and the hardest groups to staff are filled first. Look the proposal over; nobody sees anything until you release it. Proposing again starts over.</p>
          <div class="row"><button type="button" class="btn btn-secondary" data-action="propose-seats" ${s.busy?"disabled":""}>${this.proposal?"Propose again":"Propose seats"}</button>
          <button type="button" class="btn btn-success" data-action="release-seats" ${s.busy||!this.proposal?"disabled":""}>Release seats &amp; start reviewing</button></div>
          ${this.proposal?this.proposalHtml(s):""}`:l?`<p class="good">Reviewing ${o==="closed"?"is closed.":"is under way."} See the Capacity and Results tabs.</p>`:'<p class="muted">Available once the groups are confirmed.</p>'}
      </div>`;return f+_+k}nextRoundSection(s){var o;const e=s.round;if(!(((o=s.rounds[s.rounds.length-1])==null?void 0:o.id)===e.id)||e.status!=="reviewing"&&e.status!=="closed")return"";const i=e.number+1,r=e.status==="reviewing"?`<p class="muted">Closing the round stops reviewing: nobody can submit, skip, leave or be seated any more. Do it when the results are in.</p>
         <button type="button" class="btn btn-secondary" data-action="close-round" ${s.busy?"disabled":""}>Close ${d(e.name)}</button>`:'<p class="good" style="margin-top:0;">This round is closed.</p>',a=this.advancingOut>0?`<p class="muted">${this.advancingOut} ${this.advancingOut===1?"story is":"stories are"} confirmed to advance. Round ${i} starts with sets of 10 stories, 4 judges per set and at least 3 reviews per story, and the same review form; you can change all of these before drafting.</p>
         <button type="button" class="btn btn-primary" data-action="create-next-round" ${s.busy?"disabled":""}>Create round ${i}</button>`:`<p class="muted">Confirm which stories advance on the Results tab first; round ${i} is made from them.</p>`;return`
      <div class="section">
        <h3>Next round</h3>
        ${r}
        <div style="margin-top: 1rem;">${a}</div>
      </div>`}proposalHtml(s){const e=s.round.target_judges_per_group,t=new Map;for(const r of this.groups)t.set(r.number,[]);for(const r of this.proposal??[])(t.get(r.group_number)??t.set(r.group_number,[]).get(r.group_number)).push(r.judge_name??"a judge");const i=[...t.values()].filter(r=>r.length<e).length;return`<div style="margin-top: 1rem;">
      <p class="${i?"bad":"good"}">${this.proposal.length} seats proposed. ${i?`${i} of ${t.size} groups have fewer than ${e} judges: more join them as reviewing goes on, or seat someone by hand on the Capacity tab after releasing.`:`Every group has its ${e} judges.`}</p>
      <div class="table-wrap"><table><thead><tr><th>Group</th><th class="num">Judges</th><th>Who</th></tr></thead><tbody>
        ${[...t.entries()].sort((r,a)=>r[0]-a[0]).map(([r,a])=>`<tr><td>Group ${r}</td><td class="num ${a.length<e?"bad":""}">${a.length} / ${e}</td><td>${a.map(o=>d(o)).join(", ")||'<span class="muted">nobody yet</span>'}</td></tr>`).join("")}
      </tbody></table></div></div>`}groupsHtml(s,e){if(!this.groups.length)return'<div class="empty">No groups yet.</div>';const t=s.round.target_judges_per_group;return`<div style="margin-top: 1rem;">${this.groups.map(i=>{const r=this.preview.get(i.group_id),a=(r==null?void 0:r.eligible_judges_count)??0,o=a<t;return`<div class="group-card"><header>
          <div><b>Group ${i.number}</b> <span class="muted">· ${i.stories.length} stories · warnings:</span> ${N(i.trigger_slugs,s.triggers)}</div>
          <div class="${o?"bad":"good"}">${a} eligible judges${o?` (fewer than ${t})`:""}</div></header>
        ${i.stories.map(u=>`<div class="story"><div><b>${d(u.title)}</b> <span class="muted">by ${d(u.author_name)}</span> <button type="button" class="btn btn-secondary btn-sm" data-action="read-story" data-story-id="${d(u.story_id)}">Read</button><div>${N(u.trigger_slugs,s.triggers)}</div></div>
          ${e?`<select aria-label="Move ${d(u.title)} to another group" data-action="move-story" data-story="${d(u.story_id)}" ${s.busy?"disabled":""}><option value="">Move to…</option>${this.groups.filter(l=>l.group_id!==i.group_id).map(l=>`<option value="${d(l.group_id)}">Group ${l.number}</option>`).join("")}</select>`:""}</div>`).join("")}
      </div>`}).join("")}</div>`}async onAction(s,e,t,i){if(await this.editor.onAction(s,e,t,i))return;const r=j();switch(s){case"pick-method":this.method=e.value==="random"?"random":"trigger_aware";return;case"save-event":{const a={title:z(i,"ev-title"),description:z(i,"ev-desc"),status:z(i,"ev-status"),deadline:z(i,"ev-deadline")};return t.run(async()=>{if(!a.title)throw new Error("The event needs a title.");const{error:o}=await r.from("events").update({title:a.title,description:a.description||null,status:a.status,submissions_close_at:de(a.deadline)}).eq("id",t.event.id);if(o)throw o;return"Event saved."})}case"create-round":return t.run(async()=>{const{error:a}=await r.from("rounds").insert({event_id:t.event.id,number:1,name:"Round 1"});if(a)throw a;return"Round 1 created with the default settings."});case"save-round":{const a={name:z(i,"rd-name"),group_size:M(i,"rd-group-size"),target:M(i,"rd-target"),min:M(i,"rd-min"),perJudge:M(i,"rd-per-judge"),throttle:M(i,"rd-throttle"),due:z(i,"rd-due")};return t.run(async()=>{const{error:o}=await r.from("rounds").update({name:a.name||t.round.name,group_size:a.group_size,target_judges_per_group:a.target,min_reviews_per_story:a.min,groups_per_judge:a.perJudge,max_new_judges_per_group_per_day:a.throttle,review_due_at:de(a.due)}).eq("id",t.round.id);if(o)throw o;return"Round settings saved."})}case"close-round":return confirm(`Close ${t.round.name}? Nobody will be able to submit, skip, leave or be seated in it any more.`)?t.run(async()=>(await et(t.round.id),`${t.round.name} is closed.`)):void 0;case"create-next-round":return t.run(async()=>{const a=await tt(t.round.id);return t.selectRound(a.number),`Round ${a.number} created from ${a.advancing_stories} advancing stories. Check its settings, then draft the groups. Every registered judge is asked whether they will judge it: send that email from the Emails tab.`});case"seed-questions":return t.run(async()=>`Added ${(await Ze(t.round.id)).questions} questions.`);case"close-submissions":return confirm("Close submissions and lock every submitted story? Authors will no longer be able to edit them.")?t.run(async()=>`Submissions closed; ${(await Ue(t.event.id)).newly_locked_stories} stories locked.`):void 0;case"draft-groups":return t.run(async()=>{const a=await Qe(t.round.id,this.method);return`Drafted ${a.total_groups} groups from ${a.total_stories} stories. Look them over, move stories if you want, then confirm.`});case"move-story":{const a=e.getAttribute("data-story")??"",o=e.value;return o?t.run(async()=>(await kt(t.round.id,a,o),"Story moved.")):void 0}case"confirm-groups":return confirm("Confirm the groups? After this, stories can no longer be moved between groups.")?t.run(async()=>(await Ve(t.round.id),"Groups confirmed. Now propose the first seats.")):void 0;case"propose-seats":return t.run(async()=>{const a=await Ke(t.round.id);return this.proposal=(await J(t.round.id)).filter(o=>o.status==="assigned"),`${a.seats_proposed} seats proposed. Check them below, then release.`});case"release-seats":return confirm("Release the seats and start reviewing? Judges can then see and read their stories.")?t.run(async()=>`Reviewing has started: ${(await Xe(t.round.id)).total_seats_released} seats released.`):void 0}}}const me={submitted:0,draft:1,withdrawn:2};class ns{constructor(){c(this,"id","stories");c(this,"label","Stories");c(this,"stories",[]);c(this,"authors",new Map);c(this,"filter","submitted")}async load(s){if(this.stories=[],this.authors.clear(),!s.event)return;const e=j(),t=await e.from("stories").select("*").eq("event_id",s.event.id);if(t.error)throw t.error;this.stories=t.data.map(r=>({...r,words:q(r.content)})).sort((r,a)=>(me[r.status]??9)-(me[a.status]??9)||r.title.localeCompare(a.title));const i=[...new Set(this.stories.map(r=>r.author_id))];if(i.length){const r=await e.from("profiles").select("id, display_name").in("id",i);if(r.error)throw r.error;for(const a of r.data??[])this.authors.set(a.id,a.display_name)}}render(s){if(!s.event)return'<div class="empty">No event yet.</div>';const e=r=>r==="all"?this.stories.length:this.stories.filter(a=>a.status===r).length,t=this.filter==="all"?this.stories:this.stories.filter(r=>r.status===this.filter),i=(r,a)=>`<button type="button" class="tab-btn ${this.filter===r?"active":""}" data-action="story-filter" data-filter="${r}" aria-pressed="${this.filter===r}">${a} (${e(r)})</button>`;return`
      <div class="section">
        <h3>Stories of ${d(s.event.title)}</h3>
        <div class="tabs" role="group" aria-label="Which stories">${i("submitted","Submitted")}${i("draft","Drafts")}${i("withdrawn","Withdrawn")}${i("all","All")}</div>
        ${t.length?`<div class="table-wrap"><table><thead><tr><th>Story</th><th>Author</th><th>Status</th><th>Triggers</th><th class="num">Words</th><th>Last change</th><th></th></tr></thead><tbody>
          ${t.map(r=>`<tr><td><b>${d(r.title)}</b></td><td>${d(this.authors.get(r.author_id)??"")}</td><td><span class="badge">${d(Q(r).text)}</span></td>
            <td>${r.trigger_slugs.length?N(r.trigger_slugs,s.triggers):'<span class="muted">none</span>'}</td><td class="num">${r.words}</td><td>${d(T(r.updated_at))}</td>
            <td><button type="button" class="btn btn-secondary btn-sm" data-action="read-story" data-story-id="${d(r.id)}">Read</button></td></tr>`).join("")}
        </tbody></table></div>`:'<div class="empty">No story here.</div>'}
      </div>`}onAction(s,e,t){s==="story-filter"&&(this.filter=e.getAttribute("data-filter")??"submitted",t.rerender())}}async function as(n){var i;const s=j(),e=await s.from("stories").select("*").eq("id",n).single();if(e.error)throw e.error;const t=await s.from("profiles").select("display_name").eq("id",e.data.author_id).maybeSingle();return{story:e.data,authorName:((i=t.data)==null?void 0:i.display_name)??null}}const os=`
.story-modal { max-width: 760px; max-height: 88vh; display: flex; flex-direction: column; padding: 0; }
.story-modal header { padding: 1.25rem 1.5rem 0.75rem; border-bottom: 1px solid #e2e8f0; }
.story-modal header h2 { margin: 0 0 0.35rem; font-size: 1.35rem; color: #0f172a; }
.story-modal .story-meta { display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center; font-size: 0.85rem; color: #475569; }
.story-modal .story-body { padding: 1.25rem 1.5rem; overflow-y: auto; }
.story-modal .story-summary { font-style: italic; color: #475569; margin: 0 0 1rem; }
.story-modal .story-text { line-height: 1.7; font-size: 1rem; color: #1e293b; }
.story-modal .story-text p { margin: 0 0 1.1rem; }
.story-modal footer { padding: 0.75rem 1.5rem; border-top: 1px solid #e2e8f0; display: flex; justify-content: flex-end; }
`;function ds(n,s,{loading:e=!1,error:t=null}={}){const i=n?q(n.story.content):0;return`<div class="modal-overlay" data-action="close-story"><div class="modal story-modal" role="dialog" aria-modal="true" aria-label="Story">
      ${e?'<div class="story-body"><div class="empty">Loading the story…</div></div>':t||!n?`<div class="story-body"><div class="alert alert-error">${p(t??"The story could not be read.")}</div></div>`:`<header><h2>${p(n.story.title)}</h2>
          <div class="story-meta"><span>by ${p(n.authorName??"unknown")}</span><span class="badge">${p(Q(n.story).text)}</span><span>${i} words</span></div>
          <div style="margin-top: 0.5rem;">${n.story.trigger_slugs.length?N(n.story.trigger_slugs,s):'<span class="muted">No triggers declared</span>'}</div></header>
        <div class="story-body">${n.story.summary?`<p class="story-summary">${p(n.story.summary)}</p>`:""}<div class="story-text">${U(n.story.content)}</div></div>`}
      <footer><button type="button" class="btn btn-secondary" data-action="close-story">Close</button></footer></div></div>`}const ls=["grouping","assigning","reviewing"],us={created:"added",label:"label",description:"description",position:"place in the list",active:"active",deleted:"deleted"};class cs{constructor(){c(this,"id","triggers");c(this,"label","Triggers");c(this,"list",[]);c(this,"changes",[]);c(this,"editing",null);c(this,"adding",!1)}async load(s){var e;[this.list,this.changes]=await Promise.all([rt(((e=s.event)==null?void 0:e.id)??null),nt(30)]),this.editing&&!this.list.some(t=>t.slug===this.editing)&&(this.editing=null)}render(s){var i;const e=s.round&&ls.includes(s.round.status),t=s.draftTrigger;return`
      <p class="muted">These are the content-warning triggers. Authors tag their stories with them and judges block the ones they do not want to read. A trigger's short name (its slug) is fixed when it is added and never changes.</p>
      ${e?`<div class="alert alert-warning"><b>Round ${d(s.round.number)} is ${d(s.round.status)}.</b> Judges chose their blocklists from the current wording, so edit a label or description to make it clearer, not to change what it means. A new meaning is a new trigger.</div>`:""}
      <div class="section">
        <h3>The list (${this.list.length})</h3>
        ${this.list.length?this.table(s,!!e):'<div class="empty">No triggers yet.</div>'}
        ${this.adding||t?this.addForm(s):`<div class="row" style="margin-top: 0.75rem;"><button type="button" class="btn btn-primary btn-sm" data-action="open-add-trigger" ${s.busy?"disabled":""}>+ Add a trigger</button></div>`}
        <p class="muted" style="margin-bottom:0;">Counts: stories include drafts and withdrawn ones. "Judges" are the registered judges of ${d(((i=s.event)==null?void 0:i.title)??"the event")} who block the trigger.</p>
      </div>
      <div class="section">
        <h3>Recent changes</h3>
        ${this.changes.length?`<div class="table-wrap"><table><thead><tr><th>When</th><th>Who</th><th>Trigger</th><th>What</th><th>From</th><th>To</th></tr></thead><tbody>
          ${this.changes.map(r=>`<tr><td>${d(T(r.changed_at))}</td><td>${d(r.changed_by_name??"")}</td><td>${d(r.slug)}</td><td>${d(us[r.field]??r.field)}</td><td>${d(r.old_value??"")}</td><td>${d(r.new_value??"")}</td></tr>`).join("")}
        </tbody></table></div>`:'<div class="empty">Nothing has been changed yet.</div>'}
      </div>`}addForm(s){const e=s.draftTrigger;return`<div class="section" style="margin-top: 0.75rem;">
        <h3>Add a trigger</h3>
        ${e?`<div class="alert alert-info">Filled in from a judge's report. Change the wording as you like, then add it. It does not tag the story: do that by hand.</div>`:""}
        <div class="form-grid">
          <div class="field"><label for="tg-label">Label (what people see)</label><input id="tg-label" maxlength="80" value="${d((e==null?void 0:e.label)??"")}" placeholder="e.g. Medical procedures" /></div>
          <div class="field"><label for="tg-desc">Description (optional)</label><input id="tg-desc" maxlength="300" value="${d((e==null?void 0:e.description)??"")}" placeholder="One line that tells a reader what it covers" /></div>
        </div>
        <div class="row" style="margin-top: 0.75rem;">
          <button type="button" class="btn btn-primary" data-action="add-trigger" ${s.busy?"disabled":""}>Add the trigger</button>
          <button type="button" class="btn btn-secondary" data-action="${e?"clear-draft":"cancel-add-trigger"}">Cancel</button>
        </div>
      </div>`}table(s,e){const t=this.list.length-1;return`<div class="table-wrap"><table><thead><tr><th>Order</th><th>Trigger</th><th class="num">Stories here</th><th class="num">Stories, all events</th><th class="num">Judges</th><th></th></tr></thead><tbody>
      ${this.list.map((i,r)=>this.editing===i.slug?this.editRow(i,s,e):`<tr>
        <td style="white-space:nowrap;"><button type="button" class="btn btn-secondary btn-sm" data-action="move-up" data-slug="${d(i.slug)}" data-index="${r}" aria-label="Move ${d(i.label)} up" ${s.busy||r===0?"disabled":""}>↑</button>
          <button type="button" class="btn btn-secondary btn-sm" data-action="move-down" data-slug="${d(i.slug)}" data-index="${r}" aria-label="Move ${d(i.label)} down" ${s.busy||r===t?"disabled":""}>↓</button></td>
        <td><b>${d(i.label)}</b> ${i.active?"":'<span class="badge badge-warning">retired</span>'}
          ${i.description?`<div class="muted">${d(i.description)}</div>`:""}<div class="muted">${d(i.slug)}</div></td>
        <td class="num">${i.stories_in_event}</td><td class="num">${i.stories_total}</td>
        <td class="num">${i.judges_blocking}</td>
        <td><div class="row">
          <button type="button" class="btn btn-secondary btn-sm" data-action="edit-trigger" data-slug="${d(i.slug)}" ${s.busy?"disabled":""}>Edit</button>
          ${i.active?`<button type="button" class="btn btn-secondary btn-sm" data-action="retire-trigger" data-slug="${d(i.slug)}" title="Authors and judges can no longer pick it; it stays where it is and still counts for matching" ${s.busy?"disabled":""}>Retire</button>`:`<button type="button" class="btn btn-secondary btn-sm" data-action="reactivate-trigger" data-slug="${d(i.slug)}" ${s.busy?"disabled":""}>Reactivate</button>`}
          ${i.deletable?`<button type="button" class="btn btn-danger btn-sm" data-action="delete-trigger" data-slug="${d(i.slug)}" data-label="${d(i.label)}" ${s.busy?"disabled":""}>Delete</button>`:""}
        </div></td></tr>`).join("")}
      </tbody></table></div>`}editRow(s,e,t){return`<tr><td></td><td colspan="4">
        <div class="form-grid">
          <div class="field"><label for="tg-edit-label">Label</label><input id="tg-edit-label" maxlength="80" value="${d(s.label)}" /></div>
          <div class="field"><label for="tg-edit-desc">Description</label><input id="tg-edit-desc" maxlength="300" value="${d(s.description??"")}" /></div>
        </div>
        <div class="muted" style="margin-top: 0.4rem;">${t?"A round is running: judges chose from the current wording, so change it for clarity, not meaning. ":""}The short name <b>${d(s.slug)}</b> stays.</div>
      </td><td><div class="row">
        <button type="button" class="btn btn-primary btn-sm" data-action="save-trigger" data-slug="${d(s.slug)}" ${e.busy?"disabled":""}>Save</button>
        <button type="button" class="btn btn-secondary btn-sm" data-action="cancel-edit">Cancel</button>
      </div></td></tr>`}async onAction(s,e,t,i){var o;const r=e.getAttribute("data-slug")??"",a=u=>{var l;return((l=i.querySelector(`#${u}`))==null?void 0:l.value)??""};switch(s){case"add-trigger":{const u=a("tg-label").trim();return u?t.run(async()=>(await at(u,a("tg-desc").trim()||null),t.draftTrigger=null,this.adding=!1,`“${u}” is added (active, last in the list).`)):t.flash("error","Type a label first.")}case"open-add-trigger":this.adding=!0,this.editing=null,t.rerender(),(o=i.querySelector("#tg-label"))==null||o.focus();return;case"cancel-add-trigger":return this.adding=!1,t.rerender();case"clear-draft":return t.draftTrigger=null,this.adding=!1,t.rerender();case"edit-trigger":return this.editing=r,t.rerender();case"cancel-edit":return this.editing=null,t.rerender();case"save-trigger":{const u=a("tg-edit-label").trim();return u?t.run(async()=>(await ee(r,{label:u,description:a("tg-edit-desc").trim()}),this.editing=null,"Saved.")):t.flash("error","The label cannot be empty.")}case"move-up":case"move-down":{const u=Number(e.getAttribute("data-index"))+(s==="move-up"?0:2);return t.run(async()=>{await ee(r,{position:u})})}case"retire-trigger":return confirm("Retire this trigger? Authors and judges can no longer pick it. Stories and blocklists that already have it keep it, and it still counts when judges are matched to stories.")?t.run(async()=>(await te(r,!1),"Retired.")):void 0;case"reactivate-trigger":return t.run(async()=>(await te(r,!0),"Active again."));case"delete-trigger":return confirm(`Delete “${e.getAttribute("data-label")??r}”? Nothing uses it. This cannot be undone (the change log keeps a record).`)?t.run(async()=>(await ot(r),"Deleted.")):void 0}}}class hs extends Y{constructor(){super(`${V}
${Te}
${Ft}
${os}
.row.event-bar { align-items: flex-end; gap: 0.5rem; margin-bottom: 1rem; }
.event-bar .event-picker { flex: 1 1 260px; margin-bottom: 0; }
.event-bar .btn { height: 2.75rem; padding: 0 1rem; font-size: 0.9rem; border-radius: 6px; white-space: nowrap; }`);c(this,"events",[]);c(this,"event",null);c(this,"round",null);c(this,"rounds",[]);c(this,"questions",[]);c(this,"triggers",[]);c(this,"dashboard",null);c(this,"testClock",null);c(this,"draftTrigger",null);c(this,"busy",!1);c(this,"reading",null);c(this,"eventEmpty",!1);c(this,"isAdmin",!1);c(this,"loading",!0);c(this,"loadError",null);c(this,"message",null);c(this,"tabs",[new rs,new ns,new Bt,new Gt,new Ut,new cs,new Zt,new Pt]);c(this,"active","setup");c(this,"roundNumber",null);c(this,"roundEventId",null);this.root.addEventListener("click",e=>{var i;const t=e.target.closest(".review-preview .scale-btn");if(t){(i=t.parentElement)==null||i.querySelectorAll(".scale-btn").forEach(r=>r.classList.toggle("selected",r===t));return}this.dispatch(e)}),this.root.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(this.reading)return this.closeStory();const t=this.root.querySelector(".modal-overlay[data-action]");t&&this.dispatch(e,t)}),this.root.addEventListener("change",e=>{const t=e.target.closest("select[data-action], input[data-action]");t&&this.dispatch(e,t)})}connectedCallback(){this.start()}flash(e,t){this.message={type:e,text:t},this.render()}async run(e){this.busy=!0,this.message=null,this.render();try{const t=await e();t&&(this.message={type:"success",text:t}),await this.reload()}catch(t){this.message={type:"error",text:x(t)},this.busy=!1,this.render();return}this.busy=!1,this.render()}async reload(){var t;await this.loadData();const e=this.tabs.find(i=>i.id===this.active);try{await((t=e==null?void 0:e.load)==null?void 0:t.call(e,this))}catch(i){this.message={type:"error",text:x(i)}}this.render()}rerender(){this.render()}openStory(e){this.reading={story:null,loading:!0,error:null},this.render(),as(e).then(t=>{this.reading&&(this.reading={story:t,loading:!1,error:null})}).catch(t=>{this.reading&&(this.reading={story:null,loading:!1,error:x(t,"The story could not be read.")})}).finally(()=>{var t;this.render(),(t=this.root.querySelector('.story-modal [data-action="close-story"]'))==null||t.focus()})}closeStory(){this.reading=null,this.render()}selectRound(e){this.roundNumber=e}go(e){this.active=e,this.message=null,this.reload()}async start(){var e,t;this.loading=!0,this.render();try{this.isAdmin=!!await m("is_admin"),this.isAdmin&&await this.loadData(!0),this.isAdmin&&await((t=(e=this.tabs.find(i=>i.id===this.active))==null?void 0:e.load)==null?void 0:t.call(e,this))}catch(i){this.isAdmin=!1,this.loadError=x(i,"The admin screen could not be loaded.")}finally{this.loading=!1,this.render()}}async loadData(e=!1){var o,u;const t=j();this.testClock=((o=await m("admin_get_test_clock"))==null?void 0:o.override)??null;const i=await t.from("triggers").select("*").order("position").order("label");if(i.error)throw i.error;this.triggers=i.data??[];const r=await t.from("events").select("*").order("created_at",{ascending:!1});if(r.error)throw r.error;this.events=r.data??[];const a=this.event&&this.events.find(l=>l.id===this.event.id);if(this.event=a??(e?this.events.find(l=>l.status==="open"):void 0)??this.events[0]??null,this.round=null,this.rounds=[],this.questions=[],this.dashboard=null,this.eventEmpty=!1,this.event){const l=async b=>{const g=await t.from(b).select("event_id",{count:"exact",head:!0}).eq("event_id",this.event.id);if(g.error)throw g.error;return g.count??0};this.eventEmpty=await l("stories")+await l("reviewer_registrations")+await l("judge_unregistrations")===0;const h=await t.from("rounds").select("*").eq("event_id",this.event.id).order("number");if(h.error)throw h.error;if(this.rounds=h.data??[],this.roundEventId!==this.event.id&&(this.roundNumber=null),this.roundEventId=this.event.id,this.round=this.rounds.find(b=>b.number===this.roundNumber)??this.rounds[this.rounds.length-1]??null,this.roundNumber=((u=this.round)==null?void 0:u.number)??null,this.round){const b=await t.from("review_questions").select("*").eq("round_id",this.round.id).order("position");if(b.error)throw b.error;this.questions=b.data??[],this.dashboard=await m("get_admin_dashboard_stats",{p_round_id:this.round.id}),this.round=this.dashboard.round??this.round}}}async dispatch(e,t){var a,o;const i=t??e.target.closest("[data-action]");if(!i||e.type==="click"&&(i.tagName==="SELECT"||i.tagName==="INPUT"))return;const r=i.getAttribute("data-action")??"";if(!(e.type==="click"&&i.classList.contains("modal-overlay")&&e.target!==i)){if(r==="tab")return this.go(i.getAttribute("data-tab")??"setup");if(r==="round")return this.selectRound(Number(i.getAttribute("data-round"))),this.message=null,void await this.reload();if(r==="read-story")return this.openStory(i.getAttribute("data-story-id")??"");if(r==="close-story")return i.classList.contains("modal-overlay")&&e.target!==i?void 0:this.closeStory();if(r==="dismiss")return this.message=null,this.render();if(r==="pick-event"){const u=i.value;return this.event=this.events.find(l=>l.id===u)??this.event,this.message=null,void await this.reload()}if(r==="new-event")return this.run(async()=>{const{data:u,error:l}=await j().from("events").insert({title:"New event",status:"draft"}).select("*").single();if(l)throw l;return this.events=[u,...this.events],this.event=u,this.active="setup","Event created as a draft. Fill it in and save. Delete it above if you created it by mistake."});if(r==="delete-event"){const u=this.event;return!u||!confirm(`Delete “${u.title}”? Its round and review form are deleted with it. This cannot be undone.`)?void 0:this.run(async()=>(await Pe(u.id),this.events=this.events.filter(l=>l.id!==u.id),this.event=this.events.find(l=>l.status==="open")??this.events[0]??null,`“${u.title}” is deleted.`))}try{await((o=(a=this.tabs.find(u=>u.id===this.active))==null?void 0:a.onAction)==null?void 0:o.call(a,r,i,this,this.root))}catch(u){this.flash("error",x(u))}}}render(){var i;if(this.loading){this.root.innerHTML='<div class="admin-card"><div class="empty">Loading the admin screen…</div></div>';return}if(this.loadError){this.root.innerHTML=`<div class="admin-card"><div class="alert alert-error"><b>The admin screen could not be loaded.</b> ${d(this.loadError)}</div></div>`;return}if(!this.isAdmin){this.root.innerHTML='<div class="admin-card" style="text-align:center; padding: 3rem;"><h2 style="color:#991b1b; margin-top:0;">Access denied</h2><p class="muted">This screen is for the organizers. To switch to an administrator account, sign out with the account button at the top of the page.</p></div>';return}const e=this.tabs.find(r=>r.id===this.active)??this.tabs[0],t=window.scrollY;this.root.innerHTML=`
      <div class="admin-card">
        ${this.testClock?`<div class="alert alert-error clock-banner" role="alert"><b>Test clock is set to ${d(T(this.testClock))}:</b> every story-review rule runs as if it were then.</div>`:""}
        <div class="header">
          <div><h1 class="title">Story review: organizers</h1>
            <p class="subtitle">${d(((i=this.event)==null?void 0:i.title)??"No event yet")}${this.round?` · round ${d(this.round.number)} is ${d(this.round.status)}`:""}</p></div>
          <div class="row"><span class="badge badge-admin">Admin</span></div>
        </div>
        ${this.eventBar()}
        ${this.rounds.length>1?`<div class="tabs round-switch" role="group" aria-label="Round">${this.rounds.map(r=>{var a,o;return`<button type="button" class="tab-btn ${r.number===((a=this.round)==null?void 0:a.number)?"active":""}" data-action="round" data-round="${d(r.number)}" aria-pressed="${r.number===((o=this.round)==null?void 0:o.number)}">${d(r.name)}</button>`}).join("")}</div>`:""}
        <div class="tabs">${this.tabs.map(r=>`<button type="button" class="tab-btn ${r.id===e.id?"active":""}" data-action="tab" data-tab="${d(r.id)}">${d(r.label)}</button>`).join("")}</div>
        ${this.message?`<div class="alert alert-${this.message.type}">${d(this.message.text)} <button type="button" class="btn btn-sm btn-secondary" data-action="dismiss" style="float:right;">OK</button></div>`:""}
        ${e.render(this)}
      </div>
      ${this.reading?ds(this.reading.story,this.triggers,{loading:this.reading.loading,error:this.reading.error}):""}`,window.scrollTo({top:t})}eventBar(){const e=this.event,t=this.events.length?K(this.events,e==null?void 0:e.id,{id:"ev-pick",attrs:`data-action="pick-event" ${this.busy?"disabled":""}`,suffix:r=>` (${r.status})`}):"",i=e&&this.eventEmpty?`<button type="button" class="btn btn-danger" data-action="delete-event" ${this.busy?"disabled":""} title="Nobody has written a story or registered as a judge for it yet">Delete this event</button>`:"";return`<div class="row event-bar">${t}
      <button type="button" class="btn btn-secondary" data-action="new-event" ${this.busy?"disabled":""}>+ New event</button>${i}</div>`}}customElements.get("rgai-admin")||customElements.define("rgai-admin",hs);const fe={account:["Your account","Sign in or create an account to see your account settings."],submit:["Submit a story","Sign in or create an account to submit your story."],review:["Review stories","Sign in to see the stories assigned to you."],admin:["Story review admin","Sign in with an organizer account."]};class ze extends HTMLElement{constructor(){super(...arguments);c(this,"view","account");c(this,"shownUser");c(this,"unsubscribe",null);c(this,"onAuthChanged",e=>{var t,i;this.show(((i=(t=e.detail)==null?void 0:t.user)==null?void 0:i.id)??null)})}connectedCallback(){this.view=this.getAttribute("data-view")||"account",this.initApp()}attributeChangedCallback(e,t,i){this.view=i||"account",this.shownUser!==void 0&&(this.shownUser?this.renderView():this.renderAuth())}disconnectedCallback(){var e;(e=this.unsubscribe)==null||e.call(this),this.unsubscribe=null}async initApp(){if(!this.unsubscribe){window.addEventListener("rgai-auth-changed",this.onAuthChanged),this.unsubscribe=()=>window.removeEventListener("rgai-auth-changed",this.onAuthChanged);try{const{user:e}=await Me();if(!this.unsubscribe)return;this.show((e==null?void 0:e.id)??null);const{data:t}=j().auth.onAuthStateChange((r,a)=>{var o;this.show(((o=a==null?void 0:a.user)==null?void 0:o.id)??null)}),i=this.unsubscribe;this.unsubscribe=()=>{i(),t.subscription.unsubscribe()}}catch(e){console.warn("Supabase auth error. Rendering sign-in:",e),this.show(null)}}}show(e){e!==this.shownUser&&(this.shownUser=e,e?this.renderView():this.renderAuth())}renderAuth(){const[e,t]=fe[this.view]??fe.account,i=document.createElement("rg-sign-in-prompt");i.setAttribute("heading",e),i.setAttribute("message",t),this.replaceChildren(i)}renderView(){switch(this.view){case"account":this.innerHTML="<rgai-account></rgai-account>";break;case"submit":this.innerHTML="<rgai-submit></rgai-submit>";break;case"review":this.innerHTML="<rgai-review></rgai-review>";break;case"admin":this.innerHTML="<rgai-admin></rgai-admin>";break;default:this.innerHTML="<rgai-account></rgai-account>"}}}c(ze,"observedAttributes",["data-view"]);customElements.get("rgai-app")||customElements.define("rgai-app",ze);function P(){document.querySelectorAll('#rgai-app:not([data-mounted="true"])').forEach(s=>{s.setAttribute("data-mounted","true");const e=s.getAttribute("data-view")||"account",t=document.createElement("rgai-app");t.setAttribute("data-view",e),s.appendChild(t)})}typeof window<"u"&&(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",P):P(),window.addEventListener("mercury:load",P));export{ze as RgaiAppElement,P as mountRgaiApp};
//# sourceMappingURL=story-review.js.map
