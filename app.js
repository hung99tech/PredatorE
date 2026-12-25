/* ===== YOUTUBE MUSIC PLAYER & AUTO-PLAYLIST (YOUTUBE MIX RD) ===== */
let ytMixActive = false;
let mixBuildToken = 0;

function showMusicWidget(show) {
  $("musicWidget").classList.toggle("hidden", !show);
  $("musicFab").classList.toggle("hidden", show);
}

function switchMwTab(tab) {
  ["player", "search", "queue"].forEach((t) => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    $(`mwTab${cap}`).classList.toggle("active", t === tab);
    $(`mwPane${cap}`).classList.toggle("hidden", t !== tab);
  });
}

function extractYouTubeId(input) {
  const s = String(input || "").trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const m = s.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

async function fetchJsonTimeout(url, ms = 6500) {
  const ctrl = new AbortController();
  const id = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, { signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(id);
  }
}

/* ----- Bộ lọc chống trùng bài & đa dạng ca sĩ giống YouTube Mix ----- */
const MIX_SPAM_RE = /\b(karaoke|instrumental|tone nam|tone nu|beat chuan|beat|playlist|tong hop|nonstop|1 hour|1 gio|10 hours|reaction|review|podcast|tutorial|huong dan|teaser|trailer|shorts|mashup|tuyen tap)\b/i;

function normalizePlain(str) {
  return String(str || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeArtistKey(author) {
  const clean = normalizePlain(String(author || "").split(/[\/,|•]/)[0])
    .replace(/\b(official|music|channel|vevo|topic|records|entertainment|studio|media|tv|audio)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return clean || "unknown";
}

function extractCoreSongPhrase(title, author) {
  const authorNorm = normalizeArtistKey(author);
  const parts = String(title || "").split(/[|\-–—]/);
  const kept = [];

  for (const rawPart of parts) {
    const noParens = rawPart
      .replace(/\(.*?\)|\[.*?\]|\{.*?\}/g, " ")
      .replace(/\b(ft|feat|featuring|prod)\.?\s+.*$/i, " ");
    const norm = normalizePlain(noParens)
      .replace(/\b(official|music|video|mv|lyrics?|vietsub|audio|full|hd|4k|ver|version|remix|cover|slowed|reverb|speed\s*up|sped\s*up|live|acoustic|lofi|edit|visualizer|stage|performance|session|karaoke|instrumental|album|track\s*\d+)\b/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!norm) continue;
    // Bỏ phần chỉ là tên kênh/ca sĩ để lấy đúng tên bài hát
    if (authorNorm !== "unknown" && (authorNorm.includes(norm) || norm.includes(authorNorm))) continue;
    kept.push(norm);
  }

  if (kept.length) return kept[0];
  return normalizePlain(String(title || "").replace(/\(.*?\)|\[.*?\]/g, " "))
    .replace(/\b(official|music|video|mv|lyrics?|vietsub|audio|full|hd|4k|ft|feat|remix|cover|slowed|reverb|live|karaoke)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenJaccard(a, b) {
  const sa = new Set(a.split(" ").filter((w) => w.length >= 2));
  const sb = new Set(b.split(" ").filter((w) => w.length >= 2));
  if (!sa.size || !sb.size) return 0;
  let inter = 0;
  sa.forEach((w) => { if (sb.has(w)) inter++; });
  return inter / (sa.size + sb.size - inter);
}

function hasVietnamese(str) {
  return /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(String(str || ""));
}

function filterDiverseCandidates(candidates, seedTrack, existingQueue, maxTotal = 18) {
  const seenIds = new Set(existingQueue.map((x) => x.id));
  const seenCores = existingQueue.map((x) => extractCoreSongPhrase(x.title, x.author)).filter(Boolean);
  const artistCounts = new Map();
  existingQueue.forEach((x) => {
    const ak = normalizeArtistKey(x.author);
    artistCounts.set(ak, (artistCounts.get(ak) || 0) + 1);
  });

  const seedCore = extractCoreSongPhrase(seedTrack.title, seedTrack.author);
  const seedCoreRe = seedCore.length >= 4 ? new RegExp(`\\b${escapeRegex(seedCore)}\\b`) : null;
  const added = [];

  const runPass = (maxPerArtist, strictDuration) => {
    for (const raw of candidates) {
      if (existingQueue.length + added.length >= maxTotal) break;
      if (!raw || !raw.id || seenIds.has(raw.id)) continue;

      const normTitle = normalizePlain(raw.title);
      if (MIX_SPAM_RE.test(normTitle)) continue;

      const dur = Number(raw.duration) || 0;
      if (strictDuration && dur > 0 && (dur < 75 || dur > 600)) continue;

      const core = extractCoreSongPhrase(raw.title, raw.author);
      // Chặn các bản khác (lyrics/cover/slowed/reup) của đúng bài hát gốc hoặc bài đã có trong playlist
      if (seedCoreRe && (seedCoreRe.test(normTitle) || seedCoreRe.test(core))) continue;
      if (core && seenCores.some((sc) => sc === core || (sc.length >= 4 && core.length >= 4 && tokenJaccard(sc, core) >= 0.55))) continue;

      const ak = normalizeArtistKey(raw.author);
      const count = artistCounts.get(ak) || 0;
      if (ak !== "unknown" && count >= maxPerArtist) continue;

      seenIds.add(raw.id);
      if (core) seenCores.push(core);
      artistCounts.set(ak, count + 1);
      added.push({
        id: raw.id,
        title: raw.title || "YouTube Track",
        author: raw.author || "YouTube",
        thumb: raw.thumb || `https://i.ytimg.com/vi/${raw.id}/hqdefault.jpg`,
        duration: dur
      });
    }
  };

  // Lượt 1: tối đa 2 bài mỗi nghệ sĩ (như Mix YouTube trong ảnh)
  runPass(2, true);
  // Lượt 2: nếu còn thiếu bài thì nới nhẹ lên 3 bài mỗi nghệ sĩ nhưng vẫn chặn trùng tên bài
  if (existingQueue.length + added.length < 10) runPass(3, false);

  return added;
}

function mapPipedItems(items) {
  return (items || [])
    .filter((it) => it && it.url && it.url.includes("v="))
    .map((it) => {
      const vid = extractYouTubeId(it.url) || it.url.split("v=")[1].slice(0, 11);
      return {
        id: vid,
        title: it.title || "YouTube Track",
        author: it.uploaderName || "YouTube",
        thumb: it.thumbnail || `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
        duration: it.duration || 0
      };
    });
}

function mapInvidiousItems(items) {
  return (items || [])
    .filter((it) => it && it.videoId)
    .map((it) => ({
      id: it.videoId,
      title: it.title || "YouTube Track",
      author: it.author || "YouTube",
      thumb: (it.videoThumbnails && it.videoThumbnails[0]?.url) || `https://i.ytimg.com/vi/${it.videoId}/hqdefault.jpg`,
      duration: it.lengthSeconds || 0
    }));
}

async function searchRawTracks(query, limit = 12) {
  // 1) YouTube Data API v3 (nếu có key)
  if (settings.ytApiKey && settings.ytApiKey.trim()) {
    try {
      const data = await fetchJsonTimeout(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&videoCategoryId=10&maxResults=${limit}&q=${encodeURIComponent(query)}&key=${encodeURIComponent(settings.ytApiKey.trim())}`
      );
      if (Array.isArray(data.items) && data.items.length) {
        return {
          source: "YouTube Data API",
          items: data.items.map((it) => ({
            id: it.id.videoId,
            title: it.snippet.title,
            author: it.snippet.channelTitle,
            thumb: it.snippet.thumbnails?.medium?.url || `https://i.ytimg.com/vi/${it.id.videoId}/hqdefault.jpg`,
            duration: 0
          }))
        };
      }
    } catch {}
  }

  // 2) Piped API
  for (const base of settings.pipedInstances || []) {
    const clean = base.replace(/\/+$/, "");
    try {
      const data = await fetchJsonTimeout(`${clean}/search?q=${encodeURIComponent(query)}&filter=music_songs`);
      const items = mapPipedItems(data.items).slice(0, limit);
      if (items.length) return { source: "Piped API (ưu tiên không QC)", items };
    } catch {}
  }

  // 3) Invidious API dự phòng
  for (const base of settings.invidiousInstances || []) {
    const clean = base.replace(/\/+$/, "");
    try {
      const data = await fetchJsonTimeout(`${clean}/api/v1/search?q=${encodeURIComponent(query)}&type=video`);
      const items = mapInvidiousItems(data).slice(0, limit);
      if (items.length) return { source: "Invidious API", items };
    } catch {}
  }

  return { source: "", items: [] };
}

/* ----- Tìm kiếm nhạc ----- */
async function searchYouTube() {
  const q = $("mwSearchInput").value.trim();
  if (!q) return;
  switchMwTab("search");
  $("mwSearchStatus").textContent = "Đang tìm trên YouTube...";
  $("mwResults").innerHTML = "";

  // Hỗ trợ dán trực tiếp link YouTube (kể cả link Mix có &list=RD...)
  const directId = extractYouTubeId(q);
  if (directId) {
    let title = `YouTube Video (${directId})`;
    let author = "YouTube";
    try {
      const meta = await fetchJsonTimeout(`https://noembed.com/embed?url=https://www.youtube.com/watch?v=${directId}`, 5000);
      if (meta && meta.title) title = meta.title;
      if (meta && meta.author_name) author = meta.author_name;
    } catch {}
    const item = {
      id: directId,
      title,
      author,
      thumb: `https://i.ytimg.com/vi/${directId}/hqdefault.jpg`,
      duration: 0
    };
    lastSearchResults = [item];
    renderSearchResults(lastSearchResults);
    $("mwSearchStatus").textContent = "Đã nhận diện link YouTube — đang tạo Danh sách kết hợp!";
    playTrackFromSearch(0);
    return;
  }

  const res = await searchRawTracks(q, 12);
  if (!res.items.length) {
    $("mwSearchStatus").innerHTML =
      `Máy chủ tìm kiếm công cộng đang bận/giới hạn. Bạn có thể dán trực tiếp link YouTube vào ô tìm kiếm, thêm YouTube API Key trong Quản trị, hoặc <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(q)}" target="_blank" rel="noopener" style="color:#7ee8ff">mở kết quả trên YouTube</a>.`;
    return;
  }

  lastSearchResults = res.items;
  $("mwSearchStatus").textContent = `Tìm thấy ${res.items.length} bài (${res.source}). Chọn 1 bài để tự tạo Danh sách kết hợp đa dạng!`;
  renderSearchResults(res.items);
}

function renderSearchResults(items) {
  $("mwResults").innerHTML = items.map((it, idx) => `
    <div class="mw-item" data-idx="${idx}">
      <img src="${esc(safeUrl(it.thumb))}" alt="" />
      <div class="mw-item-info">
        <div class="mw-item-title">${esc(it.title)}</div>
        <div class="mw-item-sub">${esc(it.author)}${it.duration ? " • " + fmtTime(it.duration) : ""}</div>
      </div>
      <span class="muted small">▶</span>
    </div>
  `).join("");
  $("mwResults").querySelectorAll(".mw-item").forEach((row) => {
    row.addEventListener("click", () => playTrackFromSearch(Number(row.dataset.idx)));
  });
}

/* ----- Khi chọn 1 bài: chỉ đưa bài đó vào đầu & tự tạo Mix đa dạng như YouTube ----- */
function playTrackFromSearch(idx) {
  const chosen = lastSearchResults[idx];
  if (!chosen) return;

  const autoMix = $("mwAutoFillBtn").checked;
  if (autoMix) {
    // Chỉ giữ bài được chọn (KHÔNG đổ kết quả tìm kiếm trùng lặp vào queue!)
    queue = [chosen];
    queueIndex = 0;
  } else {
    const exist = queue.findIndex((x) => x.id === chosen.id);
    if (exist >= 0) queueIndex = exist;
    else {
      queue.unshift(chosen);
      queueIndex = 0;
    }
  }
  writeLS(STORAGE.QUEUE, queue);
  renderQueue();
  switchMwTab("player");

  const token = ++mixBuildToken;
  loadAndPlayTrack(chosen, { buildMix: autoMix, token });
}

/* ----- Lấy stream audio & danh sách bài gợi ý (RD Mix -> Related -> Smart Mix) ----- */
async function fetchStreamAndRelated(videoId) {
  // Ưu tiên Piped để lấy đồng thời audio không QC + relatedStreams
  for (const base of settings.pipedInstances || []) {
    const clean = base.replace(/\/+$/, "");
    try {
      const data = await fetchJsonTimeout(`${clean}/streams/${videoId}`, 5500);
      const audios = (data.audioStreams || []).filter((a) => a.url);
      audios.sort((a, b) => (b.bitrate || 0) - (a.bitrate || 0));
      return {
        audioUrl: audios.length ? audios[0].url : null,
        related: mapPipedItems(data.relatedStreams)
      };
    } catch {}
  }

  // Dự phòng: lấy video gợi ý từ Invidious
  for (const base of settings.invidiousInstances || []) {
    const clean = base.replace(/\/+$/, "");
    try {
      const data = await fetchJsonTimeout(`${clean}/api/v1/videos/${videoId}`, 5500);
      return { audioUrl: null, related: mapInvidiousItems(data.recommendedVideos) };
    } catch {}
  }

  return { audioUrl: null, related: [] };
}

async function fetchYouTubeMixCandidates(track, preRelated = []) {
  const collected = [];
  const videoId = track.id;

  // Tầng 1: YouTube Mix thật (RD<videoId>) qua Piped
  for (const base of settings.pipedInstances || []) {
    const clean = base.replace(/\/+$/, "");
    try {
      const data = await fetchJsonTimeout(`${clean}/playlists/RD${videoId}`, 6000);
      const items = mapPipedItems(data.relatedStreams);
      if (items.length >= 4) {
        collected.push(...items);
        break;
      }
    } catch {}
  }

  // Tầng 2: YouTube Mix thật (RD<videoId>) qua Invidious
  if (collected.length < 6) {
    for (const base of settings.invidiousInstances || []) {
      const clean = base.replace(/\/+$/, "");
      try {
        const data = await fetchJsonTimeout(`${clean}/api/v1/mixes/RD${videoId}`, 6000);
        const items = mapInvidiousItems(data.videos);
        if (items.length >= 4) {
          collected.push(...items);
          break;
        }
      } catch {}
    }
  }

  // Tầng 3: Bài liên quan (relatedStreams / recommendedVideos)
  if (preRelated && preRelated.length) {
    collected.push(...preRelated);
  }

  // Tầng 4: Nếu vẫn quá ít, tự tìm thêm các MV cùng ca sĩ & cùng dòng nhạc
  if (collected.length < 8) {
    const artist = String(track.author || "").replace(/\b(official|music|channel|topic|vevo)\b/ig, "").split(/[\/,|]/)[0].trim();
    const isVN = hasVietnamese(`${track.title} ${track.author}`);
    const queries = [];
    if (artist) queries.push(`${artist} official music video`);
    queries.push(isVN ? "vpop official music video chill ballad rap" : "official music video chill mix");

    for (const mq of queries) {
      const extra = await searchRawTracks(mq, 12);
      collected.push(...extra.items);
      if (collected.length >= 16) break;
    }
  }

  return collected;
}

async function populateMixInBackground(track, preRelated, token) {
  if (!$("mwAutoFillBtn").checked || token !== mixBuildToken) return;
  const rawCandidates = await fetchYouTubeMixCandidates(track, preRelated);
  if (token !== mixBuildToken) return;

  const diverse = filterDiverseCandidates(rawCandidates, track, queue, 18);
  if (diverse.length) {
    queue.push(...diverse);
    writeLS(STORAGE.QUEUE, queue);
    renderQueue();
    toast(`Đã tạo Danh sách kết hợp (${queue.length} bài đa dạng)`);
  }
}

function stopCurrentPlayback() {
  ytMixActive = false;
  const audio = $("mwAudio");
  audio.pause();
  audio.removeAttribute("src");
  if (ytProgressTimer) { clearInterval(ytProgressTimer); ytProgressTimer = null; }
  $("mwYtContainer").innerHTML = "";
  ytPlayer = null;
}

async function loadAndPlayTrack(track, opts = {}) {
  if (!track) return;
  const token = opts.token || ++mixBuildToken;
  const shouldBuildMix = Boolean(opts.buildMix) || ($("mwAutoFillBtn").checked && queue.length - queueIndex <= 2);

  stopCurrentPlayback();

  $("mwNowTitle").textContent = track.title;
  $("mwMiniTitle").textContent = track.title;
  $("mwNowMeta").textContent = `${track.author || "YouTube"} • Đang tải & tạo mix...`;
  $("mwThumb").src = safeUrl(track.thumb);
  $("mwProgress").value = 0;
  $("mwTimeCur").textContent = "0:00";
  $("mwTimeDur").textContent = track.duration ? fmtTime(track.duration) : "0:00";
  renderQueue();

  const { audioUrl, related } = await fetchStreamAndRelated(track.id);
  if (token !== mixBuildToken) return;

  if (shouldBuildMix) {
    // Tạo danh sách kết hợp song song (không chặn phát bài đầu)
    populateMixInBackground(track, related, token);
  }

  // Ưu tiên 1: Audio stream trực tiếp từ Piped (không quảng cáo video)
  if (audioUrl) {
    activePlayMode = "audio";
    $("mwModeBadge").textContent = "Mix • No-Ads";
    $("mwYtContainer").classList.add("hidden");
    const audio = $("mwAudio");
    audio.src = audioUrl;
    audio.volume = Number($("mwVolume").value) || 0.8;
    audio.play().catch(() => {});
    $("mwNowMeta").textContent = `${track.author || "YouTube"} • Audio trực tiếp`;
    $("mwPlayBtn").textContent = "⏸";
    $("mwMiniPlayBtn").textContent = "⏸";
    return;
  }

  // Ưu tiên 2: Embed youtube-nocookie.com
  // Nếu queue chưa có bài mix nào (do Piped/Invidious bận), bật luôn Mix RD<id> gốc của YouTube!
  const useNativeMix = $("mwAutoFillBtn").checked && queue.length <= 1;
  activePlayMode = "iframe";
  $("mwModeBadge").textContent = useNativeMix ? "YT Mix • NoCookie" : "YT NoCookie";
  $("mwNowMeta").textContent = useNativeMix
    ? `${track.author || "YouTube"} • Danh sách kết hợp gốc YouTube`
    : `${track.author || "YouTube"} • Embed sạch cookie`;
  $("mwYtContainer").classList.toggle("hidden", !videoVisible);
  loadYouTubeIframePlayer(track.id, useNativeMix);
  $("mwPlayBtn").textContent = "⏸";
  $("mwMiniPlayBtn").textContent = "⏸";
}

function loadYouTubeIframePlayer(videoId, useNativeMix = false) {
  ytMixActive = Boolean(useNativeMix);
  const wrap = $("mwYtContainer");
  wrap.innerHTML = `<div id="ytInnerPlayer"></div>`;

  const playerVars = { autoplay: 1, rel: 0, modestbranding: 1, playsinline: 1 };
  if (ytMixActive) {
    playerVars.listType = "playlist";
    playerVars.list = `RD${videoId}`;
  }

  const init = () => {
    ytPlayer = new YT.Player("ytInnerPlayer", {
      host: "https://www.youtube-nocookie.com",
      videoId,
      playerVars,
      events: {
        onReady: (e) => {
          e.target.setVolume(Math.round((Number($("mwVolume").value) || 0.8) * 100));
          e.target.playVideo();
          ytProgressTimer = setInterval(() => {
            if (ytPlayer && ytPlayer.getCurrentTime && ytPlayer.getDuration) {
              const cur = ytPlayer.getCurrentTime() || 0;
              const dur = ytPlayer.getDuration() || 0;
              $("mwTimeCur").textContent = fmtTime(cur);
              $("mwTimeDur").textContent = fmtTime(dur);
              if (dur > 0) $("mwProgress").value = Math.round((cur / dur) * 100);
            }
          }, 800);
        },
        onStateChange: (e) => {
          if (e.data === YT.PlayerState.ENDED && !ytMixActive) playNext();
          if (e.data === YT.PlayerState.PLAYING) {
            $("mwPlayBtn").textContent = "⏸";
            $("mwMiniPlayBtn").textContent = "⏸";
            // Đồng bộ tên bài + ảnh bìa khi YouTube Mix gốc tự chuyển bài
            if (ytMixActive && ytPlayer.getVideoData) {
              const vd = ytPlayer.getVideoData();
              if (vd && vd.video_id && vd.title) {
                $("mwNowTitle").textContent = vd.title;
                $("mwMiniTitle").textContent = vd.title;
                $("mwNowMeta").textContent = `${vd.author || "YouTube"} • Danh sách kết hợp gốc YouTube`;
                $("mwThumb").src = `https://i.ytimg.com/vi/${vd.video_id}/hqdefault.jpg`;
              }
            }
          }
          if (e.data === YT.PlayerState.PAUSED) {
            $("mwPlayBtn").textContent = "▶";
            $("mwMiniPlayBtn").textContent = "▶";
          }
        }
      }
    });
  };

  if (window.YT && window.YT.Player) {
    init();
    return;
  }
  if (!document.getElementById("ytIframeApiScript")) {
    const tag = document.createElement("script");
    tag.id = "ytIframeApiScript";
    tag.src = "https://www.youtube.com/iframe_api";
    window.onYouTubeIframeAPIReady = () => { ytApiReady = true; init(); };
    document.head.appendChild(tag);
  } else {
    const listParam = ytMixActive ? `&listType=playlist&list=RD${esc(videoId)}` : "";
    wrap.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${esc(videoId)}?autoplay=1&rel=0&modestbranding=1${listParam}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
  }
}

function togglePlayPause() {
  if (activePlayMode === "audio") {
    const a = $("mwAudio");
    if (!a.src && queue.length) return loadAndPlayTrack(queue[queueIndex >= 0 ? queueIndex : 0]);
    if (a.paused) { a.play(); $("mwPlayBtn").textContent = "⏸"; $("mwMiniPlayBtn").textContent = "⏸"; }
    else { a.pause(); $("mwPlayBtn").textContent = "▶"; $("mwMiniPlayBtn").textContent = "▶"; }
  } else if (activePlayMode === "iframe" && ytPlayer && ytPlayer.getPlayerState) {
    const st = ytPlayer.getPlayerState();
    if (st === 1) ytPlayer.pauseVideo();
    else ytPlayer.playVideo();
  } else if (queue.length) {
    queueIndex = queueIndex >= 0 ? queueIndex : 0;
    loadAndPlayTrack(queue[queueIndex]);
  }
}

function playNext() {
  if (activePlayMode === "iframe" && ytMixActive && ytPlayer && ytPlayer.nextVideo) {
    ytPlayer.nextVideo();
    return;
  }
  if (!queue.length) return;
  if (repeatOn && queueIndex >= 0) return loadAndPlayTrack(queue[queueIndex]);
  if (shuffleOn && queue.length > 1) {
    let next = queueIndex;
    while (next === queueIndex) next = Math.floor(Math.random() * queue.length);
    queueIndex = next;
  } else {
    queueIndex = (queueIndex + 1) % queue.length;
  }
  loadAndPlayTrack(queue[queueIndex]);
}

function playPrev() {
  if (activePlayMode === "iframe" && ytMixActive && ytPlayer && ytPlayer.previousVideo) {
    ytPlayer.previousVideo();
    return;
  }
  if (!queue.length) return;
  queueIndex = (queueIndex - 1 + queue.length) % queue.length;
  loadAndPlayTrack(queue[queueIndex]);
}

function renderQueue() {
  $("mwQueueCount").textContent = queue.length;
  const box = $("mwQueueList");
  if (!queue.length) {
    box.innerHTML = `<div class="muted small">Playlist trống. Hãy tìm và chọn 1 bài hát để tự động tạo Danh sách kết hợp đa dạng!</div>`;
    return;
  }
  box.innerHTML = queue.map((t, idx) => `
    <div class="mw-item ${idx === queueIndex ? "playing" : ""}" data-qidx="${idx}">
      <img src="${esc(safeUrl(t.thumb))}" alt="" />
      <div class="mw-item-info">
        <div class="mw-item-title">${esc(t.title)}</div>
        <div class="mw-item-sub">${esc(t.author || "YouTube")}${t.duration ? " • " + fmtTime(t.duration) : ""}</div>
      </div>
      <button class="icon-btn sm" data-qdel="${idx}" type="button" title="Xóa">×</button>
    </div>
  `).join("");

  box.querySelectorAll(".mw-item").forEach((row) => {
    row.addEventListener("click", (e) => {
      if (e.target.closest("[data-qdel]")) return;
      queueIndex = Number(row.dataset.qidx);
      loadAndPlayTrack(queue[queueIndex]);
    });
  });
  box.querySelectorAll("[data-qdel]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.qdel);
      queue.splice(idx, 1);
      if (idx === queueIndex) queueIndex = -1;
      else if (idx < queueIndex) queueIndex--;
      writeLS(STORAGE.QUEUE, queue);
      renderQueue();
    });
  });
}
