// src/games/glutwacht/client/main.ts — Einstieg: Fernseher (?watch=1) oder Handy
import { $, esc, random, store } from "./net";
import { startPad } from "./pad";
import { startTv } from "./tv";

const q = new URLSearchParams(location.search);
const name = (q.get("name") ?? store.get("gw-name") ?? "").trim().slice(0, 14);
const own = q.get("pid") ?? q.get("partyPid") ?? store.get("gw-pid") ?? random(14, "abcdefghijkmnpqrstuvwxyz23456789");
if (!q.has("pid") && !q.has("partyPid")) store.set("gw-pid", own);

function go(watch: boolean, who = name): void {
  const u = new URL(location.href);
  if (watch) u.searchParams.set("watch", "1");
  if (who && !watch) { u.searchParams.set("name", who); store.set("gw-name", who); }
  history.replaceState(null, "", u);
  if (watch) startTv("tv" + random(10, "abcdefghijkmnpqrstuvwxyz")); else startPad(own, who);
}

if (q.get("watch") === "1") go(true);
else if (name) go(false);
else {
  document.body.className = "pad";
  $("#ui").innerHTML = `<form class="door"><h1>Glutwacht</h1><p>Gemeinsam überleben. Der Fernseher zeigt die Wildnis, die Handys steuern.</p>
    <label>Dein Name<input name="name" maxlength="14" autocomplete="nickname" value="${esc(name)}" required></label>
    <button class="go">Mitspielen</button><a href="/">Zur Startseite</a></form>`;
  $("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target as HTMLFormElement), who = String(f.get("name")).trim().slice(0, 14);
    if (who) go(false, who);
  });
}
