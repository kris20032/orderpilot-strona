const WALUTY = {
PLN: ['zł', 0, 2, 2, 1000], EUR: ['€', 2, 2, 1, 250], UAH: ['грн', 0, 2, 15, 3500],
RON: ['lei', 0, 2, 3, 1000], CZK: ['Kč', 0, 2, 15, 5000], HUF: ['Ft', 0, 0, 250, 70000], CHF: ['CHF', 2, 2, 2, 500],
SEK: ['SEK', 0, 2, 15, 4000], DKK: ['DKK', 0, 2, 10, 3500], NOK: ['NOK', 0, 2, 15, 5000], ISK: ['ISK', 0, 0, 200, 70000],
RSD: ['RSD', 0, 0, 80, 20000], BAM: ['KM', 2, 2, 1.5, 350], MKD: ['MKD', 0, 2, 40, 8000], ALL: ['ALL', 0, 0, 60, 12000],
MDL: ['MDL', 0, 2, 12, 2500], TRY: ['₺', 0, 2, 30, 10000], GEL: ['₾', 2, 2, 2, 400], AZN: ['₼', 2, 2, 1.5, 300],
AMD: ['֏', 0, 0, 250, 60000]
};
const EURO_OGOLNE = [10, 8, 1, 0.75];
const EURO = {
SI: [12, 10, 1.2, 0.9], SK: [8, 6.5, 0.8, 0.6], LV: [7, 5.5, 0.7, 0.5], LT: [10, 8.5, 1, 0.8], EE: [8, 6.5, 0.8, 0.6],
FI: [18, 14, 1.2, 0.9], HR: [9.5, 7.5, 0.95, 0.7], BG: [5.5, 4.5, 0.55, 0.4], GR: [9, 7, 0.9, 0.65], CY: [9, 7, 0.9, 0.7],
MT: [8.5, 6.5, 0.85, 0.6], PT: [9.5, 7.5, 0.95, 0.7], IT: [12, 9.5, 1.2, 0.9], AT: [21, 17, 1.2, 0.9], FR: [18, 14, 1.2, 0.9],
BE: [20, 16, 1.2, 0.9], IE: [22, 17, 1.2, 0.9], LU: [23, 18, 1.2, 0.9], ME: [5.5, 4.5, 0.55, 0.4], XK: [4, 3.5, 0.4, 0.3]
};
const INNE = {
PLN: [40, 32, 3.5, 3], CZK: [210, 170, 21, 16], HUF: [2900, 2300, 290, 220], RON: [35, 29, 3.5, 2.7],
UAH: [140, 110, 14, 11], DKK: [190, 150, 9, 6.5], SEK: [190, 150, 14, 10], NOK: [260, 210, 13, 9.5], CHF: [35, 28, 1.1, 0.85],
ISK: [3500, 2800, 160, 120], RSD: [800, 620, 80, 60], MKD: [320, 260, 30, 24], ALL: [420, 340, 40, 30], BAM: [13, 11, 1.3, 1],
MDL: [70, 55, 7, 5.5], GEL: [10, 8, 1, 0.8], AMD: [1300, 1000, 130, 95]
};
const KRAJE = {
PL: 'PLN', UA: 'UAH', RO: 'RON', CZ: 'CZK', HU: 'HUF', CH: 'CHF', LI: 'CHF', SE: 'SEK', DK: 'DKK', NO: 'NOK', IS: 'ISK',
RS: 'RSD', BA: 'BAM', MK: 'MKD', AL: 'ALL', MD: 'MDL', TR: 'TRY', GE: 'GEL', AZ: 'AZN', AM: 'AMD'
};
const walutaKraju = (kraj) => KRAJE[kraj] || 'EUR';
const progiKraju = (kraj) => { const w = walutaKraju(kraj); return w === 'EUR' ? EURO[kraj] || EURO_OGOLNE : INNE[w] || null; };
const D = (x) => { const [c, u = ''] = String(x).split('.'); return [BigInt(c + u), u.length]; };
const P10 = (n) => 10n ** BigInt(n);
const razem = ([a, s], [b, r]) => [a * b, s + r];
const dziel = ([a, s], [b, r], n) => { const l = a * P10(r + n), m = b * P10(s); return [(2n * l + m) / (2n * m), n]; };
const wDol = ([a, s], [b, r]) => Number((a * P10(r)) / (b * P10(s)));
const nieMniej = ([a, s], [b, r]) => a * P10(r) >= b * P10(s);
const napis = ([a, s]) => { const t = String(a).padStart(s + 1, '0'); return s ? t.slice(0, -s) + '.' + t.slice(-s) : t; };
const RANGA = ['GREEN', 'YELLOW', 'RED'];
const prog = (p, n) => dziel(D(p), [1n, 0], n);
const progH = (p, waluta) => napis(prog(p, WALUTY[waluta][1]));
const najnizsza = (p, n) => { const [a] = prog(p, n); return [a * 10n - 5n, n + 1]; };
const minutyDo = (kwota, p, waluta) => { const s = najnizsza(p, WALUTY[waluta][1]); return s[0] > 0n ? wDol(razem(D(kwota), [60n, 0]), s) : 0; };
const kmDo = (kwota, p, waluta) => { const s = najnizsza(p, WALUTY[waluta][2]); return s[0] > 0n ? wDol(razem(D(kwota), [10n, 0]), s) / 10 : 0; };
function policz({ kwota, minuty, dystans, waluta, progi }) {
const [, hd, kd] = WALUTY[waluta], kw = D(kwota);
const min = Number(minuty) > 0 ? D(minuty) : null;
const dys = Number(dystans) > 0 ? D(dystans) : null;
const h = min && dziel(razem(kw, [60n, 0]), min, hd);
const k = dys && dziel(kw, dys, kd);
const ocen = (x, zielony, zolty) => (nieMniej(x, zielony) ? 0 : nieMniej(x, zolty) ? 1 : 2);
let oh = null, ok = null, limit = null, poziom = 'NEUTRAL';
if (progi) {
if (h) oh = ocen(h, prog(progi[0], hd), prog(progi[1], hd));
if (k) ok = ocen(k, prog(progi[2], kd), prog(progi[3], kd));
poziom = oh === null && !ok ? 'DEPENDS_ON_TIME' : RANGA[Math.max(oh ?? 0, ok ?? 0)];
if (poziom === 'DEPENDS_ON_TIME') limit = minutyDo(kwota, progi[0], waluta) || null;
}
return {
naGodzine: h && napis(h), naDystans: k && napis(k),
poziom, limit, maBelke: poziom !== 'NEUTRAL' && Boolean(h || k || limit),
winnyDystans: oh !== null && ok !== null && ok > oh
};
}
function czytaj(tekst, co = 'kwota', waluta = '') {
const t = String(tekst).replace(/[\s\u00a0\u202f]+/g, ' ').trim().toLowerCase();
if (!t) return '';
if (co === 'minuty') {
const czesci = t.split(/ ?[-\u2013\u2014\u2212] ?/).map((x) => x.replace(/ ?(min|perc|хв|мин)\p{L}*\.?$/u, ''));
if (czesci.length === 2 && !czesci[1]) czesci.pop();
return czesci.length < 3 && czesci.every((x) => /^\d{1,4}$/.test(x)) && Math.max(...czesci) > 0 ? String(Math.max(...czesci)) : null;
}
const nazwy = co === 'dystans' ? ['km', 'км'] : waluta ? [WALUTY[waluta][0].toLowerCase(), waluta.toLowerCase(), { PLN: 'zl', CZK: 'kc' }[waluta] || waluta.toLowerCase()] : [];
const n = nazwy.find((x) => t.startsWith(x) || t.replace(/\.$/, '').endsWith(x));
let x = (n ? t.replace(/\.$/, '').replace(n, '') : t).trim();
if (/^\d{1,3}([ '’]\d{3})+([.,]\d{0,2})?$/.test(x) || /^\d{1,3}(\.\d{3})+,\d{0,2}$/.test(x) || /^\d{1,3}(,\d{3})+\.\d{0,2}$/.test(x)) x = x.replace(/[ '’.,](?=\d{3})/g, '');
else if (co === 'kwota' && waluta && WALUTY[waluta][2] === 0 && /^\d{1,3}([.,]\d{3})+$/.test(x)) x = x.replace(/[.,]/g, '');
x = x.replace(',', '.').replace(/\.$/, '').replace(/^\./, '0.');
return (co === 'kwota' ? /^\d{1,7}(\.\d{1,2})?$/ : /^\d{1,4}(\.\d{1,4})?$/).test(x) && Number(x) > 0 ? x : null;
}
const N = '\u00a0';
const OCZY = 'M17 17.500v2.500M31 17.500v2.500';
const USTA = { GREEN: 'M14.500 28c4 8 15 8 19 0', YELLOW: 'M15 31h18', RED: 'M14.500 34.500c4-8 15-8 19 0' };
const ZEGAR = '<circle cx="24" cy="24" r="20" fill="currentColor"/><path class="wyc" d="M24 12.500V24.500l8.500 5"/>';
const OKO = 'M5 24c4.500-8 11-12.500 19-12.500S38.500 16 43 24c-4.500 8-11 12.500-19 12.500S9.500 32 5 24z';
const svg = (klasa, srodek) => `<svg class="zn ${klasa}" viewBox="0 0 48 48" aria-hidden="true">${srodek}</svg>`;
const znak = (p) => svg(p, USTA[p] ? `<circle cx="24" cy="24" r="19.500"/><path d="${OCZY}"/><path d="${USTA[p]}"/>` : ZEGAR);
const malaBuzka = (p) => svg('mala', `<circle cx="24" cy="24" r="21" fill="currentColor"/><path class="wyc" d="${OCZY}"/><path class="wyc" d="${USTA[p]}"/>`);
const SCHOWAJ = svg('oko', `<path d="${OKO}"/><circle cx="24" cy="24" r="7.500" fill="currentColor" stroke="none"/><path class="obw" d="M9 7l31 34"/><path d="M9 7l31 34"/>`);
const wstaw = (wzor, ...co) => wzor.replace(/%(\d)\$[sd]/g, (_, i) => co[i - 1]);
const nazwaPoziomu = (t, p) => t.belka[{ GREEN: 'good', YELLOW: 'borderline', RED: 'low' }[p] || 'depends'];
function jezykowe(t, waluta) {
const ua = waluta === 'UAH';
const s = t.kod === 'en' && waluta === 'PLN' ? 'PLN' : WALUTY[waluta][0];
const h = ua ? 'год' : 'h', min = ua ? 'хв' : 'min', km = ua ? 'км' : 'km';
const licz = (x) => (t.kod === 'en' ? String(x) : String(x).replace('.', ','));
const doDwoch = (x) => { const c = WALUTY[waluta][2]; return licz(c ? Number(x).toFixed(2) : Math.round(x)); };
return { s, h, min, km, licz, naH: `${s}/${h}`, naKm: `${s}/${km}`, kwota: (x) => doDwoch(x) + N + s, krotko: (x) => doDwoch(x).replace(/[.,]00$/, '') + N + s, minut: (n) => n + N + min, stawka: (x) => licz(x) + N + s };
}
function tresc(t, dane, r) {
const b = t.belka, j = jezykowe(t, dane.waluta), nazwa = nazwaPoziomu(t, r.poziom);
const h = r.naGodzine && j.licz(r.naGodzine), k = r.naDystans && j.licz(r.naDystans), dol = k && k + N + j.naKm;
const zaKm = k && wstaw(b.say_per_km, k + N + j.s), zaH = h && h + N + j.s;
if (h) return {
liczba: h, przed: j.s + '/', jedn: j.h, dol: dol || b.distance_unknown,
mowa: !k ? wstaw(b.say_distance_unknown, nazwa, zaH) : wstaw(r.winnyDystans ? b.say_distance_lowered : b.say_both, nazwa, zaH, zaKm)
};
if (r.limit) return {
gora: b.worth_if, warunek: true, liczba: wstaw(b.up_to, r.limit), przed: '', jedn: j.min, dol,
mowa: k ? wstaw(b.say_limit_distance, r.limit, zaKm) : wstaw(b.say_limit, r.limit)
};
return { gora: b.time_unknown, liczba: k, przed: j.s + '/', jedn: j.km, mowa: wstaw(b.say_time_unknown, nazwa, zaKm) };
}
const em = (x) => [...x].reduce((s, z) => s + (/[ijlľtfrI.,:' \u00a0]/.test(z) ? .32 : /[mwMWмжшщюф€]/.test(z) ? .88 : /\d/.test(z) ? .66 : .59), 0);
const mala = (x, dodatek = 0) => `style="--e:${(em(x) * .97 + dodatek).toFixed(2)}"`;
function pas(t, dane, r) {
if (!r.maBelke) return '';
const c = tresc(t, dane, r);
return `<div class="pas" role="img" aria-label="${c.mowa.replace(/"/g, '&quot;')}"><span class="pole ${r.poziom}">${znak(r.poziom)}</span><span class="tr">` +
(c.gora ? `<span class="dr${c.warunek ? ' war' : ''}" ${mala(c.gora)}>${c.gora}</span>` : '') +
`<b style="--e:${(em(c.liczba) + .53 * (.3 + em(c.przed) + 1.25 * em(c.jedn))).toFixed(2)}">${c.liczba}<i>${N}${c.przed}<u>${c.jedn}</u></i></b>` +
(c.dol ? `<span class="dr${r.winnyDystans ? ' win ' + r.poziom : ''}" ${mala(c.dol, r.winnyDystans ? 1.5 : 0)}>${r.winnyDystans ? malaBuzka(r.poziom) : ''}${c.dol}</span>` : '') +
`</span><span class="scho">${SCHOWAJ}</span></div>`;
}
function os(j, z, y, min) {
const max = Math.max(y * 1.35, min ? min * 1.12 : 0, 4);
const p = (x) => Math.min(100, (x / max) * 100).toFixed(2) + '%';
const blisko = (y - z) / max < 0.17;
return `<div class="os" aria-hidden="true"><div class="tor"><span class="GREEN" style="width:${p(z)}">${z / max > .12 ? znak('GREEN') : ''}</span><span class="YELLOW" style="width:${p(y - z)}">${(y - z) / max > .1 ? znak('YELLOW') : ''}</span><span class="RED">${znak('RED')}</span></div>` +
(min ? `<div class="ty" style="left:${p(min)}"></div>` : '') +
`<div class="po"><span style="left:${p(z)}">${blisko ? z : j.minut(z)}</span><span class="${blisko ? 'dalej' : ''}" style="left:${p(y)}">${j.minut(y)}</span></div></div>`;
}
function wynikHtml(t, dane) {
if (!dane.kwota) return `<p class="pusto">${t.wpiszKwote}</p>`;
const j = jezykowe(t, dane.waluta), r = policz(dane), g = dane.progi && progH(dane.progi[0], dane.waluta);
const [z, y] = g ? dane.progi.slice(0, 2).map((p) => minutyDo(dane.kwota, p, dane.waluta)) : [0, 0];
const zaKm = g && dane.dystans ? policz({ ...dane, minuty: '' }).poziom : 'NEUTRAL', slabeKm = zaKm === 'YELLOW' || zaKm === 'RED';
let gora = '';
if (g) {
gora = `<p class="et">${slabeKm ? t.samCzas : t.mozesz}</p><p class="czas">${z ? t.doMin.replace('{n}', `<b>${z}</b>`) + `<i>${N}${j.min}</i>` : `<b>&lt;${N}1</b><i>${N}${j.min}</i>`}</p>` +
(y ? os(j, z, y, Number(dane.minuty) || 0) : '') + (z ? `<p class="ob">${t.wychodzi.replace('{g}', `<b>${j.licz(g)}${N}${j.naH}</b>`)}</p>` : '');
} else gora = `<p class="pusto">${t.brakProgow}</p>`;
const uwagi = [];
if (Number(dane.kwota) > WALUTY[dane.waluta][4]) uwagi.push(t.przecinek);
if (r.winnyDystans || (slabeKm && !r.naGodzine)) uwagi.push(t.kmWinny);
const belka = r.maBelke ? `<p class="et et2">${t.takApka} <span class="oc">${nazwaPoziomu(t, r.poziom)}</span></p>${pas(t, dane, r)}` : '';
return `${gora}${belka}${uwagi.map((u) => `<p class="uw">${u}</p>`).join('')}`;
}
function tekstWyniku(t, dane, zProgami) {
const j = jezykowe(t, dane.waluta), r = policz(dane), b = t.belka, polacz = (...x) => x.filter(Boolean).join(' • ');
const stawki = polacz(r.naGodzine && j.licz(r.naGodzine) + N + j.naH, r.naDystans && j.licz(r.naDystans) + N + j.naKm, !r.naGodzine && !r.limit && r.maBelke && b.time_unknown);
const ocena = r.limit ? `${stawki && stawki + '. '}${b.worth_if} ${wstaw(b.up_to, r.limit)}${N}${j.min} (${j.licz(progH(dane.progi[0], dane.waluta))}${N}${j.naH})` : r.maBelke ? `${nazwaPoziomu(t, r.poziom)}: ${stawki}` : stawki;
const progi = zProgami && `${t.zielonyOd} ${j.licz(dane.progi[0])}${N}${j.naH}, ${j.licz(dane.progi[2])}${N}${j.naKm}`;
return [polacz(j.krotko(dane.kwota), dane.minuty && j.minut(dane.minuty), dane.dystans && j.licz(dane.dystans) + N + j.km), ocena, progi].filter(Boolean).join('\n').replaceAll(N, ' ');
}
const f = document.getElementById('kalk');
if (f) {
const t = JSON.parse(document.getElementById('teksty').textContent);
const pole = (n) => f.elements[n], wynik = document.getElementById('wynik'), blad = document.getElementById('blad'), opis = document.getElementById('opis');
const link = f.querySelector('[data-a=link]');
const OFERTA = ['kwota', 'minuty', 'dystans'], POLA_PROGOW = ['zh', 'yh', 'zk', 'yk'];
f.reset();
let skad = 'przyklad', obce = new Set(OFERTA), waluta = walutaKraju(pole('kraj').value);
let wlasne = null, cudzeProgi = false;
const naPole = (x) => (t.kod === 'en' ? String(x) : String(x).replace('.', ','));
const czytajPole = (n) => czytaj(pole(n).value, n, waluta);
function etykiety() {
const j = jezykowe(t, waluta);
f.querySelectorAll('[data-j]').forEach((e) => { e.textContent = { s: j.s, min: j.min, km: j.km, h: j.naH, k: j.naKm }[e.dataset.j]; });
}
const wyczysc = (pola) => pola.forEach((n) => { pole(n).value = ''; });
function wpiszProgi(p) { POLA_PROGOW.forEach((n, i) => { pole(n).value = p ? naPole(p[i]) : ''; }); }
function progiZKraju() { wlasne = null; cudzeProgi = false; wpiszProgi(progiKraju(pole('kraj').value)); }
const dobreProgi = (p) => p.length === 4 && p.every(Boolean) && +p[1] <= +p[0] && +p[3] <= +p[2];
function odczytajProgi() {
const p = POLA_PROGOW.map((n) => czytaj(pole(n).value, 'kwota', waluta)), kraju = progiKraju(pole('kraj').value);
if (!kraju && p.every((x) => x === '')) return { p: null };
return dobreProgi(p) ? { p: p.map(Number) } : { p: kraju, blad: true };
}
function dane() {
const o = Object.fromEntries(OFERTA.map((n) => [n, czytajPole(n)]));
for (const n of OFERTA) if (o[n] === null && pole(n) === document.activeElement && /^0([.,]0*)?$/.test(pole(n).value)) o[n] = '';
return { ...o, waluta, progi: odczytajProgi().p };
}
function pokaz() {
const d = dane(), zle = OFERTA.filter((n) => d[n] === null);
blad.hidden = !odczytajProgi().blad;
OFERTA.forEach((n) => pole(n).setAttribute('aria-invalid', zle.includes(n)));
wynik.innerHTML = zle.length ? zle.map((n) => `<p class="uw">${t.zle[n]}</p>`).join('') : wynikHtml(t, d);
opis.textContent = { przyklad: t.toPrzyklad, link: t.zLinku }[skad] || t.puste;
if (link) link.hidden = skad === 'przyklad' || !d.kwota || zle.length > 0;
}
function adres() {
const p = new URLSearchParams({ k: pole('kraj').value }), d = dane();
[['a', 'kwota'], ['m', 'minuty'], ['d', 'dystans']].forEach(([s, n]) => { if (d[n]) p.set(s, d[n]); });
if (wlasne) p.set('p', wlasne.join('_'));
p.set('z', 'kurier');
return location.origin + location.pathname + '#' + p;
}
function ustawKraj(k) {
pole('kraj').value = k;
const nowa = walutaKraju(k);
wyczysc(nowa === waluta ? [...obce] : OFERTA);
skad = ''; obce.clear(); waluta = nowa; progiZKraju(); etykiety();
}
function zAdresu() {
const h = location.hash.slice(1);
if (!h.includes('=') && !/^[A-Z]{2}$/.test(h)) return;
const p = new URLSearchParams(h.includes('=') ? h : 'k=' + h), k = p.get('k') || pole('kraj').value;
if (/^[a-z]{2,20}$/.test(p.get('z'))) document.querySelectorAll('a[href*="play.google.com"]').forEach((a) => { a.href = a.href.replace(/utm_source%3D[a-z]+/, 'utm_source%3D' + p.get('z')); });
if (![...pole('kraj').options].some((o) => o.value === k)) return;
if (k !== pole('kraj').value) ustawKraj(k);
if (!p.get('a')) return;
progiZKraju();
[['a', 'kwota'], ['m', 'minuty'], ['d', 'dystans']].forEach(([s, n]) => { pole(n).value = naPole((p.get(s) || '').slice(0, 20)); });
skad = 'link'; obce = new Set(OFERTA.filter((n) => pole(n).value));
const w = (p.get('p') || '').split('_').map((x) => czytaj(x));
if (dobreProgi(w)) { wlasne = w.map(Number); cudzeProgi = true; wpiszProgi(wlasne); }
}
f.addEventListener('submit', (e) => { e.preventDefault(); document.activeElement.blur(); });
f.addEventListener('focusin', (e) => { if (e.target.matches('input')) e.target.select(); });
f.addEventListener('input', (e) => {
const n = e.target.name;
if (n === 'kraj') ustawKraj(e.target.value);
if (OFERTA.includes(n)) {
if (cudzeProgi) progiZKraju();
if (skad === 'przyklad' || obce.has(n)) { wyczysc([...obce].filter((x) => x !== n)); obce.clear(); skad = ''; }
}
if (POLA_PROGOW.includes(n)) {
if (cudzeProgi) { const v = e.target.value; progiZKraju(); e.target.value = v; }
const o = odczytajProgi();
wlasne = o.blad || String(o.p) === String(progiKraju(pole('kraj').value)) ? null : o.p;
}
pokaz();
});
f.querySelector('[data-a=czysc]').addEventListener('click', () => { if (cudzeProgi) progiZKraju(); wyczysc(OFERTA); obce.clear(); skad = ''; pokaz(); pole('kwota').focus(); });
f.querySelector('[data-a=progi]').addEventListener('click', () => { progiZKraju(); pokaz(); });
if (link) link.addEventListener('click', async () => {
const text = [tekstWyniku(t, dane(), wlasne), t.pytanie, adres()].join('\n');
if (navigator.share && matchMedia('(pointer:coarse)').matches) {
try { await navigator.share({ text }); return; } catch (e) { if (e.name === 'AbortError') return; }
}
kopiuj(link, text);
});
addEventListener('hashchange', () => { zAdresu(); pokaz(); });
zAdresu(); pokaz();
}
if (/iPhone|iPod/.test(navigator.userAgent)) document.querySelectorAll('.nag .btn').forEach((b) => b.remove());
async function kopiuj(przycisk, tekst) {
const stary = przycisk.textContent;
try { await navigator.clipboard.writeText(tekst); przycisk.textContent = przycisk.dataset.ok; }
catch { prompt(stary, tekst); return; }
setTimeout(() => { przycisk.textContent = stary; }, 2000);
}
document.querySelectorAll('[data-kopiuj]').forEach((b) => b.addEventListener('click', () => kopiuj(b, document.getElementById(b.dataset.kopiuj).textContent)));
