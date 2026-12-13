/* =========================================================
   Prabha.org — site script
   1) mobile menu
   2) News & Events: reads assets/events.js and draws the lists
   You normally never need to edit this file.
   To add news/events, edit assets/events.js instead.
   ========================================================= */

(function () {
  "use strict";

  var lang = document.documentElement.lang === "si" ? "si" : "en";

  // Remember the visitor's language so the home page can send them back to it
  try { localStorage.setItem("prabha-lang", lang); } catch (e) {}

  /* ---------- 1) Mobile menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* ---------- Social links (edit assets/social.js, not this file) ---------- */
  var social = window.PRABHA_SOCIAL || {};
  var socialEls = document.querySelectorAll("[data-social]");
  for (var i = 0; i < socialEls.length; i++) {
    var el = socialEls[i], url = social[el.getAttribute("data-social")];
    if (url) {
      el.setAttribute("href", url);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.classList.add("soon");
    }
  }

  /* ---------- 2) News & Events ---------- */
  var items = window.PRABHA_EVENTS;
  if (!Array.isArray(items)) return;

  var T = {
    en: {
      free: "Free", place: "Venue", time: "Time", addCal: "Add to calendar",
      register: "How to join", noUpcoming: "No upcoming events right now — please check back soon.",
      noNews: "No news yet.", noPast: "No past events yet.", news: "News", event: "Event"
    },
    si: {
      free: "නොමිලේ", place: "ස්ථානය", time: "වේලාව", addCal: "දින දර්ශනයට එක් කරන්න",
      register: "සහභාගී වන ආකාරය", noUpcoming: "දැනට ඉදිරි සිදුවීම් නැත — කරුණාකර නැවත බලන්න.",
      noNews: "තවමත් පුවත් නැත.", noPast: "තවමත් පසුගිය සිදුවීම් නැත.", news: "පුවත", event: "සිදුවීම"
    }
  }[lang];

  function parseDate(str) {               // "2027-01-10" -> local Date
    var p = str.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function pick(obj) {                    // choose the current language, fall back to English
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || "";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Month / weekday names are written out here so dates look right on every device
  var SI_MONTHS = ["ජනවාරි","පෙබරවාරි","මාර්තු","අප්‍රේල්","මැයි","ජූනි","ජූලි","අගෝස්තු","සැප්තැම්බර්","ඔක්තෝබර්","නොවැම්බර්","දෙසැම්බර්"];
  var SI_MONTHS_SHORT = ["ජන","පෙබ","මාර්","අප්‍රේ","මැයි","ජූනි","ජූලි","අගෝ","සැප්","ඔක්","නොවැ","දෙසැ"];
  var SI_DAYS = ["ඉරිදා","සඳුදා","අඟහරුවාදා","බදාදා","බ්‍රහස්පතින්දා","සිකුරාදා","සෙනසුරාදා"];

  function monthShort(d) {
    return lang === "si" ? SI_MONTHS_SHORT[d.getMonth()] : d.toLocaleDateString("en-GB", { month: "short" });
  }
  function dateLong(d) {
    if (lang === "si") {
      return d.getFullYear() + " " + SI_MONTHS[d.getMonth()] + " " + d.getDate() + ", " + SI_DAYS[d.getDay()];
    }
    return d.toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  }
  function calLink(it, d) {               // Google Calendar "add event" link
    if (!it.time) return "";
    var ymd = it.date.replace(/-/g, "");
    var start = ymd + "T" + it.time.replace(":", "") + "00";
    var end = ymd + "T" + (it.endTime || it.time).replace(":", "") + "00";
    var url = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(pick(it.title)) +
      "&dates=" + start + "/" + end +
      "&ctz=Asia/Colombo" +
      "&details=" + encodeURIComponent(pick(it.text)) +
      "&location=" + encodeURIComponent(pick(it.place));
    return '<a class="cal-link" href="' + url + '" target="_blank" rel="noopener">+ ' + T.addCal + "</a>";
  }

  function card(it, state) {
    var d = parseDate(it.date);
    var isNews = it.type === "news";
    var cls = "event" + (isNews ? " is-news" : "") + (state === "past" ? " is-past" : "");
    var meta = [];
    if (it.time) meta.push("🕐 " + esc(it.time) + (it.endTime ? "–" + esc(it.endTime) : ""));
    if (it.place) meta.push("📍 " + esc(pick(it.place)));
    var tags = '<span class="tag">' + (isNews ? T.news : T.event) + "</span>";
    if (!isNews && it.free) tags += ' <span class="tag free">' + T.free + "</span>";

    return '<article class="' + cls + '">' +
      '<div class="date-badge" aria-hidden="true">' +
        '<span class="day">' + d.getDate() + "</span>" +
        '<span class="mon">' + esc(monthShort(d)) + "</span>" +
        '<span class="yr">' + d.getFullYear() + "</span>" +
      "</div>" +
      "<div>" +
        "<div>" + tags + "</div>" +
        '<h3 style="margin-top:.4rem">' + esc(pick(it.title)) + "</h3>" +
        '<p class="meta"><span class="visually-date">' + esc(dateLong(d)) + "</span></p>" +
        (meta.length ? '<p class="meta">' + meta.map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</p>" : "") +
        "<p>" + esc(pick(it.text)) + "</p>" +
        (it.join ? '<p class="meta"><span><strong>' + T.register + ":</strong> " + esc(pick(it.join)) + "</span></p>" : "") +
        (!isNews && state === "upcoming" ? calLink(it, d) : "") +
      "</div>" +
    "</article>";
  }

  function fill(id, list, state, emptyMsg) {
    var el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = list.length
      ? list.map(function (it) { return card(it, state); }).join("")
      : '<p class="empty">' + emptyMsg + "</p>";
  }

  var today = new Date(); today.setHours(0, 0, 0, 0);
  var events = items.filter(function (i) { return i.type !== "news"; });
  var news = items.filter(function (i) { return i.type === "news"; });

  var upcoming = events.filter(function (i) { return parseDate(i.date) >= today; })
                       .sort(function (a, b) { return parseDate(a.date) - parseDate(b.date); });   // soonest first
  var past = events.filter(function (i) { return parseDate(i.date) < today; })
                   .sort(function (a, b) { return parseDate(b.date) - parseDate(a.date); });       // newest first
  news.sort(function (a, b) { return parseDate(b.date) - parseDate(a.date); });

  // News & Events page
  fill("upcoming-events", upcoming, "upcoming", T.noUpcoming);
  fill("news-list", news, "news", T.noNews);
  fill("past-events", past, "past", T.noPast);

  // Home page: next 3 things (upcoming events + latest news, mixed, by date)
  var homeEl = document.getElementById("latest");
  if (homeEl) {
    var mix = upcoming.slice(0, 2).concat(news.slice(0, 1))
      .sort(function (a, b) { return parseDate(a.date) - parseDate(b.date); });
    homeEl.innerHTML = mix.length
      ? mix.map(function (it) { return card(it, it.type === "news" ? "news" : "upcoming"); }).join("")
      : '<p class="empty">' + T.noUpcoming + "</p>";
  }
})();
