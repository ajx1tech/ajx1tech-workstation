"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { site, links, projects, experience, competitions, skills } from "@/data/site";
import { setTheme } from "./Bar";

type L = { c: string; o: string[] };
const CMDS = ["help", "whoami", "ls", "projects", "experience", "awards", "skills", "graph", "github", "vault", "contact", "open", "theme", "recruiter", "neofetch", "clear", "cd", "pwd", "tree", "cat", "git", "workspace", "vault", "graph", "github", "resume"];
const link = (s: string) => s.split(/(https?:\/\/\S+)/).map((p, i) => /^https?:/.test(p) ? <a key={i} href={p} target="_blank" rel="noreferrer">{p}</a> : p);

export default function Terminal() {
  const r = useRouter();
  const [log, setLog] = useState<L[]>([{ c: "help", o: ["Welcome to AJX workstation.", "Type help to list commands, or use the shortcuts below."] }]);
  const [v, setV] = useState("");
  const hist = useRef<string[]>([]);
  const hi = useRef(0);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { if (box.current) box.current.scrollTop = box.current.scrollHeight; }, [log]);

  const run = (cmd: string) => {
    const [c, ...a] = cmd.trim().split(/\s+/);
    let o: string[] = [];
    switch (c) {
      case "": return;
      case "workspace": {const d=a[0];if(["research","development","security","quant"].includes(d)){r.push(`/workspace/${d}`);o=["Opening desktop: "+d];}else o=["workspace research | development | security | quant"];break;}
      case "vault": case "graph": case "github": r.push(`/#${c}`);o=["Opening "+c];break;
      case "resume": o=[links.resume];break;
      case "pwd": o = ["~/portfolio"]; break;
      case "tree": o = ["~/portfolio", ...["about", "projects", "experience", "awards", "skills", "graph", "github", "vault", "contact"].map(x=>"├── "+x), ...projects.map(p=>"    ├── projects/"+p.slug)]; break;
      case "cd": { const target=(a[0]||"").replace(/^~?\//, "").replace(/\/$/, ""); if (["about","projects","experience","awards","skills","graph","github","vault","contact"].includes(target)) { r.push(`/#${target}`); o=["Opening ~/"+target]; } else if(target===""||target==="~"||target==="..") {r.push("/#about");o=["Opening home"];} else {const p=projects.find(p=>`projects/${p.slug}`===target);if(p){r.push(`/projects/${p.slug}`);o=["Opening "+p.title];}else o=["Unknown directory. Type ls."];} break;}
      case "cat": if(a[0]==="about.md") o=[site.intro]; else if(a[0]==="resume.md") {r.push("/recruiter");o=["Opening recruiter view"];} else o=["usage: cat about.md | resume.md"]; break;
      case "git": if(a[0]==="log") o=experience.map(e=>`${e.period} · ${e.role}, ${e.org}`); else if(a[0]==="remote") o=[links.github]; else o=["usage: git log | remote"]; break;
      case "help": o = ["whoami  ls  projects  experience  awards  skills  contact  neofetch", "open <project> · cd <section> · tree · pwd", "cat about.md | resume.md · git log | remote", "theme dark|light · recruiter · clear", "workspace research|development|security|quant · vault · graph · github · resume", "Tab completes. Arrow up recalls history. Ctrl+K opens search."]; break;
      case "whoami": o = [site.intro]; break;
      case "ls": o = ["about/  projects/  experience/  awards/  skills/  graph/  github/  vault/  contact/", ...projects.map(p => "projects/" + p.slug)]; break;
      case "projects": o = projects.map(p => `${p.slug.padEnd(10)} ${p.summary}`); break;
      case "experience": o = experience.map(e => `${e.role}, ${e.org}`); break;
      case "awards": o = competitions.map(c => `${c.result}: ${c.name}`); break;
      case "skills": o = skills.map(g => `${g.group}: ${g.items.map(i => i.name).join(", ")}`); break;
      case "contact": o = Object.entries(links).filter(([, x]) => x).map(([k, x]) => `${k.padEnd(9)} ${x}`); if (!o.length) o = ["No contact links set yet."]; break;
      case "open": { const p = projects.find(p => p.slug === a[0]); if (p) { r.push(`/projects/${p.slug}`); o = ["opening " + p.title]; } else o = ["usage: open " + projects.map(p => p.slug).join("|")]; break; }
      case "theme": if (a[0] === "light" || a[0] === "dark") { setTheme(a[0]); o = ["theme: " + a[0]]; } else o = ["usage: theme dark|light"]; break;
      case "recruiter": r.push("/recruiter"); o = ["opening recruiter view"]; break;
      case "neofetch": o = [`${site.handle}@workstation`, `role    ${site.role}`, `focus   ${site.focus}`, `github  ${links.github}`]; break;
      case "clear": setLog([]); return;
      default: o = [`${c}: command not found. Type help.`];
    }
    setLog(l => [...l.slice(-79), { c: cmd, o }]);
  };

  const key = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      const [c, a] = v.split(" ");
      if (v.includes(" ") && c === "open") { const m = projects.find(p => p.slug.startsWith(a || "")); if (m && ("open " + m.slug)!==v) { e.preventDefault(); setV("open " + m.slug); } }
      else { const m = CMDS.find(x => x.startsWith(v)); if (m && m!==v && v) { e.preventDefault(); setV(m); } }
    }
    if (e.key === "ArrowUp" && hist.current.length) { e.preventDefault(); hi.current = Math.max(0, hi.current - 1); setV(hist.current[hi.current]); }
    if (e.key === "ArrowDown") { e.preventDefault(); hi.current = Math.min(hist.current.length, hi.current + 1); setV(hist.current[hi.current] || ""); }
  };

  return (
    <div className="term">
      <div className="out" ref={box} aria-live="polite">
        {log.map((l, i) => (
          <div key={i}><span className="pr">~ $</span> {l.c}{"\n"}{l.o.map((x, j) => <div key={j}>{link(x)}</div>)}</div>
        ))}
      </div>
      <form onSubmit={e => { e.preventDefault(); if (v.trim()) { hist.current.push(v); if(hist.current.length>100)hist.current.shift(); hi.current = hist.current.length; } run(v); setV(""); }}>
        <span className="pr">~ $</span>
        <input id="tin" value={v} onChange={e => setV(e.target.value)} onKeyDown={key} placeholder="type a command…" aria-label="Terminal input" autoComplete="off" spellCheck={false} />
        <button type="submit" aria-label="Run command">↵</button>
      </form>
      <div className="term-hints">{["help","projects","neofetch","clear"].map(c=><button type="button" key={c} onClick={()=>run(c)}>{c}</button>)}</div>
    </div>
  );
}
