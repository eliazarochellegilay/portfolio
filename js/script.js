(function(){
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");
  if (navToggle && mobileMenu){
    navToggle.addEventListener("click", function(){
      var open = mobileMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    mobileMenu.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click", function(){
        mobileMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Scroll progress bar ---------- */
  var progress = document.getElementById("scrollProgress");
  function updateProgress(){
    var h = document.documentElement;
    var scrolled = h.scrollTop || document.body.scrollTop;
    var height = (h.scrollHeight - h.clientHeight) || 1;
    if (progress) progress.style.width = (scrolled / height * 100) + "%";
  }
  document.addEventListener("scroll", updateProgress, {passive:true});
  updateProgress();

  /* ---------- Scroll-spy active nav link ---------- */
  var navLinks = document.querySelectorAll('[data-nav]');
  var sections = Array.prototype.map.call(navLinks, function(l){
    var id = l.getAttribute("href");
    return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
  });

  function updateActiveNav(){
    var pos = window.scrollY + 120;
    var currentIndex = -1;
    sections.forEach(function(sec, i){
      if (sec && sec.offsetTop <= pos) currentIndex = i;
    });
    navLinks.forEach(function(l, i){
      l.classList.toggle("active", i === currentIndex);
    });
  }
  document.addEventListener("scroll", updateActiveNav, {passive:true});
  updateActiveNav();

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting){
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  /* ---------- Hero role rotator ---------- */
  var roles = [
    "Executive Virtual Assistant",
    "Digital Marketing Specialist",
    "Social Media Manager",
    "Website & Funnel Manager",
    "Administrative Support Pro"
  ];
  var roleEl = document.getElementById("roleText");
  if (roleEl && !reduceMotion){
    var ri = 0, charIdx = roles[0].length, deleting = false;

    function tick(){
      var word = roles[ri];
      if (!deleting){
        charIdx++;
        if (charIdx > word.length){
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
      } else {
        charIdx--;
        if (charIdx < 0){
          deleting = false;
          ri = (ri + 1) % roles.length;
          charIdx = 0;
          setTimeout(tick, 300);
          return;
        }
      }
      roleEl.textContent = word.slice(0, charIdx);
      setTimeout(tick, deleting ? 35 : 60);
    }
    setTimeout(tick, 1400);
  }

  /* ---------- Brand logo: try common file names/extensions once ready ---------- */
  var brandLogo = document.getElementById("brandLogo");
  var brandText = document.getElementById("brandText");
  if (brandLogo){
    var logoCandidates = [
      "assets/logo.svg", "assets/logo.png",
      "assets/logo.jpg", "assets/logo.jpeg"
    ];
    (function tryLogo(i){
      if (i >= logoCandidates.length){
        console.info(
          "[Portfolio] No logo found — showing 'ERG' text mark. Add a file " +
          "named 'logo.svg' (or .png/.jpg) inside assets/ to swap it in."
        );
        return;
      }
      var probe = new Image();
      probe.onload = function(){
        brandLogo.src = logoCandidates[i];
        brandLogo.classList.remove("hide");
        if (brandText) brandText.classList.add("hide");
        console.info("[Portfolio] Logo loaded from " + logoCandidates[i]);
      };
      probe.onerror = function(){ tryLogo(i + 1); };
      probe.src = logoCandidates[i];
    })(0);
  }

  /* ---------- Hero photo: try common file extensions, report status ---------- */
  var heroPhoto = document.getElementById("heroPhoto");
  if (heroPhoto){
    var candidates = [
      "assets/eliaza-gilay.jpg",
      "assets/eliaza-gilay.jpeg",
      "assets/eliaza-gilay.png",
      "assets/eliaza-gilay.webp"
    ];
    (function tryLoad(i){
      if (i >= candidates.length){
        console.info(
          "[Portfolio] No photo found. Add a file named exactly " +
          "'eliaza-gilay.jpg' (or .jpeg/.png/.webp) inside the assets/ folder " +
          "— filenames are case-sensitive on GitHub Pages."
        );
        return;
      }
      var probe = new Image();
      probe.onload = function(){
        heroPhoto.src = candidates[i];
        heroPhoto.classList.remove("hide");
        console.info("[Portfolio] Photo loaded from " + candidates[i]);
      };
      probe.onerror = function(){ tryLoad(i + 1); };
      probe.src = candidates[i];
    })(0);
  }

  /* ---------- Badge wall: build from data, grouped by category ---------- */
  var BADGES = [
    { name:"Email Marketing", cat:"email" },
    { name:"ActiveCampaign", cat:"email" },
    { name:"Mailchimp", cat:"email" },
    { name:"Aweber", cat:"email" },
    { name:"ConvertKit", cat:"email" },
    { name:"Keap / Infusionsoft", cat:"email" },

    { name:"Landing Pages", cat:"funnel" },
    { name:"ClickFunnels", cat:"funnel" },
    { name:"Kartra", cat:"funnel" },
    { name:"Kajabi", cat:"funnel" },
    { name:"Lead Pages", cat:"funnel" },
    { name:"Payment Processing", cat:"funnel" },
    { name:"Marketing Design", cat:"funnel" },

    { name:"Website / Blog Mgmt", cat:"web" },
    { name:"WordPress", cat:"web" },
    { name:"Squarespace", cat:"web" },
    { name:"Wix", cat:"web" },
    { name:"Website SEO", cat:"web" },
    { name:"YouTube SEO", cat:"web" },

    { name:"Course Portal Mgmt", cat:"support" },
    { name:"Teachable", cat:"support" },
    { name:"Freshdesk", cat:"support" },
    { name:"Zendesk", cat:"support" },
    { name:"Helpscout", cat:"support" },
    { name:"Admin Support", cat:"support" },
    { name:"Calendar Mgmt", cat:"support" },
    { name:"Project Mgmt", cat:"support" },

    { name:"Social Media Mgmt", cat:"social" },
    { name:"Facebook Groups", cat:"social" },
    { name:"Pinterest Marketing", cat:"social" },
    { name:"LinkedIn Outreach", cat:"social" },
    { name:"Video Editing & Hosting", cat:"social" },
    { name:"Forms & Surveys", cat:"social" },
    { name:"Digital Marketing", cat:"social" },
    { name:"Podcast", cat:"social" },
    { name:"Reporting & Analytics", cat:"social" }
  ];

  var CAT_LABEL = {
    email:"Email", funnel:"Funnels", web:"Website", support:"Support", social:"Social"
  };

  var countEl = document.getElementById("credCount");
  if (countEl) countEl.textContent = BADGES.length;

  var wall = document.getElementById("badgeWall");
  var filterBar = document.getElementById("badgeFilters");
  var badgeEls = [];

  if (wall){
    var frag = document.createDocumentFragment();
    BADGES.forEach(function(b){
      var d = document.createElement("div");
      d.className = "badge badge-cat-" + b.cat;
      d.setAttribute("data-cat", b.cat);
      d.innerHTML =
        '<span class="badge-icon">' + b.name.charAt(0) + '</span>' +
        '<span class="badge-name">' + b.name + '</span>' +
        '<span class="badge-cat-label mono">' + CAT_LABEL[b.cat] + '</span>';
      frag.appendChild(d);
    });
    wall.appendChild(frag);
    badgeEls = Array.prototype.slice.call(wall.querySelectorAll(".badge"));

    if ("IntersectionObserver" in window && !reduceMotion){
      var io2 = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if (entry.isIntersecting){
            var el = entry.target;
            var i = badgeEls.indexOf(el);
            setTimeout(function(){ el.classList.add("in"); }, (i % 12) * 45);
            io2.unobserve(el);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" });
      badgeEls.forEach(function(el){ io2.observe(el); });
    } else {
      badgeEls.forEach(function(el){ el.classList.add("in"); });
    }
  }

  /* ---------- Category filter bar ---------- */
  if (filterBar && badgeEls.length){
    var counts = { all: BADGES.length };
    BADGES.forEach(function(b){ counts[b.cat] = (counts[b.cat] || 0) + 1; });

    var cats = ["all"].concat(Object.keys(CAT_LABEL));
    cats.forEach(function(cat, i){
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "badge-filter-btn" + (i === 0 ? " active" : "");
      btn.setAttribute("data-filter", cat);
      var label = cat === "all" ? "All" : CAT_LABEL[cat];
      btn.textContent = label + " (" + counts[cat] + ")";
      btn.addEventListener("click", function(){
        filterBar.querySelectorAll(".badge-filter-btn").forEach(function(b){ b.classList.remove("active"); });
        btn.classList.add("active");
        badgeEls.forEach(function(el){
          var match = cat === "all" || el.getAttribute("data-cat") === cat;
          el.classList.toggle("is-hidden", !match);
        });
      });
      filterBar.appendChild(btn);
    });
  }

})();
