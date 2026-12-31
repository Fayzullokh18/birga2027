// Qo‘shiqlar YouTube’dagi rasmiy videolardan ijro etiladi. Ular ochilmasa, o‘z qo‘ng‘iroqcha kuyimiz yangraydi.
const Sound = (() => {
  let ac, player, ready = false, started = false, want, boxTimer, fail = false;
  const ctx = () => { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); return ac; };
  function note(f, t, d, v, out, type = "sine") { const a = ctx(), o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(out || a.destination); o.start(t); o.stop(t + d + .05); }
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  // O‘zimiz yozgan sokin vals: akkordlar ustida qo‘ng‘iroqcha
  const CH = [[57, 64, 69, 72], [53, 60, 69, 72], [48, 60, 67, 76], [55, 62, 67, 71]], ME = [[76, 0, 72], [77, 76, 72], [79, 0, 76], [74, 71, 0], [81, 0, 79], [77, 0, 81], [79, 76, 72], [74, 0, 71]];
  function box(out, bars, at) { const a = ctx(), t0 = at || a.currentTime + .05, b = .42; for (let i = 0; i < bars; i++) { const c = CH[i % 4], m = ME[i % 8], t = t0 + i * b * 3; note(hz(c[0]), t, 1.4, .12, out, "triangle"); note(hz(c[1]), t + b, .9, .05, out); note(hz(c[2]), t + b * 2, .9, .05, out); m.forEach((n, j) => { if (n) { note(hz(n), t + j * b, 1.7, .11, out); note(hz(n + 12), t + j * b, .8, .025, out); } }); } return bars * b * 3; }
  function boxLoop() { if (boxTimer) return; const go = () => { const d = box(null, 8); boxTimer = setTimeout(go, d * 1000); }; go(); }
  const vid = u => (String(u || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/) || [])[1];
  const songs = { 1: { id: "NheEeXYhNCk", s: 0 }, 2: { id: "d_knc8NRbRc", s: 15, e: 64 } };
  function setup(set) { if (!set.qoshiq2) return; [1, 2].forEach(n => { const v = vid(set["qoshiq" + n]); if (v) songs[n].id = v; const s = parseInt(set["boshlanish" + n], 10); if (s >= 0) songs[n].s = s; const e = parseInt(set["tugash" + n], 10); songs[n].e = e > songs[n].s ? e : undefined; }); if (ready && !started) player.cueVideoById(clip(1)); }
  const clip = n => ({ videoId: songs[n].id, startSeconds: songs[n].s, ...(songs[n].e ? { endSeconds: songs[n].e } : {}) });
  function broken() { if (fail) return; fail = true; document.getElementById("tv").classList.add("off"); if (started) boxLoop(); }
  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player("yt", { width: 200, height: 200, videoId: songs[1].id, playerVars: { playsinline: 1, rel: 0, start: songs[1].s, origin: location.origin }, events: {
      onReady: () => { ready = true; if (started) play(want); },
      onStateChange: e => { if (e.data === 0 && want) player.loadVideoById(clip(want)); },
      onError: broken } });
  };
  const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; sc.onerror = () => broken(); document.head.append(sc);
  function play(n, again) { const first = !started; started = true; ctx(); if (fail) return boxLoop(); if (!ready) { want = n; setTimeout(() => { if (!ready) broken(); }, 6000); return; } if (first && n === 1 || want === n && !again) player.playVideo(); else player.loadVideoById(clip(n)); want = n; }
  const fx = { pop: () => note(620, ctx().currentTime, .12, .08), ding: () => { const t = ctx().currentTime; note(1046, t, .5, .08); note(1568, t + .08, .6, .06); }, bad: () => note(130, ctx().currentTime, .35, .16, null, "sawtooth"), win: () => { const t = ctx().currentTime;[523, 659, 784, 1046].forEach((f, i) => note(f, t + i * .11, .6, .09)); } };
  return { play, setup, box, ctx, fx: n => { try { if (started) fx[n](); } catch (e) { } } };
})();
