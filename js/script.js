/* ============================================================
   9th Elets National Urban Infrastructure & Investment Summit
   Interactions: nav, scroll progress, reveal, counters,
   theme rotator, lead form, back-to-top.
   ============================================================ */
(function () {
    'use strict';

    /* ---- Mobile nav ---- */
    var navToggle = document.getElementById('navToggle');
    var navLinks  = document.getElementById('navLinks');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            var open = navLinks.classList.toggle('open');
            navToggle.classList.toggle('active', open);
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
        navLinks.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                navLinks.classList.remove('open');
                navToggle.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ---- Header shadow + scroll progress + to-top ---- */
    var header   = document.getElementById('header');
    var progress = document.getElementById('scrollProgress');
    var toTop    = document.getElementById('toTop');

    function onScroll() {
        var st = window.pageYOffset || document.documentElement.scrollTop;
        var h  = document.documentElement.scrollHeight - window.innerHeight;
        if (header)   header.classList.toggle('scrolled', st > 12);
        if (progress) progress.style.width = (h > 0 ? (st / h) * 100 : 0) + '%';
        if (toTop)    toTop.classList.toggle('show', st > 600);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---- Reveal on scroll ---- */
    var reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add('in');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
        reveals.forEach(function (el, i) {
            el.style.transitionDelay = (Math.min(i % 4, 3) * 0.07) + 's';
            io.observe(el);
        });
    } else {
        reveals.forEach(function (el) { el.classList.add('in'); });
    }

    /* ---- Animated counters ---- */
    function animateCount(el) {
        var target = parseFloat(el.getAttribute('data-count'));
        var prefix = el.getAttribute('data-prefix') || '';
        var suffix = el.getAttribute('data-suffix') || '';
        var decimals = (target % 1 !== 0) ? 1 : 0;
        var dur = 1500, start = null;
        function fmt(n) {
            var parts = n.toFixed(decimals).split('.');
            parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            return parts.join('.');
        }
        function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = prefix + fmt(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = prefix + fmt(target) + suffix;
        }
        requestAnimationFrame(step);
    }
    var counters = document.querySelectorAll('.stat-num[data-count], .astat-num[data-count], .ifig-num[data-count], .whycard-num[data-count], .wm-num[data-count]');
    if ('IntersectionObserver' in window) {
        var cio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
            });
        }, { threshold: 0.5 });
        counters.forEach(function (c) { cio.observe(c); });
    } else {
        counters.forEach(animateCount);
    }

    /* ---- Theme rotator ---- */
    var rotator = document.getElementById('themeRotator');
    if (rotator) {
        var slides = rotator.querySelectorAll('.theme-slide');
        var idx = 0;
        if (slides.length > 1) {
            setInterval(function () {
                slides[idx].classList.remove('is-active');
                idx = (idx + 1) % slides.length;
                slides[idx].classList.add('is-active');
            }, 4200);
        }
    }

    /* ---- Lead form ---- */
    var form = document.getElementById('leadForm');
    var note = document.getElementById('formNote');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var name  = form.name.value.trim();
            var email = form.email.value.trim();
            var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
            if (!name || !emailOk) {
                if (note) { note.textContent = 'Please enter your name and a valid email address.'; note.style.color = '#c0392b'; }
                return;
            }
            if (note) {
                note.textContent = 'Thank you, ' + name.split(' ')[0] + '! Your interest has been registered. We will be in touch.';
                note.style.color = '';
            }
            form.reset();
        });
    }

    /* ---- Hero stat counters (glass cards) ---- */
    function animateHeroCount(el) {
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var dur = 1800, start = null;
        function step(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(target * eased) + (p === 1 ? suffix : '');
            if (p < 1) requestAnimationFrame(step);
            else el.textContent = target + suffix;
        }
        requestAnimationFrame(step);
    }
    document.querySelectorAll('.gs-num[data-count]').forEach(function (el, i) {
        setTimeout(function () { animateHeroCount(el); }, 600 + i * 120);
    });

    /* ---- Countdown timer ---- */
    var cd = document.getElementById('countdown');
    if (cd) {
        var target = new Date('2026-08-26T09:30:00+05:30').getTime();
        var fields = {
            days:    cd.querySelector('[data-cd="days"]'),
            hours:   cd.querySelector('[data-cd="hours"]'),
            minutes: cd.querySelector('[data-cd="minutes"]'),
            seconds: cd.querySelector('[data-cd="seconds"]')
        };
        var pad = function (n) { return (n < 10 ? '0' : '') + n; };
        var tick = function () {
            var diff = target - Date.now();
            if (diff < 0) diff = 0;
            var d = Math.floor(diff / 86400000);
            var h = Math.floor(diff % 86400000 / 3600000);
            var m = Math.floor(diff % 3600000 / 60000);
            var s = Math.floor(diff % 60000 / 1000);
            if (fields.days)    fields.days.textContent    = pad(d);
            if (fields.hours)   fields.hours.textContent   = pad(h);
            if (fields.minutes) fields.minutes.textContent = pad(m);
            if (fields.seconds) fields.seconds.textContent = pad(s);
        };
        tick();
        setInterval(tick, 1000);
    }

    /* ---- Hero parallax ---- */
    var heroImg = document.getElementById('heroVideo');
    if (heroImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', function () {
            var y = window.pageYOffset || 0;
            if (y < window.innerHeight) {
                heroImg.style.transform = 'translateY(' + (y * 0.28) + 'px) scale(1.12)';
            }
        }, { passive: true });
    }

    /* ---- Hero smart-city network + data particles ---- */
    var canvas = document.getElementById('heroCanvas');
    if (canvas && canvas.getContext && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var ctx = canvas.getContext('2d');
        var w, h, dpr, nodes = [], particles = [];
        var COLORS = ['rgba(120,210,80,', 'rgba(60,220,180,', 'rgba(72,200,200,'];

        function resize() {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = canvas.clientWidth; h = canvas.clientHeight;
            canvas.width = w * dpr; canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var count = Math.round(Math.min(80, Math.max(34, w / 20)));
            nodes = [];
            for (var i = 0; i < count; i++) {
                nodes.push({
                    x: Math.random() * w, y: Math.random() * h,
                    vx: (Math.random() - 0.5) * 0.25,
                    vy: (Math.random() - 0.5) * 0.25,
                    c: COLORS[i % COLORS.length]
                });
            }
        }

        function spawnParticle() {
            if (particles.length > 28) return;
            var a = nodes[Math.floor(Math.random() * nodes.length)];
            var b = nodes[Math.floor(Math.random() * nodes.length)];
            if (!a || !b || a === b) return;
            particles.push({ a: a, b: b, t: 0, sp: 0.004 + Math.random() * 0.006, c: a.c });
        }

        var frame = 0;
        function draw() {
            ctx.clearRect(0, 0, w, h);
            // nodes + links
            for (var i = 0; i < nodes.length; i++) {
                var n = nodes[i];
                n.x += n.vx; n.y += n.vy;
                if (n.x < 0 || n.x > w) n.vx *= -1;
                if (n.y < 0 || n.y > h) n.vy *= -1;
                for (var j = i + 1; j < nodes.length; j++) {
                    var m = nodes[j];
                    var dx = n.x - m.x, dy = n.y - m.y;
                    var dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 150) {
                        ctx.strokeStyle = n.c + (0.24 * (1 - dist / 150)) + ')';
                        ctx.lineWidth = 1;
                        ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
                    }
                }
                ctx.fillStyle = n.c + '0.85)';
                ctx.beginPath(); ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2); ctx.fill();
            }
            // data particles travelling along links
            if (frame % 22 === 0) spawnParticle();
            for (var k = particles.length - 1; k >= 0; k--) {
                var p = particles[k];
                p.t += p.sp;
                if (p.t >= 1) { particles.splice(k, 1); continue; }
                var px = p.a.x + (p.b.x - p.a.x) * p.t;
                var py = p.a.y + (p.b.y - p.a.y) * p.t;
                ctx.fillStyle = p.c + '0.9)';
                ctx.shadowBlur = 8; ctx.shadowColor = p.c + '1)';
                ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
                ctx.shadowBlur = 0;
            }
            frame++;
            requestAnimationFrame(draw);
        }
        resize();
        window.addEventListener('resize', resize);
        draw();
    }

    /* ---- Premium speaker cards: pointer tilt + glare ---- */
    var spkCards = document.querySelectorAll('.speakercard');
    if (spkCards.length &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        spkCards.forEach(function (card) {
            var raf = null;
            card.addEventListener('mousemove', function (e) {
                var r = card.getBoundingClientRect();
                var px = (e.clientX - r.left) / r.width;
                var py = (e.clientY - r.top) / r.height;
                if (raf) cancelAnimationFrame(raf);
                raf = requestAnimationFrame(function () {
                    card.style.setProperty('--mx', (px * 100) + '%');
                    card.style.setProperty('--my', (py * 100) + '%');
                    var rx = (0.5 - py) * 7.5;
                    var ry = (px - 0.5) * 7.5;
                    card.style.transform = 'translateY(-6px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
                });
            });
            card.addEventListener('mouseleave', function () {
                if (raf) cancelAnimationFrame(raf);
                card.style.transform = '';
            });
        });
    }

    /* ---- Active nav link on scroll ---- */
    var sections = document.querySelectorAll('section[id]');
    var menuLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if ('IntersectionObserver' in window && sections.length) {
        var sio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    var id = e.target.getAttribute('id');
                    menuLinks.forEach(function (l) {
                        l.style.color = (l.getAttribute('href') === '#' + id && !l.classList.contains('nav-cta'))
                            ? 'var(--ink)' : '';
                    });
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        sections.forEach(function (s) { sio.observe(s); });
    }
})();
