import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Users, CalendarCheck, GraduationCap, IndianRupee, Bot } from "lucide-react";
import { useState } from "react";
import { Eyebrow } from "@/components/site-chrome";

export const Route = createFileRoute("/lab")({
  head: () => ({ meta: [{ title: "TheryX Lab — Our products" }, { name: "description", content: "KalvineX school management and TheryX Core AI business workspace by TheryX." }] }),
  component: Lab,
});

const products = {
  kalvinex: {
    name: "KalvineX", status: "Repairing...", tag: "Where your school management needs meet intelligent execution.",
    desc: "A school management system built for K-12 schools in India. It brings everyday school operations into one clean, easy-to-use platform.",
    feats: ["Student & admission management", "Teacher & staff management", "Attendance tracking", "Fee collection & dues tracking", "Single-branch & multi-branch ready", "Exams / Report Cards — In development", "Parent Communication — In development"],
  },
  core: {
    name: "TheryX Core", status: "In development", tag: "Intelligence that works with your business.",
    desc: "A cloud-based, AI-powered business workspace (Assisted by Theervi) that unites your team's data, documents, knowledge and workflows in one seamless platform.",
    feats: ["Manage your business information in one place", "Analyse data and gain insights you can act on", "Create documents and execute tasks, with AI help", "Theervi, your AI assistant, across the workspace", "Powered by a Business Intelligent Engine — Backend Intelligence"],
  },
};
type Key = keyof typeof products;

const students = [
  { n: "Aarav Sharma", c: "8-A", s: "Paid" }, { n: "Diya Patel", c: "5-B", s: "Paid" },
  { n: "Mohammed Irfan", c: "10-A", s: "Partial" }, { n: "Sneha Reddy", c: "6-C", s: "Due" },
];

function Lab() {
  const [tab, setTab] = useState<Key>("kalvinex");
  const [filter, setFilter] = useState("All");
  const p = products[tab];
  const rows = students.filter((s) => filter === "All" || s.s === filter);
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <Eyebrow>Our products</Eyebrow>
      <h1 className="mt-3 font-serif text-5xl font-bold text-brand">Find the right solution for you.</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">One is ready to see, one is in development — KalvineX first, then TheryX Core.</p>

      <div className="mt-10 inline-flex rounded-lg border bg-secondary p-1">
        {(Object.keys(products) as Key[]).map((k) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-md px-5 py-2 text-sm font-semibold transition ${tab === k ? "bg-background text-brand shadow" : "text-muted-foreground"}`}>{products[k].name}</button>
        ))}
      </div>

      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <div key={tab} className="animate-in fade-in slide-in-from-bottom-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tab === "kalvinex" ? "bg-primary text-primary-foreground" : "bg-brand-soft text-primary"}`}>{p.status}</span>
          <h2 className="mt-4 font-serif text-4xl font-bold text-brand">{p.name}</h2>
          <p className="mt-2 font-medium text-primary">{p.tag}</p>
          <p className="mt-4 text-muted-foreground">{p.desc}</p>
          <ul className="mt-6 space-y-2">
            {p.feats.map((f) => (
              <li key={f} className={`flex gap-2 text-sm ${f.includes("In development") ? "text-muted-foreground" : "text-brand"}`}><Check className="h-4 w-4 shrink-0 text-primary" />{f}</li>
            ))}
          </ul>
          <Link to="/contact" search={{ product: p.name }} className="mt-8 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Enquire now</Link>
        </div>

        {tab === "kalvinex" ? (
          <div className="rounded-2xl border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <p className="font-semibold text-brand">KalvineX — Dashboard</p>
              <span className="text-xs text-muted-foreground">Greenfield Public School (demo)</span>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {[[Users, "Total students", "1,248"], [CalendarCheck, "Attendance today", "94.2%"], [GraduationCap, "Teachers", "86"], [IndianRupee, "Fees collected", "₹12.8L"]].map(([I, l, v]) => {
                const Icon = I as typeof Users;
                return (
                  <div key={l as string} className="rounded-lg bg-secondary p-4">
                    <Icon className="h-4 w-4 text-primary" />
                    <p className="mt-2 text-xs text-muted-foreground">{l as string}</p>
                    <p className="text-2xl font-bold text-brand">{v as string}</p>
                  </div>
                );
              })}
            </div>
            <div className="mt-5 flex gap-2">
              {["All", "Paid", "Partial", "Due"].map((f) => (
                <button key={f} onClick={() => setFilter(f)} className={`rounded-full px-3 py-1 text-xs font-medium ${filter === f ? "bg-brand text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>{f}</button>
              ))}
            </div>
            <ul className="mt-3 divide-y">
              {rows.map((s) => (
                <li key={s.n} className="flex items-center justify-between py-3 text-sm">
                  <span className="text-brand">{s.n} <span className="text-muted-foreground">• Class {s.c}</span></span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${s.s === "Paid" ? "bg-secondary text-brand" : s.s === "Partial" ? "bg-brand-soft text-primary" : "bg-destructive/10 text-destructive"}`}>{s.s}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="flex flex-col justify-center rounded-2xl bg-brand p-8 text-primary-foreground shadow-xl">
            <Bot className="h-10 w-10 text-primary" />
            <p className="mt-4 text-sm opacity-70">Theervi</p>
            <p className="mt-1 rounded-lg bg-primary-foreground/10 p-4 text-sm">"Summarise last month's sales and draft a report for the team."</p>
            <p className="mt-3 rounded-lg bg-primary p-4 text-sm">Done — revenue up 12%. Report drafted and shared with 4 teammates.</p>
            <p className="mt-6 text-xs opacity-60">Built on adaptability, resilience, awareness and collaboration.</p>
          </div>
        )}
      </div>
    </main>
  );
}
