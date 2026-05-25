import{$ as Y,V as a,s as Z,X as ee,Q as te,n as re,J as e,b as ae,c as m,f as se,d as ne}from"./index-NLV9CPY_.js";import{u as ie,M as le}from"./useBufferedText-Dl_Qdx4j.js";import{p as oe}from"./resumeParser-T5dEo48X.js";const u="前端工程师",de=new Set(["总体判断","匹配点","风险点","缺失关键词","可能追问","准备建议"]);function ce(r){return r?new Intl.DateTimeFormat("zh-CN",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).format(r):"未保存"}function pe(r,n){const s=r.split(`
`).find(O),l=s?B(s):"";return l?l.slice(0,32):`${n} · JD 诊断`}function xe(r){const n=r.split(`
`),s=n.findIndex(l=>l.trim().length>0);return s===-1||!O(n[s])?r.trim():[...n.slice(0,s),...n.slice(s+1)].join(`
`).trim()}function O(r){const n=r.trim(),s=B(n);return s?/^#{0,6}\s*\*{0,2}标题[:：]/.test(n)?!0:/^#{1,6}\s+/.test(n)&&!de.has(s):!1}function B(r){return r.trim().replace(/^#{1,6}\s*/,"").replace(/^\*+|\*+$/g,"").replace(/^标题[:：]\s*/,"").replace(/[*#`]/g,"").trim()}function $({value:r,onChange:n,placeholder:s,minHeight:l=140}){return e.jsx("textarea",{value:r,onChange:d=>n(d.target.value),placeholder:s,style:{width:"100%",minHeight:l,border:"1px solid var(--border)",borderRadius:8,background:"var(--surface)",color:"var(--text)",padding:"10px 12px",fontSize:"var(--control-font-size)",lineHeight:1.6,resize:"vertical",outline:"none",fontFamily:"var(--font-sans)"}})}function me(r){return[{role:"system",content:`你是 iFace 的中文技术招聘顾问，负责做简历与岗位 JD 的面试前匹配诊断。
要求：
- 只基于用户提供的 JD 和简历判断，不要编造候选人经历。
- 结论要具体，可直接用于准备面试。
- 语气克制、专业，不要写客套话。
- 风险点要指出面试中可能被质疑的原因。
- 追问要像真实面试官会问的问题。`},{role:"user",content:`请诊断下面候选人与目标岗位的匹配度。

目标岗位：${r.roleTitle||u}

请用 Markdown 输出，并严格包含这些部分：
标题：用 12 个字以内生成本次诊断标题

## 总体判断
给出 1 段结论，并给出 0-100 的匹配分。

## 匹配点
列出 4-6 条，说明 JD 需求与简历证据如何对应。

## 风险点
列出 3-5 条，说明哪些地方可能被面试官追问或质疑。

## 缺失关键词
列出简历里缺少或不够突出的 JD 关键词，并说明是否需要补充。

## 可能追问
列出 6-8 个真实面试追问，优先围绕项目真实性、技术深度、岗位关键要求。

## 准备建议
给出 3-5 条下一步准备动作。

<JD>
${r.jdText}
</JD>

<简历>
${r.resumeText}
</简历>`}]}function ge(){const{config:r}=Y(),n=a.useRef(null),[s,l]=a.useState(u),[d,T]=a.useState(""),[c,h]=a.useState(""),[k,y]=a.useState(null),[S,j]=a.useState(null),[L,g]=a.useState(""),[N,R]=a.useState([]),[z,b]=a.useState(null),{text:D,appendText:J,resetText:p}=ie(),[A,o]=a.useState(null),[U,M]=a.useState(!1),[G,I]=a.useState(!1),[v,F]=a.useState(!1),f=r.enabled&&r.apiKey.trim().length>0,x=D||L,E=a.useCallback(async()=>{const t=await Z();R(t)},[]);a.useEffect(()=>{E()},[E]);const K=a.useCallback(async t=>{I(!0),j(null),o(null);try{const i=await oe(t);h(i.text),y(i.fileName),j(i.warning??`已解析 ${i.fileName}`)}catch(i){o(i instanceof Error?i.message:"简历解析失败")}finally{I(!1),n.current&&(n.current.value="")}},[]),P=a.useCallback(async()=>{if(!f){o("请先在设置中启用 AI 并配置 API Key");return}if(!d.trim()){o("请粘贴岗位 JD");return}if(!c.trim()){o("请上传或粘贴简历文本");return}F(!0),o(null),g(""),p("");try{const t=await ee({config:{apiKey:r.apiKey,baseUrl:r.baseUrl,model:r.model,temperature:Math.min(.7,Math.max(.2,r.temperature)),maxTokens:2400},messages:me({roleTitle:s.trim()||u,jdText:d.trim(),resumeText:c.trim()}),onDelta:J}),i=xe(t),w=Date.now(),C={id:crypto.randomUUID(),title:pe(t,s.trim()||u),roleTitle:s.trim()||u,jdText:d.trim(),resumeText:c.trim(),resumeFileName:k??void 0,markdown:i,model:r.model,createdAt:w,updatedAt:w};await te(C),R(Q=>[C,...Q].sort((V,W)=>W.updatedAt-V.updatedAt)),b(C.id),g(i),p("")}catch(t){o(t instanceof Error?t.message:"生成诊断失败")}finally{F(!1)}},[f,J,r,d,k,c,s,p]),X=a.useCallback(t=>{l(t.roleTitle),T(t.jdText),h(t.resumeText),y(t.resumeFileName??null),j(null),g(t.markdown),p(""),o(null),b(t.id)},[p]),_=a.useCallback(async t=>{await re(t),R(i=>i.filter(w=>w.id!==t)),z===t&&(b(null),g(""))},[z]),q=a.useCallback(()=>{l(u),T(""),h(""),y(null),j(null),g(""),p(""),o(null),b(null)},[p]),H=a.useCallback(async()=>{x&&await navigator.clipboard.writeText(x)},[x]);return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"page-container jd-match-page",children:[e.jsxs("div",{className:"animate-fade-in",style:{marginBottom:28},children:[e.jsx("h1",{style:{fontSize:20,fontWeight:700,color:"var(--text)",letterSpacing:"-0.015em",marginBottom:4},children:"简历 JD 诊断"}),e.jsx("p",{style:{fontSize:13,color:"var(--text-3)"},children:"对照目标岗位，找出简历里的匹配点、风险点和可能追问"})]}),A&&e.jsx("div",{className:"jd-alert",children:A}),e.jsxs("div",{className:"jd-layout",children:[e.jsxs("aside",{className:"jd-sidebar",children:[e.jsxs("section",{className:"jd-panel",children:[e.jsxs("div",{className:"jd-panel-header",children:[e.jsx("h2",{children:"诊断材料"}),e.jsx(ae,{variant:f?"success":"warning",children:f?r.model:"AI 未配置"})]}),e.jsxs("div",{className:"jd-form",children:[e.jsxs("label",{children:[e.jsx("span",{children:"目标岗位"}),e.jsx("input",{value:s,onChange:t=>l(t.target.value),placeholder:"例如：前端工程师"})]}),e.jsxs("div",{className:"jd-field",children:[e.jsx("span",{children:"岗位 JD"}),e.jsx($,{value:d,onChange:T,placeholder:"粘贴岗位职责、任职要求、技术栈关键词..."})]}),e.jsxs("div",{children:[e.jsxs("div",{className:"jd-file-row",children:[e.jsx("span",{children:"简历"}),e.jsx("small",{children:k??"支持 PDF、DOCX、TXT、MD"})]}),e.jsx("input",{ref:n,type:"file",accept:".pdf,.docx,.txt,.md,text/plain,text/markdown,application/pdf",style:{display:"none"},onChange:t=>{const i=t.target.files?.[0];i&&K(i)}}),e.jsxs("div",{className:"jd-actions-row",children:[e.jsx(m,{type:"button",variant:"secondary",size:"sm",loading:G,onClick:()=>n.current?.click(),children:"上传解析"}),c&&e.jsx(m,{type:"button",variant:"ghost",size:"sm",onClick:()=>{h(""),y(null),j(null)},children:"清空"})]}),S&&e.jsx("p",{className:"jd-resume-message",children:S}),e.jsx($,{value:c,onChange:h,placeholder:"也可以直接粘贴简历文本..."})]}),e.jsxs("div",{className:"jd-submit-row",children:[e.jsx(m,{type:"button",variant:"ghost",onClick:q,children:"新诊断"}),!f&&e.jsx(m,{type:"button",variant:"secondary",onClick:()=>M(!0),children:"配置 AI"}),e.jsx(m,{type:"button",variant:"primary",loading:v,disabled:!d.trim()||!c.trim(),onClick:P,children:"生成诊断"})]})]})]}),e.jsxs("section",{className:"jd-panel",children:[e.jsxs("div",{className:"jd-panel-header",children:[e.jsx("h2",{children:"历史记录"}),e.jsx("span",{children:N.length})]}),e.jsx("div",{className:"jd-history-list",children:N.length===0?e.jsx("p",{className:"jd-history-empty",children:"暂无诊断记录"}):N.map(t=>e.jsxs("div",{className:"jd-history-item","data-active":z===t.id,children:[e.jsxs("button",{type:"button",disabled:v,onClick:()=>X(t),children:[e.jsx("strong",{children:t.title}),e.jsxs("span",{children:[t.roleTitle," · ",ce(t.updatedAt)]})]}),e.jsx("button",{type:"button","aria-label":`删除 ${t.title}`,disabled:v,onClick:()=>_(t.id),children:"删除"})]},t.id))})]})]}),e.jsxs("section",{className:"jd-panel jd-report-panel",children:[e.jsxs("div",{className:"jd-panel-header",children:[e.jsx("h2",{children:"诊断结果"}),x&&e.jsx(m,{type:"button",variant:"ghost",size:"sm",onClick:H,children:"复制"})]}),v&&!D&&e.jsxs("output",{className:"jd-busy","aria-live":"polite",children:[e.jsx(se,{size:"sm"}),e.jsx("span",{children:"正在分析简历与 JD..."})]}),x?e.jsx(le,{content:x,className:"jd-markdown"}):e.jsxs("div",{className:"jd-empty",children:[e.jsx("h2",{children:"等待诊断"}),e.jsx("p",{children:"填入 JD 和简历后生成匹配报告。"})]})]})]})]}),e.jsx(ne,{open:U,onClose:()=>M(!1)}),e.jsx("style",{children:`
        .jd-match-page {
          max-width: 1100px;
        }

        .jd-layout {
          display: grid;
          grid-template-columns: 360px minmax(0, 1fr);
          gap: 16px;
          align-items: start;
        }

        .jd-sidebar {
          display: grid;
          gap: 14px;
          min-width: 0;
        }

        .jd-panel {
          min-width: 0;
          border: 1px solid var(--border-subtle);
          border-radius: 8px;
          background: var(--surface);
          box-shadow: var(--shadow-sm);
          padding: 16px;
        }

        .jd-report-panel {
          min-height: 620px;
        }

        .jd-panel-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 14px;
        }

        .jd-panel-header h2 {
          font-size: 15px;
          line-height: 1.3;
          font-weight: 700;
          color: var(--text);
        }

        .jd-panel-header span {
          max-width: 180px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 12px;
          color: var(--text-3);
        }

        .jd-form {
          display: grid;
          gap: 14px;
        }

        .jd-form label,
        .jd-field {
          display: grid;
          gap: 7px;
        }

        .jd-form label > span,
        .jd-field > span,
        .jd-file-row > span {
          font-size: 12px;
          font-weight: 600;
          color: var(--text);
        }

        .jd-form input {
          height: 38px;
          width: 100%;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--surface);
          color: var(--text);
          padding: 0 12px;
          font-size: var(--control-font-size);
          outline: none;
        }

        .jd-file-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 8px;
        }

        .jd-file-row small {
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-size: 11px;
          color: var(--text-3);
        }

        .jd-actions-row,
        .jd-submit-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .jd-actions-row {
          margin-bottom: 8px;
        }

        .jd-submit-row {
          justify-content: flex-end;
          border-top: 1px solid var(--border-subtle);
          padding-top: 14px;
        }

        .jd-resume-message {
          margin-bottom: 8px;
          font-size: 11px;
          color: var(--text-3);
        }

        .jd-alert {
          border: 1px solid rgba(239,68,68,0.22);
          background: var(--danger-light);
          color: var(--danger);
          border-radius: 8px;
          padding: 10px 12px;
          font-size: 13px;
          margin-bottom: 16px;
        }

        .jd-busy {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid rgba(var(--primary-rgb), 0.18);
          border-radius: 8px;
          background: var(--primary-light);
          color: var(--primary);
          padding: 9px 11px;
          margin-bottom: 14px;
          font-size: 12px;
          font-weight: 600;
        }

        .jd-empty {
          min-height: 420px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 8px;
          text-align: center;
          color: var(--text-3);
        }

        .jd-empty h2 {
          font-size: 18px;
          color: var(--text);
        }

        .jd-empty p {
          font-size: 13px;
        }

        .jd-markdown {
          font-size: 14px;
          color: var(--text);
          overflow-wrap: anywhere;
        }

        .jd-history-list {
          display: grid;
          gap: 8px;
          min-width: 0;
        }

        .jd-history-empty {
          font-size: 12px;
          color: var(--text-3);
        }

        .jd-history-item {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          align-items: center;
          gap: 8px;
          min-width: 0;
          border: 1px solid var(--border-subtle);
          border-radius: 8px;
          background: var(--surface-2);
          padding: 9px;
        }

        .jd-history-item[data-active='true'] {
          border-color: rgba(var(--primary-rgb), 0.32);
          background: var(--primary-light);
        }

        .jd-history-item button {
          border: none;
          background: transparent;
          cursor: pointer;
        }

        .jd-history-item button:first-child {
          min-width: 0;
          text-align: left;
          color: var(--text);
        }

        .jd-history-item button:last-child {
          color: var(--text-3);
          font-size: 11px;
          padding: 4px;
        }

        .jd-history-item strong,
        .jd-history-item span {
          display: block;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .jd-history-item strong {
          font-size: 12px;
          color: var(--text);
        }

        .jd-history-item span {
          margin-top: 3px;
          font-size: 11px;
          color: var(--text-3);
        }

        @media (max-width: 920px) {
          .jd-layout {
            grid-template-columns: 1fr;
          }

          .jd-report-panel {
            min-height: 420px;
          }
        }
      `})]})}export{ge as default};
