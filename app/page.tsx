import Projects from "@/components/Projects";
import ContactForm from "@/components/ContactForm";
import { site } from "@/components/site";
const tech = [["Frontend","React, Next.js, TypeScript, JavaScript"],["Backend and database","Supabase, Firebase"],["Deployment","Vercel"]];
const services = [["Custom website development","A fast, clear site that explains your business and brings in inquiries."],["Full-stack web applications","Software shaped around how your users and team actually work."],["AI integration and AI-powered apps","Put AI where it saves time or adds real value to your product."],["SaaS MVP development","A focused first version you can put in front of users and learn from."],["Dashboards and admin panels","See your data and manage daily operations in one place."],["Database and backend integration","Reliable data, sign-in and services connected behind your product."]];
const steps = [["Discover","Understand your goals, requirements and business problems."],["Architect","Plan the structure, technology and implementation."],["Build","Develop with attention to function, usability and maintainability."],["Refine","Test, improve and polish the experience."],["Deliver","Prepare the project for deployment and handover."]];
export default function Home() {
  return (<main id="main">
    <section className="beam"><div className="wrap flex min-h-[calc(100svh-4rem)] flex-col justify-center py-16">
      <p className="rise text-mute">{site.role}</p>
      {site.availability && <p className="mt-2 text-volt">{site.availability}</p>}
      <h1 className="rise mt-6 max-w-5xl text-[clamp(2.9rem,10vw,8rem)] font-semibold leading-[.95] tracking-tighter">Building Digital Products That Actually Work.</h1>
      <div className="rise mt-10 grid gap-8 border-t border-volt pt-8 md:grid-cols-2" style={{ animationDelay: ".15s" }}>
        <p className="max-w-lg text-lg text-mute">I build modern full-stack applications, AI-powered platforms, and scalable digital products that transform ambitious ideas into functional software.</p>
        <div className="flex flex-col gap-3 sm:flex-row md:justify-end md:self-start"><a className="btn primary" href="#contact">Let&apos;s Build Something</a><a className="btn" href="#work">Explore My Work</a></div>
      </div>
    </div></section>
    <section id="about" className="sec grid gap-10 md:grid-cols-2"><h2 className="h2">Beyond Writing Code.</h2>
      <div className="space-y-5 text-lg text-mute"><p>I’m Aethel Archon. I focus on building digital products that function well: modern web applications, AI-powered experiences and reliable software systems.</p><p>I start with the problem and the people using the product, then work across the full stack with clean architecture, considered user experience and AI where it genuinely helps.</p>
        <dl className="pt-4">{tech.map(([k, v]) => <div key={k} className="border-t border-line py-4"><dt className="text-sm">{k}</dt><dd className="text-2xl text-white">{v}</dd></div>)}</dl></div></section>
    <section id="work" className="sec"><h2 className="h2">Selected work</h2><Projects /></section>
    <section id="services" className="sec"><h2 className="h2 mb-12">How I can help</h2>
      {services.map(([t, d]) => <div key={t} className="grid gap-2 border-t border-line py-7 transition-colors hover:border-volt md:grid-cols-2"><h3 className="text-2xl">{t}</h3><p className="text-mute">{d}</p></div>)}</section>
    <section id="process" className="sec"><h2 className="h2 mb-12">From idea to handover</h2>
      <ol className="grid gap-8 lg:grid-cols-5 lg:gap-5">{steps.map(([t, d], i) => <li key={t} className="border-l border-volt pl-5 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5"><span className="font-mono text-volt">0{i + 1}</span><h3 className="my-2 text-2xl">{t}</h3><p className="text-mute">{d}</p></li>)}</ol></section>
    <section id="contact" className="sec grid gap-12 md:grid-cols-2"><div><h2 className="h2">Have an Idea Worth Building?</h2><p className="mt-6 text-lg text-mute">Let&apos;s turn your idea into a functional digital product.</p>
      <ul className="mt-8 space-y-1 text-lg">{[["Email " + site.email, "mailto:" + site.email],["Message on WhatsApp", site.whatsapp],["View GitHub profile", site.github]].map(([l, h]) => <li key={h}><a className="inline-block break-all py-2 underline decoration-volt underline-offset-8" href={h}>{l}</a></li>)}</ul></div><ContactForm /></section>
  </main>);
}
