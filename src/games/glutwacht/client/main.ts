// src/games/glutwacht/client/main.ts — Einstieg: Fernseher (?watch=1) oder Handy
import { $, esc, random, store } from "./net";
import { startPad } from "./pad";
import { startTv } from "./tv";

const q = new URLSearchParams(location.search);
let room = (q.get("room") ?? "").toUpperCase();
if (!/^[A-Z0-9]{4}$/.test(room)) room = "";
const name = (q.get("name") ?? store.get("gw-name") ?? "").trim().slice(0, 14);
const own = q.get("pid") ?? q.get("partyPid") ?? store.get("gw-pid") ?? random(14, "abcdefghijkmnpqrstuvwxyz23456789");
if (!q.has("pid") && !q.has("partyPid")) store.set("gw-pid", own);

function go(code: string, watch: boolean, who = name): void {
  const u = new URL(location.href);
  u.searchParams.set("room", code);
  if (watch) u.searchParams.set("watch", "1");
  if (who && !watch) { u.searchParams.set("name", who); store.set("gw-name", who); }
  history.replaceState(null, "", u);
  if (watch) startTv(code, "tv" + random(10, "abcdefghijkmnpqrstuvwxyz")); else startPad(code, own, who);
}

if (q.get("watch") === "1") go(room || random(4), true);
else if (room && name) go(room, false);
else {
  document.body.className = "pad";
  $("#ui").innerHTML = `<form class="door"><h1>Glutwacht</h1><p>Gemeinsam überleben. Der Fernseher zeigt die Wildnis, die Handys steuern.</p>
    ${room ? "" : `<button type="button" class="go" id="tv">Dieses Gerät ist der Fernseher</button><p class="or">oder mit dem Handy mitspielen</p>
    <label>Raumcode vom Fernseher<input name="code" maxlength="4" autocapitalize="characters" autocomplete="off" required pattern="[A-Za-z0-9]{4}"></label>`}
    <label>Dein Name<input name="name" maxlength="14" autocomplete="nickname" value="${esc(name)}" required></label>
    <button class="${room ? "go" : ""}">Mitspielen</button><a href="/">Zur Startseite</a></form>`;
  $("#tv")?.addEventListener("click", () => go(random(4), true));
  $("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target as HTMLFormElement), who = String(f.get("name")).trim().slice(0, 14);
    if (who) go(room || String(f.get("code")).toUpperCase(), false, who);
  });
}
