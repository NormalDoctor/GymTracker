// Runs before the app and stays out of the way. Only if the app doesn't start does it offer a way out: try again, go back to
// the version before the last update, or save your log as a file. It is written in old-style JavaScript on purpose, and uses
// nothing from the app, so it still works when the app is broken.
(function () {
  var G = window.GYMTRACKER = window.GYMTRACKER || {}, up = false, shown = false, slow = setTimeout(function () { help('It is taking very long.'); }, 25000);
  G.started = function () { up = true; clearTimeout(slow); };
  G.help = help;
  // A picture or a typeface that doesn't load is no reason to stop. A script is.
  window.addEventListener('error', function (e) { var t = e.target; if (up || (t && t.tagName && t.tagName !== 'SCRIPT')) return; help(e.message || 'A file of the app is missing.'); }, true);

  function el(tag, text, style) { var x = document.createElement(tag); if (text) x.textContent = text; if (style) x.style.cssText = style; return x; }
  function help(text, more) {
    if (up || shown) return; shown = true; clearTimeout(slow); if (window.GymTrackerPhone) window.GymTrackerPhone.ready();
    var root = document.getElementById('root') || document.body, box = el('div', '', 'max-width:560px;margin:0 auto;padding:12vh 20px 40px;line-height:1.5');
    function button(label, run, main) { var b = el('button', label, 'display:block;width:100%;min-height:50px;margin-top:10px;border-radius:10px;border:2px solid currentColor;font:inherit;font-weight:700;text-align:center;' + (main ? 'background:#000;color:#fff;' : 'background:none;color:inherit;')); b.type = 'button'; b.onclick = function () { b.disabled = true; run(function (say) { b.disabled = false; if (say) note.textContent = say; }); }; box.appendChild(b); }
    box.appendChild(el('h1', "GymTracker couldn't start", 'font-size:26px;line-height:1.2;margin:0 0 8px'));
    box.appendChild(el('p', 'Your log is still on this device.', 'margin:0 0 4px'));
    var note = el('p', text, 'margin:0 0 18px;opacity:.7;font-size:14px;overflow-wrap:anywhere'); note.setAttribute('role', 'status'); box.appendChild(note);
    (more || []).forEach(function (m) { button(m[0], m[1], true); });
    button('Try again', function () { location.reload(); }, !more);
    root.textContent = ''; root.appendChild(box);
    before(function (v) { if (v) button('Go back to the version before', function (done) { switchTo(v, done); }); button('Save my log as a file', function (done) { save(done); }); });
  }

  // ---------- The version before ----------
  // What is stored here keeps the name the app had on that day, see sw.js
  function named() { return caches.keys().then(function (all) { var k = all.filter(function (x) { return /^gym\w+-now$/.test(x); })[0]; return k ? k.slice(0, -4) : 'gymtracker'; }); }
  function before(then) {
    if (!window.caches || G.preview) return then(null);
    named().then(function (name) {
      return caches.open(name + '-now').then(function (c) { return c.match('version'); }).then(function (r) { return r && r.json(); }).then(function (v) { return v && v.before ? caches.has(name + '-app-' + v.before).then(function (has) { return has ? v.before : null; }) : null; });
    }).then(then, function () { then(null); });
  }
  function switchTo(v, done) { named().then(function (name) { return caches.open(name + '-now'); }).then(function (c) { return c.put('version', new Response(JSON.stringify({ now: v }))); }).then(function () { location.reload(); }, function (e) { done(String(e.message || e)); }); }

  // ---------- The log as a backup file, read straight from the device ----------
  function save(done) {
    var r = indexedDB.open('gryf'); r.onerror = function () { done("The log can't be read right now. Restart your phone, then try again."); };
    r.onsuccess = function () {
      var db = r.result, names = [].slice.call(db.objectStoreNames), parts = [JSON.stringify({ app: 'io.github.normaldoctor.gymtracker', kind: 'backup', format: 2, saved: new Date().toISOString(), about: 'Saved by the start-up help. Restore it in GymTracker: Settings, Your data.' }), '\n{"data":{'], photos = [], schema = 1, left = names.length;
      if (!left) { done('There is no log on this device.'); return; }
      var tx = db.transaction(names, 'readonly');
      names.forEach(function (n) { tx.objectStore(n).getAll().onsuccess = function (e) {
        var rows = e.target.result; if (n === 'photos') photos = rows;
        else { rows.forEach(function (o) { if (n === 'kv' && o.id === 'schema') schema = o.value; }); parts.push((parts.length > 2 ? ',' : '') + JSON.stringify(n) + ':[' + rows.map(function (o) { return typeof o.text === 'string' && String(o.id).indexOf('pack:') === 0 ? o.text.slice(1, -1) : JSON.stringify(o); }).filter(Boolean).join(',') + ']'); }
        if (!--left) finish();
      }; });
      function finish() {
        parts[0] = parts[0].replace('"format":2', '"format":2,"schema":' + schema); parts.push('}}\n');
        (function next(i) {
          if (i >= photos.length) { parts.push('{"end":true}\n'); hand(new Blob(parts, { type: 'application/json' }), done); return; }
          var f = new FileReader(); f.onload = function () { parts.push(JSON.stringify({ id: photos[i].id, created: photos[i].created, photo: f.result }) + '\n'); next(i + 1); }; f.onerror = function () { next(i + 1); }; f.readAsDataURL(photos[i].blob || new Blob([photos[i].data], { type: photos[i].type }));
        })(0);
      }
    };
  }
  function hand(blob, done) {
    // In the Android app the file goes through the shell, in pieces, and Android asks where to put it
    var P = window.GymTrackerPhone; if (P) {
      var id = P.begin('gymtracker-backup-' + new Date().toISOString().slice(0, 10) + '.json', 'application/json'), step = 1572864; if (!id) { done("There isn't enough space on this phone."); return; }
      (function piece(at) { if (at >= blob.size) { P.end(id, 'save', ''); done('Choose where to save it.'); return; } var f = new FileReader(); f.onload = function () { P.add(id, String(f.result).split(',')[1]); piece(at + step); }; f.readAsDataURL(blob.slice(at, at + step)); })(0); return;
    }
    var a = document.createElement('a'), url = URL.createObjectURL(blob); a.href = url; a.download = 'gymtracker-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.textContent = 'Tap here if the file did not save by itself'; a.style.cssText = 'display:block;margin-top:14px;color:inherit';
    // On an iPhone's home screen there are no downloads, so the file goes through the share sheet, with one more tap.
    var file = window.File && new File([blob], a.download.replace('json', 'txt'), { type: 'text/plain' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { var s = el('button', 'Send or save the file', 'display:block;width:100%;min-height:50px;margin-top:10px;border-radius:10px;border:2px solid currentColor;font:inherit;font-weight:700;text-align:center;background:none;color:inherit'); s.onclick = function () { navigator.share({ files: [file] }).catch(function () {}); }; document.querySelector('#root > div').appendChild(s); }
    document.querySelector('#root > div').appendChild(a); a.click(); done('The file is ready.');
  }
})();
