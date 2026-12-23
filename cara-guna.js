// =====================================================================
// CARA GUNA JomSolat: gaya sama dengan cara-guna.js Famili Pintar.
// Butang "Cara Guna" terapung di atas bar bawah. Di skrin Mula, butang
// berada dalam #cgSlot. Kali pertama app dibuka, panduan terbuka sendiri.
// =====================================================================
(function () {
  var P = {
    tajuk: 'Cara Guna JomSolat',
    intro: 'Setiap solat yang awak tanda menambah bata masjid awak. Kumpul mata untuk Misi Cabaran, dan siapkan masjid untuk buka hadiah misteri daripada ibu bapa.',
    langkah: [
      ['Mula', 'Tulis <b>nama</b>, pilih <b>Lelaki</b> atau <b>Perempuan</b>, pilih <b>masjid</b> yang awak nak bina, kemudian tekan <b>Mula bina</b>.'],
      ['Tanda solat', 'Bila masuk waktu, tekan butang kuning <b>Tanda</b>. Pilih awak solat seorang diri, dengan ibu/ayah, atau di masjid. Tanda juga solat sunat jika ada, kemudian tekan <b>Alhamdulillah, dah solat</b>.'],
      ['Cara dapat mata', 'Solat fardu dalam waktu +10. Awal waktu (dalam 30 minit) +5. Lewat ditolak: lebih 30 minit -1, lebih 1 jam -2, lebih 2 jam -3. Bonus Subuh +5. Berjemaah dengan ibu/ayah +5, di masjid +10 (selepas ibu bapa sahkan). Solat sunat +3 (Dhuha +5, Tahajjud dan Tarawih +8). Contoh: 5 waktu biasa = 55 mata sehari, 5 waktu awal waktu = 80 mata sehari.'],
      ['Terlepas solat?', 'Tekan nama waktu yang terlepas di baris 5 waktu bawah masjid, kemudian pilih <b>Saya terlepas solat ni (qada)</b> (+5). Kalau awak dah solat tapi lupa tekan, pilih <b>Saya dah solat, tapi lupa rekod</b> (+8 selepas ibu bapa sahkan; 10 ditolak 2 sebab lupa rekod). Lupa rekod boleh ditanda untuk hari ini sahaja.'],
      ['Streak', 'Solat cukup 5 waktu setiap hari. Setiap 7 hari berturut-turut dapat bonus +50, dan 30 hari berturut-turut dapat +300.'],
      ['Misi Cabaran', 'Tab <b>Hajat</b>: tulis satu hadiah yang awak nak dan tekan <b>Hantar hajat</b>. Ibu atau ayah akan namakan misi, tetapkan tarikh tamat dan mata yang perlu dikumpul. Kad di Utama tunjuk <b>berapa hari lagi</b> dan <b>berapa mata lagi</b>. Cepat cukup, cepat dapat hadiah! Tapi kalau tak cukup sebelum tarikh tamat, misi tak berjaya dan awak boleh cuba misi baru. Ibu bapa nampak kedudukan awak dengan adik-beradik, jadi jom berlumba!'],
      ['Masjid Misteri', 'Setiap solat menambah bata. Bila 100 bata siap, tekan masjid awak untuk buka hadiah rahsia daripada ibu bapa. Hadiahnya rahsia sampai ibu bapa dedahkan!'],
      ['Masjid seterusnya', 'Lepas hadiah dibuka, tekan <b>Bina masjid seterusnya</b>. Pilih antara 6 masjid, termasuk Andalusia, Uthmaniyah dan Nusantara yang baru terbuka. Masjid lama kekal dalam galeri, dan ibu bapa tetapkan hadiah baru serta tarikh tamat.'],
      ['Tukar masjid', 'Nak rupa masjid lain? Di <b>Tetapan</b>, tekan <b>Tukar</b> pada Masjid saya. Bata dan mata awak kekal.'],
      ['Rekod', 'Tab <b>Rekod</b> tunjuk 14 hari terakhir, jumlah mata dan galeri masjid yang dah siap.'],
      ['Cuti solat', 'Untuk perempuan: di <b>Tetapan</b>, tekan <b>Cuti solat hari ini</b>. Streak tak putus.'],
      ['Untuk ibu bapa', 'Di <b>Tetapan</b>, tekan <b>Pautkan dengan ibu bapa</b> untuk dapat kod 6 digit. Ibu bapa log masuk familipintar.com › Anakku Hartaku › tab <b>Ibadah</b> › pilih anak, taip kod di bahagian Solat dan tekan <b>Pautkan JomSolat</b> (boleh guna device yang sama). Tiada akaun Famili Pintar? Guna <b>Mod ibu bapa</b> (PIN) di Tetapan.'],
      ['Mod ibu bapa (tanpa akaun)', 'Ibu bapa yang tak guna Famili Pintar: di <b>Tetapan</b>, tekan <b>Buka mod ibu bapa</b>. Kali pertama, tetapkan <b>PIN 4 digit</b> supaya anak tak boleh ubah. Dalam mod ni ibu bapa boleh sahkan solat jemaah dan lupa rekod, luluskan hajat dan tetapkan Misi Cabaran, isi hadiah rahsia dan sasaran masjid, serta dedahkan hadiah. Semuanya disemak di telefon anak. Nak tukar PIN? Tekan <b>Tukar PIN</b> dalam mod ibu bapa. Kalau kemudian pautkan dengan Famili Pintar, mod ni hilang dan misi serta hadiah perlu ditetapkan semula di Famili Pintar.'],
      ['JomZikir sekali', 'Dah dipautkan? Di <b>Tetapan</b>, tekan <b>Pautkan JomZikir juga</b>. JomZikir terbuka dan terus dipautkan kepada ibu bapa yang sama, tak perlu kod lagi. Ibu bapa nampak solat dan zikir awak di tab Ibadah.'],
      ['Tukar telefon?', 'Tukar telefon, pasang semula app, atau app minta isi semula? Jangan risau, rekod awak selamat. Isi nama dan masjid, kemudian tekan <b>Pautkan dengan ibu bapa</b> di Tetapan. Ibu bapa tekan <b>Telefon baru / app minta isi semula?</b> di Famili Pintar dan pilih <b>Pindahkan rekod lama</b>.']
    ]
  };

  var css = document.createElement('style');
  css.textContent =
    '#cgBtn{position:fixed;right:14px;bottom:calc(74px + env(safe-area-inset-bottom));z-index:15;display:inline-flex;align-items:center;gap:6px;background:#fff;color:#0f5b4f;border:1.5px solid #b9dcd3;border-radius:999px;padding:8px 13px;font:800 13px/1 Nunito,system-ui,sans-serif;box-shadow:0 6px 18px rgba(15,30,28,.15);cursor:pointer}' +
    '#cgBtnMula{display:inline-flex;align-items:center;gap:6px;background:#fff;color:#0f5b4f;border:1.5px solid #b9dcd3;border-radius:999px;padding:6px 11px;font:800 12px/1 Nunito,system-ui,sans-serif;flex:none;cursor:pointer}' +
    '#cgLatar{position:fixed;inset:0;z-index:30;background:rgba(15,30,28,.55);display:none;align-items:flex-end;justify-content:center;padding:14px 14px calc(14px + env(safe-area-inset-bottom))}' +
    '#cgLatar.buka{display:flex}' +
    '#cgKad{background:#fff;width:100%;max-width:480px;max-height:84vh;overflow:auto;border-radius:22px;box-shadow:0 18px 40px rgba(15,30,28,.25);padding:20px;font-family:Nunito,system-ui,sans-serif;color:#1f2a28}' +
    '@media(min-width:768px){#cgLatar{align-items:center}}' +
    '#cgKad h2{margin:0;font:800 19px/1.15 "Baloo 2",sans-serif}' +
    '#cgKad .cg-intro{font-size:13.5px;color:#5d6b67;margin:6px 0 14px;line-height:1.5}' +
    '#cgKad ol{list-style:none;margin:0;padding:0;counter-reset:cg}' +
    '#cgKad li{counter-increment:cg;display:flex;gap:12px;padding:10px 0;border-bottom:1px solid #f3ecdc;font-size:13.5px;line-height:1.5}' +
    '#cgKad li:last-child{border-bottom:0}' +
    '#cgKad li::before{content:counter(cg);flex:none;width:26px;height:26px;border-radius:999px;background:#dff0eb;color:#0f5b4f;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:13px}' +
    '#cgKad li b.cg-t{display:block;color:#1f2a28}' +
    '#cgTutup{width:100%;margin-top:14px;background:#0f5b4f;color:#fff;border:0;border-radius:25px;height:48px;font-weight:800;font-size:15px;cursor:pointer}';
  document.head.appendChild(css);

  var latar = document.createElement('div');
  latar.id = 'cgLatar';
  latar.innerHTML = '<div id="cgKad" role="dialog" aria-modal="true" aria-label="' + P.tajuk + '">' +
    '<div style="display:flex;justify-content:space-between;align-items:center"><h2><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0f5b4f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px;margin-right:6px" aria-hidden="true"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>' + P.tajuk + '</h2><button type="button" data-cg-tutup style="background:none;border:0;font-size:28px;color:#94a3b8;cursor:pointer;line-height:1;width:44px;height:44px" aria-label="Tutup">&times;</button></div>' +
    '<p class="cg-intro">' + P.intro + '</p>' +
    '<ol>' + P.langkah.map(function (l) { return '<li><span><b class="cg-t">' + l[0] + '</b>' + l[1] + '</span></li>'; }).join('') + '</ol>' +
    '<button type="button" id="cgTutup" data-cg-tutup>Faham, jom solat!</button></div>';
  function buka() { latar.classList.add('buka'); }
  function tutup() { latar.classList.remove('buka'); try { localStorage.setItem('cg_jomsolat', '1'); } catch (e) {} }
  latar.addEventListener('click', function (e) { if (e.target === latar || e.target.closest('[data-cg-tutup]')) tutup(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && latar.classList.contains('buka')) tutup(); });

  var IKON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg> Cara Guna';
  function butang(dlm) { var b = document.createElement('button'); b.type = 'button'; b.innerHTML = IKON; b.onclick = buka; b.id = dlm ? 'cgBtnMula' : 'cgBtn'; return b; }

  function pasang() {
    document.body.appendChild(latar);
    document.body.appendChild(butang(false));
    var slot = document.getElementById('cgSlot');
    if (slot) slot.appendChild(butang(true));
    // Butang terapung hanya bila bar bawah kelihatan (bukan di skrin Mula)
    var nav = document.getElementById('nav'), fb = document.getElementById('cgBtn');
    function selaras() { fb.style.display = nav && nav.classList.contains('hidden') ? 'none' : ''; }
    selaras(); if (nav) new MutationObserver(selaras).observe(nav, { attributes: true, attributeFilter: ['class'] });
    var sudah = false; try { sudah = localStorage.getItem('cg_jomsolat') === '1'; } catch (e) { sudah = true; }
    if (!sudah) setTimeout(buka, 900);   // kali pertama: buka sendiri sekali
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
  window.bukaCaraGuna = buka;
})();
