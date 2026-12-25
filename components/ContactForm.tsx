"use client";
import { site } from "./site";
export default function ContactForm() {
  const field = "mt-1 w-full border border-[#5b6579] bg-panel p-3 text-white";
  return (<form className="space-y-4" onSubmit={e => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Project inquiry from ${d.get("name")}`)}&body=${encodeURIComponent(String(d.get("message")))}`;
  }}>
    <label className="block">Your name<input name="name" required autoComplete="name" className={field} /></label>
    <label className="block">About your project<textarea name="message" required rows={5} className={field} /></label>
    <button className="btn primary w-full">Open in my email app</button>
    <p className="text-sm text-mute">This prepares a draft. Nothing is sent until you send it. If no app opens, write to {site.email}.</p>
  </form>);
}
