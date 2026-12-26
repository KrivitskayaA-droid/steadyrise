// Local replacement for the claude.ai artifact runtime: stores everything on this device.
(function(){
  "use strict";
  var KEY = "dnevnik_db_v1";
  var listeners = [];
  function load(){ const data=JSON.parse(localStorage.getItem(KEY)??"{}");if(!data||typeof data!=="object"||Array.isArray(data))throw Error("Ошибка базы. Не очищай данные браузера");return data; }
  function store(m){
    try { localStorage.setItem(KEY, JSON.stringify(m)); }
    catch(e){ var err = new Error("storage full"); err.code = "quota_exceeded"; throw err; }
  }
  function snapshot(m){
    return { docs: Object.keys(m).map(function(id){
      return { id: id, exists: true, data: function(){ return JSON.parse(JSON.stringify(m[id])); } };
    }) };
  }
  function notify(){ var m = load(); listeners.forEach(function(cb){ try { cb(snapshot(m)); } catch(e){ console.error(e); } }); }
  function stripDeletes(o){
    Object.keys(o).forEach(function(k){
      var v = o[k];
      if (v && typeof v === "object" && !Array.isArray(v)) {
        if (v.__delete__ === true) delete o[k]; else stripDeletes(v);
      }
    });
    return o;
  }
  function docRef(id){
    return {
      set: function(data){ var m = load(); m[id] = stripDeletes(JSON.parse(JSON.stringify(data))); store(m); setTimeout(notify, 0); return Promise.resolve(); },
      update: function(data){ var m = load(); if (!m[id]) return Promise.reject(new Error("not found"));
        m[id] = stripDeletes(Object.assign({}, m[id], JSON.parse(JSON.stringify(data)))); store(m); setTimeout(notify, 0); return Promise.resolve(); },
      delete: function(){ var m = load(); delete m[id]; store(m); setTimeout(notify, 0); return Promise.resolve(); }
    };
  }
  var db = {
    collection: function(){
      return {
        doc: docRef,
        onSnapshot: function(cb,fail){ listeners.push(cb); setTimeout(function(){ try{cb(snapshot(load()))}catch(err){fail(err)} }, 0); return function(){}; }
      };
    }
  };
  function downloadFile(filename, data){
    var blob = new Blob([data], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  var downloads = { save: function(o){ downloadFile(o.filename, o.data); return Promise.resolve(); } };
  var user = { id: function(){ return Promise.resolve("local"); } };

  window.DNEVNIK = {
    commit: function(batch){store(Object.assign(load(),batch));notify();},
    importDocs: function(obj, replace){
      if (!obj || typeof obj !== "object" || Array.isArray(obj)) throw new Error("bad file");
      var m = replace ? {} : load(); var n = 0;
      Object.keys(obj).forEach(function(id){ var d = obj[id]; if (d && typeof d === "object" && d.type) { delete d._id; m[id] = d; n++; } });
      if (!n) throw new Error("no records");
      store(m); notify(); return n;
    },
    exportText: function(){ return JSON.stringify(load(), null, 1); }
  };
  window.claude = {
    use: function(name){
      if (name === "db") return Promise.resolve(db);
      if (name === "user") return Promise.resolve(user);
      if (name === "downloads") return Promise.resolve(downloads);
      return Promise.resolve(null); // no AI ("sample") in the offline app
    }
  };
  if (navigator.storage && navigator.storage.persist) { navigator.storage.persist().catch(function(){}); }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function(){ navigator.serviceWorker.register("sw.js").catch(function(){}); });
  }
})();

// Look: palette (plum | emerald) and mode (auto | light | dark)
(function(){
  var KEY = "sr_look";
  function get(){ const data=JSON.parse(localStorage.getItem(KEY)??"{}");if(!data||typeof data!=="object"||Array.isArray(data))throw Error("Ошибка базы. Не очищай данные браузера");return data; }
  function apply(l){
    var r = document.documentElement;
    if (l.pal && l.pal !== "plum") r.setAttribute("data-pal", l.pal); else r.removeAttribute("data-pal");
    if (l.mode === "light" || l.mode === "dark") r.setAttribute("data-theme", l.mode); else r.removeAttribute("data-theme");
    var dark = l.mode === "dark" || (l.mode !== "light" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    var c = l.pal === "emerald" ? (dark ? "#121917" : "#1F6B5C") : (dark ? "#141917" : "#7A2E5C");
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute("content", c);
  }
  window.SR_LOOK = {
    get: function(){ var l = get(); return { pal: l.pal || "plum", mode: l.mode || "auto" }; },
    set: function(patch){ var l = Object.assign(get(), patch); try { localStorage.setItem(KEY, JSON.stringify(l)); } catch(e){} apply(l); }
  };
  apply(get());
})();
