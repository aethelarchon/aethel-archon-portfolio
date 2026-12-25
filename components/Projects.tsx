const projects = [
 { name: "NEXUS AI", url: "https://nexus-ai-pro-ten.vercel.app/", kind: "AI prompt and workflow studio",
   summary: "A personal project: one workspace for writing, improving and organising prompts, and turning them into repeatable workflows.",
   features: ["Prompt creation and improvement","Prompt library","Workflow-oriented tools","AI model integrations"],
   problem: "Useful prompts get scattered across chats and notes, so good results are hard to repeat.",
   approach: "Treat prompts as reusable working material: draft, refine, save and connect them in one studio.",
   stack: "Hosted on Vercel", lines: ["Draft a prompt","Refine it","Save to library","Run in a workflow"] },
 { name: "CLOCHBOT", url: "https://clochbot.onrender.com/", kind: "AI personal assistant, multi-agent system",
   summary: "An independent project: an AI personal assistant presented through a retro terminal interface.",
   features: ["Conversational assistant","Multi-agent concept","Retro terminal interface"],
   problem: "Most assistants look alike and give little sense of character.",
   approach: "Pair assistant interaction with a terminal-inspired interface that feels direct and distinctive.",
   stack: "Hosted on Render", lines: ["> you: plan my day","> routing request","> assistant: ready_"] },
];
export default function Projects() {
  return <div className="mt-14 space-y-24">{projects.map((p, i) => (
    <article key={p.name} className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <figure className={i ? "lg:order-2" : ""}>
        <div aria-hidden className={`group flex min-h-80 flex-col justify-center gap-3 border border-line p-6 transition-colors hover:border-volt sm:p-10 ${i ? "bg-black font-mono text-sm text-volt" : "bg-panel"}`}>
          {p.lines.map((l, n) => <div key={l} className={i ? "" : "border-l-2 border-volt bg-ink p-4"} style={i ? {} : { marginLeft: n * 18 }}>{l}</div>)}
        </div>
        <figcaption className="mt-2 text-sm text-mute">Concept illustration, not a screenshot.</figcaption>
      </figure>
      <div>
        <h3 className="text-3xl font-medium md:text-5xl">{p.name}</h3><p className="mt-2 text-volt">{p.kind}</p>
        <p className="mt-5 text-lg text-mute">{p.summary}</p>
        <ul className="mt-6 list-disc space-y-1 pl-5">{p.features.map(f => <li key={f}>{f}</li>)}</ul>
        <p className="mt-4 text-sm text-mute">{p.stack}</p>
        <a className="btn mt-6" href={p.url} target="_blank" rel="noopener noreferrer">Open {p.name} live demo</a>
        <details className="mt-5 border-y border-line"><summary className="cursor-pointer py-4">Read the case study</summary>
          <h4 className="mt-4 font-medium">Problem</h4><p className="text-mute">{p.problem}</p>
          <h4 className="mt-4 font-medium">Approach</h4><p className="text-mute">{p.approach}</p>
          <h4 className="mt-4 font-medium">Status</h4><p className="pb-4 text-mute">A self-initiated project, not client work. Try the demo to see its current capabilities.</p>
        </details>
      </div>
    </article>))}</div>;
}
