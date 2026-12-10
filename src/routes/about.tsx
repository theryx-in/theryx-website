import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { Eyebrow } from "@/components/site-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About TheryX — Built to solve real problems" }, { name: "description", content: "TheryX is a solution provider built around one belief — everyday work deserves a great solution." }] }),
  component: About,
});

const how = [
  ["Start small", "One need, one product, done well. No bloated software that tries to do everything."],
  ["Keep it simple", "If it needs a manual to understand, it's too complicated. It should feel obvious from the first use."],
  ["Test it with real people", "Before we call it ready, real users try it in real everyday work."],
  ["Launch it where it belongs", "To the people it was made for, not to everyone at once."],
];
const purpose = {
  mission: "TheryX exists to make everyday work easier for everyone. We build smart, practical products that take the hard, repetitive parts of daily work and make them simple. When a product saves time, removes confusion, and just works, the people using it can focus on what actually matters — their work, their students, their customers, their growth.",
  vision: "We see a future where the right solution is never out of reach. Where anyone, facing any need, can find a simple answer that works — without experts, long setups, or complicated tools. TheryX will be the name people trust for that: a great solver, for whatever comes next.",
};
const principles = [
  ["Clarity", "We believe the best solutions are easy to understand and easy to use."],
  ["Practicality", "We focus on what works in the real world, not what looks good on paper."],
  ["Reliability", "Products that work, every day, for the people who depend on them."],
  ["Growth", "Everything we create is aimed at helping our customers move forward with confidence."],
];

function About() {
  const [tab, setTab] = useState<"mission" | "vision">("mission");
  const [step, setStep] = useState(0);
  return (
    <main>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Eyebrow>Our story</Eyebrow>
        <h1 className="mt-3 font-serif text-5xl font-bold text-brand md:text-6xl">Built to solve real problems.</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">TheryX is a solution provider built around one belief — everyday work deserves a great solution, and the right one should be simple to use.</p>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">The idea behind TheryX</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-brand">A great solver</h2>
            <p className="mt-4 text-muted-foreground">TheryX started with one idea: a great solver. You're stuck — we solve it. Not with a tool for its own sake. Not with a service waiting to be asked. With a product that works.</p>
            <p className="mt-3 text-muted-foreground">We find what people struggle with every day, build the product that fixes it, and take it to the right people. One product, made for many. And we keep improving it, every day, with every user.</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">How we work</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-brand">How we build</h2>
            <div className="mt-4 space-y-2">
              {how.map(([t, d], i) => (
                <button key={t} onClick={() => setStep(i)} className={`block w-full rounded-lg border p-4 text-left transition ${step === i ? "border-primary bg-brand-soft" : "hover:border-primary/50"}`}>
                  <span className="font-semibold text-brand"><span className="mr-2 text-primary">0{i + 1}</span>{t}</span>
                  {step === i && <p className="mt-1 text-sm text-muted-foreground">{d}</p>}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Our purpose</p>
          <h2 className="mt-2 font-serif text-4xl font-bold text-brand">What drives us forward</h2>
          <p className="mt-3 text-muted-foreground">Our mission and vision keep us focused on delivering solutions that matter.</p>
          <div className="mt-8 inline-flex rounded-lg border bg-background p-1">
            {(["mission", "vision"] as const).map((k) => (
              <button key={k} onClick={() => setTab(k)} className={`rounded-md px-5 py-2 text-sm font-semibold ${tab === k ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>Our {k}</button>
            ))}
          </div>
          <p key={tab} className="mt-6 animate-in fade-in rounded-xl bg-background p-8 text-left leading-relaxed text-muted-foreground shadow-sm">{purpose[tab]}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <Eyebrow>What we stand for</Eyebrow>
        <h2 className="mt-3 font-serif text-4xl font-bold text-brand">The principles behind our solutions</h2>
        <p className="mt-3 text-muted-foreground">A few clear beliefs shape how we work and what we build.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {principles.map(([t, d], i) => (
            <div key={t} className="rounded-xl border p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-md">
              <span className="text-3xl font-bold text-primary">{i + 1}</span>
              <h3 className="mt-2 font-semibold text-brand">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-8 rounded-2xl bg-brand p-10 text-primary-foreground md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">What we're building</p>
            <h2 className="mt-2 font-serif text-3xl font-bold">Solutions across real needs</h2>
            <p className="mt-3 opacity-75">We're building a portfolio of practical solutions. Each product is designed to solve a real problem with clarity and care.</p>
          </div>
          <div>
            <ul className="space-y-3">
              {["KalvineX — School management system", "TheryX Core — AI-powered business workspace", "More solutions in the works"].map((x) => (
                <li key={x} className="flex gap-2"><Check className="h-5 w-5 text-primary" />{x}</li>
              ))}
            </ul>
            <Link to="/lab" className="mt-6 inline-block rounded-md bg-primary px-6 py-3 font-semibold hover:bg-primary/90">Explore TheryX Lab</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
