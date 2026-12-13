(function () {
  "use strict";

  var key = document.body.dataset.demo;
  if (!key) return;
  var config = window.AIIDC_VIDEO_CONFIG && window.AIIDC_VIDEO_CONFIG[key];
  if (!config) return;

  var youtubeIdIsValid = typeof config.youtubeId === "string" && /^[A-Za-z0-9_-]{11}$/.test(config.youtubeId);
  var mp4IsValid = isMediaUrl(config.mp4Url, /\.mp4(?:$|[?#])/i);
  var posterIsValid = isMediaUrl(config.poster, /\.(?:jpe?g|png|webp)(?:$|[?#])/i);
  var captionsIsValid = isMediaUrl(config.captions, /\.vtt(?:$|[?#])/i);

  var media = document.querySelector("[data-media]");
  var status = document.querySelector("[data-video-status]");
  var actions = document.querySelector("[data-video-actions]");
  if (youtubeIdIsValid) {
    var frame = document.createElement("iframe");
    frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(config.youtubeId);
    frame.title = "Vídeo da demonstração " + key.toUpperCase();
    frame.loading = "lazy";
    frame.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    media.replaceChildren(frame);
    media.classList.add("media-frame--ready");
    status.textContent = "Vídeo disponível";

    var youtubeLink = document.createElement("a");
    youtubeLink.className = "button button--primary";
    youtubeLink.href = "https://youtu.be/" + encodeURIComponent(config.youtubeId);
    youtubeLink.textContent = "Ver no YouTube";
    youtubeLink.rel = "noopener noreferrer";
    actions.appendChild(youtubeLink);
  }
  if (!youtubeIdIsValid && mp4IsValid) {
    var video = document.createElement("video");
    video.src = config.mp4Url;
    video.controls = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";
    if (posterIsValid) video.poster = config.poster;
    if (captionsIsValid) {
      var track = document.createElement("track");
      track.kind = "captions";
      track.srclang = "pt-PT";
      track.label = "Português";
      track.src = config.captions;
      track.default = true;
      video.appendChild(track);
    }
    video.setAttribute("aria-label", key === "overview" ? "Vídeo de visão geral do percurso" : "Vídeo da demonstração " + key.toUpperCase());
    media.replaceChildren(video);
    media.classList.add("media-frame--ready");
    status.textContent = "Vídeo disponível";
  }
  if (mp4IsValid) {
    var mp4Link = document.createElement("a");
    mp4Link.className = "button";
    mp4Link.href = config.mp4Url;
    mp4Link.textContent = "Descarregar MP4";
    mp4Link.rel = "noopener noreferrer";
    mp4Link.setAttribute("download", "");
    actions.appendChild(mp4Link);
  }
  if (!youtubeIdIsValid && !mp4IsValid) actions.hidden = true;

  // Sem valor confirmado, mantém-se o texto de reserva escrito no HTML de cada página.
  setText("[data-duration]", config.duration);
  setText("[data-version]", config.version);
  setText("[data-date]", formatDate(config.date));

  function isMediaUrl(value, extension) {
    if (typeof value !== "string") return false;
    try {
      var url = new URL(value, window.location.href);
      var isLocalPath = /^\/[^/]/.test(value);
      return (isLocalPath || url.protocol === "https:") && extension.test(url.href);
    } catch (error) {
      return false;
    }
  }
  function setText(selector, value) {
    var element = document.querySelector(selector);
    if (element && value) element.textContent = value;
  }
  function formatDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    var parts = value.split("-").map(Number);
    var date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    if (date.getUTCFullYear() !== parts[0] || date.getUTCMonth() !== parts[1] - 1 || date.getUTCDate() !== parts[2]) return null;
    return new Intl.DateTimeFormat("pt-PT", { dateStyle: "long", timeZone: "UTC" }).format(date);
  }
})();
