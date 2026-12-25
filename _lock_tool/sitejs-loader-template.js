/* Site script (encrypted at rest; runs only after the page is unlocked in this tab) */
(function () {
  "use strict";
  var KEY = "kceoamp.unlock.pw";
  var P = __KCEO_PAYLOAD__;
  var pw = null;
  try { pw = sessionStorage.getItem(KEY); } catch (e) {}
  if (!pw || !window.crypto || !window.crypto.subtle) return;

  function b64(s) {
    var bin = atob(s), u = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    return u;
  }
  var enc = new TextEncoder();
  crypto.subtle.importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveKey"])
    .then(function (km) {
      return crypto.subtle.deriveKey(
        { name: "PBKDF2", salt: b64(P.salt), iterations: P.iter, hash: "SHA-256" },
        km, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    })
    .then(function (key) {
      return crypto.subtle.decrypt({ name: "AES-GCM", iv: b64(P.iv) }, key, b64(P.ct));
    })
    .then(function (buf) {
      var code = new TextDecoder("utf-8").decode(buf);
      new Function(code)();
    })
    .catch(function () {});
})();
