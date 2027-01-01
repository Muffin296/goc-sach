{
const $ = i => document.getElementById(i);
const theo = k => SACH.find(s => s.khoa === k);
const slug = t => bo(t).replace(/ /g, '-');
function bo(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/ +/g, ' ').trim(); }
const icon = i => `<svg aria-hidden="true"><use href="#i-${i}"/></svg>`;
const ghi = (viec, s) => { try { window.gtag?.('event', viec, s ? { ten_sach: s.ten } : {}); } catch {} };      // báo Google Analytics, chỉ gửi tên sách trên kệ, không gửi gì người xem gõ
const sap = 'Sắp lên video', da = 'Đã lên video', het = 'Tất cả';
const coSach = THE_LOAI.filter(t => SACH.some(s => s.tl.includes(t)));
const nhom = [het, da, sap, ...coSach];
const trongNhom = (s, n) => n === het || (n === sap ? !s.dang : n === da ? s.dang : s.tl.includes(n));
const dem = n => `<small>${SACH.filter(s => trongNhom(s, n)).length}</small>`;
const linkNhom = n => n === het ? '#tat-ca' : '#loai-' + slug(n);

const anhBia = (s, lop = '', cham = false) => s.bia
  ? `<img class="bia ${lop}"${cham ? ' loading="lazy"' : ''} src="hinh/bia-${s.khoa}.webp" alt="Bìa sách ${s.ten}" width="430" height="${s.cao}" decoding="async">`
  : `<span class="bia trong ${lop}"><img src="hinh/quyt.webp" alt="" width="244" height="260"><b>${s.ten}</b></span>`;
const bia = anhBia;
const dinh = t => t.replace(/ (?=\S+$)/, '\u00a0');      // hai chữ cuối không rời nhau
const tiLe = s => `style="--r:${s.bia ? (430 / s.cao).toFixed(4) : .7}"`;
const biaKe = s => { const b = anhBia(s, '', true); return s.nhan ? `<span class="co-nhan">${b}<b>${s.ten}</b></span>` : b; };   // sách bày trên kệ

/* ---------- vẽ sẵn các phần cố định ---------- */
$('day-nha').innerHTML = [het, ...coSach].map(n => `<a class="vien giay kem" href="${linkNhom(n)}">${n === het ? 'Tất cả truyện' : n}${dem(n)}</a>`).join('');

/* ---------- danh sách, tìm, lọc ---------- */
let loc = het;
function veDanhSach() {
  const q = bo($('tim').value).split(' ').filter(Boolean);
  const ds = SACH.filter(s => trongNhom(s, loc) && q.every(w => bo(s.ten + ' ' + s.tg).includes(w)));
  $('xoa-tim').hidden = !$('tim').value;
  $('day-loc').innerHTML = nhom.filter(n => n === loc || SACH.some(s => trongNhom(s, n))).map(n => `<button type="button" class="vien giay${n === loc ? ' chon' : ''}" aria-pressed="${n === loc}" data-n="${n}">${n}${dem(n)}</button>`).join('');
  $('ds').innerHTML = ds.map(s => `<a class="dong giay" href="#${s.slug}">${bia(s, 'nho', true)}<span class="chu"><b>${s.ten}</b><span>${s.tg}</span>${s.dang ? '' : `<i>${sap}</i>`}</span><span class="mui">${icon('toi')}</span></a>`).join('')
    || `<div class="khong"><p>Quýt chưa kể truyện này.</p><a class="nut cam giay" href="#thu-gui-quyt" id="xin-ke">Gửi thư cho Quýt${icon('toi')}</a></div>`;
}
function hienNutChon() { const c = $('day-loc').querySelector('.chon'); if (c) $('day-loc').scrollLeft = c.offsetLeft - $('day-loc').offsetWidth / 2 + c.offsetWidth / 2; }
$('tim').addEventListener('input', () => { if ($('tim').value && loc !== het) doiNhom(het); else veDanhSach(); });
$('tim').addEventListener('keydown', e => { if (e.key === 'Enter') $('tim').blur(); });
$('xoa-tim').onclick = () => { $('tim').value = ''; veDanhSach(); $('tim').focus(); };
$('ds').addEventListener('click', e => { if (e.target.closest('#xin-ke')) $('t-ten').value = $('tim').value.trim(); });
$('day-loc').addEventListener('click', e => { const b = e.target.closest('[data-n]'); if (b) { if (b.dataset.n !== het) $('tim').value = ''; doiNhom(b.dataset.n); } });
function doiNhom(n) {
  const x = $('day-loc').scrollLeft; loc = n; try { history.replaceState(null, '', linkNhom(n)); duong[duong.length - 1] = linkNhom(n).slice(1); } catch {}
  veDanhSach(); $('day-loc').scrollLeft = x; hienNutChon(); scrollTo(0, 0); xemHang();
}
$('mo-tim').onclick = () => { $('tim').value = ''; location.hash = 'tat-ca'; hien('tat-ca'); $('tim').focus(); };

/* ---------- lướt ngang: ngón tay, kéo chuột, lăn chuột, hoặc bấm mũi tên hai bên ---------- */
const cacHang = [];
function choLuot(o) {
  const khung = document.createElement('div'); khung.className = 'truot'; o.before(khung); khung.append(o);
  const nut = [['trai', 'lui', 'Lướt sang trái', -1], ['phai', 'toi', 'Lướt sang phải', 1]].map(([lop, hinh, ten, huong]) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'mt ' + lop; b.setAttribute('aria-label', ten); b.innerHTML = icon(hinh);
    b.onclick = () => o.scrollBy({ left: huong * o.clientWidth * .7, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    khung.append(b); return b;
  });
  const xem = () => { nut[0].hidden = o.scrollLeft < 4; nut[1].hidden = o.scrollLeft > o.scrollWidth - o.clientWidth - 4; o.classList.toggle('con-trai', !nut[0].hidden); o.classList.toggle('con-phai', !nut[1].hidden); };
  o.addEventListener('scroll', xem, { passive: true }); cacHang.push(xem);
  let x0 = null, dau = 0, daKeo = false;
  o.addEventListener('pointerdown', e => { daKeo = false; if (e.pointerType === 'mouse' && e.button === 0) { x0 = e.clientX; dau = o.scrollLeft; } });
  const tha = () => { if (x0 === null) return; x0 = null; o.classList.remove('keo'); setTimeout(() => { daKeo = false; }, 60); };
  addEventListener('pointermove', e => {
    if (x0 === null) return; if (!e.buttons) return tha(); const d = e.clientX - x0;
    if (!daKeo && Math.abs(d) > 6) { daKeo = true; o.classList.add('keo'); }
    if (daKeo) o.scrollLeft = dau - d;
  });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, tha);
  o.addEventListener('dragstart', e => e.preventDefault());
  o.addEventListener('click', e => { if (daKeo) { e.preventDefault(); e.stopPropagation(); daKeo = false; } }, true);   // vừa kéo xong thì không tính là bấm
  if (o.classList.contains('day')) o.addEventListener('wheel', e => {
    if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return; const cu = o.scrollLeft; o.scrollLeft += e.deltaY; if (o.scrollLeft !== cu) e.preventDefault();
  }, { passive: false });
}
const xemHang = () => cacHang.forEach(f => f());
addEventListener('resize', xemHang); addEventListener('load', xemHang);
document.querySelectorAll('.day').forEach(choLuot);
/* bìa trên kệ để data-src: màn đang ẩn thì không tải; kệ hiện ra thì tải các bìa đang thấy và trước hơn nửa kệ, lướt tới là có sẵn */
const taiBia = o => o.querySelectorAll('img[data-src]').forEach(a => { a.loading = 'eager'; a.src = a.dataset.src; a.removeAttribute('data-src'); });
function veKe() {
  $('cac-hang').innerHTML = HANG().map(h => `
  <div class="hang giay"><a class="ten-hang" href="${linkNhom(h.ten)}" aria-label="Xem hết ${h.ten}"><h2>${h.ten}</h2><span class="mui">${icon('toi')}</span></a>
  <div class="ray">${h.sach.map(k => `<a ${tiLe(theo(k))} href="#${theo(k).slug}" aria-label="${theo(k).ten}">${biaKe(theo(k)).replace(' src="hinh/bia-', ' data-src="hinh/bia-')}</a>`).join('')}</div></div><div class="van giay"></div>`).join('');
  document.querySelectorAll('.ray').forEach(choLuot);
  document.querySelectorAll('.ray').forEach(o => {
    if (!('IntersectionObserver' in window)) return taiBia(o);
    const canh = new IntersectionObserver(ds => ds.forEach(x => { if (x.isIntersecting) { taiBia(x.target); canh.unobserve(x.target); } }), { root: o, rootMargin: '0px 60% 0px 60%' });
    for (const a of o.children) canh.observe(a);
  });
}

/* ---------- trang một cuốn ---------- */
function veSach(s) {
  const nutVideo = s.dang && s.video ? `<a class="nut giay" data-ghi="bam_xem_video" href="${s.video}" target="_blank" rel="noopener">Xem video</a>`
    : `<button class="nut khoa" type="button" disabled>${s.dang ? 'Link video sắp có' : 'Video sắp lên'}</button>`;
  const nutLink = /^https:\/\//.test(s.link || '') ? `<a class="nut cam giay" data-ghi="bam_link_sach" href="${s.link}" target="_blank" rel="noopener sponsored">Link sách</a>` : '';      // không có bán trên Shopee thì chỉ còn nút video
  $('v-sach').innerHTML = `
  <header class="dau"><button class="tron giay lui" type="button" aria-label="Quay lại">${icon('lui')}</button><a class="ten" href="#trang-dau"><img src="hinh/quyt.webp" alt="">Góc Sách Của Quýt</a><button class="tron giay" type="button" id="chia" aria-label="Chia sẻ">${icon('chia')}</button></header>
  <img class="canh" src="hinh/canh-${s.khoa}.webp" alt="Một cảnh trong video ${s.ten}" width="900" height="477">
  <div class="gt">${bia(s)}<div><h2 class="${s.ten.length > 20 ? 'dai' : ''}">${dinh(s.ten)}</h2><p>${s.tg}</p></div></div>
  <div class="tls">${s.tl.map(t => `<a class="vien xanh" href="${linkNhom(t)}">${t}</a>`).join('')}</div>
  <p class="chot">${dinh(s.chot)}</p><p class="tom">${s.gioi}</p>
  <h3>Có thể bạn thích</h3>
  <div class="ba">${s.goi.map(k => `<a ${tiLe(theo(k))} href="#${theo(k).slug}" aria-label="${theo(k).ten}">${biaKe(theo(k))}</a>`).join('')}</div><div class="van giay"></div>
  <div class="thanh">${nutVideo}${nutLink}</div>`;
  $('chia').onclick = () => chiaSe(s);
}
$('v-sach').addEventListener('click', e => { const a = e.target.closest('[data-ghi]'); if (a) ghi(a.dataset.ghi, SACH.find(s => s.slug === duong[duong.length - 1])); });
async function chiaSe(s) {
  const trongKhung = self !== top, goc = DIA_CHI && (trongKhung || location.protocol === 'file:') ? DIA_CHI : location.href.split('#')[0], url = goc + '#' + s.slug;
  if (navigator.share && !trongKhung) { try { await navigator.share({ title: s.ten + ', ' + s.tg, url }); } catch {} return; }
  try { await navigator.clipboard.writeText(url); bao('Đã chép link cuốn này'); } catch { bao('Chép giúp mình link này nhé: ' + url, 9000); }
}

/* ---------- bóc quýt: rút câu hỏi, chấm điểm theo nhãn hop của từng cuốn ---------- */
let tra = [], bo3 = [], kq = null;
const nho = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)) || {}; localStorage.setItem(k, JSON.stringify(v)); } catch {} return nho[k] = v || nho[k] || {}; };      // nhớ trên máy người xem, bị chặn thì nhớ tạm
const coHop = (s, n) => (s.hop || []).includes(n);
const cauDung = KHO_CAU.map(nh => nh.map(c => ({ hoi: c.hoi, chon: c.chon.filter(l => SACH.some(s => coHop(s, l[1]))) })).filter(c => c.chon.length > 1)).filter(nh => nh.length);
const itNhat = (ds, dem) => { const m = Math.min(...ds.map(dem)), x = ds.filter(o => dem(o) === m); return x[Math.floor(Math.random() * x.length)]; };      // cái ít xuất hiện nhất, bằng nhau thì bốc ngẫu nhiên
function rutCau() {
  const d = nho('cau'); tra = []; kq = null; bo3 = cauDung.map(nh => itNhat(nh, c => d[c.hoi] || 0));
  for (const c of bo3) d[c.hoi] = (d[c.hoi] || 0) + 1; nho('cau', d);
}
function chamDiem(nhan) {
  const d = nho('goi'), diem = s => nhan.filter(n => coHop(s, n)).length, con = [...SACH], ra = [];
  while (ra.length < 3 && con.length) { const cao = Math.max(...con.map(diem)); if (!cao) break; const s = itNhat(con.filter(x => diem(x) === cao), x => d[x.khoa] || 0); ra.push(s); con.splice(con.indexOf(s), 1); }
  d[ra[0].khoa] = (d[ra[0].khoa] || 0) + 1; nho('goi', d); return ra;
}
function veHoi() {
  const i = tra.length; $('v-quyt').classList.toggle('xong', i >= bo3.length);
  if (i < bo3.length) {
    kq = null; const c = bo3[i];
    $('hoi').innerHTML = `<div class="cau"><div class="tien" role="img" aria-label="Câu ${i + 1} trong ${bo3.length}">${bo3.map((_, k) => `<i class="${k <= i ? 'co' : ''}"></i>`).join('')}</div>
      <h2>${dinh(c.hoi)}</h2><img class="boc" src="hinh/boc-${i + 1}.webp" alt="" width="760" height="612">
      ${c.chon.map((l, k) => `<button class="nut giay" type="button" data-k="${k}">${l[0]}${icon('toi')}</button>`).join('')}
      <button class="chu-nut" type="button" data-lui${i ? '' : ' disabled'}>Câu trước</button></div>`;
  } else {
    const chon = tra.map((k, j) => bo3[j].chon[k]); if (!kq) { kq = chamDiem(chon.map(l => l[1])); ghi('choi_xong'); }
    const [s, ...khac] = kq;
    $('hoi').innerHTML = `<div class="cau"><div class="ket"><img class="no" src="hinh/no.webp" alt="" width="860" height="325">${bia(s)}</div>
      <h2 class="ten-ket">${dinh(s.ten)}</h2><p class="ly">${dinh(chon.find(l => coHop(s, l[1]))[2])}</p>
      <a class="nut cam giay" href="#${s.slug}">Xem cuốn này${icon('toi')}</a>
      ${khac.length ? `<div class="khac"><p>Cuốn khác cũng hợp</p>${khac.map(k => `<a href="#${k.slug}">${bia(k, 'nho')}<span>${dinh(k.ten)}</span></a>`).join('')}</div>` : ''}
      <button class="chu-nut" type="button" data-lai>Bóc quả khác</button></div>`;
  }
}
$('hoi').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) tra.push(+b.dataset.k); else if ('lui' in b.dataset) tra.pop(); else rutCau();
  veHoi(); scrollTo(0, 0);
});
$('dong-quyt').onclick = lui;

/* ---------- thư: điền ngay trên trang, gửi vào Google Form ---------- */
let dangGui = false;
$('thu').addEventListener('submit', async e => {
  e.preventDefault(); if (dangGui) return; const o = $('t-bao'), nut = $('t-gui'), gt = i => $(i).value.trim();
  if (!gt('t-ten')) { o.textContent = 'Bạn ghi tên truyện trước nhé.'; $('t-ten').focus(); return; }
  document.activeElement?.blur();
  if (!LINK_THU) { o.textContent = 'Hòm thư chưa mở nên thư chưa gửi đi. Bạn bình luận tên truyện dưới video giúp Quýt nhé.'; return; }
  const thu = new URLSearchParams({ [O_THU.ten]: gt('t-ban'), [O_THU.truyen]: gt('t-ten'), [O_THU.loi]: gt('t-loi') }), goc = LINK_THU.split('?')[0].replace(/\/viewform$/, '');
  dangGui = nut.disabled = true; o.textContent = 'Đang gửi thư...';
  try {      // Google không cho trang khác đọc câu trả lời, nên chỉ biết là thư đã đi hay mạng bị đứt
    await fetch(goc + '/formResponse', { method: 'POST', mode: 'no-cors', body: thu });
    ghi('gui_thu'); $('thu').reset(); o.textContent = 'Thư đã gửi đi. Cảm ơn bạn nhé!';
  } catch { o.innerHTML = `Thư chưa gửi được. <a href="${goc}/viewform?usp=pp_url&${thu.toString().replace(/&/g, '&amp;')}" target="_blank" rel="noopener">Gửi bằng Google Form</a>`; }
  dangGui = nut.disabled = false;
});
$('thu').addEventListener('input', () => { $('t-bao').textContent = ''; });

/* ---------- mời quýt và liên hệ ---------- */
let qrTep = null;
function timQR(i = 0) {      // dò xem đã có ảnh mã QR chưa, không có thì ẩn thẻ mời
  if (i >= ANH_QR.length) { $('mo-moi').hidden = true; if (!$('v-moi').hidden) hien('trang-dau'); return; } const a = new Image();
  a.onload = () => { const q = $('qr'), n = $('luu-qr'); q.src = n.href = ANH_QR[i]; q.width = a.naturalWidth; q.height = a.naturalHeight; n.download = 'ma-qr-goc-sach-cua-quyt' + ANH_QR[i].slice(ANH_QR[i].lastIndexOf('.')); if (!$('v-moi').hidden) layQR(); };
  a.onerror = () => timQR(i + 1); a.src = ANH_QR[i];
}
if (MOI_QUYT) { if (document.readyState === 'complete') timQR(); else addEventListener('load', () => timQR()); } else $('mo-moi').hidden = true;
async function layQR() {      // lấy sẵn tệp ảnh để bấm nút là mở được bảng chia sẻ ngay
  if (qrTep || !$('luu-qr').href) return;
  try { const b = await (await fetch($('luu-qr').href)).blob(); qrTep = new File([b], $('luu-qr').download, { type: b.type }); } catch {}
}
/* trình duyệt trong app: tên app có trong userAgent, webview Android ghi "; wv)", webview iPhone và iPad thiếu chữ Safari/ */
const ua = navigator.userAgent, may = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
const trongApp = /musical_ly|musically|bytedance|bytelocale|tiktok|trill|aweme|ttwebview|fban|fbav|fb_iab|messenger|instagram|barcelona|zalo|micromessenger|\bline\/|; wv\)/i.test(ua) || (may && !/Safari\//.test(ua) && !navigator.standalone);
const cham = matchMedia('(pointer:coarse)').matches;
/* đang mở trong app thì lần nào vào cũng mời mở bằng trình duyệt ngoài; đóng chỉ ẩn trong lượt xem đó */
const moiNgoai = () => { $('ngoai').hidden = !trongApp; };
moiNgoai(); addEventListener('pageshow', e => { if (e.persisted) moiNgoai(); });
$('dong-ngoai').onclick = () => { $('ngoai').hidden = true; };
$('luu-qr').addEventListener('click', async e => {
  if (cham && qrTep && navigator.canShare?.({ files: [qrTep] })) { e.preventDefault(); try { await navigator.share({ files: [qrTep] }); } catch (l) { if (l.name !== 'AbortError') bao('Bạn nhấn giữ mã QR rồi chọn lưu ảnh nhé', 6000); } }
  else if (trongApp) { e.preventDefault(); bao('Bạn nhấn giữ mã QR rồi chọn lưu ảnh nhé', 6000); }      // trình duyệt trong app thường chặn tải tệp
});
$('ht-mail').textContent = LIEN_HE; $('gui-mail').href = 'mailto:' + LIEN_HE;
$('ht-zalo').textContent = ZALO.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3'); $('nhan-zalo').href = 'https://zalo.me/' + ZALO;
const chep = async t => { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } };
/* máy hay trình duyệt trong app không mở được Zalo, app mail thì vẫn có số, địa chỉ để dán */
$('nhan-zalo').addEventListener('click', async () => { bao((await chep(ZALO) ? 'Đã chép số Zalo: ' : 'Số Zalo của Quýt: ') + ZALO, 6000); });
$('gui-mail').addEventListener('click', async () => { bao((await chep(LIEN_HE) ? 'Đã chép mail: ' : 'Mail của Quýt: ') + LIEN_HE, 6000); });
$('chep-so').addEventListener('click', async () => { bao(await chep(ZALO) ? 'Đã chép số Zalo của Quýt' : 'Bạn nhấn giữ dòng số rồi chọn chép nhé', 5000); });
$('chep-mail').addEventListener('click', async () => { bao(await chep(LIEN_HE) ? 'Đã chép mail của Quýt' : 'Bạn nhấn giữ dòng mail rồi chọn chép nhé', 5000); });

/* ---------- thông báo nhỏ, nút lùi, chuyển trang ---------- */
let hen;
function bao(t, ms = 2800) { $('bao').textContent = t; $('bao').className = 'co'; clearTimeout(hen); hen = setTimeout(() => { $('bao').className = ''; }, ms); }
document.addEventListener('click', e => { const b = e.target.closest('[data-bao]'); if (b) bao(b.dataset.bao); else if (e.target.closest('.lui')) lui(); else { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); const h = a.getAttribute('href').slice(1); if (h === duong[duong.length - 1]) return; if (h === duong[duong.length - 2]) return lui(); location.hash = h; hien(h); } } });

let henLui; const duong = [], cho = {};      // đường đã đi, vị trí cuộn của từng trang
function lui() {
  if (duong.length < 2) { location.hash = 'trang-dau'; hien('trang-dau'); return; }
  const truoc = duong[duong.length - 2]; hien(truoc); history.back();      // đổi màn hình ngay, rồi mới lùi địa chỉ
  henLui = setTimeout(() => { if (location.hash.slice(1) !== truoc && !(truoc === 'trang-dau' && !location.hash)) history.replaceState(null, '', '#' + truoc); }, 500);
}
function hien(h) {
  h = h || 'trang-dau'; if (h === 'the-loai') h = 'tat-ca'; if (duong[duong.length - 1] === h) return;
  clearTimeout(henLui); const cu = duong[duong.length - 1]; if (cu) cho[cu] = scrollY;
  const quay = duong[duong.length - 2] === h; if (quay) duong.pop(); else duong.push(h);
  const s = SACH.find(x => x.slug === h), n = nhom.find(x => linkNhom(x) === '#' + h);
  const v = s ? 'sach' : n ? 'tat-ca' : h === 'hom-nay-doc-gi' ? 'quyt' : h === 'thu-gui-quyt' ? 'thu' : h === 'moi-quyt' && MOI_QUYT ? 'moi' : h === 'hop-tac' ? 'hop-tac' : 'nha';
  if (s) { veSach(s); if (!quay) ghi('mo_sach', s); }
  if (n) { if (!quay && n !== het) $('tim').value = ''; loc = n; veDanhSach(); }
  if (v === 'quyt') { if (!quay || !bo3.length) rutCau(); veHoi(); for (const i of ['boc-2', 'boc-3', 'no']) new Image().src = `hinh/${i}.webp`; }
  if (v === 'moi') { if (!$('qr').src) { timQR(); } layQR(); }
  for (const x of ['nha', 'tat-ca', 'sach', 'quyt', 'thu', 'moi', 'hop-tac']) $('v-' + x).hidden = x !== v;
  if (n) { hienNutChon(); $('ten-ds').textContent = n === het ? 'Tất cả truyện' : n; }
  document.body.dataset.man = v; document.body.classList.toggle('co-thanh', v === 'sach');
  if (v !== 'tat-ca') document.activeElement?.blur?.();
  $('bao').className = ''; document.title = s ? s.ten + ' | Góc Sách Của Quýt' : 'Góc Sách Của Quýt';
  scrollTo(0, quay ? cho[h] || 0 : 0); xemHang();
}
/* ---------- link video lấy từ Google Sheet của Quýt ---------- */
function sachLink(t) {      // chỉ nhận link video TikTok, ghép lại từ phần đã khớp nên chữ lạ trong ô không lọt lên trang
  const m = /https:\/\/(?:(?:www|m)\.)?tiktok\.com\/(@[\w.-]+)\/(video|photo)\/(\d{8,25})/i.exec(t); if (m) return `https://www.tiktok.com/${m[1]}/${m[2]}/${m[3]}`;
  const n = /https:\/\/(vt|vm)\.tiktok\.com\/(\w{4,20})|https:\/\/(?:www\.)?tiktok\.com\/t\/(\w{4,20})/i.exec(t);
  return n ? (n[3] ? `https://www.tiktok.com/t/${n[3]}/` : `https://${n[1].toLowerCase()}.tiktok.com/${n[2]}/`) : '';
}
function docCSV(t) {
  const ra = [[]]; let o = '', trong = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (trong) { if (c === '"') { if (t[i + 1] === '"') { o += c; i++; } else trong = false; } else o += c; }
    else if (c === '"') trong = true;
    else if (c === ',' || c === '\n') { ra[ra.length - 1].push(o); o = ''; if (c === '\n') ra.push([]); }
    else if (c !== '\r') o += c;
  }
  ra[ra.length - 1].push(o); return ra;
}
const soVideo = v => (/\/(\d+)$/.exec(v) || [, '9'.repeat(26)])[1].padStart(26, '0');      // số càng lớn đăng càng sau; link rút gọn coi như mới nhất
function ganLink(bang) {      // bang: { tên bỏ dấu: link hoặc '' }; trả về các cuốn có đổi
  const doi = SACH.filter(s => {
    const v = bang[bo(s.ten)]; if (typeof v !== 'string' || (v && sachLink(v) !== v) || (v === s.video && !!v === s.dang)) return false;
    s.video = v; s.dang = !!v; return true;
  });
  SACH.sort((a, b) => b.dang - a.dang || (a.dang ? (soVideo(a.video) < soVideo(b.video)) - (soVideo(a.video) > soVideo(b.video)) : 0));
  return doi;
}
let lucDoc = 0;
async function docSheet() {
  if (!LINK_VIDEO || Date.now() - lucDoc < 60000) return; lucDoc = Date.now();
  const ngat = new AbortController(), gio = setTimeout(() => ngat.abort(), 10000);
  try {
    const r = await fetch(LINK_VIDEO, { credentials: 'omit', cache: 'no-store', signal: ngat.signal }); if (!r.ok) return;
    const [dau, ...dong] = docCSV(await r.text()); if (bo(dau[0] || '') !== 'ten truyen') return;
    const bang = {}; for (const [ten, link = ''] of dong) { const v = sachLink(link); if (bo(ten) && (v || !link.trim())) bang[bo(ten)] = v; }      // ô có chữ khác link TikTok thì bỏ qua, giữ như cũ
    nho('video', bang); const doi = ganLink(bang); if (!doi.length) return;
    veKe(); if (!$('v-tat-ca').hidden) veDanhSach(); const dang = doi.find(s => s.slug === duong[duong.length - 1]); if (dang) veSach(dang); xemHang();
  } catch {} finally { clearTimeout(gio); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) docSheet(); });
const doc = () => hien(decodeURIComponent(location.hash.slice(1)));
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
addEventListener('hashchange', doc); ganLink(nho('video')); veKe(); doc(); docSheet();      // lần trước đọc được gì thì hiện ngay, rồi hỏi Sheet xem có gì mới
}
