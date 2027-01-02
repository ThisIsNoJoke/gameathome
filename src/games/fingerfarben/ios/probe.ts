// ios/probe.ts — Gespieltes Abo zum Ausprobieren, ohne App Store und ohne Geld. Zwei Orte nutzen es: die Vorführung im Browser (offline.ts --shop)
// und die Testfassung auf dem eigenen iPad (Schalter PROBE, README). build.ts schreibt es dafür nach Fingerfarben/Probe.swift, eingeklammert in #if, damit es in keiner Store-Fassung steckt.
import { PLANS } from "../packs";

const euro = (n: number) => `${n.toFixed(2).replace(".", ",")} €`;
const OFFERS = PLANS.map((p) => ({ id: p.id, price: euro(p.price), name: p.months === 12 ? "Yearly" : "Monthly", ...(p.months > 1 ? { month: euro(p.price / p.months) } : {}) }));

/** Läuft vor dem Spiel. account: Abo beim gespielten Apple-Konto. here: Davon weiß auch dieses iPad. */
export const probe = (label: string): string => `(() => {
  const KEY = "ff-probe", OFFERS = ${JSON.stringify(OFFERS)}, real = window.ffPort || window.webkit.messageHandlers.fingerfarben;
  let now = { account: "", here: false };
  try { now = { ...now, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch {}
  const owned = () => now.account && now.here ? [now.account] : [], wait = (ms) => new Promise((ok) => setTimeout(ok, ms));
  const set = (next) => { Object.assign(now, next); try { localStorage.setItem(KEY, JSON.stringify(now)); } catch {} window.ffOwnedChanged?.(owned()); draw(); };
  window.ffOwned = owned();
  window.ffAhead = 0;
  const el = (tag, name, text) => { const e = document.createElement(tag); e.className = name; if (text) e.textContent = text; return e; };
  const ask = (title, text, yes) => new Promise((ok) => {
    const veil = el("section", "probe-ask"), box = el("div", ""), a = el("button", "yes", yes), b = el("button", "", "Cancel");
    box.append(el("b", "", title), el("p", "", text), a, b); veil.append(box);
    a.onclick = () => { veil.remove(); ok(true); }; b.onclick = () => { veil.remove(); ok(false); };
    document.body.append(veil);
  });
  async function play(m) {
    if (m.do === "offers") { await wait(300); return OFFERS; }
    if (m.do === "buy") {
      const o = OFFERS.find((x) => x.id === m.id);
      if (!o) return "failed";
      if (!await ask("Pretend purchase", "Here Apple would ask you to confirm: " + o.name + " subscription, " + o.price + ". This is a test, no money is charged.", "Subscribe")) return "cancelled";
      await wait(500); set({ account: m.id, here: true }); return "ok";
    }
    if (m.do === "restore") { await wait(600); set({ here: Boolean(now.account) }); return true; }
    if (m.do === "manage") { if (await ask("Pretend Apple subscription page", now.account ? "Here Apple shows the subscription. In this test, cancelling ends it right away." : "There is no subscription at the moment.", now.account ? "Cancel subscription" : "OK") && now.account) set({ account: "", here: false }); return true; }
  }
  const DO = {
    end: () => set({ account: "", here: false }),
    forget: () => set({ here: false }),
    week: () => { window.ffAhead += 7 * 864e5; },
  };
  const bar = el("aside", "probe");
  function draw() {
    const o = OFFERS.find((x) => x.id === now.account), say = !o ? "no subscription" : now.here ? o.name.toLowerCase() + " subscription" : "subscription not restored yet";
    bar.replaceChildren(el("span", "", ${JSON.stringify(label)} + ": " + say));
    for (const [k, t, on] of [["end", "Let it end", o], ["forget", "Act like a new iPad", o && now.here], ["week", "Next week", true]]) if (on) { const b = el("button", "", t); b.dataset.k = k; bar.append(b); }
  }
  bar.onclick = (e) => { const k = e.target.dataset.k; if (k) { DO[k](); window.ffShow?.(); } };
  window.ffPort = { async postMessage(m) { return ["offers", "buy", "restore", "manage"].includes(m.do) ? play(m) : real.postMessage(m); } };
  addEventListener("DOMContentLoaded", () => {
    const css = el("style", "");
    css.textContent = ".probe{position:fixed;z-index:20;left:50%;bottom:max(10px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;gap:6px;align-items:center;background:#22262b;color:#fff;border-radius:99px;padding:6px 8px 6px 18px;font:600 15px system-ui;white-space:nowrap;box-shadow:0 4px 14px #0006}.probe button{min-height:44px;padding:0 14px;border-radius:99px;background:#ffffff22;color:#fff;font:inherit;touch-action:manipulation}"
      + "body:has(#picker[hidden])>.probe,body:has(.dialog)>.probe{display:none}#picker{padding-bottom:90px!important}"
      + ".probe-ask{position:fixed;inset:0;z-index:30;display:grid;place-items:center;background:#0008;font:17px/1.4 system-ui}.probe-ask div{background:#fff;color:#22262b;border-radius:22px;padding:24px;width:min(360px,90%);display:grid;gap:10px;text-align:center}.probe-ask p{margin:0}.probe-ask button{min-height:50px;border-radius:14px;background:#dfe6e4;color:#22262b;font:600 18px system-ui;touch-action:manipulation}.probe-ask .yes{background:#2f7de0;color:#fff}";
    document.head.append(css); draw(); document.body.append(bar);
  });
})();`;
