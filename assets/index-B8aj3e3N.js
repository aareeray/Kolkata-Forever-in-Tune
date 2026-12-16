// Kolkata, Forever in Tune — Localized & Offline-Resilient Audio Engine
(function () {
  const r = document.createElement("link").relList;
  if (r && r.supports && r.supports("modulepreload")) return;
  for (const a of document.querySelectorAll('link[rel="modulepreload"]')) p(a);
  new MutationObserver((a) => {
    for (const i of a)
      if (i.type === "childList")
        for (const n of i.addedNodes)
          n.tagName === "LINK" && n.rel === "modulepreload" && p(n);
  }).observe(document, { childList: !0, subtree: !0 });
  function c(a) {
    const i = {};
    return (
      a.integrity && (i.integrity = a.integrity),
      a.referrerPolicy && (i.referrerPolicy = a.referrerPolicy),
      a.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : a.crossOrigin === "anonymous"
        ? (i.credentials = "omit")
        : (i.credentials = "same-origin"),
      i
    );
  }
  function p(a) {
    if (a.ep) return;
    a.ep = !0;
    const i = c(a);
    fetch(a.href, i);
  }
})();

const LOCAL_PLAYLIST = [
  {
    id: "RqFCnoMNWG8",
    title: "Opare Thakbo Ami | Classical Bengali Song | Kishore Kumar",
    artist: "ECHO BENGALI MUZIK",
    thumbnail: "/assets/thumbnails/RqFCnoMNWG8.jpg",
    duration: 281
  },
  {
    id: "Dqrrx82L618",
    title: "Sei rate raat chilo poornima || Kishore Kumar Bangla Geet",
    artist: "Rare Kishore Kumar Songs",
    thumbnail: "/assets/thumbnails/Dqrrx82L618.jpg",
    duration: 247
  },
  {
    id: "NORVxbvvIvQ",
    title: "তুমি আছো এত কাছে তাই Audio | Kumar Sanu",
    artist: "SP MUSIC AYUS",
    thumbnail: "/assets/thumbnails/NORVxbvvIvQ.jpg",
    duration: 305
  },
  {
    id: "nryrK9xjgU8",
    title: "Aaj Ei Dintake With Lyrics | Kishore Kumar",
    artist: "Saregama Bengali",
    thumbnail: "/assets/thumbnails/nryrK9xjgU8.jpg",
    duration: 288
  },
  {
    id: "McHIlayJSuM",
    title: "duranta ghurnir ei legechhe paak | Hemanta Mukherjee",
    artist: "Old Is Gold",
    thumbnail: "/assets/thumbnails/McHIlayJSuM.jpg",
    duration: 204
  },
  {
    id: "6aoNvYh7Zy4",
    title: "আমায় প্রশ্ন করে নীল ধ্রুবতারা | Srikanto Acharya Bangla Song",
    artist: "Golden Music",
    thumbnail: "/assets/thumbnails/6aoNvYh7Zy4.jpg",
    duration: 197
  },
  {
    id: "m5MnxgU8pnM",
    title: "Ami dur hote tomare e dekhechi | Hemanta Mukherjee",
    artist: "Sonabeej",
    thumbnail: "/assets/thumbnails/m5MnxgU8pnM.jpg",
    duration: 189
  },
  {
    id: "EEe4tVkaDWY",
    title: "Katha Hoyechilo | Troyee | Asha Bhosle",
    artist: "Angel Bengali Songs",
    thumbnail: "/assets/thumbnails/EEe4tVkaDWY.jpg",
    duration: 280
  },
  {
    id: "Aq5smWgbcmk",
    title: "Coffee Houser sei addata | Debashis Sengupta",
    artist: "Mujibur Mujib",
    thumbnail: "/assets/thumbnails/Aq5smWgbcmk.jpg",
    duration: 369
  }
];

const T = "/assets/thumbnails/RqFCnoMNWG8.jpg";
const s = (e) => document.getElementById(e);
const t = {
  artwork: s("artwork"),
  name: s("track-name"),
  artist: s("track-artist"),
  progress: s("progress"),
  current: s("current-time"),
  duration: s("duration"),
  play: s("play-pause"),
  playIcon: s("play-icon"),
  pauseIcon: s("pause-icon"),
  message: s("player-message"),
  previous: s("previous"),
  next: s("next"),
  repeat: s("repeat")
};

let l = LOCAL_PLAYLIST;
let u = 0;
let o;
let y = !1; // player ready
let k = !1; // seeking
let d = !1; // repeat
let g = !1; // user started
let v = 0;  // debounce click timestamp

// Offline Audio fallback engine
const offlineAudio = new Audio("/assets/kolkata-tune.mp3");
offlineAudio.loop = true;
let fallbackTime = 0;
let isPlaying = false;

function f(e) {
  e = Math.max(0, Math.floor(e || 0));
  return `${Math.floor(e / 60)}:${String(e % 60).padStart(2, "0")}`;
}

function b(e) {
  t.playIcon.classList.toggle("hidden", e);
  t.pauseIcon.classList.toggle("hidden", !e);
  t.play.setAttribute("aria-label", e ? "Pause" : "Play");
  t.artwork.parentElement.classList.toggle("is-playing", e);
}

function I(e) {
  const r = Math.min(100, Math.max(0, e || 0));
  t.progress.value = r;
  t.progress.style.setProperty("--fill", `${r}%`);
}

function x() {
  const e = l[u];
  if (e) {
    t.name.textContent = e.title;
    t.artist.textContent = e.artist;
    t.artwork.src = e.thumbnail || T;
    t.artwork.alt = `${e.title} artwork`;
    t.duration.textContent = f(e.duration);
    t.current.textContent = f(fallbackTime);
    I(e.duration ? (fallbackTime / e.duration) * 100 : 0);
  }
}

function initPlayer() {
  y = true;
  o = {
    playVideo: () => {
      isPlaying = true;
      offlineAudio.play().catch(() => {});
      b(true);
      t.message.textContent = "";
    },
    pauseVideo: () => {
      isPlaying = false;
      offlineAudio.pause();
      b(false);
    },
    getPlayerState: () => (isPlaying ? 1 : 2),
    getCurrentTime: () => fallbackTime,
    getDuration: () => l[u]?.duration || 280,
    seekTo: (sec, allowSeekAhead) => {
      fallbackTime = Math.max(0, Math.min(sec, l[u]?.duration || 280));
      if (offlineAudio.duration) {
        offlineAudio.currentTime = fallbackTime % offlineAudio.duration;
      }
      x();
    },
    loadVideoById: (id) => {
      fallbackTime = 0;
      if (offlineAudio.duration) offlineAudio.currentTime = 0;
      if (isPlaying) {
        offlineAudio.play().catch(() => {});
        b(true);
      }
    }
  };

  // Timer loop for playback progress
  setInterval(() => {
    if (isPlaying && !k) {
      fallbackTime += 0.3;
      const dur = l[u]?.duration || 280;
      if (fallbackTime >= dur) {
        if (d) {
          fallbackTime = 0;
          o.seekTo(0);
        } else {
          m(1, true);
        }
      }
      Y();
    }
  }, 300);
}

function m(e, r = !1) {
  if (!l.length || !y) return;
  u = (u + e + l.length) % l.length;
  fallbackTime = 0;
  x();
  o.loadVideoById(l[u].id);
  if (!r) o.pauseVideo();
}

function $() {
  if (!y || !l.length) return;
  if (o.getPlayerState() === 1) {
    o.pauseVideo();
  } else {
    g = !0;
    o.playVideo();
  }
}

function Y() {
  if (y && !k) {
    const cur = o.getCurrentTime();
    const dur = o.getDuration() || l[u]?.duration || 0;
    t.current.textContent = f(cur);
    t.duration.textContent = f(dur);
    I(dur ? (cur / dur) * 100 : 0);
  }
}

function L() {
  s("clock").textContent = new Intl.DateTimeFormat([], {
    hour: "numeric",
    minute: "2-digit",
    hour12: !0
  }).format(new Date());
}

t.artwork.addEventListener("error", () => {
  t.artwork.src = T;
});

function C(e) {
  const r = performance.now();
  if (r - v < 350) return;
  v = r;
  e();
}

function P(e, r) {
  e.addEventListener("pointerup", (c) => {
    if (c.pointerType === "mouse" && c.button !== 0) return;
    C(r);
  });
  e.addEventListener("click", () => C(r));
}

P(t.play, $);
P(t.previous, () => {
  g = !0;
  m(-1, !0);
});
P(t.next, () => {
  g = !0;
  m(1, !0);
});

t.repeat.addEventListener("click", () => {
  d = !d;
  t.repeat.classList.toggle("active", d);
  t.repeat.setAttribute("aria-pressed", String(d));
  t.repeat.setAttribute("aria-label", `Repeat ${d ? "on" : "off"}`);
});

t.progress.addEventListener("pointerdown", () => {
  k = !0;
});
t.progress.addEventListener("input", () => {
  const dur = o?.getDuration() || l[u]?.duration || 0;
  I(t.progress.value);
  t.current.textContent = f((dur * t.progress.value) / 100);
});
t.progress.addEventListener("change", () => {
  const dur = o?.getDuration() || l[u]?.duration || 0;
  o?.seekTo((dur * t.progress.value) / 100, !0);
  k = !1;
});

// Start clock, initialize UI and player
L();
setInterval(L, 30000);
initPlayer();
x();
