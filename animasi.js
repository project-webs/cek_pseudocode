(function () {
  const LABELS = ["1. Cek Pseudocode", "2. Cek Golang", "3. Contoh Pseudocode", "4. Contoh Golang"];
  const tab = Number(localStorage.getItem("ck_anim_tab") || 0) || 0;
  const code = localStorage.getItem("ck_anim_code_" + tab) || "";
  const isGo = tab === 1 || tab === 3;
  const lines = code.split("\n");
  document.getElementById("src-label").textContent = LABELS[tab] + (isGo ? " (Go)" : " (Pseudocode)");

  const codeEl = document.getElementById("code");
  lines.forEach((text, i) => {
    const d = document.createElement("div");
    d.textContent = text || " ";
    d.dataset.line = i + 1;
    codeEl.appendChild(d);
  });

  function clean(line) { return line.replace(/\/\/.*$/, "").trim(); }
  function unwrap(s) {
    s = s.trim();
    return /^\(.*\)$/.test(s) ? s.slice(1, -1) : s;
  }
  function evalExpr(src, env) {
    let e = unwrap(src)
      .replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/≠|<>/g, "!=")
      .replace(/([\w.\]]+)\s+div\s+([\w.\[]+)/gi, "Math.trunc($1/$2)")
      .replace(/\bmod\b/gi, "%")
      .replace(/\bdan\b/gi, "&&").replace(/\batau\b/gi, "||")
      .replace(/\bbenar\b/gi, "true").replace(/\bsalah\b/gi, "false")
      .replace(/\bpanjang\s*\(/gi, "String(").replace(/length/gi, "length");
    try {
      const names = Object.keys(env);
      return Function(...names, "return (" + e + ")")(...names.map((n) => env[n]));
    } catch (err) { return src; }
  }
  function fmt(v) {
    if (v === undefined || v === null) return "-";
    if (Array.isArray(v)) return "[" + v.map(fmt).join(" ") + "]";
    return typeof v === "number" && !Number.isInteger(v) ? String(Number(v.toPrecision(10))) : String(v);
  }

  function buildTrace() {
    const env = {};
    const out = [];
    const steps = [];
    const inputs = (document.getElementById("input").value || "").split(/[\s,;]+/).filter(Boolean);
    let ip = 0;
    const snap = (no, msg) => steps.push({ line: no, vars: { ...env }, out: out.join("\n"), msg });
    const next = () => inputs[ip++] !== undefined ? inputs[ip - 1] : "";

    const OPEN = /^(jika|if|selama|while|untuk|for|switch|pilih|repeat|ulangi)\b/i;
    const END = /^(endif|akhir\s*jika|end\s*if|endwhile|akhir\s*selama|endfor|akhir\s*untuk|endswitch|end\s*switch|akhir\s*(?:switch|pilih)|until|sampai)\b/i;

    function findEnd(from, to) {
      let d = 0;
      for (let i = from; i < to; i++) {
        const s = clean(lines[i]);
        if (!s) continue;
        if (OPEN.test(s)) d++;
        else if (END.test(s)) { if (d === 0) return i; d--; }
      }
      return to;
    }

    function exec(from, to, depth) {
      if (depth > 200) return;
      for (let i = from; i < to; i++) {
        const s = clean(lines[i]);
        const no = i + 1;
        if (!s) continue;
        let m;

        if (/^(algoritma|mulai|begin)\b/i.test(s)) { snap(no, "Mulai algoritma"); continue; }
        if (/^(kamus|deklarasi|declare|var)\s*$/i.test(s)) continue;
        if (/^program\b/i.test(s)) { snap(no, s); continue; }
        if (/^(endprogram|selesai|end|stop)\b/i.test(s)) { snap(no, "Selesai"); continue; }
        if (END.test(s)) { snap(no, s); continue; }

        if ((m = s.match(/^(.+?)\s*:\s*(?:array\s*\[.+\]\s*of\s*)?(integer|string|real|char|boolean|logika)\s*$/i))) {
          m[1].split(",").forEach((n) => { env[n.trim()] = /string|char/i.test(m[2]) ? "" : 0; });
          snap(no, "Deklarasi " + m[1]); continue;
        }
        if ((m = s.match(/^(?:input|baca|read)\b\s*(.+)$/i))) {
          unwrap(m[1]).split(",").forEach((n) => {
            const v = next(); env[n.trim()] = isNaN(v) ? v : Number(v);
          });
          snap(no, "Input " + m[1] + " → " + unwrap(m[1]).split(",").map((n) => fmt(env[n.trim()])).join(", ")); continue;
        }
        if ((m = s.match(/^(?:output|cetak|tampilkan|print|display|tulis)\b\s*(.+)$/i))) {
          const args = unwrap(m[1]).split(",").map((a) => {
            const v = evalExpr(a, env);
            return typeof v === "string" ? v.replace(/^"|"$/g, "").replace(/^'|'$/g, "") : fmt(v);
          });
          out.push(args.join(" ")); snap(no, "Output: " + args.join(" ")); continue;
        }
        if ((m = s.match(/^([A-Za-z_]\w*)\s*(?:<-|←|:=|=)\s*(.+)$/))) {
          const v = evalExpr(m[2], env);
          env[m[1]] = typeof v === "string" ? v.replace(/^"|"$/g, "").replace(/^'|'$/g, "") : v;
          snap(no, m[1] + " = " + fmt(env[m[1]])); continue;
        }
        if ((m = s.match(/^(?:if|jika)\b\s*(.+?)\s+(?:then|maka)?\s*$/i))) {
          const ok = !!evalExpr(m[1], env);
          snap(no, "Jika " + m[1] + " → " + (ok ? "benar" : "salah"));
          const end = findEnd(i + 1, to);
          let k;
          for (k = i + 1; k < end; k++) if (/^(else|lainnya|selain\s*itu)\b/i.test(clean(lines[k]))) break;
          if (ok) exec(i + 1, k, depth + 1);
          else if (k < end) exec(k + 1, end, depth + 1);
          i = end; continue;
        }
        if (/^(else|lainnya|selain\s*itu)\b/i.test(s)) { i = findEnd(i + 1, to); continue; }
        if ((m = s.match(/^(?:while|selama)\b\s*(.+?)\s+(?:do|lakukan)?\s*$/i))) {
          const end = findEnd(i + 1, to);
          let guard = 0;
          while (evalExpr(m[1], env) && guard++ < 1000) {
            snap(no, "Selama " + m[1] + " → benar");
            exec(i + 1, end, depth + 1);
          }
          snap(no, "Selama " + m[1] + " → selesai");
          i = end; continue;
        }
        if ((m = s.match(/^(?:for|untuk)\b\s+(\w+)\s*(?:<-|←|:=|=)\s*(.+?)\s+(?:to|sampai)\s+(.+?)\s*(?:do|lakukan)?\s*$/i))) {
          const end = findEnd(i + 1, to);
          const from = Number(evalExpr(m[2], env)), limit = Number(evalExpr(m[3], env));
          env[m[1]] = from; snap(no, m[1] + " = " + from);
          for (let v = from; v <= limit; v++) {
            env[m[1]] = v; snap(no, m[1] + " = " + v + " (iterasi)");
            exec(i + 1, end, depth + 1);
          }
          i = end; continue;
        }
        if ((m = s.match(/^(?:switch|pilih)\b\s*(?:\(\s*(.+?)\s*\)|(.+))$/i))) {
          const end = findEnd(i + 1, to);
          const key = evalExpr(m[1] || m[2], env);
          snap(no, "Switch " + String(key));
          let active = false, matched = false;
          for (let k = i + 1; k < end; k++) {
            const t = clean(lines[k]), kn = k + 1;
            let cm;
            if ((cm = t.match(/^(?:case|kasus)\s+(.+?)\s*:?\s*$/i))) {
              active = !matched && String(evalExpr(cm[1], env)) === String(key);
              if (active) matched = true;
              snap(kn, "Case " + cm[1] + (active ? " → cocok" : "")); continue;
            }
            if (/^(default|otherwise|lainnya)\s*:?\s*$/i.test(t)) {
              active = !matched; if (active) matched = true;
              snap(kn, "Default" + (active ? " → dipilih" : "")); continue;
            }
            if (active) exec(k, k + 1, depth + 1);
          }
          i = end; continue;
        }
        if (/^(repeat|ulangi)\s*$/i.test(s)) {
          const end = findEnd(i + 1, to);
          let guard = 0;
          do {
            snap(no, "Ulangi");
            exec(i + 1, end, depth + 1);
          } while (!evalExpr(clean(lines[end]).replace(/^(until|sampai)\s+/i, ""), env) && guard++ < 1000);
          snap(end + 1, "Selesai mengulang"); i = end; continue;
        }
        snap(no, s);
      }
    }

    exec(0, lines.length, 0);
    return steps;
  }

  let steps = [], cursor = 0, timer = null;

  function render() {
    const s = steps[cursor] || { line: 1, vars: {}, out: "", msg: "-" };
    Array.from(codeEl.children).forEach((el) => { el.className = Number(el.dataset.line) === s.line ? "active" : ""; });
    const varsEl = document.getElementById("vars");
    varsEl.innerHTML = "";
    Object.keys(s.vars).forEach((k) => {
      const d = document.createElement("div"); d.className = "chip";
      d.textContent = k + " = " + fmt(s.vars[k]); varsEl.appendChild(d);
    });
    document.getElementById("output").textContent = s.out || "-";
    document.getElementById("detail").textContent = s.msg || "-";
    document.getElementById("info").textContent = "Langkah " + (cursor + 1) + " / " + steps.length;
  }

  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
    document.getElementById("play").textContent = "▶ Putar";
    document.getElementById("play").classList.remove("on");
  }
  function run() {
    try { steps = buildTrace(); } catch (e) { steps = [{ line: 1, vars: {}, out: "", msg: "Error: " + e.message }]; }
    cursor = 0; render();
  }
  document.getElementById("run").onclick = () => { stop(); run(); };
  document.getElementById("play").onclick = () => {
    if (timer) { stop(); return; }
    if (cursor >= steps.length - 1) cursor = 0;
    document.getElementById("play").textContent = "⏸ Jeda";
    document.getElementById("play").classList.add("on");
    timer = setInterval(() => { if (cursor >= steps.length - 1) { stop(); return; } cursor++; render(); }, 600);
  };
  document.getElementById("prev").onclick = () => { stop(); cursor = Math.max(0, cursor - 1); render(); };
  document.getElementById("next").onclick = () => { stop(); cursor = Math.min(steps.length - 1, cursor + 1); render(); };
  document.getElementById("back").onclick = () => { location.href = "index.html"; };
  run();
})();
