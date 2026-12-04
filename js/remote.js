(function () {
  // Video remote: tap a phone to an NFC tag (or scan a QR code) -> the phone opens remote.html -> it sends "play"
  // through the ntfy.sh relay on a private topic (jre-rc-<random key>) -> this board plays the teacher's video full screen.
  // The video is saved on this board only (IndexedDB key "remvideo", as a data URL), never in the public site,
  // because it can show the teacher. Only the word "play" and a time travel through ntfy.sh.
  const TB = window.TB;
  const { $, store, imgStore, openDlg, closeDlg, toast } = TB;
  const RELAY = 'https://ntfy.sh/';
  const remKey = () => { let k = store.get('remkey', ''); if (!k) { k = Array.from({ length: 16 }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random() * 31)]).join(''); store.set('remkey', k); } return k; };
  const remBase = () => location.origin + location.pathname.replace(/[^\/]*$/, '') + 'remote.html';
  const remUrl = () => remBase() + '?k=' + remKey();
  let hasVideo = false, hasSound = false, es = null, seen = new Set();

  // ---------- full-screen player ----------
  const ov = document.createElement('div'); ov.className = 'remov'; ov.hidden = true;
  ov.innerHTML = '<video playsinline></video><button class="tool remx" aria-label="Close video">Close</button><div class="remsnd" hidden>Tap for sound</div>';
  document.body.appendChild(ov);
  const vid = ov.querySelector('video');
  let safety = null;
  function closeVideo() { clearTimeout(safety); vid.pause(); vid.removeAttribute('src'); vid.load(); ov.hidden = true; }
  // backup: close shortly after the video's length even if the browser never says it ended (or it could not play)
  vid.onloadedmetadata = () => { clearTimeout(safety); if (isFinite(vid.duration) && vid.duration > 0) safety = setTimeout(closeVideo, (vid.duration + 3) * 1000); };
  vid.onerror = () => { closeVideo(); toast('The video could not play on this board'); };
  ov.querySelector('.remx').onclick = e => { e.stopPropagation(); closeVideo(); };
  ov.onclick = () => { if (vid.muted) { vid.muted = false; ov.querySelector('.remsnd').hidden = true; } };
  vid.onended = () => setTimeout(closeVideo, 600);
  async function playVideo() {
    const data = await imgStore.get('remvideo'); if (!data) { toast('No video saved yet: More, Video remote'); return; }
    vid.src = data; vid.muted = TB.audio && TB.audio.isMuted && TB.audio.isMuted(); vid.currentTime = 0; ov.hidden = false;
    ov.querySelector('.remsnd').hidden = true;
    try { await vid.play(); }
    catch (e) {   // the browser blocks sound until someone has tapped the board: play muted, a tap turns the sound on
      vid.muted = true; ov.querySelector('.remsnd').hidden = false;
      try { await vid.play(); } catch (x) { closeVideo(); toast('The video could not play on this board'); }
    }
  }
  TB.remotePlay = playVideo;

  // ---------- sound effect (a second tag: remote.html?a=sound), no picture, just the sound ----------
  const snd = new Audio();
  async function playSound() {
    const data = await imgStore.get('remsound'); if (!data) { toast('No sound saved yet: More, Video remote'); return; }
    if (TB.audio && TB.audio.isMuted && TB.audio.isMuted()) { toast('Board sound is muted'); return; }
    snd.pause(); snd.src = data; snd.currentTime = 0;
    try { await snd.play(); } catch (e) { toast('Tap the board once so it is allowed to play sounds'); }
  }
  TB.remoteSound = playSound;

  // ---------- listen for the phone ----------
  function listen() {
    if (es) { es.close(); es = null; }
    if ((!hasVideo && !hasSound) || typeof EventSource === 'undefined') return;
    es = new EventSource(RELAY + 'jre-rc-' + remKey() + '/sse?since=' + Math.floor(Date.now() / 1000));
    es.onmessage = e => {
      let m, d; try { m = JSON.parse(e.data); if (m.event && m.event !== 'message') return; d = JSON.parse(m.message); } catch (x) { return; }
      if (seen.has(m.id)) return; seen.add(m.id);
      const fresh = !m.time || Date.now() / 1000 - m.time < 60;   // ignore old taps after a reconnect
      if (d && d.k === 'play' && fresh) playVideo();
      if (d && d.k === 'sound' && fresh) playSound();
    };
  }

  // ---------- setup dialog ----------
  function remDlg() {
    openDlg('Video remote', body => {
      const url = remUrl();
      body.innerHTML =
        '<p>Tap your phone to an NFC tag (or scan the QR code) and your video plays on this board. The video is saved on this board only, never on your website.</p>' +
        '<p><b>1. Pick the video</b></p><div class="r"><button class="tool" id="remPick">' + (hasVideo ? 'Change video' : 'Pick a video') + '</button>' +
        '<button class="tool" id="remPlay">Play now</button><button class="tool" id="remDel">Remove video</button><input type="file" id="remFile" accept="video/*" hidden></div><p id="remMsg"></p>' +
        '<p><b>Sound effect</b> (a second tag)</p><div class="r"><button class="tool" id="sndPick">' + (hasSound ? 'Change sound' : 'Pick a sound') + '</button>' +
        '<button class="tool" id="sndPlay">Play sound</button><button class="tool" id="sndDel">Remove sound</button><input type="file" id="sndFile" accept="audio/*" hidden></div><p id="sndMsg"></p>' +
        '<p><b>2. Your phone link</b> (keep it private: anyone with it can start the video)</p>' +
        '<div class="remqr" id="remQr"></div><p class="remurl" id="remUrl"></p><div class="r"><button class="tool" id="remCopy">Copy link</button></div>' +
        '<p>Scan this QR code once with your iPhone camera and open it. After that your phone remembers it, and the short address <b id="remShort"></b> works too.</p>' +
        '<p><b>3. iPhone and NFC tag</b>: Shortcuts app, Automation, +, NFC, Scan your tag, Run Immediately, New Blank Automation, add Open URLs, and type the short address above.</p>' +
        '<p>For the sound effect, set up a second tag the same way with <b id="sndShort"></b></p>';
      $('remUrl').textContent = url;
      $('remShort').textContent = remBase().replace(/^https?:\/\//, '');
      $('sndShort').textContent = remBase().replace(/^https?:\/\//, '').replace(/remote\.html$/, 'sound.html');
      $('remQr').innerHTML = TB.qrSvg(url);
      $('remPlay').hidden = $('remDel').hidden = !hasVideo;
      $('sndPlay').hidden = $('sndDel').hidden = !hasSound;
      $('sndPick').onclick = () => $('sndFile').click();
      $('sndFile').onchange = e => {
        const f = e.target.files[0]; e.target.value = ''; if (!f) return;
        if (f.size > 10 * 1024 * 1024) { $('sndMsg').textContent = 'That sound is too big (over 10 MB). Try a shorter one.'; return; }
        $('sndMsg').textContent = 'Saving...';
        const r = new FileReader();
        r.onload = async () => {
          const ok = await imgStore.set('remsound', r.result);
          hasSound = !!ok; listen();
          $('sndMsg').textContent = ok ? 'Sound saved on this board.' : 'Could not save the sound (board storage is full).';
          if (ok) remDlg();
        };
        r.readAsDataURL(f);
      };
      $('sndPlay').onclick = () => playSound();
      $('sndDel').onclick = async () => { if (!confirm('Remove the sound from this board?')) return; await imgStore.del('remsound'); hasSound = false; listen(); remDlg(); };
      $('remPick').onclick = () => $('remFile').click();
      $('remFile').onchange = e => {
        const f = e.target.files[0]; e.target.value = ''; if (!f) return;
        if (f.size > 40 * 1024 * 1024) { $('remMsg').textContent = 'That video is too big (over 40 MB). Try a shorter one.'; return; }
        $('remMsg').textContent = 'Saving...';
        const r = new FileReader();
        r.onload = async () => {
          const ok = await imgStore.set('remvideo', r.result);
          hasVideo = !!ok; store.set('remhas', ok ? 1 : 0); listen();
          $('remMsg').textContent = ok ? 'Video saved on this board.' : 'Could not save the video (board storage is full).';
          if (ok) remDlg();
        };
        r.readAsDataURL(f);
      };
      $('remPlay').onclick = () => { closeDlg(); playVideo(); };
      $('remDel').onclick = async () => { if (!confirm('Remove the video from this board?')) return; await imgStore.del('remvideo'); hasVideo = false; store.set('remhas', 0); listen(); remDlg(); };
      $('remCopy').onclick = () => { try { navigator.clipboard.writeText(url).then(() => toast('Link copied')); } catch (e) { toast('Copy did not work; type the link'); } };
    });
  }
  if ($('remBtn')) $('remBtn').onclick = () => { $('moreMenu').classList.remove('show'); remDlg(); };

  Promise.all([imgStore.get('remvideo'), imgStore.get('remsound')]).then(([v, s]) => { hasVideo = !!v; hasSound = !!s; listen(); });
})();
