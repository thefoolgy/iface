import{V as h,J as e,b as B,R as b,c as W,L as P}from"./index-NLV9CPY_.js";const M=["JS基础","React","性能优化","网络","CSS","TypeScript","手写题","项目深挖"],I=["LLM基础","Prompt工程","Agent架构","RAG与知识库","工具调用与工作流","评测与线上优化"],N=[...M,...I,"Golang","Java","Python","Rust","Node.js","数据库","算法","系统设计","DevOps","Android","iOS"];function O(i){const n=[],o=[],l=i.split(/\n(?:---|\*\*\*)\n/).map(p=>p.trim()).filter(Boolean),d={初级:1,入门:1,easy:1,1:1,中级:2,中等:2,medium:2,2:2,高级:3,进阶:3,hard:3,3:3},s={js:"JS基础",javascript:"JS基础",js基础:"JS基础",react:"React",css:"CSS",ts:"TypeScript",typescript:"TypeScript",网络:"网络",network:"网络",http:"网络",性能:"性能优化",performance:"性能优化",性能优化:"性能优化",手写:"手写题",algorithm:"手写题",手写题:"手写题",项目:"项目深挖",project:"项目深挖",项目深挖:"项目深挖",llm:"LLM基础",llm基础:"LLM基础",prompt:"Prompt工程",prompt工程:"Prompt工程",agent:"Agent架构",agent架构:"Agent架构",rag:"RAG与知识库",rag与知识库:"RAG与知识库",tool:"工具调用与工作流",tools:"工具调用与工作流",工具调用:"工具调用与工作流",工具调用与工作流:"工具调用与工作流",eval:"评测与线上优化",evaluation:"评测与线上优化",评测优化:"评测与线上优化",评测与线上优化:"评测与线上优化"},y={};for(let p=0;p<l.length;p++){const f=l[p];if(!f)continue;const g=f.match(/^##\s+(?:Q:\s*|【.*?】\s*|\d+[.、]\s*)?(.+)/m);if(!g&&!f.match(/^###?\s+(.+)/m)){o.push(`第 ${p+1} 块：未找到题目标题（需以 ## 开头）`);continue}const r=(g??f.match(/^###?\s+(.+)/m))[1].trim().replace(/^\*+|\*+$/g,"").trim(),t=m=>{const T=new RegExp(`\\*\\*${m}\\*\\*[:：]\\s*(.+)`,"i");return f.match(T)?.[1]?.trim()??""},c=t("模块")||t("module"),x=t("难度")||t("difficulty"),j=t("标签")||t("tags"),v=t("来源")||t("source"),k=t("ID")||t("id"),a=(c||"").toLowerCase().replace(/\s/g,""),u=s[a]??c;if(!u){o.push(`第 ${p+1} 块「${r.slice(0,20)}…」：缺少模块字段`);continue}const A=(x||"").toLowerCase().trim(),R=d[x]??d[A]??2,z=j?j.split(/[,，、]/).map(m=>m.trim()).filter(Boolean):[];let w=k;if(!w){const m=u.toLowerCase().replace("js基础","js").replace("性能优化","perf").replace("手写题","code").replace("项目深挖","proj").replace("llm基础","llm").replace("prompt工程","prompt").replace("agent架构","agent").replace("rag与知识库","rag").replace("工具调用与工作流","tools").replace("评测与线上优化","eval").replace(/[^a-z]/g,"").slice(0,6);y[m]=(y[m]??0)+1,w=`${m}-${String(y[m]).padStart(3,"0")}`}const C=f.replace(/^##\s+.+/m,"").replace(/^###?\s+.+/m,"").replace(/^\*\*(?:模块|module|难度|difficulty|标签|tags|来源|source|ID|id)\*\*[:：].+$/gim,"").trim();if(!C){o.push(`第 ${p+1} 块「${r.slice(0,20)}…」：答案为空`);continue}n.push({id:w,module:u,difficulty:R,question:r,answer:C,tags:z,...v?{source:v}:{}})}return{questions:n,errors:o}}function S(i,n,o,l=""){return`你是一位资深面试官，精通 ${i} 技术体系。请生成 ${n} 道关于「${i}」的面试题。

## 难度分布
${o}

## 质量要求
- 每道题必须是**真实面试中出现过的考点**，不要编造生僻问题
- 答案要**完整、准确、有深度**，覆盖核心知识点、边界情况和最佳实践
- 答案自由使用 Markdown：代码块、表格、列表、小标题随意用，写得清晰即可
- 代码示例要**可运行、注释清晰**
- 难度梯度合理：初级考基础概念，中级考原理与应用，高级考底层实现与优化

## 内容覆盖
${l||`覆盖 ${i} 模块的核心知识点，包括基础概念、实际应用、常见陷阱和最佳实践。`}

## 输出格式

**每道题用 \`---\` 分隔，严格按下方模板输出，不要有任何额外说明文字。**

---
## <题目内容，一句话>
**模块**: ${i}
**难度**: 初级 | 中级 | 高级  ← 三选一
**标签**: 标签1, 标签2, 标签3
**来源**: 高频  ← 可选，高频考点填"高频"，大厂题填公司名，否则省略此行

<答案正文，完整 Markdown，可包含代码块、列表、表格等>

---
## <下一题题目>
**模块**: ${i}
...

---

## 示例（仅供格式参考，请生成新内容）

---
## 请解释 JavaScript 中的事件循环机制
**模块**: JS基础
**难度**: 中级
**标签**: 事件循环, 宏任务, 微任务
**来源**: 高频

## 核心概念

JavaScript 是单线程语言，事件循环（Event Loop）是其处理异步操作的核心机制。

### 执行顺序

1. 执行同步代码（调用栈）
2. 清空微任务队列（Promise.then、queueMicrotask）
3. 执行一个宏任务（setTimeout、setInterval、I/O）
4. 重复步骤 2-3

\`\`\`js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// 输出：1 4 3 2
\`\`\`

---

现在请生成 ${n} 道题目：`}function J(i,n="LLM基础",o=20){return["你是一位资深 AI Agent 面试官，熟悉大模型应用开发、Prompt Engineering、RAG、Tool Calling、Workflow Orchestration、Agent Evaluation 以及 AI Agent 落地工程实践。请为“AI Agent 岗位”生成高质量中文面试题。","","## 目标岗位","面向以下候选人：","- AI Agent 工程师","- LLM Application Engineer","- AI 产品研发工程师","- RAG / Agent 平台工程师","- 具备应用层大模型落地能力的全栈 / 后端 / AI 工程师","","## 工作方式","- 由于题库规模较大，请**每次只生成一个模块**","- 先输出 **Markdown**","- 等我确认后，我再使用转换器转成 JSON","- 不要一次性生成多个模块，避免内容过长和格式中断","","## 本次可选模块",...i.map(l=>`- ${l}`),"","## 默认任务",`如果我没有额外指定，就先从 **${n}** 模块开始，生成 ${o} 道题。`,"","## 难度分布","- 初级：25%","- 中级：50%","- 高级：25%","","## 总体要求","- 题目必须贴近真实面试，不要编造空泛概念题","- 优先考察“理解 + 设计 + 实战 + 排障 + trade-off”","- 不要只问定义，尽量问：","  - 为什么这样设计","  - 什么时候失效","  - 怎么优化","  - 如何定位问题","  - 如何做工程化权衡","- 答案必须完整、准确、结构化，适合面试复习","- 如果有代码示例，优先使用 Python 或 TypeScript","- 不要输出 JSON，只输出 Markdown","","## 各模块考察重点","","### 1. LLM基础","- Transformer / token / context window / temperature / top_p / system prompt","- 幻觉产生原因","- 指令跟随与推理能力差异","- 长上下文的局限","- 模型选型与成本/延迟权衡","","### 2. Prompt工程","- system / user / tool prompt 的职责边界","- prompt 模板设计","- few-shot / structured output / self-consistency","- prompt 注入与越权","- 提示词调优方法论","","### 3. Agent架构","- 单 Agent vs 多 Agent","- Planning / Memory / Reflection / Routing","- ReAct、Plan-and-Execute、Supervisor 等模式","- 状态管理、可恢复性、幂等性","- Agent 失败场景与兜底策略","","### 4. RAG与知识库","- chunk 切分策略","- embedding 与 rerank","- hybrid search","- query rewrite / multi-query / retrieval routing","- 召回率、准确率、上下文污染、知识过期","","### 5. 工具调用与工作流","- function calling / tool calling 设计","- 参数校验、权限控制、超时重试","- workflow 与 agent 的边界","- 外部 API、数据库、搜索引擎、代码执行沙箱的接入","- 可观测性、日志、审计链路","","### 6. 评测与线上优化","- 离线评测与在线评测","- task success rate / latency / token cost / hallucination rate / citation accuracy","- A/B 测试","- failure case 分类","- guardrail、安全、风控、回滚机制","","## 输出格式要求","你必须严格按以下 Markdown 格式输出，每道题之间用三个短横线（---）分隔，不要输出任何额外说明：","","---","## <题目内容，一句话>","**模块**: <从上述 6 个模块中选择 1 个>","**难度**: 初级 | 中级 | 高级","**标签**: 标签1, 标签2, 标签3","**来源**: 高频","","<答案正文，使用完整 Markdown，建议包含：","1. 一句话核心结论","2. 关键原理 / 设计思路","3. 工程实践或示例","4. 常见误区 / 追问点",">","","---","",`现在请仅生成一个模块的题目；如果没有额外指定模块，就从 **${n}** 开始生成 ${o} 道题。`].join(`
`)}const $=()=>e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}),e.jsx("path",{d:"M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"}),e.jsx("path",{d:"M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"})]}),D=()=>e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("line",{x1:"8",y1:"6",x2:"21",y2:"6"}),e.jsx("line",{x1:"8",y1:"12",x2:"21",y2:"12"}),e.jsx("line",{x1:"8",y1:"18",x2:"21",y2:"18"}),e.jsx("line",{x1:"3",y1:"6",x2:"3.01",y2:"6"}),e.jsx("line",{x1:"3",y1:"12",x2:"3.01",y2:"12"}),e.jsx("line",{x1:"3",y1:"18",x2:"3.01",y2:"18"})]}),E=()=>e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"2",y:"7",width:"20",height:"14",rx:"2",ry:"2"}),e.jsx("path",{d:"M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"})]}),H=()=>e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"2",y:"2",width:"20",height:"20",rx:"2"}),e.jsx("path",{d:"M16 2v20"}),e.jsx("path",{d:"M8 6h2"}),e.jsx("path",{d:"M8 10h2"}),e.jsx("path",{d:"M8 14h2"}),e.jsx("path",{d:"M18 6h.01"}),e.jsx("path",{d:"M18 10h.01"}),e.jsx("path",{d:"M18 14h.01"})]}),F=()=>e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("polyline",{points:"16 18 22 12 16 6"}),e.jsx("polyline",{points:"8 6 2 12 8 18"})]}),G=()=>e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"3",y:"11",width:"18",height:"10",rx:"2"}),e.jsx("circle",{cx:"12",cy:"5",r:"2"}),e.jsx("path",{d:"M12 7v4"}),e.jsx("path",{d:"M8 16h.01"}),e.jsx("path",{d:"M16 16h.01"}),e.jsx("path",{d:"M7 3h10"})]}),L=[{id:"full",icon:e.jsx($,{}),title:"全量题库生成（推荐）",description:"分模块批量生成，覆盖所有方向，生成后用转换器一键转 JSON",prompt:`你是一位资深前端面试官，精通前端技术体系。请为前端面试刷题系统生成完整题库。

## 任务

分 8 个模块，每个模块生成 60-75 道题，总计约 500-600 道题。

## 模块列表
${M.map(i=>`- ${i}`).join(`
`)}

## 难度分布（每个模块内）
- 初级（难度：初级）：占 30%，约 18-22 道
- 中级（难度：中级）：占 50%，约 30-38 道
- 高级（难度：高级）：占 20%，约 12-15 道

## 质量要求
1. **真实性**：所有题目必须是真实面试中出现过的考点
2. **深度**：答案完整、准确，覆盖核心知识点、边界情况和最佳实践
3. **代码**：中高级题目必须包含可运行的代码示例（Markdown 代码块）
4. **多样性**：避免同类题目重复，覆盖每个模块的不同子主题
5. **高频标注**：高频考点的来源填"高频"，大厂题填公司名

## 输出格式

**每道题用 \`---\` 分隔，严格按模板输出，不要有任何额外说明。**

---
## <题目内容>
**模块**: <模块名，从上方列表选>
**难度**: 初级 | 中级 | 高级
**标签**: 标签1, 标签2
**来源**: 高频  ← 可选

<完整答案，自由使用 Markdown：代码块、列表、小标题随意用>

---

由于数量较多，请分模块分批次生成，每次专注一个模块。现在从 **JS基础** 模块开始生成 65 道题：`},{id:"module",icon:e.jsx(D,{}),title:"单模块深度生成",description:"针对某一模块生成 60-80 道高质量题目，生成后转换器一键转 JSON",prompt:S("JS基础",70,`- 初级：20 道，覆盖基础概念
- 中级：35 道，覆盖原理与应用
- 高级：15 道，覆盖底层实现与优化`,`覆盖以下子主题：
- 变量声明（var/let/const）、作用域、变量提升、TDZ
- 数据类型、类型检测、类型转换（隐式与显式）
- 原型与原型链、继承（原型继承、class 继承）
- this 绑定规则（默认、隐式、显式、new、箭头函数）
- 闭包（原理、应用场景、内存泄漏）
- 事件循环（宏任务、微任务、执行栈）
- Promise（状态、链式调用、错误处理）
- async/await（语法糖、错误处理、并发）
- ES6+（解构、扩展运算符、迭代器、生成器、Symbol、Proxy、Reflect）
- 模块化（CommonJS vs ESM）
- 内存管理（垃圾回收、内存泄漏场景）
- 正则表达式常见用法`)},{id:"project",icon:e.jsx(E,{}),title:"项目专题生成",description:"根据你的项目技术栈，生成针对性的项目深挖题",prompt:`你是一位资深前端面试官。我将描述我参与的项目，请根据项目技术栈和架构，生成 30 道「项目深挖」类型的面试题。

## 我的项目描述

[在此粘贴你的项目介绍，例如：]
> 参与开发了一个大型电商平台，前端使用 React 18 + TypeScript + Vite，状态管理使用 Zustand。
> 核心功能：商品列表虚拟滚动、购物车实时同步、订单支付流程、后台管理系统。
> 遇到的挑战：首页白屏时间过长（后来通过 SSR 优化到 1.2s）、大量 API 并发的竞态条件问题。

## 生成要求

1. **紧扣项目**：题目必须与项目技术栈强相关
2. **深度追问**：模拟"为什么这样做""遇到什么问题""如何解决"的思路
3. **难度分布**：中级 10 道 / 高级 15 道 / 挑战 5 道
4. **答案要点**：提供面试时的回答要点和亮点

## 输出格式

**每道题用 \`---\` 分隔，严格按模板输出：**

---
## <题目内容>
**模块**: 项目深挖
**难度**: 中级 | 高级
**标签**: 标签1, 标签2
**来源**: 项目深挖

<完整答案>

---

请根据我上面提供的项目信息生成题目：`},{id:"company",icon:e.jsx(H,{}),title:"大厂真题还原",description:"还原字节、阿里、腾讯等大厂的高频面试题，生成后转换器转 JSON",prompt:`你是一位曾在多家大型互联网公司参与前端面试的资深工程师。请还原真实前端面试题，生成 60 道高质量面试题。

## 覆盖公司
- 字节跳动（15道）：算法思维、JS 底层原理、大量手写题
- 阿里巴巴/蚂蚁（12道）：工程化、架构设计、稳定性
- 腾讯（12道）：基础扎实、TCP/IP 网络
- 美团（10道）：业务场景、性能优化
- 滴滴（11道）：移动端、跨端开发

## 要求
- 来源字段填写公司名，如"字节"、"阿里"、"腾讯"
- 难度以中高级为主（中级 40%，高级 60%）
- 均匀分布在：JS基础、React、性能优化、网络、CSS、TypeScript、手写题、项目深挖

## 输出格式

**每道题用 \`---\` 分隔，严格按模板输出：**

---
## <题目内容>
**模块**: <模块名>
**难度**: 中级 | 高级
**标签**: 标签1, 标签2
**来源**: 字节 | 阿里 | 腾讯 | 美团 | 滴滴

<完整答案>

---

开始生成：`},{id:"algorithm",icon:e.jsx(F,{}),title:"手写题专项",description:"生成 50 道高质量手写代码题，含详细实现，生成后转换器转 JSON",prompt:S("手写题",50,`- 初级：10 道，基础 API 实现
- 中级：25 道，经典工具函数
- 高级：15 道，复杂数据结构与设计模式`,`覆盖以下手写题类型：

**工具函数（15道）**
- 防抖（debounce）、节流（throttle）
- 深拷贝（deepClone，处理循环引用、特殊类型）
- 深比较（isEqual）
- 数组去重、扁平化（flat）
- 柯里化（curry）、函数组合（compose/pipe）
- 睡眠函数（sleep）、重试函数（retry）

**原生 API 实现（15道）**
- call、apply、bind
- new 操作符
- instanceof
- Object.create、Object.assign
- Promise（完整实现，含 all/race/allSettled/any）
- Array 方法（map、filter、reduce、flat、forEach）
- JSON.stringify / JSON.parse

**数据结构与算法（10道）**
- LRU 缓存
- 发布订阅（EventEmitter）
- 观察者模式
- 链表操作
- 二叉树遍历

**框架相关（10道）**
- 虚拟 DOM 和 Diff 算法（简版）
- 简版 React（支持函数组件 + useState）
- 简版 Vue 响应式（ref/reactive）
- 前端路由（hash/history 模式）
- 简版 Vuex/Redux

每道手写题的答案必须包含：
1. 完整可运行的代码实现
2. 关键逻辑注释
3. 测试用例
4. 边界情况处理说明`)},{id:"ai-agent",icon:e.jsx(G,{}),title:"AI Agent 岗位题库生成",description:"先输出 Markdown，再用内置转换器转 JSON，适合大批量分模块生成",prompt:J(I)}];function q({text:i,className:n=""}){const[o,l]=h.useState(!1),d=async()=>{try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(i);else{const s=document.createElement("textarea");s.value=i,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select(),document.execCommand("copy"),document.body.removeChild(s)}l(!0),setTimeout(()=>l(!1),2e3)}catch{}};return e.jsx("button",{type:"button",onClick:d,style:{display:"inline-flex",alignItems:"center",gap:6,padding:"6px 12px",borderRadius:8,fontSize:12,fontWeight:500,border:o?"1px solid rgba(16,185,129,0.3)":"1px solid var(--border)",background:o?"rgba(16,185,129,0.08)":"var(--surface)",color:o?"var(--success)":"var(--text-2)",cursor:"pointer",transition:"all 0.18s",whiteSpace:"nowrap"},className:n,children:o?e.jsxs(e.Fragment,{children:[e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})}),"已复制"]}):e.jsxs(e.Fragment,{children:[e.jsxs("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"9",y:"9",width:"13",height:"13",rx:"2",ry:"2"}),e.jsx("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),"复制"]})})}function U({preset:i,selected:n,onClick:o}){return e.jsxs("button",{type:"button",onClick:o,style:{display:"flex",alignItems:"flex-start",gap:12,width:"100%",padding:"12px 14px",borderRadius:14,border:n?"1px solid rgba(var(--primary-rgb), 0.5)":"1px solid var(--border-subtle)",background:n?"var(--primary-light)":"var(--surface)",textAlign:"left",transition:"border-color 0.15s, background 0.15s, box-shadow 0.15s",cursor:"pointer",boxShadow:n?"none":"var(--shadow-xs)"},onMouseEnter:l=>{n||(l.currentTarget.style.borderColor="var(--border)",l.currentTarget.style.background="var(--surface-2)")},onMouseLeave:l=>{n||(l.currentTarget.style.borderColor="var(--border-subtle)",l.currentTarget.style.background="var(--surface)")},children:[e.jsx("div",{style:{width:32,height:32,borderRadius:9,background:n?"rgba(var(--primary-rgb), 0.12)":"var(--surface-3)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:n?"var(--primary)":"var(--text-3)",transition:"background 0.15s, color 0.15s"},children:i.icon}),e.jsxs("div",{style:{flex:1,minWidth:0},children:[e.jsx("p",{style:{fontSize:13,fontWeight:600,color:n?"var(--primary)":"var(--text)",marginBottom:3,transition:"color 0.15s"},children:i.title}),e.jsx("p",{style:{fontSize:11,color:"var(--text-3)",lineHeight:1.5},children:i.description})]}),n&&e.jsx("div",{style:{width:18,height:18,borderRadius:"50%",background:"var(--primary)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:2},children:e.jsx("svg",{width:"9",height:"9",viewBox:"0 0 24 24",fill:"none",stroke:"white",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})})})]})}const V=[{icon:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"12",cy:"12",r:"10"}),e.jsx("polyline",{points:"12 6 12 12 16 14"})]}),title:"分批次生成效果更好",desc:"每次让 AI 专注一个模块，质量比一次性生成所有题目要高很多。建议每次生成 50-80 道题。"},{icon:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("polyline",{points:"1 4 1 10 7 10"}),e.jsx("path",{d:"M3.51 15a9 9 0 1 0 .49-3.51"})]}),title:"多次生成合并使用",desc:"同一模块可以多次生成，每次用不同 AI 或不同角度，然后合并成更完整的题库。注意 ID 不要重复。"},{icon:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}),e.jsx("path",{d:"M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"})]}),title:"可以让 AI 修改答案",desc:"对某道题的答案不满意，可以直接让 AI 补充、修正，然后手动更新对应 JSON 条目。"},{icon:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),e.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),title:"标注 source 字段",desc:'建议让 AI 将高频题标注 source: "高频"，大厂题标注公司名，方便在题库中快速筛选。'},{icon:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",ry:"2"}),e.jsx("line",{x1:"8",y1:"21",x2:"16",y2:"21"}),e.jsx("line",{x1:"12",y1:"17",x2:"12",y2:"21"})]}),title:"推荐模型",desc:"GPT-4o、Claude 3.5/3.7 Sonnet、Gemini 1.5 Pro 的输出质量较好，且能严格遵循 JSON 格式。"},{icon:e.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"}),e.jsx("line",{x1:"12",y1:"9",x2:"12",y2:"13"}),e.jsx("line",{x1:"12",y1:"17",x2:"12.01",y2:"17"})]}),title:"验证 JSON 有效性",desc:"粘贴前可先用 jsonlint.com 验证格式，避免导入失败。iFace 导入页也会自动检测并报告格式错误。"}];function _({onGenerate:i}){const[n,o]=h.useState("JS基础"),[l,d]=h.useState(!1),[s,y]=h.useState(60),[p,f]=h.useState("standard"),[g,r]=h.useState(""),t=b.useRef(null),c=b.useRef(null);b.useEffect(()=>{if(!l)return;const a=u=>{!t.current?.contains(u.target)&&!c.current?.contains(u.target)&&d(!1)};return document.addEventListener("mousedown",a),()=>document.removeEventListener("mousedown",a)},[l]);const x=N.filter(a=>a.toLowerCase().includes(n.toLowerCase())),j={standard:"初级 30% / 中级 50% / 高级 20%（标准）",beginner:"初级 60% / 中级 35% / 高级 5%（入门）",advanced:"初级 10% / 中级 40% / 高级 50%（进阶）",mid:"初级 0% / 中级 60% / 高级 40%（中高级）"},v={standard:`- 初级（difficulty: 1）：${Math.round(s*.3)} 道
- 中级（difficulty: 2）：${Math.round(s*.5)} 道
- 高级（difficulty: 3）：${Math.round(s*.2)} 道`,beginner:`- 初级（difficulty: 1）：${Math.round(s*.6)} 道
- 中级（difficulty: 2）：${Math.round(s*.35)} 道
- 高级（difficulty: 3）：${Math.round(s*.05)} 道`,advanced:`- 初级（difficulty: 1）：${Math.round(s*.1)} 道
- 中级（difficulty: 2）：${Math.round(s*.4)} 道
- 高级（difficulty: 3）：${Math.round(s*.5)} 道`,mid:`- 初级（difficulty: 1）：0 道
- 中级（difficulty: 2）：${Math.round(s*.6)} 道
- 高级（difficulty: 3）：${Math.round(s*.4)} 道`},k=()=>{const a=v[p].replace(/（difficulty: \d）/g,"").replace(/difficulty: \d,\s*/g,""),u=S(n,s,a,g);i(u)};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12},children:[e.jsxs("div",{style:{position:"relative"},children:[e.jsxs("label",{htmlFor:"prompt-builder-module",style:{display:"block",fontSize:11,fontWeight:500,color:"var(--text-2)",marginBottom:6},children:["模块",e.jsx("span",{style:{marginLeft:5,fontSize:10,color:"var(--text-3)",fontWeight:400},children:"（可自由输入，如 Golang、Java）"})]}),e.jsxs("div",{style:{position:"relative"},children:[e.jsx("input",{id:"prompt-builder-module",ref:t,type:"text",value:n,onChange:a=>{o(a.target.value),d(!0)},onFocus:()=>d(!0),placeholder:"输入或选择模块名…",style:{width:"100%",padding:"7px 30px 7px 10px",borderRadius:10,fontSize:"var(--control-font-size)",background:"var(--surface)",border:l?"1px solid var(--primary)":"1px solid var(--border)",boxShadow:l?"0 0 0 3px var(--primary-light)":"none",color:"var(--text)",outline:"none",boxSizing:"border-box",transition:"border-color 0.15s, box-shadow 0.15s"}}),e.jsx("svg",{width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"var(--text-3)",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{position:"absolute",right:10,top:"50%",transform:l?"translateY(-50%) rotate(180deg)":"translateY(-50%)",transition:"transform 0.15s",pointerEvents:"none"},children:e.jsx("polyline",{points:"6 9 12 15 18 9"})}),l&&x.length>0&&e.jsx("div",{ref:c,style:{position:"absolute",top:"calc(100% + 4px)",left:0,right:0,zIndex:200,background:"var(--surface)",border:"1px solid var(--border)",borderRadius:10,boxShadow:"var(--shadow-lg, 0 8px 24px rgba(0,0,0,0.12))",overflow:"hidden",maxHeight:220,overflowY:"auto"},children:x.map(a=>e.jsx("button",{type:"button",onMouseDown:u=>{u.preventDefault(),o(a),d(!1)},style:{width:"100%",textAlign:"left",padding:"8px 12px",fontSize:13,color:a===n?"var(--primary)":"var(--text)",background:a===n?"var(--primary-light)":"transparent",border:"none",cursor:"pointer",transition:"background 0.1s"},onMouseEnter:u=>{a!==n&&(u.currentTarget.style.background="var(--surface-2)")},onMouseLeave:u=>{a!==n&&(u.currentTarget.style.background="transparent")},children:a},a))})]})]}),e.jsxs("div",{children:[e.jsxs("label",{htmlFor:"prompt-builder-count",style:{display:"block",fontSize:11,fontWeight:500,color:"var(--text-2)",marginBottom:6},children:["题目数量：",e.jsxs("span",{style:{color:"var(--primary)",fontWeight:600},children:[s," 道"]})]}),e.jsx("input",{id:"prompt-builder-count",type:"range",min:20,max:100,step:5,value:s,onChange:a=>y(Number(a.target.value)),style:{width:"100%",accentColor:"var(--primary)",cursor:"pointer",marginTop:4}}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:10,color:"var(--text-3)",marginTop:2},children:[e.jsx("span",{children:"20"}),e.jsx("span",{children:"60"}),e.jsx("span",{children:"100"})]})]})]}),e.jsxs("div",{children:[e.jsx("div",{style:{display:"block",fontSize:11,fontWeight:500,color:"var(--text-2)",marginBottom:8},children:"难度分布"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6},children:Object.entries(j).map(([a,u])=>e.jsx("button",{type:"button",onClick:()=>f(a),style:{padding:"7px 10px",borderRadius:9,fontSize:11,textAlign:"left",border:p===a?"1px solid rgba(var(--primary-rgb), 0.5)":"1px solid var(--border)",background:p===a?"var(--primary-light)":"transparent",color:p===a?"var(--primary)":"var(--text-2)",fontWeight:p===a?500:400,cursor:"pointer",transition:"all 0.15s"},children:u},a))})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"prompt-builder-extra-context",style:{display:"block",fontSize:11,fontWeight:500,color:"var(--text-2)",marginBottom:6},children:"补充说明（可选）"}),e.jsx("textarea",{id:"prompt-builder-extra-context",placeholder:"例如：重点覆盖 React Hooks 原理，包含大量代码题；或：针对 2024 年面试热点…",value:g,onChange:a=>r(a.target.value),rows:3,style:{width:"100%",padding:"8px 10px",borderRadius:10,fontSize:"var(--control-font-size)",background:"var(--surface-2)",border:"1px solid var(--border)",color:"var(--text)",resize:"none",outline:"none",fontFamily:"var(--font-sans)",lineHeight:1.6}})]}),e.jsx(W,{variant:"primary",onClick:k,icon:e.jsx("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("path",{d:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"})}),children:"生成自定义 Prompt"})]})}function Y(){const[i,n]=h.useState(""),[o,l]=h.useState(null),[d,s]=h.useState(!1),y=b.useRef(null),p=b.useCallback(t=>{const c=t.target.files?.[0];if(!c)return;const x=new FileReader;x.onload=j=>{const v=j.target?.result;typeof v=="string"&&(n(v),l(null),s(!1))},x.readAsText(c,"utf-8"),t.target.value=""},[]),f=h.useCallback(()=>{if(!i.trim())return;const{questions:t,errors:c}=O(i);l({json:JSON.stringify(t,null,2),count:t.length,errors:c}),s(!1)},[i]),g=h.useCallback(()=>{o&&navigator.clipboard.writeText(o.json).then(()=>{s(!0),setTimeout(()=>s(!1),2e3)})},[o]),r=h.useCallback(()=>{if(!o)return;const t=new Blob([o.json],{type:"application/json"}),c=URL.createObjectURL(t),x=document.createElement("a");x.href=c,x.download=`questions-${new Date().toISOString().slice(0,10)}.json`,document.body.appendChild(x),x.click(),document.body.removeChild(x),URL.revokeObjectURL(c)},[o]);return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx("input",{ref:y,type:"file",accept:".md,.markdown,text/markdown",style:{display:"none"},onChange:p}),e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--text)"},children:"Markdown → JSON 转换器"}),e.jsx("p",{style:{fontSize:12,color:"var(--text-3)",marginTop:2},children:"将 AI 输出的 Markdown 题目粘贴或导入文件，转换后复制 JSON 导入题库"})]})}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,alignItems:"start"},className:"converter-cols",children:[e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[e.jsx("span",{style:{fontSize:12,fontWeight:500,color:"var(--text-2)"},children:"AI 输出（Markdown）"}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:6},children:[e.jsxs("button",{type:"button",onClick:()=>y.current?.click(),title:"从本地导入 .md 文件",style:{display:"flex",alignItems:"center",gap:4,fontSize:11,color:"var(--primary)",background:"none",border:"1px solid rgba(var(--primary-rgb), 0.3)",borderRadius:6,cursor:"pointer",padding:"3px 8px",transition:"all 0.15s"},onMouseEnter:t=>{t.currentTarget.style.background="var(--primary-light)"},onMouseLeave:t=>{t.currentTarget.style.background="none"},children:[e.jsxs("svg",{width:"10",height:"10",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),e.jsx("polyline",{points:"14 2 14 8 20 8"}),e.jsx("line",{x1:"12",y1:"18",x2:"12",y2:"12"}),e.jsx("line",{x1:"9",y1:"15",x2:"15",y2:"15"})]}),"导入 .md"]}),i&&e.jsx("button",{type:"button",onClick:()=>{n(""),l(null)},style:{fontSize:11,color:"var(--text-3)",background:"none",border:"none",cursor:"pointer",padding:"2px 6px"},children:"清空"})]})]}),e.jsx("textarea",{value:i,onChange:t=>n(t.target.value),placeholder:`粘贴 AI 生成的 Markdown，格式如：

---
## 请解释闭包的概念
**模块**: JS基础
**难度**: 中级
**标签**: 闭包, 作用域

闭包是指函数能够访问其词法作用域外部变量的特性...

---
## 下一道题...`,style:{width:"100%",minHeight:360,padding:"12px",borderRadius:10,border:"1px solid var(--border)",background:"var(--surface-2)",color:"var(--text)",fontSize:"var(--control-font-size)",fontFamily:"var(--font-mono)",lineHeight:1.6,resize:"vertical",outline:"none"},onFocus:t=>{t.currentTarget.style.borderColor="var(--primary)",t.currentTarget.style.boxShadow="0 0 0 3px var(--primary-light)"},onBlur:t=>{t.currentTarget.style.borderColor="var(--border)",t.currentTarget.style.boxShadow="none"}}),e.jsxs("button",{type:"button",onClick:f,disabled:!i.trim(),style:{padding:"9px 0",borderRadius:9,border:"none",background:i.trim()?"var(--primary)":"var(--surface-3)",color:i.trim()?"white":"var(--text-3)",fontSize:13,fontWeight:600,cursor:i.trim()?"pointer":"default",transition:"all 0.15s",display:"flex",alignItems:"center",justifyContent:"center",gap:6},children:[e.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("polyline",{points:"16 18 22 12 16 6"}),e.jsx("polyline",{points:"8 6 2 12 8 18"})]}),"转换为 JSON"]})]}),e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:8},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[e.jsxs("span",{style:{fontSize:12,fontWeight:500,color:"var(--text-2)"},children:["JSON 结果",o&&e.jsxs("span",{style:{marginLeft:8,fontSize:11,padding:"1px 6px",borderRadius:4,background:"var(--success-light)",color:"var(--success)",border:"1px solid rgba(16,185,129,0.2)"},children:[o.count," 道题"]})]}),o&&e.jsxs("div",{style:{display:"flex",gap:6},children:[e.jsx("button",{type:"button",onClick:g,style:{fontSize:11,color:d?"var(--success)":"var(--primary)",background:d?"var(--success-light)":"var(--primary-light)",border:"none",borderRadius:5,padding:"3px 8px",cursor:"pointer",display:"flex",alignItems:"center",gap:4,fontWeight:500},children:d?"✓ 已复制":"复制 JSON"}),e.jsx("button",{type:"button",onClick:r,style:{fontSize:11,color:"var(--text-2)",background:"var(--surface-3)",border:"none",borderRadius:5,padding:"3px 8px",cursor:"pointer"},children:"下载"})]})]}),o?e.jsxs(e.Fragment,{children:[o.errors.length>0&&e.jsxs("div",{style:{padding:"8px 12px",borderRadius:8,background:"var(--warning-light)",border:"1px solid rgba(245,158,11,0.25)",fontSize:11,color:"#92400e"},children:[e.jsxs("p",{style:{fontWeight:600,marginBottom:4},children:["⚠️ ",o.errors.length," 个解析警告"]}),o.errors.map(t=>e.jsx("p",{style:{opacity:.85,lineHeight:1.5},children:t},t))]}),e.jsx("pre",{style:{minHeight:360,padding:"12px",borderRadius:10,border:"1px solid var(--border-subtle)",background:"var(--surface-2)",color:"var(--text)",fontSize:11,fontFamily:"var(--font-mono)",lineHeight:1.6,overflow:"auto",whiteSpace:"pre-wrap",wordBreak:"break-word",margin:0},children:o.json}),e.jsxs(P,{to:"/import",style:{padding:"9px 0",borderRadius:9,background:"var(--success)",color:"white",fontSize:13,fontWeight:600,textDecoration:"none",display:"flex",alignItems:"center",justifyContent:"center",gap:6,transition:"opacity 0.15s"},onMouseEnter:t=>{t.currentTarget.style.opacity="0.88"},onMouseLeave:t=>{t.currentTarget.style.opacity="1"},children:[e.jsxs("svg",{width:"13",height:"13",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),e.jsx("polyline",{points:"17 8 12 3 7 8"}),e.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"15"})]}),"前往导入题库"]})]}):e.jsxs("div",{style:{minHeight:360,borderRadius:10,border:"1px dashed var(--border)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8,color:"var(--text-3)",padding:24,textAlign:"center"},children:[e.jsxs("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",style:{opacity:.4},children:[e.jsx("polyline",{points:"16 18 22 12 16 6"}),e.jsx("polyline",{points:"8 6 2 12 8 18"})]}),e.jsx("p",{style:{fontSize:12},children:"在左侧粘贴 AI 输出后点击「转换为 JSON」"})]})]})]}),e.jsxs("div",{style:{padding:"12px 16px",borderRadius:10,background:"var(--surface-2)",border:"1px solid var(--border-subtle)",fontSize:12,color:"var(--text-2)",lineHeight:1.6},children:[e.jsx("p",{style:{fontWeight:600,color:"var(--text)",marginBottom:6},children:"📋 Markdown 格式说明"}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 24px"},className:"format-guide-grid",children:[e.jsxs("span",{children:["• 每题以"," ",e.jsx("code",{style:{fontSize:11,padding:"1px 4px",borderRadius:3,background:"var(--surface-3)"},children:"---"})," ","分隔"]}),e.jsxs("span",{children:["• 题目以"," ",e.jsx("code",{style:{fontSize:11,padding:"1px 4px",borderRadius:3,background:"var(--surface-3)"},children:"## 题目内容"})," ","开头"]}),e.jsxs("span",{children:["• ",e.jsx("strong",{children:"模块"})," 字段自动映射（js/react/css/ts/网络/性能/手写/项目）"]}),e.jsxs("span",{children:["• ",e.jsx("strong",{children:"难度"})," 支持：初级/中级/高级"]}),e.jsxs("span",{children:["• ",e.jsx("strong",{children:"标签"})," 用逗号或顿号分隔"]}),e.jsxs("span",{children:["• ",e.jsx("strong",{children:"来源"}),' 可选，如"高频"、"字节"']}),e.jsx("span",{children:"• ID 未填时自动生成（模块前缀-序号）"}),e.jsx("span",{children:"• 答案为 meta 字段之后的所有 Markdown 内容"})]})]})]})}function Q(){const[i,n]=h.useState("full"),[o,l]=h.useState(null),[d,s]=h.useState("presets"),[y,p]=h.useState("preview"),f=L.find(r=>r.id===i),g=d==="custom"?o:f?.prompt??"";return e.jsxs("div",{className:"page-container animate-fade-in",style:{maxWidth:1100},children:[e.jsx("div",{style:{marginBottom:24},children:e.jsxs("div",{style:{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:16},children:[e.jsxs("div",{children:[e.jsx("h1",{style:{fontSize:20,fontWeight:700,color:"var(--text)",letterSpacing:"-0.02em",marginBottom:6},children:"AI 出题 Prompt"}),e.jsx("p",{style:{fontSize:13,color:"var(--text-2)"},children:"复制提示词，交给 AI 生成符合格式的题目，然后粘贴到「导入题目」页面"})]}),e.jsx(B,{variant:"primary",style:{flexShrink:0,marginTop:4},children:"推荐总量：500-600 题"})]})}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"minmax(0,2fr) minmax(0,3fr)",gap:20,alignItems:"start"},className:"prompt-layout",children:[e.jsxs("div",{className:"animate-fade-in stagger-1",style:{display:"flex",flexDirection:"column",gap:12},children:[e.jsx("div",{style:{display:"flex",gap:4,padding:4,background:"var(--surface-2)",borderRadius:12},children:[{key:"presets",label:"预设 Prompt"},{key:"custom",label:"自定义构建"}].map(({key:r,label:t})=>e.jsx("button",{type:"button",onClick:()=>s(r),style:{flex:1,padding:"6px 12px",borderRadius:9,fontSize:12,fontWeight:d===r?500:400,color:d===r?"var(--text)":"var(--text-2)",background:d===r?"var(--surface)":"transparent",border:"none",cursor:"pointer",transition:"all 0.15s",boxShadow:d===r?"var(--shadow-sm)":"none"},children:t},r))}),d==="presets"?e.jsx("div",{style:{display:"flex",flexDirection:"column",gap:6},children:L.map(r=>e.jsx(U,{preset:r,selected:i===r.id,onClick:()=>n(r.id)},r.id))}):e.jsx("div",{className:"card",style:{padding:16},children:e.jsx(_,{onGenerate:r=>{l(r)}})})]}),e.jsxs("div",{className:"animate-fade-in stagger-2",style:{position:"sticky",top:"calc(var(--navbar-h) + 20px)"},children:[e.jsx("div",{style:{display:"flex",gap:4,padding:4,background:"var(--surface-2)",borderRadius:12,marginBottom:12},children:[{key:"preview",label:"Prompt 预览"},{key:"converter",label:"MD → JSON 转换器"}].map(({key:r,label:t})=>{const c=y===r;return e.jsx("button",{type:"button",onClick:()=>p(r),style:{flex:1,padding:"6px 10px",borderRadius:9,fontSize:12,fontWeight:c?600:400,color:c?"var(--text)":"var(--text-3)",background:c?"var(--surface)":"transparent",border:"none",cursor:"pointer",boxShadow:c?"var(--shadow-sm)":"none",transition:"all 0.15s"},children:t},r)})}),y==="converter"?e.jsx(Y,{}):e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:10},children:[e.jsx("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8},children:e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[e.jsx("span",{style:{fontSize:13,fontWeight:600,color:"var(--text)"},children:d==="custom"?o?"自定义 Prompt":"请在左侧配置并生成":f?.title}),g&&e.jsxs("span",{style:{fontSize:11,padding:"2px 7px",borderRadius:5,background:"var(--surface-3)",color:"var(--text-3)",border:"1px solid var(--border-subtle)"},children:[g.length," 字符"]})]})}),g?e.jsxs("div",{style:{position:"relative"},children:[e.jsx("pre",{style:{fontSize:12,fontFamily:"var(--font-mono)",background:"var(--surface-2)",border:"1px solid var(--border-subtle)",borderRadius:14,padding:"16px",overflow:"auto",maxHeight:"60dvh",color:"var(--text)",lineHeight:1.7,whiteSpace:"pre-wrap",wordBreak:"break-word"},children:g}),e.jsx("div",{style:{position:"absolute",top:10,right:10},children:e.jsx(q,{text:g})})]}):e.jsx("div",{className:"card",style:{display:"flex",alignItems:"center",justifyContent:"center",padding:"64px 24px",textAlign:"center"},children:e.jsxs("div",{children:[e.jsxs("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"var(--text-3)",margin:"0 auto 12px",opacity:.5},children:[e.jsx("circle",{cx:"12",cy:"12",r:"3"}),e.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"})]}),e.jsx("p",{style:{fontSize:13,color:"var(--text-3)"},children:"在左侧配置参数后点击「生成自定义 Prompt」"})]})}),g&&e.jsxs("div",{className:"card animate-scale-in",style:{padding:"14px 16px",borderColor:"rgba(var(--primary-rgb), 0.2)",background:"var(--primary-light)",display:"flex",flexDirection:"column",gap:10},children:[e.jsx("p",{style:{fontSize:12,fontWeight:600,color:"var(--text)"},children:"使用步骤"}),e.jsx("ol",{style:{display:"flex",flexDirection:"column",gap:8},children:[{id:"step-1",number:1,text:"复制 Prompt，粘贴到 GPT-4o / Claude / Gemini 等 AI"},{id:"step-2",number:2,text:"AI 生成 Markdown 格式题目（比 JSON 更稳定，少出错）"},{id:"step-3",number:3,text:"复制 AI 输出，切换到「MD → JSON 转换器」粘贴转换"},{id:"step-4",number:4,text:"复制转换后的 JSON，前往「导入题目」页面一键导入"}].map(r=>e.jsxs("li",{style:{display:"flex",gap:8,fontSize:12,color:"var(--text-2)",listStyle:"none"},children:[e.jsx("span",{style:{flexShrink:0,width:16,height:16,borderRadius:"50%",background:"var(--primary)",color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,marginTop:1},children:r.number}),e.jsx("span",{style:{lineHeight:1.6},children:r.text})]},r.id))})]})]})]})]}),e.jsxs("div",{className:"animate-fade-in stagger-3",style:{marginTop:32},children:[e.jsx("p",{style:{fontSize:11,fontWeight:600,color:"var(--text-3)",textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:12},children:"使用技巧"}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(3, 1fr)",gap:10},className:"tips-grid",children:V.map((r,t)=>e.jsxs("div",{className:"card animate-fade-in",style:{padding:"14px 16px",display:"flex",alignItems:"flex-start",gap:12,animationDelay:`${.3+t*.05}s`},children:[e.jsx("div",{style:{width:30,height:30,borderRadius:8,background:"var(--surface-3)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,color:"var(--text-2)"},children:r.icon}),e.jsxs("div",{children:[e.jsx("p",{style:{fontSize:13,fontWeight:600,color:"var(--text)",marginBottom:4},children:r.title}),e.jsx("p",{style:{fontSize:12,color:"var(--text-3)",lineHeight:1.6},children:r.desc})]})]},r.title))})]}),e.jsx("div",{className:"animate-fade-in stagger-4",style:{marginTop:20},children:e.jsxs("div",{className:"card",style:{padding:20},children:[e.jsx("h2",{style:{fontSize:13,fontWeight:600,color:"var(--text)",marginBottom:16},children:"推荐题库规模"}),e.jsx("div",{style:{overflowX:"auto"},children:e.jsxs("table",{style:{width:"100%",borderCollapse:"collapse"},children:[e.jsx("thead",{children:e.jsx("tr",{style:{borderBottom:"1px solid var(--border-subtle)"},children:["目标","题目数量","生成策略","预计用时"].map(r=>e.jsx("th",{style:{textAlign:"left",paddingBottom:10,fontSize:11,fontWeight:600,color:"var(--text-3)",paddingRight:16,textTransform:"uppercase",letterSpacing:"0.05em"},children:r},r))})}),e.jsx("tbody",{children:[["快速入门","100-200 题","全量生成 Prompt 运行一次","15 分钟"],["覆盖全面","500-600 题","按模块分批生成，每模块 60-75 题","1-2 小时"],["深度备战","800-1000 题","全量 + 大厂真题 + 手写题专项","3-4 小时"],["超全题库","1500+ 题","多 AI 多轮次生成 + 去重合并","1 天"]].map(([r,t,c,x])=>e.jsxs("tr",{style:{borderBottom:"1px solid var(--border-subtle)"},children:[e.jsx("td",{style:{padding:"10px 16px 10px 0",fontSize:13,fontWeight:500,color:"var(--text)"},children:r}),e.jsx("td",{style:{padding:"10px 16px 10px 0"},children:e.jsx("span",{style:{fontSize:11,fontWeight:500,padding:"2px 8px",borderRadius:5,background:"var(--primary-light)",color:"var(--primary)",border:"1px solid rgba(var(--primary-rgb),0.2)",whiteSpace:"nowrap"},children:t})}),e.jsx("td",{style:{padding:"10px 16px 10px 0",fontSize:12,color:"var(--text-2)"},children:c}),e.jsx("td",{style:{padding:"10px 0",fontSize:12,color:"var(--text-3)",whiteSpace:"nowrap"},children:x})]},r))})]})}),e.jsx("p",{style:{fontSize:12,color:"var(--text-3)",marginTop:12,lineHeight:1.6},children:"推荐从「覆盖全面」开始，500-600 题已足够覆盖 95% 的前端面试考点。超过 800 题后边际收益递减，建议重点放在薄弱点的深度理解。"})]})}),e.jsx("style",{children:`
				@media (max-width: 768px) {
					.prompt-layout {
						grid-template-columns: 1fr !important;
					}
					.tips-grid {
						grid-template-columns: 1fr 1fr !important;
					}
					.converter-cols {
						grid-template-columns: 1fr !important;
					}
					.format-guide-grid {
						grid-template-columns: 1fr !important;
					}
				}
				@media (max-width: 480px) {
					.tips-grid {
						grid-template-columns: 1fr !important;
					}
				}
			`})]})}export{Q as default,O as mdToQuestions};
