/* FOG 3D Lab - indirizzo del bot per la versione online.
   Scrivi qui l'indirizzo ngrok (senza barra finale), per esempio:
   window.FOG_BOT_URL_DEFAULT = "https://abcd-1234.ngrok-free.app";
   Lasciato vuoto, le pagine cercano il bot sul tuo PC (127.0.0.1:5055).
   In alternativa apri la pagina con ?bot=https://...ngrok-free.app: l'indirizzo viene ricordato dal browser. */
window.FOG_BOT_URL_DEFAULT = "https://divided-splatter-putdown.ngrok-free.dev";
(function(){
  var u = "";
  try {
    u = new URLSearchParams(location.search).get("bot") || "";
    if (u) localStorage.setItem("fog_bot", u); else u = localStorage.getItem("fog_bot") || "";
  } catch (e) {}
  u = (u || window.FOG_BOT_URL_DEFAULT || "").replace(/\/+$/, "");
  window.FOG_BOT_URL = u || "http://127.0.0.1:5055";
  if (/ngrok/i.test(window.FOG_BOT_URL) && window.fetch) {
    var f0 = window.fetch;
    window.fetch = function (url, opt) {
      if (typeof url === "string" && url.indexOf(window.FOG_BOT_URL) === 0) {
        opt = opt || {};
        var h = new Headers(opt.headers || {});
        h.set("ngrok-skip-browser-warning", "1");
        opt.headers = h;
      }
      return f0.call(this, url, opt);
    };
  }
})();
