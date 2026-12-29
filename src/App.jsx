import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown, ChevronRight, Code2, Layers3, Menu, Play, Rocket, Sparkles, X } from "lucide-react";

const stages = [
  {
    id: "props", number: "01", name: "Props", subtitle: "Passing data down the tree",
    accent: "indigo", tag: "THE FOUNDATION", question: "How can one component share data with another?",
    definition: "Props are read-only inputs passed from a parent component to its child. They let components become reusable and configurable.",
    solves: "A child component needs information or behavior from its parent. Props provide an explicit way to pass that information down.",
    problem: "As the component tree grows, data may need to pass through many intermediate components that do not use it. This is called prop drilling.",
    pros: ["Simple mental model and built into React.", "Explicit data flow makes components easier to understand.", "Great for reusable, configurable UI components.", "Easy to test because inputs are passed directly."],
    cons: ["Data flows downward only.", "Deep trees can create prop drilling.", "Many props can make component APIs difficult to maintain.", "Sharing the same state across distant branches becomes inconvenient."],
    when: ["Passing data from a parent to a direct child.", "Building reusable UI components (Button, Card, Avatar).", "The component tree is shallow and ownership is clear."],
    avoid: ["Passing the same props through many layers.", "Sharing app-wide state across unrelated branches."],
    code: `function App() {
  const [user, setUser] = useState("Mona");

  return <Profile name={user} />;
}

function Profile({ name }) {
  return <h2>Hello, {name}!</h2>;
}`,
    takeaway: "Props solve parent-to-child communication. They do not solve global state sharing."
  },
  {
    id: "context", number: "02", name: "Context API", subtitle: "Sharing data across the tree",
    accent: "violet", tag: "LESS PROP DRILLING", question: "What if many components need the same data?",
    definition: "Context lets a parent make a value available to any descendant component, without manually passing props through every level.",
    solves: "It addresses prop drilling: intermediate components no longer need to receive and forward props they do not use.",
    problem: "Context is not automatically a complete state-management architecture. A frequently changing context value can re-render many consumers, and complex update logic can become hard to organize.",
    pros: ["Avoids passing props through every intermediate component.", "Built into React; no extra library required.", "Useful for app-wide values such as theme, locale, and authenticated user.", "Can be combined with useReducer for more structured updates."],
    cons: ["A changing provider value can re-render its consumers.", "Large contexts can mix unrelated concerns.", "No built-in DevTools time-travel workflow or middleware ecosystem like Redux.", "Complex state and async workflows can become difficult to maintain."],
    when: ["A value is needed by many components in one part of the tree.", "Sharing relatively stable app-wide data (theme, locale, current user).", "The app has simple-to-moderate shared state."],
    avoid: ["A very large app with complex state transitions and debugging needs.", "High-frequency updates that cause broad re-rendering without optimization."],
    code: `const ThemeContext = createContext("light");

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Save</button>;
}`,
    takeaway: "Context solves prop drilling. For complex state workflows, a dedicated state tool may provide more structure."
  },
  {
    id: "redux", number: "03", name: "Redux", subtitle: "Predictable centralized state",
    accent: "emerald", tag: "SCALABLE STATE", question: "How do we manage complex shared state predictably?",
    definition: "Redux is a predictable state container. In modern React apps, Redux Toolkit is the recommended way to write Redux logic with less boilerplate.",
    solves: "It provides a structured place for shared state, predictable updates through actions and reducers, and strong debugging tools for complex applications.",
    problem: "Redux introduces concepts and setup that can be unnecessary for small apps. It is not a replacement for local component state, and server data may be better handled with RTK Query or a data-fetching library.",
    pros: ["Centralized and predictable state updates.", "Redux DevTools make actions and state changes inspectable.", "Good conventions for large teams and complex workflows.", "Middleware supports logging and async logic; RTK Query can manage server data."],
    cons: ["More concepts to learn than local state or Context.", "Can be overkill for small applications.", "Requires decisions about slices, selectors, and store structure.", "Not every piece of state belongs in Redux."],
    when: ["Many distant components depend on the same changing state.", "State transitions are complex and need predictable rules.", "You need powerful debugging, middleware, or consistent team conventions."],
    avoid: ["A small app with only a few local interactions.", "Temporary UI state that belongs inside one component.", "Choosing Redux only because the app uses React."],
    code: `// counterSlice.js (Redux Toolkit)
const counterSlice = createSlice({
  name: "counter",
  initialState: { value: 0 },
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
  },
});

// Component
const count = useSelector((state) => state.counter.value);
const dispatch = useDispatch();
<button onClick={() => dispatch(increment())}>
  Add one
</button>`,
    takeaway: "Redux adds structure and tooling for complex shared state. It is powerful, but not the default answer for every state problem."
  }
];

const scripts = {
  props: [
    ["مقدمة", "خلونا نبدأ بأبسط طريقة للتواصل بين الـ Components في React، وهي الـ Props. تخيلوا إن عندي Parent Component وعندي Child Component، والـ Child محتاج يعرض اسم المستخدم. الـ Parent يقدر يبعت الاسم للـ Child عن طريق Props."],
    ["المشكلة", "الـ Props ممتازة، لكن تخيلوا إن الـ Component اللي محتاج البيانات بعيد جدًا في شجرة المكونات. ساعتها هنضطر نمرر الـ Props من Component للتاني، حتى لو المكونات اللي في النص مش محتاجاها. المشكلة دي اسمها Prop Drilling."],
    ["الخلاصة", "إذن Props مناسبة جدًا لما البيانات بتتنقل من Parent إلى Child بشكل مباشر. لكن لما نحتاج نشارك نفس البيانات مع مكونات كتير وبعيدة، هنحتاج حل يقلل الـ Prop Drilling."]
  ],
  context: [
    ["ليه Context؟", "هنا بيظهر دور الـ Context API. بدل ما أفضل أمرر البيانات من مستوى لمستوى، أقدر أعمل Provider في مستوى أعلى، وأي Component موجود تحته يقدر يوصل للقيمة باستخدام useContext."],
    ["مثال", "من أشهر الاستخدامات الـ Theme، زي Light وDark Mode، واللغة، وبيانات المستخدم الحالي. الحاجات دي غالبًا مكونات كتير بتحتاج تقرأها."],
    ["حدود Context", "لكن مهم نفهم إن Context مش حل سحري لكل مشاكل الـ State. لما قيمة الـ Context تتغير، المكونات اللي بتستهلكها ممكن تعمل Re-render. ولو عندنا State معقدة أو Updates كتير، تنظيم كل ده في Context واحد ممكن يبقى صعب."],
    ["الخلاصة", "Context حل مشكلة Prop Drilling ومشاركة البيانات، لكنه مش دايمًا أفضل اختيار لإدارة State معقدة على مستوى تطبيق كبير."]
  ],
  redux: [
    ["ليه Redux؟", "لو التطبيق كبر، وبقى عندنا State مشتركة بين أجزاء كتير، وتحديثات معقدة، وعايزين نعرف كل تغيير حصل ليه وإمتى، هنا Redux ممكن يكون اختيار مناسب."],
    ["الفكرة", "في Redux عندنا Store بيحتفظ بالـ State، والـ Component بيبعت Action يعبّر عن التغيير المطلوب، والـ Reducer بيحدد إزاي الـ State تتحدث. ومع Redux Toolkit الموضوع بقى أبسط وقللنا كمية الـ Boilerplate."],
    ["متى نستخدمه؟", "نستخدم Redux لما يكون عندنا تعقيد حقيقي في الـ Shared State، أو محتاجين Debugging قوي وMiddleware وتنظيم موحد للفريق. لكن مش معنى كده إن كل State لازم تتحط في Redux."],
    ["الخلاصة", "كل أداة بتحل مشكلة معينة: Props للتمرير المباشر، Context لمشاركة البيانات بدون Prop Drilling، وRedux لإدارة Shared State المعقدة بشكل منظم وقابل للتتبع."]
  ]
};

const accentMap = {
  indigo: { text: "text-indigo-300", bg: "bg-indigo-400/10", border: "border-indigo-400/20", solid: "bg-indigo-500", glow: "shadow-indigo-500/20" },
  violet: { text: "text-violet-300", bg: "bg-violet-400/10", border: "border-violet-400/20", solid: "bg-violet-500", glow: "shadow-violet-500/20" },
  emerald: { text: "text-emerald-300", bg: "bg-emerald-400/10", border: "border-emerald-400/20", solid: "bg-emerald-500", glow: "shadow-emerald-500/20" }
};

function CodePanel({ code }) {
  return <div className="overflow-hidden rounded-xl border border-white/10 bg-[#080d18]">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
      <div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400"/><i className="h-2.5 w-2.5 rounded-full bg-amber-300"/><i className="h-2.5 w-2.5 rounded-full bg-emerald-400"/></div>
      <span className="text-[11px] tracking-widest text-slate-500">REACT / JSX</span>
      <Code2 size={15} className="text-slate-500"/>
    </div>
    <pre className="overflow-x-auto p-5 text-sm leading-7 text-cyan-100"><code>{code}</code></pre>
  </div>;
}

function App() {
  const [active, setActive] = useState("props");
  const [showScript, setShowScript] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [completed, setCompleted] = useState([]);
  const [count, setCount] = useState(0);
  const stage = stages.find(s => s.id === active);
  const a = accentMap[stage.accent];
  const markComplete = () => setCompleted(prev => prev.includes(active) ? prev : [...prev, active]);
  const goNext = () => {
    const index = stages.findIndex(s => s.id === active);
    if (index < stages.length - 1) { markComplete(); setActive(stages[index + 1].id); setShowScript(false); window.scrollTo({ top: 0, behavior: "smooth" }); }
  };

  return <div className="min-h-screen bg-[#090e1b] text-slate-100">
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#090e1b]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-500/15 text-indigo-300"><Layers3 size={19}/></div>
          <div><div className="font-semibold tracking-tight">React<span className="text-indigo-400">.state</span></div><div className="text-[10px] tracking-[.2em] text-slate-500">LEARNING PATH</div></div>
        </a>
        <nav className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
          <a href="#roadmap" className="hover:text-white">Roadmap</a><a href="#lesson" className="hover:text-white">Lessons</a><a href="#comparison" className="hover:text-white">Comparison</a><a href="#decision" className="hover:text-white">Choose wisely</a>
        </nav>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="rounded-lg border border-white/10 p-2 md:hidden" aria-label="Toggle menu">{mobileOpen ? <X size={18}/> : <Menu size={18}/>}</button>
        <div className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300 sm:block">{completed.length}/3 completed</div>
      </div>
      {mobileOpen && <div className="border-t border-white/10 px-5 py-3 md:hidden"><div className="flex flex-col gap-3 text-sm text-slate-300"><a href="#roadmap" onClick={()=>setMobileOpen(false)}>Roadmap</a><a href="#lesson" onClick={()=>setMobileOpen(false)}>Lessons</a><a href="#comparison" onClick={()=>setMobileOpen(false)}>Comparison</a><a href="#decision" onClick={()=>setMobileOpen(false)}>Choose wisely</a></div></div>}
    </header>

    <main>
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]"/>
        <div className="pointer-events-none absolute -right-20 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]"/>
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:px-8 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-medium text-indigo-300"><Sparkles size={13}/> A practical React learning path</div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">From <span className="text-indigo-300">Props</span> to <span className="text-violet-300">Context</span> to <span className="text-emerald-300">Redux</span><span className="text-slate-500">.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">Understand how React apps share and manage state. Learn the problem each tool solves, where it fits, and when it becomes the wrong choice.</p>
            <div className="mt-8 flex flex-wrap gap-3"><a href="#roadmap" className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-400">Explore the roadmap <ArrowRight size={16}/></a><a href="#comparison" className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5">Compare all three</a></div>
            <div className="mt-10 flex items-center gap-6 text-xs text-slate-500"><span className="flex items-center gap-2"><BookOpen size={14}/> 3 learning stages</span><span className="flex items-center gap-2"><Code2 size={14}/> Code examples</span><span className="flex items-center gap-2"><Play size={14}/> Arabic speaker notes</span></div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#101729]/80 p-5 shadow-2xl shadow-black/20 sm:p-7">
            <div className="mb-6 flex items-center justify-between"><div><p className="text-xs font-medium uppercase tracking-[.18em] text-slate-500">The learning journey</p><p className="mt-1 text-lg font-semibold">One problem leads to the next</p></div><Rocket className="text-indigo-300" size={22}/></div>
            <div className="space-y-3">
              {stages.map((s,i)=><button key={s.id} onClick={()=>{setActive(s.id);document.getElementById("lesson")?.scrollIntoView({behavior:"smooth"});}} className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${active===s.id ? `${accentMap[s.accent].border} ${accentMap[s.accent].bg}` : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"}`}>
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ${accentMap[s.accent].bg} ${accentMap[s.accent].text}`}>{completed.includes(s.id) ? <Check size={17}/> : s.number}</div>
                <div className="min-w-0 flex-1"><div className="font-semibold">{s.name}</div><div className="mt-1 text-xs text-slate-500">{s.subtitle}</div></div><ChevronRight size={17} className="text-slate-600 transition group-hover:translate-x-1"/>
              </button>)}
            </div>
            <div className="mt-6"><div className="mb-2 flex justify-between text-xs text-slate-500"><span>Your progress</span><span>{Math.round(completed.length/3*100)}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all" style={{width:`${completed.length/3*100}%`}}/></div></div>
          </div>
        </div>
      </section>

      <section id="roadmap" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 lg:px-8">
        <div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[.2em] text-indigo-300">The roadmap</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Three stages. One evolving challenge.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">These tools are not simply replacements for one another. Each has a different scope and trade-off.</p></div>
        <div className="grid gap-4 md:grid-cols-3">
          {stages.map((s,i)=><button key={s.id} onClick={()=>{setActive(s.id);document.getElementById("lesson")?.scrollIntoView({behavior:"smooth"});}} className={`rounded-2xl border p-5 text-left transition hover:-translate-y-1 ${active===s.id ? `${accentMap[s.accent].border} ${accentMap[s.accent].bg}` : "border-white/10 bg-white/[0.025] hover:border-white/20"}`}>
            <div className="flex items-center justify-between"><span className={`text-xs font-bold tracking-widest ${accentMap[s.accent].text}`}>STAGE {s.number}</span>{completed.includes(s.id) && <Check size={16} className="text-emerald-300"/>}</div>
            <h3 className="mt-5 text-xl font-semibold">{s.name}</h3><p className="mt-2 text-sm text-slate-400">{s.subtitle}</p><div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><span>{s.tag}</span><ArrowUpRight size={13}/></div>
          </button>)}
        </div>
      </section>

      <section id="lesson" className="scroll-mt-20 border-y border-white/[0.06] bg-[#0c1322]">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><p className={`text-xs font-semibold tracking-[.2em] ${a.text}`}>STAGE {stage.number} · {stage.tag}</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">{stage.name}</h2><p className="mt-2 text-sm text-slate-400">{stage.subtitle}</p></div>
            <div className="flex gap-2">{stages.map(s=><button key={s.id} onClick={()=>{setActive(s.id);setShowScript(false);}} className={`h-2.5 w-10 rounded-full transition ${active===s.id ? accentMap[s.accent].solid : "bg-white/10 hover:bg-white/25"}`} aria-label={`Open ${s.name}`}/>)}</div>
          </div>
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-5">
              <div className={`rounded-2xl border p-6 ${a.border} ${a.bg}`}><p className={`text-xs font-semibold uppercase tracking-widest ${a.text}`}>The key question</p><h3 className="mt-3 text-xl font-semibold leading-snug">{stage.question}</h3><p className="mt-4 text-sm leading-7 text-slate-300">{stage.definition}</p></div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"><h3 className="flex items-center gap-2 font-semibold"><Check size={17} className="text-emerald-300"/> The problem it solves</h3><p className="mt-3 text-sm leading-7 text-slate-400">{stage.solves}</p></div>
              <div className="rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] p-6"><h3 className="font-semibold text-amber-200">Where it starts to struggle</h3><p className="mt-3 text-sm leading-7 text-slate-400">{stage.problem}</p></div>
              <CodePanel code={stage.code}/>
            </div>
            <div className="space-y-5">
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
                <h3 className="mb-4 font-semibold">Advantages</h3><ul className="space-y-3">{stage.pros.map(x=><li key={x} className="flex gap-3 text-sm leading-6 text-slate-300"><Check size={16} className="mt-1 shrink-0 text-emerald-300"/>{x}</li>)}</ul>
                <div className="my-6 border-t border-white/10"/>
                <h3 className="mb-4 font-semibold">Disadvantages</h3><ul className="space-y-3">{stage.cons.map(x=><li key={x} className="flex gap-3 text-sm leading-6 text-slate-400"><X size={16} className="mt-1 shrink-0 text-rose-300"/>{x}</li>)}</ul>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"><h3 className="mb-4 font-semibold">When should you use it?</h3><ul className="space-y-3">{stage.when.map(x=><li key={x} className="flex gap-3 text-sm leading-6 text-slate-300"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${a.solid}`}/>{x}</li>)}</ul><div className="mt-5 rounded-xl bg-rose-400/[0.06] p-4"><p className="mb-2 text-xs font-semibold uppercase tracking-wider text-rose-300">Avoid it when</p><ul className="space-y-2">{stage.avoid.map(x=><li key={x} className="text-xs leading-5 text-slate-400">• {x}</li>)}</ul></div></div>
              <div className={`rounded-2xl border p-5 ${a.border} ${a.bg}`}><p className={`text-xs font-semibold uppercase tracking-wider ${a.text}`}>Remember this</p><p className="mt-2 text-sm leading-6 text-slate-200">{stage.takeaway}</p></div>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5">
            <div><p className="font-semibold">Ready to explain this stage?</p><p className="mt-1 text-xs text-slate-500">Open the Egyptian Arabic speaker script for your presentation.</p></div>
            <button onClick={()=>setShowScript(!showScript)} className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${a.solid} text-white hover:brightness-110`}>{showScript ? "Hide speaker script" : "Show Arabic speaker script"}<ChevronDown size={15} className={showScript?"rotate-180":""}/></button>
          </div>
          {showScript && <div className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-[#080d18] p-5 sm:p-7" dir="rtl">{scripts[active].map(([title,body],i)=><div key={title} className="border-b border-white/[0.07] pb-4 last:border-0 last:pb-0"><h4 className="mb-2 font-bold text-indigo-300">{i+1}. {title}</h4><p className="text-sm leading-8 text-slate-300">{body}</p></div>)}</div>}
          <div className="mt-7 flex justify-end"><button onClick={goNext} disabled={active==="redux"} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30" >{active==="redux" ? "Final stage" : "Complete & continue"}<ArrowRight size={16}/></button></div>
        </div>
      </section>

      <section id="comparison" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16 lg:px-8">
        <div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[.2em] text-violet-300">Side by side</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">What is the actual difference?</h2><p className="mt-3 text-sm text-slate-400">Compare their scope, strengths, and the problem each one addresses.</p></div>
        <div className="overflow-x-auto rounded-2xl border border-white/10"><table className="w-full min-w-[720px] border-collapse text-left text-sm"><thead className="bg-white/[0.04]"><tr><th className="p-4 text-slate-400">Criteria</th><th className="p-4 text-indigo-300">Props</th><th className="p-4 text-violet-300">Context API</th><th className="p-4 text-emerald-300">Redux Toolkit</th></tr></thead><tbody className="divide-y divide-white/[0.07]">
          {[
            ["Main purpose","Pass data to children","Share values across a tree","Manage complex shared state"],
            ["Data direction","Parent → Child","Provider → Descendants","Any subscribed component"],
            ["Extra library","No","No","Yes"],
            ["Best for","Component inputs","Theme, locale, user","Complex app-wide state"],
            ["Setup complexity","Very low","Low","Medium"],
            ["Update model","Parent re-renders with new props","Provider value changes","Actions + reducers"],
            ["Debugging tools","React DevTools","React DevTools","Redux DevTools + middleware"],
            ["Typical limitation","Prop drilling","Broad consumer updates / organization","Learning curve / overkill"]
          ].map(row=><tr key={row[0]} className="hover:bg-white/[0.02]"><th className="whitespace-nowrap p-4 font-medium text-slate-300">{row[0]}</th>{row.slice(1).map((v,i)=><td key={i} className="p-4 leading-6 text-slate-400">{v}</td>)}</tr>)}
        </tbody></table></div>
        <p className="mt-3 text-xs leading-6 text-slate-500">Note: Redux Toolkit is the recommended modern approach for Redux. Context and Redux are not mutually exclusive, and neither replaces local component state.</p>
      </section>

      <section id="decision" className="border-y border-white/[0.06] bg-[#0c1322]">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <div className="mb-8"><p className="text-xs font-semibold uppercase tracking-[.2em] text-emerald-300">Decision guide</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Which one should you choose?</h2><p className="mt-3 text-sm text-slate-400">Start with the simplest tool that solves the problem you actually have.</p></div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-indigo-400/20 bg-indigo-400/[0.05] p-6"><div className="text-xs font-bold tracking-widest text-indigo-300">CHOOSE PROPS</div><h3 className="mt-3 text-xl font-semibold">One parent, some children</h3><p className="mt-3 text-sm leading-7 text-slate-400">Data belongs to a component and needs to flow to its direct children. Keep it simple.</p><div className="mt-5 rounded-lg bg-black/20 p-3 text-xs text-indigo-200">"I just need to pass a value down."</div></div>
            <div className="rounded-2xl border border-violet-400/20 bg-violet-400/[0.05] p-6"><div className="text-xs font-bold tracking-widest text-violet-300">CHOOSE CONTEXT</div><h3 className="mt-3 text-xl font-semibold">Shared value, many descendants</h3><p className="mt-3 text-sm leading-7 text-slate-400">Several components need the same value and passing it through every layer is awkward.</p><div className="mt-5 rounded-lg bg-black/20 p-3 text-xs text-violet-200">"I want to avoid prop drilling."</div></div>
            <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-6"><div className="text-xs font-bold tracking-widest text-emerald-300">CHOOSE REDUX TOOLKIT</div><h3 className="mt-3 text-xl font-semibold">Complex shared state</h3><p className="mt-3 text-sm leading-7 text-slate-400">Many features coordinate updates, and you need predictable logic, middleware, or advanced debugging.</p><div className="mt-5 rounded-lg bg-black/20 p-3 text-xs text-emerald-200">"I need structure and traceable updates."</div></div>
          </div>
          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-6"><h3 className="font-semibold">A practical rule of thumb</h3><p className="mt-3 text-sm leading-7 text-slate-400">Keep state local when possible. Lift it to a common parent when a few components need it. Use Context when many descendants need a shared value. Consider Redux Toolkit when shared state complexity and debugging needs justify the extra structure.</p></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 text-center lg:px-8">
        <div className="mx-auto max-w-2xl"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-indigo-400/10 text-indigo-300"><Sparkles size={22}/></div><h2 className="mt-5 text-3xl font-semibold tracking-tight">You now know the trade-offs.</h2><p className="mt-3 text-sm leading-7 text-slate-400">The goal is not to use the most powerful tool. The goal is to choose the simplest approach that keeps your state understandable.</p><button onClick={()=>{setActive("props");setShowScript(false);window.scrollTo({top:0,behavior:"smooth"});}} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-400">Review from the beginning <ArrowRight size={16}/></button></div>
      </section>
    </main>
    <footer className="border-t border-white/[0.07] px-5 py-7 text-center text-xs text-slate-600">Built for learning React state management · Props → Context API → Redux Toolkit</footer>
  </div>;
}

export default App;
