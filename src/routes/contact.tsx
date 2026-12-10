import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Globe, MapPin } from "lucide-react";
import { z } from "zod";
import { Eyebrow } from "@/components/site-chrome";

export const Route = createFileRoute("/contact")({
  validateSearch: z.object({ product: z.string().optional() }),
  head: () => ({ meta: [{ title: "Talk to TheryX" }, { name: "description", content: "Questions about a product, a demo, or anything else? Write to TheryX." }] }),
  component: Contact,
});

const productOptions = ["KalvineX — School Management System", "TheryX Core — AI-Powered Business Workspace", "Other / General enquiry"];

function Contact() {
  const { product } = Route.useSearch();
  const initial = productOptions.find((o) => product && o.startsWith(product)) ?? productOptions[2];
  const [sent, setSent] = useState<{ ref: string; product: string; email: string } | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const field = "w-full rounded-md border bg-background px-4 py-3 text-sm outline-hidden focus:border-primary";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const err: Record<string, string> = {};
    if (v("name").length < 2) err["name"] = "Please enter your full name (at least 2 characters).";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) err["email"] = "Please enter a valid email address.";
    const digits = v("phone").replace(/\D/g, "");
    if (v("phone") && (digits.length < 7 || digits.length > 15)) err["phone"] = "Please enter a valid phone number (7–15 digits).";
    if (v("message").length < 10) err["message"] = "Please tell us a little more (at least 10 characters).";
    setErrors(err);
    if (Object.keys(err).length) return;
    // Send the enquiry to enquire@theryx.in via Web3Forms (same setup as theryx.in).
    const ref = `THX-${new Date().getFullYear()}-${String(Math.floor(100 + Math.random() * 900))}`;
    const product = v("product");
    const fd = new FormData();
    fd.append("access_key", "7de60295-f674-441c-8788-798b96b827bd");
    fd.append("subject", `New enquiry from theryx.in — ${product} — ${ref}`);
    fd.append("from_name", v("name"));
    fd.append("replyto", v("email"));
    fd.append("name", v("name"));
    fd.append("email", v("email"));
    fd.append("phone", v("phone"));
    fd.append("organisation", v("company"));
    fd.append("interest", product);
    fd.append("message", v("message"));
    fd.append("reference", ref);
    setSending(true);
    setSendError(null);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd });
      const data = await res.json();
      if (!data || !data.success) throw new Error("send failed");
      setSent({ ref, product, email: v("email") });
    } catch {
      setSendError("Something went wrong sending your message. Please try again, or email enquire@theryx.in directly.");
    } finally {
      setSending(false);
    }
  }

  const Err = ({ k }: { k: string }) => (errors[k] ? <p className="mt-1 text-xs text-destructive">{errors[k]}</p> : null);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <Eyebrow>We're listening</Eyebrow>
      <h1 className="mt-3 font-serif text-5xl font-bold text-brand">Talk to us.</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Questions about a product, a demo, or anything else? Write to us. Or email us directly at <a href="mailto:enquire@theryx.in" className="font-medium text-primary">enquire@theryx.in</a>.</p>

      <div className="mt-10 grid gap-10 md:grid-cols-[3fr_2fr]">
        {sent ? (
          <div className="rounded-2xl bg-brand-soft p-10">
            <p className="font-serif text-3xl font-bold text-brand">Thank you — your message has been sent</p>
            <p className="mt-3 text-muted-foreground">Your enquiry has been sent to TheryX. Your reference number is <b className="text-brand">{sent.ref}</b>.</p>
            <p className="mt-2 text-sm text-muted-foreground">Product: {sent.product}</p>
            <p className="text-sm text-muted-foreground">We will reply to {sent.email}.</p>
            <button onClick={() => setSent(null)} className="mt-6 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">Send another message</button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="space-y-4 rounded-2xl border p-8 shadow-sm">
            <div><h2 className="text-xl font-semibold text-brand">Send us a message</h2><p className="text-sm text-muted-foreground">Share a few details and we'll get back to you.</p></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-brand">Full name *<input name="name" className={`${field} mt-1`} /><Err k="name" /></label>
              <label className="text-sm font-medium text-brand">Email address *<input name="email" type="email" className={`${field} mt-1`} /><Err k="email" /></label>
              <label className="text-sm font-medium text-brand">Phone number<input name="phone" className={`${field} mt-1`} /><Err k="phone" /></label>
              <label className="text-sm font-medium text-brand">Company / School name<input name="company" className={`${field} mt-1`} /></label>
            </div>
            <label className="block text-sm font-medium text-brand">Product of interest
              <select name="product" defaultValue={initial} className={`${field} mt-1`}>{productOptions.map((o) => <option key={o}>{o}</option>)}</select>
            </label>
            <label className="block text-sm font-medium text-brand">Your message *<textarea name="message" rows={4} className={`${field} mt-1`} /><Err k="message" /></label>
            <button disabled={sending} className="w-full rounded-md bg-primary py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">{sending ? "Sending…" : "Send message"}</button>
            {sendError ? <p className="text-center text-xs text-destructive">{sendError}</p> : null}
            <p className="text-center text-xs text-muted-foreground">Hit send — your next solution starts here.</p>
          </form>
        )}
        <aside className="space-y-6">
          <div className="rounded-2xl bg-secondary p-6">
            <h3 className="font-semibold text-brand">Reach us directly</h3>
            <p className="mt-1 text-sm text-muted-foreground">Prefer to reach out directly? Use the details below and we'll be happy to help.</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex gap-2"><Mail className="h-4 w-4 text-primary" /><a href="mailto:enquire@theryx.in">enquire@theryx.in</a></li>
              <li className="flex gap-2"><Globe className="h-4 w-4 text-primary" />theryx.in</li>
              <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary" />India</li>
            </ul>
          </div>
          <div className="rounded-2xl bg-brand p-6 text-primary-foreground">
            <p className="font-semibold">Looking for a school management solution?</p>
            <p className="mt-2 text-sm opacity-75">Explore KalvineX — our school management system for K-12 schools. The demo is being repaired at the moment — send us a message and we'll walk you through it.</p>
            <Link to="/lab" className="mt-4 inline-block text-sm font-semibold text-primary">Learn more →</Link>
          </div>
        </aside>
      </div>
    </main>
  );
}
