// Top-left account badge: white bitten donut icon + "You". Click it to see the email and Log out.
// Also keeps the hold-to-verify texts in sync with the 20 second timer.
(function () {
  var bar = document.getElementById("userbar");
  var mail = document.getElementById("uemail");
  var out = document.getElementById("logout");

  var css =
    "#userbar{display:none!important}" +
    ".me{position:fixed;top:calc(14px + env(safe-area-inset-top,0px));left:14px;z-index:15}" +
    ".me[hidden]{display:none}" +
    ".mebtn{display:flex;align-items:center;gap:8px;padding:5px 14px 5px 5px;border-radius:99px;border:1px solid var(--line);background:rgba(13,11,24,.88);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);color:var(--tx);font:700 13px 'Space Grotesk',sans-serif;cursor:pointer;transition:border-color .25s,transform .2s}" +
    ".mebtn:hover{border-color:var(--cy)}.mebtn:active{transform:scale(.97)}" +
    ".mebtn:focus-visible{outline:2px solid var(--cy);outline-offset:2px}" +
    ".donut{width:30px;height:30px;border-radius:50%;padding:3px;background:linear-gradient(135deg,var(--cy),#8b7cff 55%,var(--pk))}" +
    ".memenu{position:absolute;top:calc(100% + 8px);left:0;min-width:210px;max-width:270px;padding:12px;border-radius:14px;background:#0d0b17;border:1px solid var(--line);box-shadow:0 20px 50px -15px rgba(0,0,0,.8);animation:pop .3s cubic-bezier(.2,.8,.2,1)}" +
    ".memenu[hidden]{display:none}" +
    ".memenu small{display:block;color:var(--mut);font-size:12px;margin-bottom:10px;word-break:break-all}" +
    ".memenu button{width:100%;border:1px solid var(--line);background:transparent;color:var(--tx);border-radius:10px;padding:9px;font:700 13px 'Space Grotesk',sans-serif;cursor:pointer;transition:border-color .25s}" +
    ".memenu button:hover{border-color:var(--pk)}" +
    "body.has-me main{padding-top:46px}";
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  // Hold-to-verify texts: 45 seconds -> 20 seconds
  function fixText() {
    var s = document.getElementById("vsub");
    if (s && s.textContent.indexOf("45 seconds") >= 0) s.textContent = s.textContent.replace("45 seconds", "20 seconds");
    var h = document.getElementById("vhold");
    if (h) h.setAttribute("aria-label", "Press and hold for 20 seconds");
  }
  fixText();
  var vs = document.getElementById("vsub");
  if (vs) new MutationObserver(fixText).observe(vs, { childList: true, characterData: true, subtree: true });

  if (!bar || !out) return;

  var me = document.createElement("div");
  me.className = "me";
  me.hidden = true;
  me.innerHTML =
    '<button class="mebtn" id="mebtn" aria-haspopup="true" aria-expanded="false">' +
    '<svg class="donut" viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="7.5" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="34 13.12" stroke-linecap="round" transform="rotate(-40 12 12)"/>' +
    "</svg><span>You</span></button>" +
    '<div class="memenu" id="memenu" hidden><small id="meemail"></small><button id="melogout">Log out</button></div>';
  document.body.appendChild(me);

  var btn = document.getElementById("mebtn");
  var menu = document.getElementById("memenu");

  function closeMenu() {
    menu.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  }
  function sync() {
    var on = !bar.hidden;
    me.hidden = !on;
    document.body.classList.toggle("has-me", on);
    document.getElementById("meemail").textContent = (mail && mail.textContent) || "";
    if (!on) closeMenu();
  }

  new MutationObserver(sync).observe(bar, { attributes: true, attributeFilter: ["hidden"] });
  if (mail) new MutationObserver(sync).observe(mail, { childList: true, characterData: true, subtree: true });

  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
    btn.setAttribute("aria-expanded", String(!menu.hidden));
  });
  document.addEventListener("click", function (e) {
    if (!menu.hidden && !me.contains(e.target)) closeMenu();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });
  document.getElementById("melogout").addEventListener("click", function () {
    closeMenu();
    out.click();
  });

  sync();
})();
