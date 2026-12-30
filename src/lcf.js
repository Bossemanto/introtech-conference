/* Lagos Career Fest - page behaviour (menus, Fest Plan cards, convoy, countdown,
   gallery carousel, hero tag drop). Call once, after the page has rendered. */
export function initCareerFest() {
  /* Registration forms. Every Register option and Fest Plan card button
     names one of these (data-lcf-popup) and opens it in a new tab. */
  var FORM_LINKS = {
    jobseeker: "https://docs.google.com/forms/d/e/1FAIpQLSeRbq_WbJtG3RZumz0nymk-v7KIssLR65r7WeycyxxmkQdN9A/viewform",
    employer: "https://docs.google.com/forms/d/e/1FAIpQLSevAqPwFkeiU02s1sVxe3jyqp2Hk6y8vaQ18wAgaXVGVo9MoQ/viewform",
    exhibitor: "https://docs.google.com/forms/d/e/1FAIpQLScDvAYrRoGnHCwPuOIiZ3gNKEPDHxjZjnpesDCG4YJy2XXg9g/viewform"
  };

  function closeAll(except) {
    document.querySelectorAll("[data-lcf-register].is-open").forEach(function (el) {
      if (el === except) return;
      el.classList.remove("is-open", "is-up");
      el.querySelector(".lcf-register__toggle").setAttribute("aria-expanded", "false");
    });
  }

  /* Open downward when the panel fits below the button; otherwise upward
     if there is more room above. */
  function placeMenu(menu) {
    menu.classList.remove("is-up");
    var panel = menu.querySelector(".lcf-register__panel");
    var button = menu.querySelector(".lcf-register__toggle").getBoundingClientRect();
    var below = window.innerHeight - button.bottom;
    var above = button.top;
    if (panel.offsetHeight > below && above > below) menu.classList.add("is-up");
  }

  function openForm(name) {
    var url = FORM_LINKS[name];
    if (url) window.open(url, "_blank", "noopener");
  }

  document.addEventListener("click", function (e) {
    var toggle = e.target.closest(".lcf-register__toggle");
    if (toggle) {
      var menu = toggle.closest("[data-lcf-register]");
      var open = !menu.classList.contains("is-open");
      closeAll(menu);
      menu.classList.toggle("is-open", open);
      if (open) placeMenu(menu);
      toggle.setAttribute("aria-expanded", String(open));
      return;
    }

    var option = e.target.closest("[data-lcf-popup]");
    if (option) {
      closeAll();
      openForm(option.getAttribute("data-lcf-popup"));
      return;
    }

    if (!e.target.closest("[data-lcf-register]")) closeAll();
  });

  /* Fest Plan windows: clicking a window drops its card beneath it. Clicking
     the same window, another window, or anywhere outside the card closes it.
     Hover does nothing. */
  function closeCards(except) {
    document.querySelectorAll("[data-lcf-window]").forEach(function (w) {
      if (w === except) return;
      w.setAttribute("aria-expanded", "false");
      if (!except || w.getAttribute("aria-controls") !== except.getAttribute("aria-controls")) {
        document.getElementById(w.getAttribute("aria-controls")).hidden = true;
      }
    });
    markCardOpen();
  }
  // On phones the section grows to make room for an open card
  function markCardOpen() {
    var plan = document.querySelector(".lcf-plan");
    if (plan) plan.classList.toggle("has-card", !!document.querySelector(".lcf-plan__card:not([hidden])"));
  }
  document.addEventListener("click", function (e) {
    var win = e.target.closest("[data-lcf-window]");
    if (win) {
      var open = win.getAttribute("aria-expanded") !== "true";
      closeCards(win);
      win.setAttribute("aria-expanded", String(open));
      document.getElementById(win.getAttribute("aria-controls")).hidden = !open;
      markCardOpen();
      return;
    }
    if (!e.target.closest(".lcf-plan__card")) closeCards();
  });

  /* Experience: the BRT drives in from the left along the road, eases to a
     stop at its spot, waits 2 seconds, drives off to the right, then repeats.
     The banner it tows ripples like a flag. Starts when the section scrolls
     into view. */
  function experienceDrive() {
    var section = document.querySelector(".lcf-exp");
    if (!section) return;
    var convoy = section.querySelector(".lcf-exp__convoy");
    var banner = convoy.querySelector(".lcf-exp__banner");
    var wheels = convoy.querySelectorAll(".lcf-brt__wheel");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !convoy.animate) return;

    // Banner -> slices for the flag ripple
    var SLICES = 32, W = 512 / SLICES;
    var original = banner.cloneNode(true);
    banner.classList.add("is-flag");
    banner.textContent = "";
    for (var i = 0; i < SLICES; i++) {
      var slice = document.createElement("span");
      slice.className = "lcf-exp__slice";
      // 0 at the tow bar (right), 1 at the loose end (left)
      var fromTow = (SLICES - 1 - i) / (SLICES - 1);
      slice.style.cssText = "--i:" + i + ";--w:calc(" + W + " * var(--u));left:calc(" + i * W + " * var(--u));width:calc(" + (W + 0.6) + " * var(--u))" +
        ";--amp:" + (5 * fromTow).toFixed(2) + ";--lag:" + (fromTow * 0.7).toFixed(3);
      slice.appendChild(original.cloneNode(true));
      banner.appendChild(slice);
    }

    // Distances in design px; 300 px a second while cruising. Phones show a
    // narrower stretch of road, so the bus starts and ends just off-screen
    // there instead of a desktop screen's width away.
    var phone = window.matchMedia("(max-width: 1023px)").matches;
    var V = 300, IN = phone ? 1370 : 1780, BRAKE = 300, OUT = phone ? 900 : 1300;
    var cruiseIn = (IN - BRAKE) / V, slow = 2 * BRAKE / V, wait = 2, cruiseOut = (OUT - BRAKE) / V, gap = 2;
    var total = cruiseIn + slow + wait + slow + cruiseOut + gap;
    var t = [0, cruiseIn, cruiseIn + slow, cruiseIn + slow + wait, cruiseIn + 2 * slow + wait, total - gap, total]
      .map(function (s) { return s / total; });
    var easeOut = "cubic-bezier(.33,.66,.66,1)", easeIn = "cubic-bezier(.33,0,.66,.33)";
    function frames(fn) {
      return [
        { offset: t[0], transform: fn(-IN), easing: "linear" },
        { offset: t[1], transform: fn(-BRAKE), easing: easeOut },
        { offset: t[2], transform: fn(0), easing: "linear" },
        { offset: t[3], transform: fn(0), easing: easeIn },
        { offset: t[4], transform: fn(BRAKE), easing: "linear" },
        { offset: t[5], transform: fn(OUT), easing: "step-end" },
        { offset: t[6], transform: fn(OUT) }
      ];
    }
    var brt = convoy.querySelector(".lcf-brt");
    var unit = function () { return brt.getBoundingClientRect().width / 583.5; };
    var DEG_PER_PX = 360 / (2 * Math.PI * 23.8); // wheel radius 23.8 design px
    var anims = [];
    // Banner waves more briskly on the move than while parked
    var slices = banner.querySelectorAll(".lcf-exp__slice");
    var parked = false;
    function watchSpeed() {
      if (anims.length) {
        var p = (anims[0].currentTime % (total * 1000)) / (total * 1000);
        var nowParked = p > t[1] + (t[2] - t[1]) * 0.6 && p < t[3] + (t[4] - t[3]) * 0.3;
        if (nowParked !== parked) {
          parked = nowParked;
          slices.forEach(function (s) {
            s.getAnimations().forEach(function (a) { a.updatePlaybackRate(parked ? 0.55 : 1); });
          });
        }
      }
      setTimeout(watchSpeed, 150);
    }
    watchSpeed();
    function start() {
      var u = unit();
      var opts = { duration: total * 1000, iterations: Infinity };
      anims.push(convoy.animate(frames(function (x) { return "translateX(" + x * u + "px)"; }), opts));
      wheels.forEach(function (w) {
        anims.push(w.animate(frames(function (x) { return "rotate(" + x * DEG_PER_PX + "deg)"; }), opts));
      });
    }
    // Park off-screen until the section is seen, then drive in
    convoy.style.transform = "translateX(" + -IN * unit() + "px)";
    var seen = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      seen.disconnect();
      convoy.style.transform = "";
      start();
    }, { threshold: phone ? 0.5 : 0.25 });
    // On phones the road is at the bottom of a tall section: wait until the
    // road itself (marked by the tree by the bus stop) is on screen
    seen.observe(phone ? section.querySelector(".lcf-exp__tree--right") : section);
    // Keep distances right if the window is resized mid-drive
    window.addEventListener("resize", function () {
      if (!anims.length) return;
      var time = anims[0].currentTime;
      anims.forEach(function (a) { a.cancel(); });
      anims = [];
      start();
      anims.forEach(function (a) { a.currentTime = time; });
    });
  }
  if (document.readyState === "complete") experienceDrive();
  else window.addEventListener("load", experienceDrive);

  /* Floating event bar: shown once the hero's date bar has scrolled off the
     top, hidden again when "Ready?" comes into view (it repeats the details).
     Same on phones and tablets. */
  (function () {
    var sticky = document.querySelector(".lcf-sticky");
    var heroBar = document.querySelector(".lcf-hero__bar");
    var readySection = document.querySelector(".lcf-ready");
    if (!sticky || !heroBar) return;
    var shown = null;
    function update() {
      var pastHero = heroBar.getBoundingClientRect().bottom < 0;
      var beforeReady = !readySection || readySection.getBoundingClientRect().top > window.innerHeight;
      var show = pastHero && beforeReady;
      if (show === shown) return;
      shown = show;
      sticky.classList.toggle("is-shown", show);
      if (!show) closeAll();
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  })();

  /* Countdown in the floating bar: to 10:00 on 11 Dec 2026, Lagos time
     (WAT, UTC+1), so it is right for visitors anywhere. "Happening now"
     during the event, "See you next year" from 4 PM that day. Only digits
     that change are rewritten. */
  (function () {
    var box = document.querySelector("[data-lcf-countdown]");
    if (!box) return;
    var START = Date.parse("2026-12-11T10:00:00+01:00");
    var END = Date.parse("2026-12-11T16:00:00+01:00");
    var nums = {};
    box.querySelectorAll(".lcf-count__num").forEach(function (n) { nums[n.getAttribute("data-unit")] = n; });
    var msg = box.querySelector(".lcf-count__msg");
    function setNum(el, value) {
      var text = value < 10 ? "0" + value : String(value);
      while (el.children.length < text.length) {
        var d = document.createElement("span");
        d.className = "lcf-count__d";
        el.insertBefore(d, el.firstChild);
      }
      while (el.children.length > text.length) el.removeChild(el.firstChild);
      for (var i = 0; i < text.length; i++) {
        if (el.children[i].textContent !== text[i]) el.children[i].textContent = text[i];
      }
    }
    function tick() {
      var now = Date.now();
      var live = now >= START && now < END, over = now >= END;
      box.classList.toggle("is-live", live);
      box.classList.toggle("is-over", over);
      if (live || over) {
        msg.textContent = live ? "Happening now" : "See you next year";
        if (over) return;
      } else {
        var left = Math.floor((START - now) / 1000);
        setNum(nums.days, Math.floor(left / 86400));
        setNum(nums.hrs, Math.floor(left / 3600) % 24);
        setNum(nums.mins, Math.floor(left / 60) % 60);
        setNum(nums.secs, left % 60);
      }
      setTimeout(tick, 1000 - (now % 1000) + 5);
    }
    tick();
  })();

  /* "Ready?" ring spins only while its section is on screen */
  var ready = document.querySelector(".lcf-ready");
  if (ready && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      ready.classList.toggle("is-visible", entries[0].isIntersecting);
    }).observe(ready);
  }

  /* Whole vibe polaroid carousel.
     - Every 2.3s the next polaroid slides in from the right to the middle
       (0.8s move, then a 1.5s stop).
     - Clicking any visible polaroid brings it straight to the middle by the
       shortest route, then holds it 6s before rotating again.
     - Hovering does nothing; it only pauses while the gallery is off screen. Arrow keys work when the gallery has focus, and a
       two-finger sideways swipe on a trackpad moves it too. Endless loop.
     Each polaroid gets a slot (data-k): 0 = middle, +/-1/+/-2 = fanned out either
     side, +/-3 = parked just off-screen. CSS gives each slot its pose. */
  var vibe = (function () {
    var section = document.querySelector(".lcf-vibe");
    if (!section) return { show: function () {} };
    var sets = section.querySelector(".lcf-vibe__sets");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var MOVE = 800, STOP = 1500, CLICK_HOLD = 6000;
    var current = 0, timer = null, visible = false;

    function sets_() {
      return Array.prototype.slice.call(section.querySelectorAll(".lcf-vibe__set"));
    }
    function slot(i, n) {
      var k = ((i - current) % n + n) % n;
      if (k > n / 2) k -= n;
      return Math.max(-3, Math.min(3, k));
    }
    // Both sets share one position, so switching tabs never jumps
    function layout() {
      sets_().forEach(function (set) {
        var list = Array.prototype.slice.call(set.querySelectorAll(".lcf-pol")), n = list.length;
        list.forEach(function (el, i) {
        var before = el.dataset.k === undefined ? null : +el.dataset.k;
        var after = slot(i, n);
        // Parked polaroids swapping sides off-screen jump instead of sliding across
        el.classList.toggle("no-slide", before === null || (Math.abs(before) === 3 && Math.abs(after) === 3));
        el.dataset.k = after;
        el.setAttribute("aria-hidden", after === 0 ? "false" : "true");
        });
      });
    }
    function go(steps) {
      current += steps;
      layout();
    }
    function schedule(delay) {
      clearTimeout(timer);
      if (reduce || !visible) return;
      timer = setTimeout(function tick() {
        go(1);
        timer = setTimeout(tick, MOVE + STOP);
      }, delay);
    }

    sets.addEventListener("click", function (e) {
      var pol = e.target.closest(".lcf-pol");
      if (!pol || pol.dataset.k === "0") return;
      go(+pol.dataset.k);
      schedule(MOVE + CLICK_HOLD);
    });
    sets.tabIndex = 0;
    sets.setAttribute("aria-label", "Photos from last year. Use the arrow keys to browse.");
    sets.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      go(e.key === "ArrowRight" ? 1 : -1);
      schedule(MOVE + CLICK_HOLD);
    });
    // Two-finger sideways swipe on a trackpad: swipe left for the next photo,
    // right for the previous one. Exactly one photo per swipe, every swipe.
    // After a step, the rest of that swipe (including the trackpad's glide)
    // is ignored. A new swipe is recognised when the movement stops briefly,
    // changes direction, or surges again while the glide is fading.
    // Up/down scrolling is left alone.
    var swipe = 0, swipeUsed = false, swipeEnd = null, lastAbs = 0, lastDir = 0, lastStep = 0;
    var SWIPE_STEP = 40;
    sets.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); // stops the browser's swipe-to-go-back
      var abs = Math.abs(e.deltaX), dir = e.deltaX > 0 ? 1 : -1, now = Date.now();
      if (swipeUsed && now - lastStep > 180 && (dir !== lastDir || abs > lastAbs * 1.5 + 3)) {
        swipeUsed = false;
        swipe = 0;
      }
      lastAbs = abs;
      lastDir = dir;
      clearTimeout(swipeEnd);
      swipeEnd = setTimeout(function () { swipe = 0; swipeUsed = false; lastAbs = 0; }, 120);
      if (swipeUsed) return;
      swipe += e.deltaX;
      if (Math.abs(swipe) >= SWIPE_STEP) {
        go(swipe > 0 ? 1 : -1);
        schedule(MOVE + CLICK_HOLD);
        swipeUsed = true;
        lastStep = now;
      }
    }, { passive: false });

    // Finger swipe on touch screens: one photo per swipe
    var touchX = null, touchY = null;
    sets.addEventListener("touchstart", function (e) {
      touchX = e.touches[0].clientX;
      touchY = e.touches[0].clientY;
    }, { passive: true });
    sets.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
      touchX = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      go(dx < 0 ? 1 : -1);
      schedule(MOVE + CLICK_HOLD);
    }, { passive: true });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) schedule(STOP); else clearTimeout(timer);
      }).observe(section);
    }
    layout();

    return {
      // Swap which set shows with a soft crossfade; position and timing carry on
      show: function (panel) {
        sets_().forEach(function (set) {
          var on = set === panel;
          set.classList.toggle("is-off", !on);
          set.setAttribute("aria-hidden", String(!on));
        });
      }
    };
  })();

  /* The event tabs switch which set of tiles shows */
  function selectTab(tab) {
    // The tab already showing does nothing, and the carousel carries on
    if (tab.getAttribute("aria-selected") === "true") return;
    var tabs = tab.closest("[role=tablist]").querySelectorAll("[role=tab]");
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) vibe.show(document.getElementById(t.getAttribute("aria-controls")));
    });
  }
  document.addEventListener("click", function (e) {
    var tab = e.target.closest(".lcf-vibe__tab");
    if (tab) selectTab(tab);
  });
  document.addEventListener("keydown", function (e) {
    var tab = e.target.closest && e.target.closest(".lcf-vibe__tab");
    if (!tab || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
    var next = e.key === "ArrowRight" ? tab.nextElementSibling : tab.previousElementSibling;
    if (next) { selectTab(next); next.focus(); }
  });

  /* Hero: on the first scroll after the page has loaded, the three tags drop
     onto the date bar one after another (farthest from the tagline first),
     bounce off the bar and each other, and stay there. Their lines retract
     upward as each tag lets go. */
  function heroDrop() {
    var hero = document.querySelector(".lcf-hero");
    if (!hero) return;
    var order = ["connections", "vibes", "opps"];
    var landed = function () { hero.classList.add("is-landed"); };
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.scrollY > 0 || !hero.animate) { landed(); return; }

    /* Recorded from a physics simulation (gravity, friction, bounce) of the
       three pill-shaped tags dropping onto the tilted bar, 60 frames a second.
       Each frame is "x,y,angle": offset in design px from the hanging
       position, and rotation in degrees. The last frame is where they come to
       rest touching each other and the bar (matches --rx/--ry/--rr in CSS). */
    var FRAMES = {
      connections: "0,0,0 -2.2,1.2,0 -4.4,2.3,0 -7.3,5.8,0 -10.1,10.8,0 -13,17.4,0 -15.9,25.5,0 -18.7,35,0 -21.5,46.1,0 -24.4,58.7,0 -27.1,72.8,0 -29.9,88.3,0 -32.7,105.4,0 -35.5,123.9,0 -38.2,143.9,0 -40.9,165.3,0 -43.6,188.2,0 -46.3,212.5,0 -49,238.2,0 -51.9,248.6,-2.19 -53,243.5,-3.71 -54.2,240,-5.22 -55.3,238,-6.72 -56.4,235.3,-8 -57.3,233.1,-8.96 -58.1,231.4,-9.7 -58.7,230.1,-10.23 -59,229.3,-10.56 -57.8,231.4,-9.69 -55.8,236,-7.66 -53.6,241.2,-5.41 -51.5,247,-2.9 -49.5,248.8,-0.21 -50,244.7,-0.18 -50.2,243.8,-0.15 -50.1,246.1,-0.13 -49.2,248.5,-0.09 -49.6,250.4,-0.87 -50.8,250.4,-1.44 -53.3,252.1,0.38 -57.3,253.8,0.77 -59.9,247.8,0.3 -60.3,249.3,-0.33 -60.8,251.2,-1.17 -60.9,250.8,-1.33 -60.9,251,-1.27 -60,251.2,-1.19 -59.8,251.1,-1.19 -59.6,251.1,-1.19 -59.5,251.1,-1.19 -59.4,251.2,-1.19 -59.9,251.1,-1.2 -59.8,251.2,-1.19 -59.8,251.2,-1.19 -59.8,251.2,-1.19 -59.8,251.2,-1.19 -59.9,251.2,-1.19 -59.9,251.2,-1.19 -59.9,251.2,-1.19 -59.9,251.2,-1.19 -59.9,251.2,-1.19 -59.9,251.2,-1.19 -60,251.2,-1.19 -60,251.2,-1.19 -60,251.2,-1.19 -59.5,251.2,-1.19 -59.4,251.2,-1.19 -59.4,251.2,-1.19 -59.4,251.2,-1.19 -59.3,251,-1.23 -59.5,251.3,-1.17 -59.6,251.2,-1.16 -59.7,251.2,-1.16 -59.7,251.2,-1.16 -59.8,251.2,-1.16 -59.8,251.2,-1.16",
      vibes: "0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 6,1.2,0.58 11.9,3.9,1.16 17.8,8.1,1.74 23.6,13.9,2.32 29.5,21.2,2.89 35.3,30.1,3.46 41.1,40.4,4.02 46.8,52.2,4.59 52.5,65.6,5.15 58.2,80.4,5.7 63.9,96.7,6.26 69.5,114.5,6.81 75.1,133.7,7.36 80.7,154.4,7.91 86.3,176.5,8.45 91.8,200.1,8.99 97.3,225.2,9.53 102.8,251.6,10.07 108.2,279.5,10.6 110,294.6,8.99 109.6,305.5,5.25 109.1,316.1,1.41 108.8,327.9,-2.65 107.9,322.2,-6.38 107.7,316.4,-9.46 107.7,314,-12.51 107.6,314.6,-15.52 106.4,315.5,-18.43 104.4,317.7,-21.11 100.9,318.1,-23.46 95.4,315.3,-25.35 91.9,314.3,-27.11 86,309.8,-28.89 78.8,304.7,-30.68 75.7,308.2,-32.46 72.6,313.3,-34.22 69.5,319.9,-35.98 64.5,323.7,-37.61 59.7,326.5,-39.05 54.6,330,-40.43 49.5,333.8,-41.82 44.5,337.8,-43.25 40.5,340.8,-44.73 38.7,339.7,-45.74 37.3,338.7,-46.58 36.1,338,-47.25 35.1,337.5,-47.75 34.5,337.1,-48.09 34.2,336.9,-48.27 34.1,336.9,-48.3 34.3,337,-48.17 34.8,337.3,-47.89 35.6,337.8,-47.44 36.6,338.5,-46.85 38,339.3,-46.09 39.5,340.3,-45.17 40.8,341,-44.27 40.8,341.4,-43.46 40,342.3,-42.64 38.5,343.8,-41.82 37.3,345,-41.31 37.1,345.1,-41.25 36.9,345.1,-41.23 36.8,345.1,-41.23 36.8,345.1,-41.23 36.7,345.1,-41.23 36.7,345.1,-41.23 36.7,345.1,-41.23",
      opps: "0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 -4.7,1.2,0.35 -9.4,3.9,0.7 -14,8.1,1.04 -18.6,13.9,1.39 -23.2,21.2,1.73 -27.8,30.1,2.07 -32.3,40.4,2.41 -36.9,52.2,2.74 -41.4,65.6,3.08 -45.9,80.4,3.41 -50.3,96.7,3.74 -54.8,114.5,4.07 -59.2,133.7,4.4 -63.6,154.4,4.73 -67.9,176.5,5.05 -72.3,200.1,5.38 -76.6,225.2,5.7 -80.9,251.6,6.02 -85.2,279.5,6.34 -89.5,308.8,6.66 -93.7,339.5,6.97 -97.9,371.6,7.29 -100.4,391.6,7.6 -97.8,402.3,10.13 -94,412.9,13.83 -93,406.5,13.95 -91.7,400.1,14.09 -91.3,398.6,14.22 -91.4,400.5,14.35 -91.5,404,14.48 -91.2,408,14.61 -90.8,409.3,15.36 -90.6,408.8,15.53 -90.6,408.8,15.53 -90.8,409.3,15.34 -90.7,409.3,15.32 -90.8,409.3,15.32 -90.8,409.3,15.32 -90.8,409.3,15.32 -90.9,409.3,15.32 -90.9,409.3,15.32 -90.9,409.3,15.32 -90.9,409.3,15.32 -90.9,409.3,15.32 -91,409.3,15.32 -91,409.3,15.32 -91,409.3,15.32 -91,409.3,15.32 -91,409.3,15.32 -91,409.2,15.35 -91,409.2,15.35 -90.9,409.2,15.35 -90.9,409.2,15.35 -90.8,409.3,15.34 -90.2,409.5,15.22 -90,409.5,15.22 -89.8,409.5,15.22 -89.8,409.5,15.22 -89.7,409.5,15.22 -89.7,409.5,15.22 -89.7,409.5,15.22"
    };
    // Same run at phone size (390px artboard, the one-row mobile date bar)
    var FRAMES_MOBILE = {
      connections: "0,0.4,-0.13 0.1,2.2,-0.38 0.2,5.5,-0.63 0.2,10.2,-0.87 0.3,16.3,-1.11 0.3,23.6,-1.33 0.4,32.3,-1.55 0.5,42.2,-1.77 0.5,53.3,-1.98 0.6,65.5,-2.18 0.6,79,-2.38 0.7,93.5,-2.57 0.7,109.1,-2.76 0.8,125.8,-2.94 0.8,143.5,-3.11 0.7,156,-3.28 2.2,154.1,1.77 2.9,150.5,4.53 3.5,148.5,7.2 4.2,147.1,9.81 4.8,145.6,11.32 5.3,144.5,12.44 5.3,143.9,13.07 5.6,147.7,9.14 4.7,151.8,5.07 3.3,156.1,0.75 2.4,157,-2.17 2,156.1,-3.08 1.8,155.6,-3.58 1.5,155.6,-3.62 1.4,156,-3.2 1.5,156.9,-2.32 1.6,156.7,0.2 0.6,155.6,1.31 0.1,156.1,0.88 -0.2,157,-0.01 -0.7,157.9,-1.36 -0.6,158,-0.97 -0.7,158,-1.04 -0.8,158,-1.04 -0.8,158,-1.04 -0.9,158,-1.04 -0.9,158,-1.04 -1,158,-1.04 -0.9,158,-1.04 -0.5,158.1,-1.04 0.3,158,-1.04 0.8,158,-1.04 1.1,158,-1.04 1.3,158,-1.04 1.4,158,-1.04 1,158,-1.04 0.8,158,-1.04 0.7,158,-1.04 0.6,158,-1.04 0.6,158,-1.04 0.5,158,-1.04 0.5,158,-1.04 0.4,158,-1.04 0.3,158,-1.04 0.2,158,-1.04 0.2,158,-1.04 0.2,158,-1.04 0.1,158,-1.04 0.1,158,-1.04 0,158,-1.04 -0.1,158,-1.04 -0.1,158,-1.04 -0.2,158,-1.04 -0.3,158,-1.04 -0.3,158,-1.04 -0.4,158.1,-1.04 -0.5,158.1,-1.04 -0.5,158.1,-1.04 -0.7,158.1,-1.04 -0.9,158.1,-1.04 -1.1,158.1,-1.04 -1.3,158.1,-1.04 -1.5,158.1,-1.04 -1.7,158.1,-1.04",
      vibes: "0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 -0.1,1.1,0.29 -0.2,3.7,0.57 -0.4,7.7,0.84 -0.5,13.1,1.1 -0.6,19.8,1.36 -0.7,27.8,1.61 -0.8,37.1,1.85 -0.9,47.6,2.09 -1,59.3,2.32 -1.1,72.1,2.54 -1.2,86.1,2.76 -1.3,101.2,2.97 -1.4,117.3,3.17 -1.5,134.5,3.37 -1.1,145.2,3.57 -3.6,153.8,-0.75 -5.9,163.7,-4.95 -8.2,174.7,-9.03 -11.3,181.1,-14.56 -14.5,184.7,-21.65 -17.3,188.6,-28.92 -19.2,185.8,-32.04 -21,184.6,-35.08 -22.7,183.8,-37.78 -24.1,182.7,-39.85 -25.2,182,-41.43 -26,181.5,-42.56 -26.5,181.1,-43.28 -26.8,181,-43.59 -26.7,181,-43.5 -26.4,181.2,-43.05 -25.8,181.6,-42.23 -25,182.2,-41.05 -24,182.9,-39.52 -22.7,183.9,-37.63 -21.2,185,-35.38 -19.6,186.4,-32.77 -18.1,188.1,-29.78 -17.6,187.6,-28.32 -17.4,187.3,-27.4 -17.5,187.3,-26.98 -17.6,187.6,-27.08 -17.9,188,-27.67 -18.5,188.7,-28.75 -18.8,188.5,-29.05 -18.9,188.7,-28.83 -18.9,188.7,-28.83 -18.9,188.7,-28.83 -19,188.7,-28.83 -19,188.7,-28.83 -19.1,188.7,-28.83 -19.2,188.7,-28.83 -19.3,188.7,-28.83 -19.3,188.7,-28.83 -19.4,188.7,-28.83 -19.4,188.7,-28.83 -19.5,188.7,-28.83 -19.5,188.7,-28.83 -19.5,188.7,-28.83 -19.6,188.7,-28.83 -19.7,188.7,-28.83 -19.7,188.7,-28.83 -19.8,188.7,-28.83 -19.9,188.7,-28.83 -19.9,188.7,-28.83 -20,188.7,-28.83 -20.2,188.7,-28.83 -20.4,188.7,-28.83 -20.6,188.7,-28.83 -20.8,188.7,-28.83 -21,188.7,-28.83 -21.2,188.7,-28.83",
      opps: "0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 0,0,0 -1.1,1.1,-0.28 -2.2,3.7,-0.55 -3.2,7.7,-0.82 -4.2,13.1,-1.08 -5.2,19.8,-1.33 -6.2,27.8,-1.57 -7.1,37.1,-1.81 -8,47.6,-2.04 -8.9,59.3,-2.26 -9.8,72.1,-2.48 -10.6,86.1,-2.69 -11.4,101.2,-2.89 -12.2,117.3,-3.09 -12.9,134.5,-3.29 -13.7,152.7,-3.48 -14.4,171.8,-3.66 -15.1,192,-3.84 -15.7,197.7,-1.07 -14.5,194.8,4.41 -13.4,193.4,8.64 -12.5,192,12.58 -11.3,190.5,16.2 -9.9,189.9,19.52 -8.1,189.3,22.46 -6.2,188.9,25.14 -4.2,188.8,27.56 -2.1,188.9,29.77 0,189.3,31.78 2.2,190,33.61 4.1,190.4,35.31 5.3,189.7,36.18 6.2,189.2,36.74 6.7,189,36.97 6.9,189,36.87 6.8,189.4,36.44 6.4,190,35.7 6.1,190.8,34.8 6,191,34.07 6.3,191.7,33.23 6.9,192.4,32.3 7.8,193.4,31.3 8.9,194.3,30.25 10.1,195.3,29.19 11.2,196.1,28.13 12.1,196.8,27.13 12.9,197.3,26.19 13.9,197.8,25.28 14.9,198.4,24.42 16,198.9,23.63 17.2,199.4,22.92 18.4,199.9,22.3 19.4,200.3,21.82 20.2,200.7,21.48 21,201,21.27 21.8,201.3,21.2 22.6,201.6,21.27 23.3,202,21.48 24.1,202.5,21.83 24.2,202.5,21.86 24,202.5,21.86 23.8,202.5,21.86 23.6,202.5,21.86 23.4,202.5,21.86 23.2,202.5,21.86 23.1,202.5,21.86"
    };
    var isMobile = window.matchMedia("(max-width: 1023px)").matches;
    if (isMobile) FRAMES = FRAMES_MOBILE;
    var RELEASE = { connections: 0, vibes: 120, opps: 240 };

    function play() {
      var unit = isMobile ? hero.querySelector(".lcf-hero__stage").offsetWidth / 390 : hero.offsetWidth / 1920;
      var anims = [];
      order.forEach(function (name) {
        var tag = hero.querySelector(".lcf-hero__tag--" + name);
        var line = hero.querySelector(".lcf-hero__line--" + name);
        var frames = FRAMES[name].split(" ").map(function (f) {
          var v = f.split(",");
          return { transform: "translate(" + v[0] * unit + "px," + v[1] * unit + "px) rotate(" + v[2] + "deg)" };
        });
        anims.push(tag.animate(frames, { duration: (frames.length - 1) * 1000 / 60, fill: "both" }));
        anims.push(line.animate(
          [{ transform: "scaleY(1)" }, { transform: "scaleY(0)" }],
          { duration: 250, delay: RELEASE[name], easing: "cubic-bezier(.5,0,.75,0)", fill: "both" }
        ));
      });
      // Hand over to the CSS resting state so it keeps scaling with the page
      Promise.all(anims.map(function (a) { return a.finished; })).then(function () {
        landed();
        anims.forEach(function (a) { a.cancel(); });
      });
    }

    function onScroll() {
      window.removeEventListener("scroll", onScroll);
      setTimeout(play, 400);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  if (document.readyState === "complete") heroDrop();
  else window.addEventListener("load", heroDrop);

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeCards();
    var open = document.querySelector("[data-lcf-register].is-open");
    if (!open) return;
    closeAll();
    open.querySelector(".lcf-register__toggle").focus();
  });
}

/* Registration closes 11 Dec 2026, 9:00 AM Lagos (WAT, UTC+1) = 08:00 UTC.
   Checked on load, and switched live if the page is open at 9:00. */
export function watchRegistrationClose() {
  var CLOSE = Date.UTC(2026, 11, 11, 8, 0, 0);
  function close() { document.documentElement.classList.add("lcf-reg-closed"); }
  var wait = CLOSE - Date.now();
  if (wait <= 0) close();
  else setTimeout(close, wait);
}
