

const PRESETS = [
  { name: "New", code: "program contoh\nkamus\n    x : integer\nalgoritma\n    input(x)\n    output(x)\nendprogram", cases: [["7","7"]] },
];

const PSEUDO_EXAMPLES = [
  { name: "Hitung lembar uang", code:
`program HitungLembarUang
kamus
    tagihan, jumlah_lembar, sisa : integer
algoritma
    input(tagihan)

    jumlah_lembar = tagihan div 20000
    sisa = tagihan mod 20000

    if (sisa > 0) then
        jumlah_lembar = jumlah_lembar + 1
    endif

    output(jumlah_lembar, "lembar")
endprogram`,
    cases: [["10000","1 lembar"],["20000","1 lembar"],["45000","3 lembar"],["100000","5 lembar"]] },
  { name: "Switch hari", code:
`program PilihHari
kamus
    hari : integer
algoritma
    input(hari)

    switch (hari)
        case 1:
            output("Senin")
        case 2:
            output("Selasa")
        case 3:
            output("Rabu")
        otherwise:
            output("Lainnya")
    endswitch
endprogram`,
    cases: [["1","Senin"],["2","Selasa"],["3","Rabu"],["7","Lainnya"]] },
  { name: "Jumlah ganjil dengan repeat-until", code:
`program JumlahGanjil
kamus
    n, i, total : integer
algoritma
    input(n)
    i = 1
    total = 0
    repeat
        if (i mod 2 = 1) then
            total = total + i
        endif
        i = i + 1
    until (i > n)
    output(total)
endprogram`,
    cases: [["6","9"],["7","16"],["1","1"]] },
  { name: "Cek panjang nama", code:
`program CekNama
kamus
    nama : string
algoritma
    input(nama)
    if (panjang(nama) > 5) then
        output("panjang")
    else
        output("pendek")
    endif
    output(substr(nama, 0, 3))
endprogram`,
    cases: [["Budianto","panjang\nBud"],["Ali","pendek\nAli"]] },
  { name: "Faktorial iteratif", code:
`program FaktorialIteratif
kamus
    n, i, hasil : integer
algoritma
    input(n)
    hasil = 1
    for i = 1 to n do
        hasil = hasil * i
    endfor
    output(hasil)
endprogram`,
    cases: [["5","120"],["0","1"],["3","6"]] },
  { name: "Genap atau ganjil", code:
`program CekGenapGanjil
kamus
    x : integer
algoritma
    input(x)
    if (x mod 2 = 0) then
        output("genap")
    else
        output("ganjil")
    endif
endprogram`,
    cases: [["4","genap"],["5","ganjil"]] },
  { name: "Rata-rata nilai", code:
`program RataRataNilai
kamus
    n, i, nilai, jumlah : integer
algoritma
    input(n)
    jumlah = 0
    for i = 1 to n do
        input(nilai)
        jumlah = jumlah + nilai
    endfor
    output(jumlah / n)
endprogram`,
    cases: [["3 70 80 90","80"],["2 50 75","62.5"]] },
  { name: "Grade nilai", code:
`program GradeNilai
kamus
    nilai : integer
algoritma
    input(nilai)
    if (nilai >= 90) then
        output("A")
    else if (nilai >= 75) then
        output("B")
    else if (nilai >= 60) then
        output("C")
    else
        output("D")
    endif
endprogram`,
    cases: [["95","A"],["80","B"],["60","C"],["50","D"]] },
  { name: "Switch rentang nilai (AND)", code:
`PROGRAM PredikatNilai
KAMUS
    nilai : integer
    predikat : string

ALGORITMA
    INPUT nilai

    SWITCH (nilai)
        CASE nilai >= 85 AND nilai <= 100:
            predikat = "A"
        CASE nilai >= 75 AND nilai < 85:
            predikat = "B"
        CASE nilai >= 65 AND nilai < 75:
            predikat = "C"
        CASE nilai >= 50 AND nilai < 65:
            predikat = "D"
        CASE nilai >= 0 AND nilai < 50:
            predikat = "E"
        DEFAULT:
            predikat = "Nilai tidak valid"
    ENDSWITCH

    OUTPUT predikat
ENDPROGRAM`,
    cases: [["100","A"],["85","A"],["84","B"],["75","B"],["74","C"],["65","C"],["64","D"],["50","D"],["49","E"],["0","E"],["-1","Nilai tidak valid"],["101","Nilai tidak valid"]] },
  { name: "Gabung nama", code:
`program GabungNama
kamus
    depan, belakang, nama : string
algoritma
    input(depan, belakang)
    nama = konkatenasi(depan, " ", belakang)
    output(nama)
    output(panjang(nama))
endprogram`,
    cases: [["Budi Santoso","Budi Santoso\n12"],["Ani Rahmawati","Ani Rahmawati\n13"]] },
  { name: "Hitung mundur", code:
`program HitungMundur
kamus
    n : integer
algoritma
    input(n)
    while (n > 0) do
        output(n)
        n = n - 1
    endwhile
endprogram`,
    cases: [["3","3\n2\n1"],["1","1"]] },
  { name: "Cek bilangan prima", code:
`program CekPrima
kamus
    n, i, prima : integer
algoritma
    input(n)
    prima = 1
    if (n < 2) then
        prima = 0
    else
        for i = 2 to n - 1 do
            if (n mod i = 0) then
                prima = 0
            endif
        endfor
    endif
    if (prima = 1) then
        output("prima")
    else
        output("bukan prima")
    endif
endprogram`,
    cases: [["7","prima"],["1","bukan prima"],["9","bukan prima"]] },
  { name: "Faktorial dengan fungsi", code:
`program FaktorialFungsi
kamus
    fungsi faktorial(n : integer) -> integer
        if (n <= 1) then
            return 1
        endif
        return n * faktorial(n - 1)
    endfungsi
algoritma
    input(n)
    output(faktorial(n))
endprogram`,
    cases: [["5","120"],["0","1"],["3","6"]] },
  { name: "Nilai maksimum array", code:
`program NilaiMaksimum
kamus
    A : array[1..5] of integer
    i, maks : integer
algoritma
    input(A[1], A[2], A[3], A[4], A[5])
    maks = A[1]
    for i = 2 to 5 do
        if (A[i] > maks) then
            maks = A[i]
        endif
    endfor
    output(maks)
endprogram`,
    cases: [["3 9 2 7 5","9"],["-5 -2 -9 -1 -3","-1"]] },
  { name: "Rata-rata array indeks 0", code:
`program RataRataArray
kamus
    A : array[0..2] of integer
    i, jumlah : integer
algoritma
    jumlah = 0
    for i = 0 to 2 do
        input(A[i])
        jumlah = jumlah + A[i]
    endfor
    output(jumlah / panjang(A))
endprogram`,
    cases: [["70 80 90","80"],["50 60 70","60"]] },
];

// ---------- Penerjemah pseudocode -> JavaScript ----------
const KW_END = /^(selesai|end|stop|endprogram|end\s*program|akhir\s*program)$/i;
const RE_END_SWITCH = /^(endswitch|end\s*switch|akhir\s*(?:switch|pilih)|selesai\s*(?:switch|pilih))$/i;
function isCaseCondition(s) {
  s = String(s);
  return /[<>]=?|!=|<>|≥|≤|≠|\b(?:and|dan|or|atau|not|tidak)\b|&&|\|\|/.test(s)
    || /(?:^|[^<>=!])=(?!=)/.test(s);
}
function hasConditionalCase(lines, from) {
  let depth = 0;
  for (let j = from; j < lines.length; j++) {
    const t = lines[j].text.replace(/\/\/.*$/, "").trim();
    if (/^(?:switch|pilih)\b/i.test(t)) { depth++; continue; }
    if (RE_END_SWITCH.test(t)) {
      if (!depth) break;
      depth--;
      continue;
    }
    if (!depth) {
      const m = t.match(/^(?:case|kasus)\s+(.+?)\s*:?\s*$/i);
      if (m && isCaseCondition(m[1])) return true;
    }
  }
  return false;
}
function splitTop(s) { // pisah berdasarkan koma di level paling luar
  const out = []; let d = 0, q = "", cur = "";
  for (const ch of s) {
    if (q) { if (ch === q) q = ""; cur += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === "(") d++; if (ch === ")") d--;
    if (ch === "," && d === 0) { out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function unwrap(s) { // buang kurung terluar: input(a, b) -> a, b
  s = s.trim();
  if (s[0] !== "(" || s[s.length - 1] !== ")") return s;
  let d = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") d++; if (s[i] === ")") d--;
    if (d === 0 && i < s.length - 1) return s;
  }
  return s.slice(1, -1);
}
function arrayInit(t) {
  const k = String(t || "").toLowerCase();
  if (/^(string|char|karakter)$/.test(k)) return '""';
  if (/^(bool|boolean|logika)$/.test(k)) return "false";
  return "0";
}
function arrayInfo(t) {
  const m = String(t).trim().match(/^array\s*\[(.+?)\.\.(.+?)\]\s*of\s*([A-Za-z]+)$/i);
  if (!m) return null;
  return { lo: m[1].trim(), hi: m[2].trim(), init: arrayInit(m[3]) };
}
function arrayEnsure(name, ctx) {
  const a = ctx.arrays.get(name);
  return "__ensureArr(" + name + ", " + a.lo + ", " + a.hi + ", " + a.init + ")";
}
function rewriteArrayExpr(e, ctx) {
  if (!ctx || !ctx.arrays.size) return e;
  let out = "";
  for (let i = 0; i < e.length;) {
    let matched = false;
    if (i === 0 || !/\w/.test(e[i - 1])) {
      for (const name of ctx.arrays.keys()) {
        if (e.slice(i, i + name.length) !== name) continue;
        if (!/^\s*\[/.test(e.slice(i + name.length))) continue;
        let j = i + name.length;
        while (j < e.length && /\s/.test(e[j])) j++;
        j++;
        let d = 1;
        for (; j < e.length && d; j++) {
          if (e[j] === "[") d++;
          else if (e[j] === "]") d--;
        }
        if (d) continue;
        const idx = e.slice(i + name.length + 1, j - 1);
        out += "__getarr(" + arrayEnsure(name, ctx) + ", " + rewriteArrayExpr(idx, ctx) + ")";
        i = j;
        matched = true;
        break;
      }
    }
    if (!matched) out += e[i++];
  }
  return out;
}
function expr(e, ctx) {
  const strs = [];
  e = e.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, (x) => { strs.push(x); return "\u0002" + (strs.length - 1) + "\u0003"; });
  if (ctx && ctx.arrays.size) {
    e = rewriteArrayExpr(e, ctx);
    for (const name of ctx.arrays.keys()) {
      e = e.replace(new RegExp("\\b(?:panjang|length)\\s*\\(\\s*" + name + "\\s*\\)", "gi"), "__len(" + arrayEnsure(name, ctx) + ")");
    }
  }
  const op = "(\\([^()]*\\)|[\\w.]+)";
  e = e.replace(/×/g, "*").replace(/÷/g, "/")
    .replace(new RegExp(op + "\\s+div\\s+" + op, "gi"), "Math.trunc($1/$2)")
    .replace(/\bmod\b/gi, "%").replace(/\bbenar\b/gi, "true").replace(/\bsalah\b/gi, "false")
    .replace(/\b(?:panjang|length)\s*\(/gi, "__len(")
    .replace(/\bsubstr\s*\(/gi, "__sub(")
    .replace(/\bkonkatenasi\s*\(/gi, "__cat(");
  return e.replace(/\u0002(\d+)\u0003/g, (_, n) => strs[+n]);
}
function cond(c, ctx) {
  return expr(c, ctx).replace(/≥/g, ">=").replace(/≤/g, "<=").replace(/≠|<>/g, "!=")
    .replace(/\b(dan|and)\b/gi, "&&").replace(/\b(atau|or)\b/gi, "||").replace(/\b(tidak|not)\b/gi, "!")
    .replace(/([^<>!=])=(?!=)/g, "$1==");
}
function parsePseudoParams(s) {
  const out = [];
  splitTop(s).forEach((part) => {
    if (!part) return;
    const t = part.match(/^(.+?)\s*:\s*(.+)$/);
    if (!t) { part.split(",").map((x) => x.trim()).filter(Boolean).forEach((n) => out.push({ name: n, type: "" })); return; }
    const type = t[2].trim();
    t[1].split(",").map((x) => x.trim()).filter(Boolean).forEach((n) => out.push({ name: n, type }));
  });
  return out;
}
function pseudoFunctionBlocks(code) {
  const lines = code.split("\n").map((text, i) => ({ text, no: i + 1 }));
  const main = [], funcs = [], names = new Set();
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i], s = line.text.replace(/\/\/.*$/, "").trim();
    let m = s.match(/^(?:fungsi|function)\s+([A-Za-z_]\w*)\s*\((.*)\)\s*(?:->|:)\s*(.+)$/i);
    let kind = "fungsi";
    if (!m) {
      m = s.match(/^(?:prosedur|procedure)\s+([A-Za-z_]\w*)\s*\((.*)\)\s*$/i);
      kind = "prosedur";
    }
    if (!m) { main.push(line); continue; }
    const name = m[1], params = parsePseudoParams(m[2] || ""), type = kind === "fungsi" ? m[3].trim() : "";
    if (names.has(name)) throw new Error("Baris " + line.no + ": nama fungsi/prosedur sudah ada");
    names.add(name);
    const endRe = kind === "fungsi"
      ? /^(endfungsi|end\s*fungsi|akhir\s*fungsi|selesai\s*fungsi|endfunction|end\s*function)$/i
      : /^(endprosedur|end\s*prosedur|akhir\s*prosedur|selesai\s*prosedur|endprocedure|end\s*procedure)$/i;
    const body = [];
    let closed = false;
    i++;
    for (; i < lines.length; i++) {
      const s2 = lines[i].text.replace(/\/\/.*$/, "").trim();
      if (endRe.test(s2)) { closed = true; break; }
      body.push(lines[i]);
    }
    if (!closed) throw new Error("Baris " + line.no + ": end fungsi/prosedur tidak ditemukan");
    funcs.push({ name, params, type, kind, body, no: line.no });
  }
  return { main, funcs };
}
function compilePseudoBlock(lines, opts) {
  const globals = opts.globals || new Set();
  const vars = new Set(), arrays = new Map(opts.arrays || []);
  const ctx = { js: [], vars, arrays, globals, symbols: opts.symbols || new Map(), params: opts.params || new Set() };
  let inDecl = false, inSwitch = false, sawCase = false, switchKind = "", switchSubject = "", ifOpen = false;
  const bad = (m, line) => { throw new Error("Baris " + line.no + ": " + m + " -> " + line.text.trim()); };
  const addVar = (n) => { if (!globals.has(n)) vars.add(n); };
  const declare = (d, line) => {
    const a = d.match(/^(.+?)\s*:\s*array\s*\[(.+?)\.\.(.+?)\]\s*of\s*([A-Za-z]+)$/i);
    if (a) {
      a[1].split(",").map((x) => x.trim()).filter(Boolean).forEach((n) => {
        if (!/^[A-Za-z_]\w*$/.test(n)) bad("nama variabel tidak valid: " + n, line);
        vars.add(n);
        arrays.set(n, { lo: a[2].trim(), hi: a[3].trim(), init: arrayInit(a[4]) });
        ctx.js.push(n + " = __make(" + a[2].trim() + ", " + a[3].trim() + ", " + arrayInit(a[4]) + ");");
      });
      return;
    }
    const m = d.match(/^(?:(?:constant|const|konstanta)\s+)?(.+?)\s*:\s*[A-Za-z]+(?:\s*(?:=|<-)\s*(.+))?$/i);
    if (!m) bad("Deklarasi tidak dikenali: " + d, line);
    m[1].split(",").map((x) => x.trim()).filter(Boolean).forEach((n) => {
      if (!/^[A-Za-z_]\w*$/.test(n)) bad("nama variabel tidak valid: " + n, line);
      vars.add(n);
    });
    if (m[2]) ctx.js.push(m[1].trim() + " = " + expr(m[2], ctx) + ";");
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i], raw = line.text, s = raw.replace(/\/\/.*$/, "").trim();
    if (!s) continue;
    let m;
    if (/^(algoritma|mulai|begin)\b/i.test(s)) { inDecl = false; continue; }
    if (/^(kamus|deklarasi|declare|var)\s*$/i.test(s)) { inDecl = true; continue; }
    if (/^program\b/i.test(s) || KW_END.test(s)) continue;
    if (/^(kamus|deklarasi|declare|var)\b/i.test(s) && s.includes(":")) { declare(s.replace(/^\w+\s+/, ""), line); continue; }
    if (inDecl) { declare(s, line); continue; }
    if ((m = s.match(/^(?:return|kembalikan)\b\s*(.*)$/i))) { ctx.js.push("return" + (m[1] ? " " + expr(m[1], ctx) : "") + ";"); continue; }
    if (/^(akhir\s*jika|selesai\s*jika|end\s*if|endif)$/i.test(s) || /^(akhir\s*selama|end\s*while|endwhile|akhir\s*untuk|end\s*for|endfor)$/i.test(s)) { ctx.js.push("}"); continue; }
    if (/^(?:repeat|ulangi)\s*$/i.test(s)) { ctx.js.push("do { if (++__g > 100000) throw new Error('Perulangan tidak berhenti');"); continue; }
    if ((m = s.match(/^(?:until|sampai)\s+(.+)$/i))) { ctx.js.push("} while (!(" + cond(unwrap(m[1]), ctx) + "));"); continue; }
    if (RE_END_SWITCH.test(s)) {
      if (!inSwitch) bad("endswitch tanpa switch", line);
      if (switchKind === "if") {
        if (ifOpen) ctx.js.push("}");
      } else {
        if (sawCase) ctx.js.push("break;");
        ctx.js.push("}");
      }
      inSwitch = false; sawCase = false; switchKind = ""; switchSubject = ""; ifOpen = false; continue;
    }
    if ((m = s.match(/^(?:switch|pilih)\b\s*(?:\(\s*(.+?)\s*\)|(.+))$/i))) {
      switchSubject = expr(unwrap(m[1] || m[2]), ctx);
      switchKind = hasConditionalCase(lines, i + 1) ? "if" : "switch";
      if (switchKind === "switch") ctx.js.push("switch (" + switchSubject + ") {");
      inSwitch = true; sawCase = false; ifOpen = false; continue;
    }
    if (inSwitch && (m = s.match(/^(?:case|kasus)\s+(.+?)\s*:?\s*$/i))) {
      if (sawCase) ctx.js.push(switchKind === "if" ? "}" : "break;");
      sawCase = true;
      if (switchKind === "if") {
        const label = m[1].trim();
        const test = isCaseCondition(label) ? cond(label, ctx) : cond("(" + switchSubject + ") = " + label, ctx);
        ctx.js.push((ifOpen ? "else if (" : "if (") + test + ") {");
        ifOpen = true;
      } else {
        ctx.js.push("case " + expr(m[1], ctx) + ":");
      }
      continue;
    }
    if (inSwitch && /^(?:default|otherwise|lainnya)\s*:?\s*$/i.test(s)) {
      if (sawCase) ctx.js.push(switchKind === "if" ? "}" : "break;");
      sawCase = true;
      if (switchKind === "if") {
        ctx.js.push(ifOpen ? "else {" : "if (true) {");
        ifOpen = true;
      } else {
        ctx.js.push("default:");
      }
      continue;
    }
    if (/^(?:break|henti|keluar)$/i.test(s)) { ctx.js.push(inSwitch && switchKind === "if" ? ";" : "break;"); continue; }
    if (/^(jika\s*tidak|lainnya|selain\s*itu|else)$/i.test(s)) { ctx.js.push("} else {"); continue; }
    if ((m = s.match(/^(?:else\s*if|jika\s*tidak\s*jika|lainnya\s*jika)\s+(.+?)\s+(?:then|maka)$/i))) { ctx.js.push("} else if (" + cond(m[1], ctx) + ") {"); continue; }
    if ((m = s.match(/^(?:if|jika)\s+(.+?)\s+(?:then|maka)$/i))) { ctx.js.push("if (" + cond(m[1], ctx) + ") {"); continue; }
    if ((m = s.match(/^(?:while|selama)\s+(.+?)\s+(?:do|lakukan)$/i))) { ctx.js.push("while (" + cond(m[1], ctx) + ") { if (++__g > 100000) throw new Error('Perulangan tidak berhenti');"); continue; }
    if ((m = s.match(/^(?:for|untuk)\s+(\w+)\s*(?:<-|←|:=|=)\s*(.+?)\s+(?:to|sampai)\s+(.+?)\s+(?:do|lakukan)$/i))) {
      addVar(m[1]); ctx.js.push("for (" + m[1] + " = " + expr(m[2], ctx) + "; " + m[1] + " <= " + expr(m[3], ctx) + "; " + m[1] + "++) { if (++__g > 100000) throw new Error('Perulangan tidak berhenti');"); continue; }
    if ((m = s.match(/^(?:input|baca|read)\b\s*(.+)$/i))) {
      splitTop(unwrap(m[1])).forEach((n) => {
        const a = n.match(/^([A-Za-z_]\w*)\s*\[(.+)\]$/);
        if (a && arrays.has(a[1])) { ctx.js.push("__setarr(" + arrayEnsure(a[1], ctx) + ", " + expr(a[2], ctx) + ", __next());"); return; }
        if (!/^[A-Za-z_]\w*$/.test(n)) bad("nama variabel tidak valid", line);
        addVar(n); ctx.js.push(n + " = __next();");
      });
      continue;
    }
    if ((m = s.match(/^(?:output|cetak|tampilkan|print|display|tulis)\b\s*(.+)$/i))) {
      ctx.js.push("__out.push([" + splitTop(unwrap(m[1])).map((a) => "__fmt(" + expr(a, ctx) + ")").join(",") + "].join(' '));"); continue;
    }
    if ((m = s.match(/^([A-Za-z_]\w*)\s*\[(.+)\]\s*(?:<-|←|:=|=)\s*(.+)$/))) {
      if (!arrays.has(m[1])) bad("array tidak dikenali: " + m[1], line);
      ctx.js.push("__setarr(" + arrayEnsure(m[1], ctx) + ", " + expr(m[2], ctx) + ", " + expr(m[3], ctx) + ");"); continue;
    }
    if ((m = s.match(/^([A-Za-z_]\w*)\s*(?:<-|←|:=|=)\s*(.+)$/))) {
      addVar(m[1]); ctx.js.push(m[1] + " = " + expr(m[2], ctx) + ";"); continue;
    }
    const call = s.replace(/^(?:panggil|call)\s+/i, "");
    if ((m = call.match(/^([A-Za-z_]\w*)\s*\((.*)\)$/)) && ctx.symbols.has(m[1])) {
      ctx.js.push(m[1] + "(" + splitTop(unwrap(m[2])).map((a) => expr(a, ctx)).join(",") + ");"); continue;
    }
    bad("perintah tidak dikenali", line);
  }
  if (opts.capture && vars.size) {
    const all = [...new Set([...globals, ...vars])];
    ctx.js.push("__vars({" + all.map((n) => JSON.stringify(n) + ": (typeof " + n + " !== 'undefined' ? " + n + " : undefined)").join(", ") + "});");
  }
  const declared = [...vars].filter((n) => !ctx.params.has(n));
  return { code: (declared.length ? "let " + declared.join(",") + ";" : "") + ctx.js.join("\n"), vars: new Set([...globals, ...vars]), arrays };
}
function translate(code, opts) {
  const blocks = pseudoFunctionBlocks(code);
  const symbols = new Map();
  blocks.funcs.forEach((f) => {
    if (symbols.has(f.name)) throw new Error("Baris " + f.no + ": nama fungsi/prosedur sudah ada");
    symbols.set(f.name, f);
  });
  const main = compilePseudoBlock(blocks.main, { symbols, capture: !!(opts && opts.capture) });
  const funcs = blocks.funcs.map((f) => {
    const params = f.params.map((p) => p.name);
    const arrays = new Map(main.arrays);
    const prologue = [];
    f.params.forEach((p) => {
      if (!/^[A-Za-z_]\w*$/.test(p.name)) throw new Error("Baris " + f.no + ": nama parameter tidak valid: " + p.name);
      const info = arrayInfo(p.type);
      if (info) {
        arrays.set(p.name, info);
        prologue.push(p.name + " = " + p.name + " || __make(" + info.lo + ", " + info.hi + ", " + info.init + ");");
      }
    });
    const body = compilePseudoBlock(f.body, { symbols, globals: main.vars, arrays, params: new Set(params) });
    return "function " + f.name + "(" + params.join(",") + ") {\n" + prologue.join("\n") + (prologue.length ? "\n" : "") + body.code + "\n}";
  });
  return [...funcs, main.code].join("\n");
}
function run(code, inputText, onVars) {
  const body = translate(code, { capture: !!onVars });
  const captured = {};
  const toks = inputText.split(/[\s,;]+/).filter(Boolean).map((t) => (isNaN(t) ? t : Number(t)));
  let k = 0, __g = 0; const out = [];
  const next = () => { if (k >= toks.length) throw new Error("Masukan kurang: program meminta lebih banyak input"); return toks[k++]; };
  const fmt = (v) => Array.isArray(v) ? "[" + v.map(fmt).join(" ") + "]" : (typeof v === "number" && !Number.isInteger(v) ? String(Number(v.toPrecision(12))) : String(v));
  const grab = (v) => { Object.assign(captured, v || {}); };
  const mkarr = (lo, hi, init) => {
    const a = Number(lo), b = Number(hi);
    if (!Number.isFinite(a) || !Number.isFinite(b) || b < a) throw new Error("Batas array tidak valid");
    if (b - a > 100000) throw new Error("Ukuran array terlalu besar");
    const arr = [];
    for (let i = a; i <= b; i++) arr.push(init);
    arr.__lo = a; arr.__hi = b; arr.__init = init;
    return arr;
  };
  const ensureArr = (v, lo, hi, init) => Array.isArray(v) ? v : mkarr(lo, hi, init);
  const getarr = (a, i) => {
    if (!Array.isArray(a)) throw new Error("Array belum didefinisikan");
    const lo = a.__lo === undefined ? 0 : a.__lo, hi = a.__hi === undefined ? a.length - 1 : a.__hi, n = Number(i);
    if (!Number.isInteger(n) || n < lo || n > hi) throw new Error("Indeks array di luar batas: " + i);
    const v = a[n - lo];
    return v === undefined ? a.__init : v;
  };
  const setarr = (a, i, v) => {
    if (!Array.isArray(a)) throw new Error("Array belum didefinisikan");
    const lo = a.__lo === undefined ? 0 : a.__lo, hi = a.__hi === undefined ? a.length - 1 : a.__hi, n = Number(i);
    if (!Number.isInteger(n) || n < lo || n > hi) throw new Error("Indeks array di luar batas: " + i);
    a[n - lo] = v;
    return v;
  };
  const len = (v) => Array.isArray(v) ? (v.__hi === undefined ? v.length : Number(v.__hi) - Number(v.__lo) + 1) : String(v).length;
  const sub = (s, i, n) => String(s).slice(Number(i), Number(i) + Number(n));
  const cat = (...a) => a.map((x) => String(x)).join("");
  new Function("__next", "__out", "__fmt", "__g", "__vars", "__len", "__sub", "__cat", "__make", "__ensureArr", "__getarr", "__setarr", body)(next, out, fmt, 0, grab, len, sub, cat, mkarr, ensureArr, getarr, setarr);
  if (onVars) onVars(captured);
  return out.join("\n");
}
function fmtVar(v) {
  if (v === undefined || v === null) return "-";
  if (Array.isArray(v)) return "[" + v.map(fmtVar).join(" ") + "]";
  if (typeof v === "number" && !Number.isInteger(v)) return String(Number(v.toPrecision(12)));
  return String(v);
}
function same(a, b) {
  a = a.trim(); b = b.trim();
  if (a !== "" && b !== "" && !isNaN(a) && !isNaN(b)) return Math.abs(Number(a) - Number(b)) < 1e-6;
  return a === b;
}

// ---------- Penerjemah Go -> JavaScript ----------
const GTYPES = "int|int8|int16|int32|int64|uint|uint8|uint16|uint32|uint64|float32|float64|string|bool|byte|rune";
const GO_TYPE = "(?:\\s*\\[\\s*\\]\\s*|\\s*\\[\\s*\\d+\\s*\\])*(?:" + GTYPES + ")";
function splitGo(s) {
  const out = []; let d = 0, q = "", cur = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) { cur += ch; if (ch === "\\") { cur += s[++i] || ""; } else if (ch === q) q = ""; continue; }
    if (ch === '"' || ch === "'" || ch === "`") { q = ch; cur += ch; continue; }
    if (ch === "(" || ch === "[" || ch === "{") d++;
    if (ch === ")" || ch === "]" || ch === "}") d--;
    if (ch === "," && d === 0) { out.push(cur.trim()); cur = ""; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function goZero(t) {
  t = String(t || "").trim();
  if (/^\[\s*\]/.test(t)) return "[]";
  const a = t.match(/^\[\s*(\d+)\s*\]\s*(.+)$/);
  if (a) return "__make(" + a[1] + ", " + goZero(a[2]) + ")";
  if (/^string$/.test(t)) return '""';
  if (/^bool$/.test(t)) return "false";
  return "0";
}
function goTypeInfo(t) {
  t = String(t || "").trim();
  const s = t.match(/^\[\s*\]\s*(.+)$/);
  if (s) return { kind: "slice", elem: s[1], init: "[]" };
  const a = t.match(/^\[\s*(\d+)\s*\]\s*(.+)$/);
  if (a) return { kind: "array", len: a[1], elem: a[2], init: "__make(" + a[1] + ", " + goZero(a[2]) + ")" };
  return { kind: "scalar", type: t, init: goZero(t) };
}
function stripC(l) { // buang komentar // di luar string
  let q = "";
  for (let i = 0; i < l.length; i++) {
    const c = l[i];
    if (q) { if (c === "\\") i++; else if (c === q) q = ""; }
    else if (c === '"' || c === "'" || c === "`") q = c;
    else if (c === "/" && l[i + 1] === "/") return l.slice(0, i);
  }
  return l;
}
function gdiv(e, isF) { // pembagian integer Go: int / int -> dibulatkan ke nol
  let i;
  while ((i = e.indexOf("/")) >= 0) {
    let a = i - 1, d = 0;
    for (; a >= 0; a--) {
      const c = e[a];
      if (c === ")") d++;
      else if (c === "(") { if (d === 0) break; d--; }
      else if (d === 0 && /[+\-<>=!&|,]/.test(c)) break;
    }
    let j = i + 1; while (e[j] === " ") j++;
    let b = j; if (e[b] === "-" || e[b] === "+") b++;
    while (b < e.length && /[\w.]/.test(e[b])) b++;
    if (e[b] === "(") { let d2 = 0; for (; b < e.length; b++) { if (e[b] === "(") d2++; else if (e[b] === ")") { d2--; if (d2 === 0) { b++; break; } } } }
    const L = e.slice(a + 1, i).trim(), R = e.slice(j, b);
    const rep = (isF(L) || isF(R)) ? "(" + L + "\u0001" + R + ")" : "__idiv(" + L + "," + R + ")";
    e = e.slice(0, a + 1) + rep + e.slice(b);
  }
  return e.replace(/\u0001/g, "/");
}
function gexpr(e, fl) {
  const strs = [];
  e = e.replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, (x) => { strs.push(x); return "\u0002" + (strs.length - 1) + "\u0003"; });
  const isF = (t) => /\d\.|\.\d|float(32|64)\(|math\./.test(t) || (t.match(/[A-Za-z_]\w*/g) || []).some((n) => fl.has(n));
  e = e.replace(new RegExp("\\bmake\\s*\\(\\s*\\[\\s*\\]\\s*(" + GO_TYPE + ")\\s*,\\s*([^,)]+)(?:\\s*,\\s*[^)]+)?\\)", "g"), (_, t, n) => "__make(" + n + ", " + goZero(t) + ")");
  e = e.replace(new RegExp("(\\[\\s*\\]\\s*|\\[\\s*(\\d+)\\s*\\])\\s*(" + GO_TYPE + ")\\s*\\{([^{}]*)\\}", "g"), (_, kind, n, t, vals) => {
    const a = "[" + splitGo(vals).join(",") + "]";
    return n === undefined ? a : "__fill(" + n + ", " + goZero(t) + ", " + a + ")";
  })
    .replace(/\bappend\s*\(/g, "__append(");
  e = gdiv(e, isF)
    .replace(/\bfloat(?:32|64)\(/g, "(").replace(/\bint(?:8|16|32|64)?\(/g, "Math.trunc(")
    .replace(/\bmath\.(\w+)/g, (_, n) => n === "Pi" ? "Math.PI" : n === "E" ? "Math.E" : "Math." + n[0].toLowerCase() + n.slice(1))
    .replace(/\bfmt\.Sprintf\(/g, "__pf(").replace(/\bfmt\.Sprint\(/g, "__sp(")
    .replace(/\bstrings\.Split\(/g, "__split(").replace(/\bstrings\.Join\(/g, "__join(")
    .replace(/\bstrings\.ToUpper\(/g, "__up(").replace(/\bstrings\.ToLower\(/g, "__low(")
    .replace(/\bstrings\.TrimSpace\(/g, "__trim(").replace(/\bstrings\.Contains\(/g, "__contains(")
    .replace(/\bstrings\.HasPrefix\(/g, "__hasPrefix(").replace(/\bstrings\.HasSuffix\(/g, "__hasSuffix(")
    .replace(/\bstrings\.Index\(/g, "__index(")
    .replace(/\bstrconv\.Atoi\(/g, "__atoiE(").replace(/\bstrconv\.Itoa\(/g, "__itoa(")
    .replace(/\blen\(/g, "__len(").replace(/\bnil\b/g, "null")
  return e.replace(/\u0002(\d+)\u0003/g, (_, n) => strs[+n]);
}
function parseGoParams(s) {
  const out = [];
  let names = [];
  splitGo(s).forEach((part) => {
    if (!part) return;
    const only = part.match(/^([A-Za-z_]\w*)$/);
    if (only) { names.push(part); return; }
    const m = part.match(/^([A-Za-z_]\w*)\s+(.+)$/);
    if (!m) throw new Error("parameter tidak dikenali: " + part);
    names.push(m[1]);
    names.forEach((name) => out.push({ name, type: m[2].trim() }));
    names = [];
  });
  if (names.length) throw new Error("parameter tanpa tipe: " + names.join(", "));
  return out;
}
function parseGoFuncHeader(s) {
  const m = s.match(/^func\s+([A-Za-z_]\w*)\s*\((.*?)\)\s*(.*?)\s*\{$/);
  if (!m) throw new Error("deklarasi fungsi tidak dikenali");
  const params = parseGoParams(m[2]);
  let result = m[3].trim(), resultName = "", resultType = "";
  if (result) {
    const r = result.match(/^\(\s*([A-Za-z_]\w*)\s+(.+?)\s*\)$/);
    if (r) { resultName = r[1]; resultType = r[2].trim(); params.push({ name: resultName, type: resultType }); }
    else if (/^\(/.test(result)) throw new Error("multiple return belum didukung");
    else resultType = result;
  }
  return { name: m[1], params, resultName, resultType };
}
function splitGoFuncs(lines) {
  const pre = [], funcs = [];
  let i = 0;
  while (i < lines.length) {
    const s = stripC(lines[i].text).trim();
    if (!/^func\b/.test(s)) { pre.push(lines[i]); i++; continue; }
    const header = parseGoFuncHeader(s);
    header.no = lines[i].no;
    const body = [];
    let depth = 1, closed = false;
    i++;
    for (; i < lines.length; i++) {
      const s2 = stripC(lines[i].text).trim();
      if (!s2) continue;
      depth += (s2.match(/\{/g) || []).length - (s2.match(/\}/g) || []).length;
      if (depth === 0) { closed = true; i++; break; }
      body.push(lines[i]);
    }
    if (!closed) throw new Error("Baris " + header.no + ": kurung fungsi tidak seimbang");
    funcs.push({ ...header, body });
  }
  return { pre, funcs };
}
function compileGoLines(lines, ctx) {
  let depth = ctx.baseDepth || 0, inImp = false, inVar = "", switchDepth = 0, sawCase = false, fallThru = false;
  const js = ctx.js, vars = ctx.vars, fl = ctx.fl;
  const isF = (t) => /\d\.|\.\d|float(32|64)\(|math\./.test(t) || (t.match(/[A-Za-z_]\w*/g) || []).some((n) => fl.has(n));
  const gx = (e) => gexpr(e, fl);
  const bad = (m, line) => { throw new Error("Baris " + line.no + ": " + m + " -> " + line.text.trim()); };
  const ID = /^[A-Za-z_]\w*$/;
  function declGo(s, line) {
    s = s.replace(/^(var|const)\s+/, "");
    const m = s.match(new RegExp("^(.+?)(?:\\s+(" + GO_TYPE + "))?(?:\\s*=\\s*(.+))?$"));
    if (!m) bad("deklarasi tidak dikenali", line);
    const ns = splitGo(m[1]);
    const ti = m[2] ? goTypeInfo(m[2]) : null;
    ns.forEach((n) => {
      if (!ID.test(n)) bad("nama variabel tidak valid: " + n, line);
      vars.add(n);
      if (ti && /^float/.test(ti.type || ti.elem || "")) fl.add(n);
    });
    if (m[3]) {
      const rs = splitGo(m[3]);
      if (rs.length !== ns.length) bad("jumlah variabel dan nilai tidak sama", line);
      ns.forEach((n, k) => { if (!ti && isF(rs[k])) fl.add(n); js.push(n + " = " + gx(rs[k]) + ";"); });
    } else ns.forEach((n) => js.push(n + " = " + (ti ? ti.init : "0") + ";"));
  }
  function simple(s, line) {
    let m;
    if ((m = s.match(/^([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s*:=\s*(.+)$/))) {
      const ns = m[1].split(",").map((x) => x.trim()), rs = splitGo(m[2]);
      if (ns.length === 2 && rs.length === 1 && /^strconv\.Atoi\s*\(/.test(rs[0])) {
        ns.forEach((n) => vars.add(n));
        return "[" + ns.join(",") + "] = " + gx(rs[0]);
      }
      if (ns.length !== rs.length) bad("jumlah variabel dan nilai tidak sama", line);
      ns.forEach((n, k) => { vars.add(n); if (isF(rs[k])) fl.add(n); });
      return ns.length === 1 ? ns[0] + " = " + gx(rs[0]) : "[" + ns.join(",") + "] = [" + rs.map(gx).join(",") + "]";
    }
    if ((m = s.match(/^([A-Za-z_]\w*)\s*\[([^\]]+)\]\s*(\+\+|--)$/))) {
      vars.add(m[1]);
      const lhs = m[1] + "[" + gx(m[2]) + "]";
      return lhs + (m[3] === "++" ? "++" : "--");
    }
    if ((m = s.match(/^([A-Za-z_]\w*)\s*\[([^\]]+)\]\s*(\+|-|\*|\/|%)?=\s*(.+)$/))) {
      vars.add(m[1]);
      const lhs = m[1] + "[" + gx(m[2]) + "]";
      if (m[3]) return lhs + " = " + gx(lhs + " " + m[3] + " (" + m[4] + ")");
      return lhs + " = " + gx(m[4]);
    }
    if ((m = s.match(/^([A-Za-z_]\w*)\s*(\+|-|\*|\/|%)=\s*(.+)$/))) { vars.add(m[1]); return m[1] + " = " + gx(m[1] + " " + m[2] + " (" + m[3] + ")"); }
    if ((m = s.match(/^([A-Za-z_]\w*)(\+\+|--)$/))) { vars.add(m[1]); return s; }
    if ((m = s.match(/^([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s*=\s*(.+)$/))) {
      const ns = m[1].split(",").map((x) => x.trim()), rs = splitGo(m[2]);
      if (ns.length !== rs.length) bad("jumlah variabel dan nilai tidak sama", line);
      ns.forEach((n) => vars.add(n));
      return ns.length === 1 ? ns[0] + " = " + gx(rs[0]) : "[" + ns.join(",") + "] = [" + rs.map(gx).join(",") + "]";
    }
    const call = s.replace(/^go\s+/, "");
    if ((m = call.match(/^([A-Za-z_]\w*)\s*\((.*)\)$/)) && ctx.symbols.has(m[1])) {
      return m[1] + "(" + splitGo(m[2]).map(gx).join(",") + ")";
    }
    return null;
  }
  const G = " if (++__g > 100000) throw new Error('Perulangan tidak berhenti');";
  const closeCase = () => { if (sawCase && !fallThru) js.push("break;"); fallThru = false; };
  for (const line of lines) {
    const raw = line.text, s = stripC(raw).trim();
    if (!s) continue;
    try {
      let m, r, o = null;
      if (inImp) { if (s === ")") inImp = false; continue; }
      if (inVar) { if (s === ")") inVar = ""; else declGo(inVar + " " + s, line); continue; }
      if (/^package\b/.test(s)) continue;
      if (/^import\b/.test(s)) { if (/\($/.test(s)) inImp = true; continue; }
      if ((m = s.match(/^(var|const)\s*\($/))) { inVar = m[1]; continue; }
      if (/^(var|const)\b/.test(s)) { declGo(s, line); continue; }
      if (!ctx.isFunc) bad("di luar fungsi hanya boleh package, import, var, const", line);
      if (/^return\b/.test(s)) {
        const v = s.match(/^return\s+(.+)$/);
        const value = v ? gx(v[1]) : (ctx.resultName || "");
        js.push("return" + (value ? " " + value : "") + ";");
        continue;
      }
      if (s === "fallthrough") { if (!switchDepth) bad("fallthrough di luar switch", line); fallThru = true; continue; }
      if (s[0] === "}") {
        const closesSwitch = switchDepth > 0 && depth === switchDepth;
        depth--;
        if (depth < (ctx.baseDepth || 0)) bad("kurung kurawal tidak seimbang", line);
        if (closesSwitch) { closeCase(); switchDepth = 0; sawCase = false; }
      }
      if (s === "}" && depth < (ctx.baseDepth || 0)) continue;
      if (s === "}") o = "}";
      else if ((m = s.match(/^\}\s*else\s+if\s+(.+?)\s*\{$/))) o = "} else if (" + gx(m[1]) + ") {";
      else if (/^\}\s*else\s*\{$/.test(s)) o = "} else {";
      else if ((m = s.match(/^if\s+(.+?)\s*\{$/))) o = "if (" + gx(m[1]) + ") {";
      else if ((m = s.match(/^switch\s+(.+?)\s*\{$/))) { o = "switch (" + gx(m[1]) + ") {"; switchDepth = depth + 1; sawCase = false; fallThru = false; }
      else if ((m = s.match(/^case\s+(.+?):\s*$/))) {
        closeCase();
        sawCase = true;
        o = splitGo(m[1]).map(gx).map((lab) => "case " + lab + ":").join(" ");
      }
      else if (/^default\s*:\s*$/.test(s)) { closeCase(); sawCase = true; o = "default:"; }
      else if ((m = s.match(/^for\s+range\s+(.+?)\s*\{$/))) { vars.add("__ri"); o = "for (__ri = 0; __ri < (" + gx(m[1]) + ").length; __ri++) {" + G; }
      else if ((m = s.match(/^for\s+(.+?)\s*:=\s*range\s+(.+?)\s*\{$/))) {
        const names = splitGo(m[1]).map((x) => x.trim()), src = gx(m[2]);
        if (names.length === 1) {
          const i = names[0] === "_" ? "__ri" : names[0];
          vars.add(i);
          o = "for (" + i + " = 0; " + i + " < (" + src + ").length; " + i + "++) {" + G;
        } else if (names.length === 2) {
          const i = names[0] === "_" ? "__ri" : names[0], v = names[1] === "_" ? "" : names[1];
          vars.add(i); if (v) vars.add(v);
          o = "for (" + i + " = 0" + (v ? ", " + v + " = " + src + "[0]" : "") + "; " + i + " < (" + src + ").length; " + i + "++" + (v ? ", " + v + " = " + src + "[" + i + "]" : "") + ") {" + G;
        } else bad("bentuk range tidak valid", line);
      }
      else if ((m = s.match(/^for\s*(.*?)\s*\{$/))) {
        const body = m[1];
        if (body === "") o = "while (true) {" + G;
        else if (body.includes(";")) {
          const p = body.split(";").map((x) => x.trim());
          if (p.length !== 3) bad("bentuk for tidak valid", line);
          const ini = p[0] ? simple(p[0], line) : "", po = p[2] ? simple(p[2], line) : "";
          if (ini === null || po === null) bad("bentuk for tidak valid", line);
          o = "for (" + ini + "; " + (p[1] ? gx(p[1]) : "") + "; " + po + ") {" + G;
        } else o = "while (" + gx(body) + ") {" + G;
      }
      else if (s === "break" || s === "continue") o = s + ";";
      else if ((m = s.match(/^fmt\.(Println|Print)\((.*)\)$/))) {
        const a = splitGo(m[2]).map(gx);
        o = m[1] === "Println" ? "__w([" + a.map((x) => "__fmt(" + x + ")").join(",") + "].join(' ') + '\\n');" : "__w(__pr([" + a.join(",") + "]));";
      }
      else if ((m = s.match(/^fmt\.Printf\((.*)\)$/))) o = "__w(__pf(" + splitGo(m[1]).map(gx).join(",") + "));";
      else if ((m = s.match(/^fmt\.(Scan|Scanln|Scanf)\((.*)\)$/))) {
        const a = splitGo(m[2]); if (m[1] === "Scanf") a.shift();
        o = a.map((x) => {
          const n = x.replace(/^&/, "").trim(), im = n.match(/^([A-Za-z_]\w*)\s*\[([^\]]+)\]$/);
          if (im) { vars.add(im[1]); return im[1] + "[" + gx(im[2]) + "] = __next();"; }
          if (!ID.test(n)) bad("argumen Scan harus berbentuk &variabel", line);
          vars.add(n); return n + " = __next();";
        }).join(" ");
      }
      else { r = simple(s, line); if (r === null) bad("perintah tidak dikenali", line); o = (r[0] === "[" ? ";" : "") + r + ";"; }
      js.push(o);
      if (/\{$/.test(s)) depth++;
    } catch (e) {
      if (/^Baris \d+: /.test(e.message)) throw e;
      throw new Error("Baris " + line.no + ": " + e.message + " -> " + raw.trim());
    }
  }
  return ctx;
}
function translateGo(code, opts) {
  const lines = code.split("\n").map((text, i) => ({ text, no: i + 1 }));
  const parts = splitGoFuncs(lines);
  const pre = { js: [], vars: new Set(), fl: new Set(), symbols: new Map(), globals: new Set(), params: new Set(), isFunc: false, baseDepth: 0 };
  compileGoLines(parts.pre, pre);
  const globals = new Set(pre.vars), symbols = new Map();
  parts.funcs.forEach((f) => {
    if (symbols.has(f.name)) throw new Error("Baris " + f.no + ": nama fungsi sudah ada");
    symbols.set(f.name, f);
  });
  if (!symbols.has("main")) throw new Error("func main() tidak ditemukan");
  const funcs = parts.funcs.map((f) => {
    const params = new Set(f.params.map((p) => p.name));
    const fl = new Set(pre.fl);
    f.params.forEach((p) => {
      const ti = goTypeInfo(p.type);
      if (/^float/.test(ti.type || ti.elem || "")) fl.add(p.name);
    });
    const ctx = { js: [], vars: new Set(), fl, symbols, globals, params, resultName: f.resultName, isFunc: true, baseDepth: 1 };
    if (f.resultName) {
      const ti = goTypeInfo(f.resultType);
      if (/^float/.test(ti.type || ti.elem || "")) fl.add(f.resultName);
      ctx.js.push(f.resultName + " = " + goZero(f.resultType) + ";");
    }
    compileGoLines(f.body, ctx);
    if (f.name === "main" && opts && opts.capture) {
      const all = [...new Set([...globals, ...ctx.vars])];
      ctx.js.push("__vars({" + all.map((n) => JSON.stringify(n) + ": (typeof " + n + " !== 'undefined' ? " + n + " : undefined)").join(", ") + "});");
    }
    const declared = [...ctx.vars].filter((n) => !params.has(n) && !globals.has(n));
    const head = declared.length ? "let " + declared.join(",") + ";\n" : "";
    return "function " + f.name + "(" + f.params.map((p) => p.name).join(",") + ") {\n" + head + ctx.js.join("\n") + "\n}";
  });
  const preCode = (pre.vars.size ? "let " + [...pre.vars].join(",") + ";" : "") + (pre.js.length ? "\n" + pre.js.join("\n") : "");
  return [preCode, ...funcs, "main();"].filter(Boolean).join("\n");
}
function runGo(code, inputText, onVars) {
  const body = translateGo(code, { capture: !!onVars });
  const captured = {};
  const toks = inputText.split(/[\s,;]+/).filter(Boolean).map((t) => (isNaN(t) ? t : Number(t)));
  let k = 0, __g = 0, buf = "";
  const next = () => { if (k >= toks.length) throw new Error("Masukan kurang: program meminta lebih banyak input"); return toks[k++]; };
  const fmt = (v) => Array.isArray(v) ? "[" + v.map(fmt).join(" ") + "]" : (typeof v === "number" && !Number.isInteger(v) ? String(Number(v.toPrecision(12))) : String(v));
  const w = (t) => { buf += t; };
  const pr = (a) => a.map((v, x) => (x > 0 && typeof v !== "string" && typeof a[x - 1] !== "string" ? " " : "") + fmt(v)).join("");
  const idiv = (a, b) => { if (b === 0) throw new Error("panic: integer divide by zero"); return Math.trunc(a / b); };
  const pf = (f, ...a) => { let x = 0; return String(f).replace(/%(-?)(\d*)(?:\.(\d+))?([dfsvtqx%])/g, (_, l, wd, pc, c) => {
    if (c === "%") return "%";
    const v = a[x++]; let t;
    if (c === "d") t = String(Math.trunc(Number(v)));
    else if (c === "f") t = Number(v).toFixed(pc === undefined ? 6 : +pc);
    else if (c === "q") t = JSON.stringify(String(v));
    else if (c === "x") t = Math.trunc(Number(v)).toString(16);
    else t = fmt(v);
    wd = +wd || 0; return l ? t.padEnd(wd) : t.padStart(wd);
  }); };
  const sp = (...a) => pr(a);
  const split = (s, sep) => String(s).split(String(sep));
  const join = (a, sep) => a.map((x) => String(x)).join(String(sep));
  const up = (s) => String(s).toUpperCase();
  const low = (s) => String(s).toLowerCase();
  const trim = (s) => String(s).trim();
  const contains = (s, sub) => String(s).includes(String(sub));
  const hasPrefix = (s, p) => String(s).startsWith(String(p));
  const hasSuffix = (s, p) => String(s).endsWith(String(p));
  const index = (s, sub) => String(s).indexOf(String(sub));
  const len = (v) => Array.isArray(v) ? v.length : String(v).length;
  const atoi = (s) => { const n = parseInt(String(s), 10); return Number.isNaN(n) ? 0 : n; };
  const atoiE = (s) => { const n = parseInt(String(s), 10); return Number.isNaN(n) ? [0, new Error("strconv.Atoi: parsing " + JSON.stringify(String(s)) + ": invalid syntax")] : [n, null]; };
  const itoa = (n) => String(Math.trunc(Number(n)));
  const make = (n, init) => {
    const size = Math.trunc(Number(n));
    if (!Number.isFinite(size) || size < 0 || size > 100000) throw new Error("ukuran array tidak valid");
    return Array.from({ length: size }, () => init);
  };
  const fill = (n, init, values) => {
    const a = make(n, init);
    values.forEach((v, i) => { if (i < a.length) a[i] = v; });
    return a;
  };
  const append = (a, ...xs) => { xs.forEach((x) => a.push(x)); return a; };
  new Function("__next", "__w", "__fmt", "__pr", "__pf", "__idiv", "__g", "__vars",
    "__sp", "__split", "__join", "__up", "__low", "__trim", "__contains", "__hasPrefix", "__hasSuffix", "__index", "__len", "__atoi", "__atoiE", "__itoa", "__make", "__fill", "__append",
    body)(next, w, fmt, pr, pf, idiv, 0, (v) => Object.assign(captured, v || {}),
    sp, split, join, up, low, trim, contains, hasPrefix, hasSuffix, index, len, atoi, atoiE, itoa, make, fill, append);
  if (onVars) onVars(captured);
  return buf.replace(/\s+$/, "");
}

const GO_PRESETS = [
  { name: "New Go", code: "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar x int\n\tfmt.Scan(&x)\n\tfmt.Println(x)\n}", cases: [["7","7"]] },
];

const GO_EXAMPLES = [
  { name: "Jumlah lembar 20000", code:
`package main

import "fmt"

func main() {
\tvar tagihan, jumlahLembar, sisa int

\tfmt.Scan(&tagihan)

\tjumlahLembar = tagihan / 20000
\tsisa = tagihan % 20000

\tif sisa > 0 {
\t\tjumlahLembar = jumlahLembar + 1
\t}

\tfmt.Println(jumlahLembar, "lembar")
}`,
    cases: [["10000","1 lembar"],["20000","1 lembar"],["45000","3 lembar"],["100000","5 lembar"]] },
  { name: "Switch hari", code:
`package main

import "fmt"

func main() {
\tvar hari int

\tfmt.Scan(&hari)

\tswitch hari {
\tcase 1:
\t\tfmt.Println("Senin")
\tcase 2:
\t\tfmt.Println("Selasa")
\tcase 3:
\t\tfmt.Println("Rabu")
\tdefault:
\t\tfmt.Println("Lainnya")
\t}
}`,
    cases: [["1","Senin"],["2","Selasa"],["3","Rabu"],["7","Lainnya"]] },
  { name: "Switch dengan fallthrough", code:
`package main

import "fmt"

func main() {
\tvar x int

\tfmt.Scan(&x)

\tswitch x {
\tcase 1:
\t\tfmt.Print("A")
\t\tfallthrough
\tcase 2:
\t\tfmt.Print("B")
\t\tfallthrough
\tcase 3:
\t\tfmt.Print("C")
\tdefault:
\t\tfmt.Print("D")
\t}
}`,
    cases: [["1","ABC"],["2","BC"],["3","C"],["9","D"]] },
  { name: "Operasi string", code:
`package main

import "fmt"
import "strings"

func main() {
\tvar s string

\tfmt.Scan(&s)

\tfmt.Println(strings.ToUpper(s))
\tfmt.Println(strings.ToLower(s))
\tfmt.Println(strings.Contains(strings.ToLower(s), "go"))
\tfmt.Println(strings.Index(strings.ToLower(s), "go"))
}`,
    cases: [["GoLang","GOLANG\ngolang\ntrue\n0"],["BelajarGo","BELAJARGO\nbelajargo\ntrue\n7"]] },
  { name: "Deret dengan for", code:
`package main

import "fmt"

func main() {
\tvar n, i, total int

\tfmt.Scan(&n)

\ttotal = 0
\tfor i := 1; i <= n; i++ {
\t\ttotal += i
\t}

\tfmt.Println(total)
}`,
    cases: [["5","15"],["10","55"]] },
  { name: "Faktorial dengan fungsi", code:
`package main

import "fmt"

func faktorial(n int) int {
\tif n <= 1 {
\t\treturn 1
\t}
\treturn n * faktorial(n - 1)
}

func main() {
\tvar n int

\tfmt.Scan(&n)
\tfmt.Println(faktorial(n))
}`,
    cases: [["5","120"],["0","1"],["3","6"]] },
  { name: "Slice dengan append", code:
`package main

import "fmt"

func main() {
\ta := []int{1, 2, 3}

\tfmt.Scan(&a[0])
\ta = append(a, a[0]+a[1])

\tfmt.Println(len(a), a)
}`,
    cases: [["5","4 [5 2 3 7]"],["10","4 [10 2 3 12]"]] },
  { name: "Array dengan range", code:
`package main

import "fmt"

func main() {
\tvar A [3]int

\tfor i := range A {
\t\tfmt.Scan(&A[i])
\t}

\ttotal := 0
\tfor _, v := range A {
\t\ttotal += v
\t}

\tfmt.Println(total)
}`,
    cases: [["1 2 3","6"],["10 20 30","60"]] },
  { name: "Akar kuadrat terbesar", code:
`package main

import "fmt"

func main() {
\tvar n, k int
\tfmt.Scan(&n)

\tfor i := 1; i * i <= n; i++ {
\t\tif i * i <= n && (i+1) * (i+1) > n {
\t\t\tk = i
\t\t}
\t}
\tfmt.Println(k)
}`,
    cases: [["16","4"],["10","3"],["1","1"],["25","5"]] },
  { name: "Jumlah bilangan genap", code:
`package main

import "fmt"

func main() {
\tvar n, i, jumlah int
\tfmt.Scan(&n)

\tjumlah = 0
\tfor i = 2; i <= n; i += 2 {
\t\tjumlah = jumlah + i
\t}

\tfmt.Println(jumlah)
}`,
    cases: [["10","30"],["6","12"],["1","0"]] },
  { name: "Jumlah kelipatan 3 atau 5", code:
`package main

import "fmt"

func main() {
\tvar n, jml int
\tfmt.Scan(&n)

\tfor i := 1; i <= n; i++ {
\t\tif i%3 == 0 || i%5 == 0 {
\t\t\tjml = jml + i
\t\t}
\t}
\tfmt.Println(jml)
}`,
    cases: [["10","33"],["15","60"],["5","8"]] },
  { name: "Langkah Collatz", code:
`package main

import "fmt"

func main() {
\tvar n, langkah int
\tfmt.Scan(&n)

\tfor n != 1 {
\t\tif n%2 == 0 {
\t\t\tn = n / 2
\t\t} else {
\t\t\tn = (n * 3) + 1
\t\t}
\t\tlangkah = langkah + 1
\t}

\tfmt.Println(langkah)
}`,
    cases: [["6","8"],["1","0"],["3","7"]] },
];


window.CORE = { run, runGo, PRESETS, PSEUDO_EXAMPLES, GO_PRESETS, GO_EXAMPLES, fmtVar, same, translate, translateGo };
