"use client";

import { useCallback, useEffect, useState } from "react";
import { LogOut, Save, ShieldAlert } from "lucide-react";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import tools from "@/data/tools";

type Tab = "tools" | "feedback" | "sponsored";

interface FeedbackRow {
  id: number;
  tool_slug: string | null;
  value: string;
  note: string | null;
  created_at: string;
}

interface SponsoredRow {
  id: number;
  sponsor_name: string;
  tool_slug: string | null;
  url: string;
  placements: string[];
  starts_at: string;
  ends_at: string;
}

interface ToolOverride {
  slug: string;
  seo_title: string;
  seo_description: string;
  popularity_score: number;
  featured: boolean;
  sponsored: boolean;
}

const inputCls =
  "w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm outline-none placeholder:text-faint focus:border-accent";

export default function AdminPage() {
  const [session, setSession] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<Tab>("tools");
  const [feedback, setFeedback] = useState<FeedbackRow[]>([]);
  const [sponsored, setSponsored] = useState<SponsoredRow[]>([]);
  const [overrides, setOverrides] = useState<Record<string, ToolOverride>>({});
  const [savedMsg, setSavedMsg] = useState("");

  const supabase = getSupabase();

  useEffect(() => {
    if (!supabase) {
      setSession(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => setSession(Boolean(data.session)));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(Boolean(s)));
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  const loadData = useCallback(async () => {
    if (!supabase) return;
    const [{ data: fb }, { data: sp }, { data: ov }] = await Promise.all([
      supabase.from("feedback").select("*").order("created_at", { ascending: false }).limit(200),
      supabase.from("sponsored_listings").select("*").order("starts_at", { ascending: false }),
      supabase.from("tools").select("*"),
    ]);
    setFeedback((fb as FeedbackRow[]) ?? []);
    setSponsored((sp as SponsoredRow[]) ?? []);
    const map: Record<string, ToolOverride> = {};
    ((ov as ToolOverride[]) ?? []).forEach((o) => (map[o.slug] = o));
    setOverrides(map);
  }, [supabase]);

  useEffect(() => {
    if (session) loadData();
  }, [session, loadData]);

  // --- Not configured ---
  if (!isSupabaseConfigured()) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <ShieldAlert className="h-8 w-8 text-accent" aria-hidden="true" />
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">Admin dashboard</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          The admin dashboard requires Supabase. Add <code className="rounded bg-bg px-1.5 py-0.5 font-mono text-sm">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
          <code className="rounded bg-bg px-1.5 py-0.5 font-mono text-sm">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to your environment, run the SQL in{" "}
          <code className="rounded bg-bg px-1.5 py-0.5 font-mono text-sm">supabase/schema.sql</code>, and create an admin user in the Supabase Auth dashboard. The rest of the site works fine without it.
        </p>
      </div>
    );
  }

  if (session === null) {
    return <div className="mx-auto max-w-2xl px-4 py-16 text-sm text-muted sm:px-6">Checking session…</div>;
  }

  // --- Login ---
  if (!session) {
    return (
      <div className="mx-auto max-w-sm px-4 py-16 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight">Admin sign in</h1>
        <div className="mt-6 space-y-3">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className={inputCls} aria-label="Email" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className={inputCls} aria-label="Password" />
          {authError && <p className="text-sm text-danger">{authError}</p>}
          <button
            onClick={async () => {
              setAuthError("");
              const { error } = await supabase!.auth.signInWithPassword({ email, password });
              if (error) setAuthError(error.message);
            }}
            className="w-full rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink-soft"
          >
            Sign in
          </button>
        </div>
      </div>
    );
  }

  // --- Dashboard ---
  const getOverride = (slug: string): ToolOverride => {
    const base = tools.find((t) => t.slug === slug)!;
    return (
      overrides[slug] ?? {
        slug,
        seo_title: base.seoTitle,
        seo_description: base.seoDescription,
        popularity_score: base.popularityScore,
        featured: base.featured,
        sponsored: base.sponsored,
      }
    );
  };

  const saveOverride = async (o: ToolOverride) => {
    await supabase!.from("tools").upsert(o, { onConflict: "slug" });
    setOverrides((m) => ({ ...m, [o.slug]: o }));
    setSavedMsg(`Saved ${o.slug}`);
    setTimeout(() => setSavedMsg(""), 2000);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Admin dashboard</h1>
        <button
          onClick={() => supabase!.auth.signOut()}
          className="flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-sm text-ink-soft hover:border-border-strong"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
        </button>
      </div>

      <div className="mt-6 flex gap-1 rounded-xl border border-border bg-bg p-1">
        {(["tools", "feedback", "sponsored"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium capitalize ${tab === t ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {savedMsg && <p className="mt-3 text-sm text-accent">{savedMsg}</p>}

      {tab === "tools" && (
        <div className="mt-6 space-y-4">
          <p className="text-sm text-muted">
            Overrides saved here are stored in the <code className="font-mono">tools</code> table. The static site ships with defaults from <code className="font-mono">data/tools.ts</code>; wire these overrides into your rendering (or use them at build time) as your workflow evolves.
          </p>
          {tools.map((t) => {
            const o = getOverride(t.slug);
            return (
              <details key={t.slug} className="rounded-xl border border-border bg-surface">
                <summary className="flex cursor-pointer items-center gap-3 px-5 py-3">
                  <span className="font-medium">{t.name}</span>
                  <span className="font-mono text-xs text-faint">{t.slug}</span>
                  {o.featured && <span className="rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[10px] uppercase text-accent">featured</span>}
                  {o.sponsored && <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] uppercase text-muted">sponsored</span>}
                </summary>
                <div className="space-y-3 border-t border-border px-5 py-4">
                  <label className="block">
                    <span className="eyebrow mb-1 block">SEO title</span>
                    <input className={inputCls} value={o.seo_title} onChange={(e) => setOverrides((m) => ({ ...m, [t.slug]: { ...o, seo_title: e.target.value } }))} />
                  </label>
                  <label className="block">
                    <span className="eyebrow mb-1 block">SEO description</span>
                    <textarea className={inputCls} rows={2} value={o.seo_description} onChange={(e) => setOverrides((m) => ({ ...m, [t.slug]: { ...o, seo_description: e.target.value } }))} />
                  </label>
                  <div className="flex flex-wrap items-center gap-4">
                    <label className="flex items-center gap-2 text-sm">
                      Popularity
                      <input type="number" min={0} max={100} className={inputCls + " w-20"} value={o.popularity_score} onChange={(e) => setOverrides((m) => ({ ...m, [t.slug]: { ...o, popularity_score: Number(e.target.value) } }))} />
                    </label>
                    <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" checked={o.featured} onChange={(e) => setOverrides((m) => ({ ...m, [t.slug]: { ...o, featured: e.target.checked } }))} /> Featured</label>
                    <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" checked={o.sponsored} onChange={(e) => setOverrides((m) => ({ ...m, [t.slug]: { ...o, sponsored: e.target.checked } }))} /> Sponsored</label>
                    <button onClick={() => saveOverride(getOverrideDraft(overrides, t.slug) ?? o)} className="ml-auto flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-white hover:bg-ink-soft">
                      <Save className="h-3.5 w-3.5" aria-hidden="true" /> Save
                    </button>
                  </div>
                </div>
              </details>
            );
          })}
        </div>
      )}

      {tab === "feedback" && (
        <div className="mt-6 overflow-x-auto rounded-xl border border-border bg-surface">
          {feedback.length === 0 ? (
            <p className="p-6 text-sm text-muted">No feedback yet. Rows appear here when visitors use the feedback buttons or contact forms.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border font-mono text-[10px] uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-2.5">When</th>
                  <th className="px-4 py-2.5">Tool</th>
                  <th className="px-4 py-2.5">Type</th>
                  <th className="px-4 py-2.5">Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {feedback.map((f) => (
                  <tr key={f.id}>
                    <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-muted">{new Date(f.created_at).toLocaleString()}</td>
                    <td className="px-4 py-2.5 font-mono text-xs">{f.tool_slug ?? "—"}</td>
                    <td className="px-4 py-2.5">{f.value}</td>
                    <td className="max-w-md px-4 py-2.5 text-ink-soft">{f.note ?? ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === "sponsored" && (
        <SponsoredManager sponsored={sponsored} refresh={loadData} />
      )}
    </div>
  );
}

function getOverrideDraft(map: Record<string, ToolOverride>, slug: string) {
  return map[slug];
}

function SponsoredManager({ sponsored, refresh }: { sponsored: SponsoredRow[]; refresh: () => void }) {
  const supabase = getSupabase();
  const [sponsorName, setSponsorName] = useState("");
  const [toolSlug, setToolSlug] = useState("");
  const [url, setUrl] = useState("");
  const [placements, setPlacements] = useState<string[]>(["category"]);
  const [startsAt, setStartsAt] = useState("");
  const [endsAt, setEndsAt] = useState("");

  const add = async () => {
    if (!sponsorName || !startsAt || !endsAt) return;
    await supabase!
      .from("sponsored_listings")
      .insert({ sponsor_name: sponsorName, tool_slug: toolSlug || null, url, placements, starts_at: startsAt, ends_at: endsAt });
    setSponsorName(""); setToolSlug(""); setUrl("");
    refresh();
  };

  const remove = async (id: number) => {
    await supabase!.from("sponsored_listings").delete().eq("id", id);
    refresh();
  };

  return (
    <div className="mt-6 space-y-6">
      <div className="rounded-xl border border-border bg-surface p-5">
        <h2 className="font-medium">New sponsored listing</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input className={inputCls} placeholder="Sponsor name" value={sponsorName} onChange={(e) => setSponsorName(e.target.value)} />
          <input className={inputCls} placeholder="Tool slug (optional)" value={toolSlug} onChange={(e) => setToolSlug(e.target.value)} />
          <input className={inputCls} placeholder="Destination URL" value={url} onChange={(e) => setUrl(e.target.value)} />
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {["category", "search", "featured"].map((p) => (
              <label key={p} className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={placements.includes(p)}
                  onChange={(e) => setPlacements((cur) => (e.target.checked ? [...cur, p] : cur.filter((x) => x !== p)))}
                />
                {p}
              </label>
            ))}
          </div>
          <label className="block text-sm"><span className="eyebrow mb-1 block">Starts</span><input type="date" className={inputCls} value={startsAt} onChange={(e) => setStartsAt(e.target.value)} /></label>
          <label className="block text-sm"><span className="eyebrow mb-1 block">Ends</span><input type="date" className={inputCls} value={endsAt} onChange={(e) => setEndsAt(e.target.value)} /></label>
        </div>
        <button onClick={add} className="mt-4 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-ink-soft">Add listing</button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface">
        {sponsored.length === 0 ? (
          <p className="p-6 text-sm text-muted">No sponsored listings. Add one above — it will only display within its start and end dates, always labeled &ldquo;Sponsored&rdquo;.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border font-mono text-[10px] uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-2.5">Sponsor</th>
                <th className="px-4 py-2.5">Tool</th>
                <th className="px-4 py-2.5">Placements</th>
                <th className="px-4 py-2.5">Window</th>
                <th className="px-4 py-2.5"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sponsored.map((s) => (
                <tr key={s.id}>
                  <td className="px-4 py-2.5 font-medium">{s.sponsor_name}</td>
                  <td className="px-4 py-2.5 font-mono text-xs">{s.tool_slug ?? "—"}</td>
                  <td className="px-4 py-2.5 font-mono text-xs">{(s.placements ?? []).join(", ")}</td>
                  <td className="whitespace-nowrap px-4 py-2.5 font-mono text-xs text-muted">{s.starts_at} → {s.ends_at}</td>
                  <td className="px-4 py-2.5 text-right">
                    <button onClick={() => remove(s.id)} className="text-xs text-danger underline underline-offset-2">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
