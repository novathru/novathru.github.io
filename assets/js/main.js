(() => {
    "use strict";

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    };
    const icon = (id, cls = "ic") => {
        const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        s.setAttribute("class", cls);
        const u = document.createElementNS("http://www.w3.org/2000/svg", "use");
        u.setAttribute("href", `#i-${id}`);
        s.append(u);
        return s;
    };

    $("#year").textContent = new Date().getFullYear();

    /* Nav — solid once past the hero */
    const nav = $("#nav");
    new IntersectionObserver(([e]) => nav.classList.toggle("is-solid", !e.isIntersecting), {
        rootMargin: "-64px 0px 0px 0px",
    }).observe($(".hero"));

    /* In-page links — glide to the section without putting #id in the URL, so the browser never holds the page at a fragment */
    const landing = location.hash && document.getElementById(location.hash.slice(1));
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
    if (landing) addEventListener("load", () => landing.scrollIntoView({ behavior: "instant" }), { once: true });
    document.addEventListener("click", (e) => {
        const link = e.target.closest('a[href^="#"]');
        const target = link && document.getElementById(link.hash.slice(1));
        if (!target) return;
        e.preventDefault();
        if (target.id === "top") window.scrollTo({ top: 0 });
        else target.scrollIntoView();
    });

    /* Reveal on scroll */
    const toReveal = $$(".head, .step, .tile, .lane-scene, .hub, .autos article, .arch, .pillars li");
    toReveal.forEach((n) => n.classList.add("reveal"));
    const io = new IntersectionObserver(
        (entries) =>
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add("is-in");
                    io.unobserve(e.target);
                }
            }),
        { threshold: 0.12 },
    );
    toReveal.forEach((n) => io.observe(n));

    /* Integrations — two fixed POS rows; one row at a time fades to the next provider, so the list never changes height */
    const posList = $("#pos-list");
    if (posList) {
        const providers = [...posList.children].map((li) => li.innerHTML);
        const slots = [...posList.children].slice(0, 2);
        posList.replaceChildren(...slots);
        const shown = [0, 1];
        let next = 2;
        let turn = 0;
        if (!reduced && providers.length > slots.length)
            setInterval(async () => {
                if (posList.closest(".is-off") || document.hidden) return;
                const slot = slots[turn];
                slot.classList.add("is-swap");
                await wait(350);
                shown[turn] = next;
                slot.innerHTML = providers[next];
                next = (next + 1) % providers.length;
                while (shown.includes(next)) next = (next + 1) % providers.length;
                slot.classList.remove("is-swap");
                turn = (turn + 1) % slots.length;
            }, 2200);
    }

    /* Looping animations only run while their block is on screen */
    const awake = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("is-off", !e.isIntersecting)));
    $$(".steps, .hub, .ops, .arch, .lane-scene").forEach((n) => awake.observe(n));

    const money = (v) => `$${Number(v).toFixed(2)}`;

    /* Hero — one exchange at the speaker; the first is in the page, the rest swap in on a slow loop */
    const flow = $("#flow");
    const said = $("#fl-said");
    const reply = $("#fl-reply");
    // `~` marks a filler; Downtown prices
    const examples = [
        {
            heard: "Hey, ~um… can I get a spicy chicken sandwich, make it a combo — ~uh, with onion rings?",
            reply: "A Spicy Chicken Combo with onion rings — that's $9.19. Anything else?",
        },
        {
            heard: "~Uh, two beef tacos… and a large Dr Pepper, please.",
            reply: "Two beef tacos and a large Dr Pepper — $6.97. Anything else?",
        },
        {
            heard: "A cheeseburger, no onions — ~oh, and add bacon.",
            reply: "Cheeseburger, no onions, add bacon — $6.49. Anything else?",
        },
        {
            heard: "¿Me da un número cinco con Sprite, por favor?",
            reply: "Un combo número cinco con Sprite — $8.49. ¿Algo más?",
        },
    ];
    const words = (text) =>
        text.split(" ").map((w, i) => {
            const filler = w.startsWith("~");
            return el("span", filler ? "filler" : null, (i ? " " : "") + (filler ? w.slice(1) : w));
        });
    if (!reduced) {
        (async () => {
            for (let k = 1; ; k = (k + 1) % examples.length) {
                await wait(5200);
                flow.classList.add("is-swapping");
                await wait(320);
                said.replaceChildren(...words(examples[k].heard));
                reply.textContent = examples[k].reply;
                flow.classList.remove("is-swapping");
            }
        })();
    }

    /* ───────── Demo — a drive-thru lane; everything follows the track's time ───────── */
    const box = $("#demo-box");
    if (!box) return;

    const ui = {
        play: $("#demo-play"),
        start: $("#talk-start"),
        timeline: $("#timeline"),
        wave: $("#wave"),
        waveOn: $("#wave-on"),
        head: $("#tl-head"),
        grid: $("#b-grid"),
        place: $("#b-place"),
        who: $("#b-who"),
        sum: $("#b-sum"),
        callout: $("#callout"),
    };
    const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
    const audio = new Audio();
    audio.preload = "none";

    let data = null;
    const items = new Map();

    // The food drawings — the console's menu art (console/app/utils/food.ts): an item's by its name, the most telling
    // words first; a combo is its main with fries and a drink behind it.
    const KINDS = [
        [/(iced|sweet) tea|\bcola\b|sprite|dr\.? ?pepper|drink/i, "drink"],
        [/taco/i, "taco"],
        [/fish/i, "fish"],
        [/sandwich|crispy chicken|spicy chicken/i, "sandwich"],
        [/cookie/i, "cookie"],
        [/onion ring|\brings\b/i, "rings"],
        [/fries/i, "fries"],
        [/double|triple|stack|\bbig\b/i, "double"],
        [/burger|cheese|whopper|patty|beef|smash/i, "burger"],
        [/chicken/i, "chicken"],
    ];
    const kindOf = (name) => (KINDS.find(([w]) => w.test(name)) || [0, "plate"])[1];
    function art(it) {
        const box = el("span", it.number ? "art meal" : "art");
        const img = (kind, cls) => {
            const i = el("img", cls);
            i.src = `assets/img/menu/${kind}.svg`;
            i.alt = "";
            i.loading = "lazy";
            return i;
        };
        if (it.number) box.append(img("fries", "m-side"), img("drink", "m-drink"), img(kindOf(it.name), "m-main"));
        else box.append(img(kindOf(it.name)));
        return box;
    }

    function buildBoard() {
        ui.place.textContent = data.location.name;
        for (const cat of data.menu) {
            const c = el("section", `b-cat${cat.items[0].number ? " is-combos" : ""}`);
            c.style.setProperty("--n", cat.items.length);
            const h = el("h4", null, cat.category);
            h.append(el("span", null, String(cat.items.length).padStart(2, "0")));
            c.append(h);
            const list = el("div", "b-items");
            for (const it of cat.items) {
                const card = el("div", `b-card${it.soldout ? " is-out" : ""}`);
                if (it.number) card.append(el("span", "num", String(it.number)));
                const nm = el("span", "nm");
                nm.append(el("span", null, it.name));
                card.append(art(it), nm, el("span", "pr", it.soldout ? "Sold out" : money(it.price)));
                card.append(el("span", "qty"));
                list.append(card);
                items.set(it.id, card);
            }
            c.append(list);
            ui.grid.append(c);
        }
    }

    function buildTimeline() {
        // the visit's own loudness as bars; the lit copy is clipped to the playhead, tinted by who is talking
        const who = (x) => {
            const t = x * data.duration;
            const turn = data.turns.find((u) => t >= u.start - 0.15 && t <= u.end + 0.15);
            return turn ? (turn.side === "GUEST" ? "guest" : "agent") : "";
        };
        // as many bars as the track has room for (3px each), each the loudest of its slice
        const n = Math.max(24, Math.min(data.peaks.length, Math.floor(ui.timeline.clientWidth / 3) || data.peaks.length));
        const peaks = Array.from({ length: n }, (_, i) => {
            const from = Math.floor((i * data.peaks.length) / n);
            const to = Math.max(from + 1, Math.floor(((i + 1) * data.peaks.length) / n));
            return Math.max(...data.peaks.slice(from, to));
        });
        peaks.forEach((v, i) => {
            const h = `${Math.max(8, v)}%`;
            const a = el("i");
            a.style.height = h;
            const b = el("i", who((i + 0.5) / n));
            b.style.height = h;
            ui.wave.append(a);
            ui.waveOn.append(b);
        });
    }

    let lastOrder = "";
    function renderOrder(cart) {
        const key = JSON.stringify(cart);
        if (key === lastOrder) return;
        lastOrder = key;
        const counts = new Map(cart.map((r) => [r.item, r.quantity]));
        items.forEach((card, id) => {
            const n = counts.get(id) || 0;
            const was = card.classList.contains("in-order");
            card.classList.toggle("in-order", n > 0);
            card.lastChild.textContent = n ? `${n}×` : "";
            if (n && !was) {
                card.classList.remove("is-added");
                void card.offsetWidth;
                card.classList.add("is-added");
            }
        });
        ui.sum.textContent = money(cart.reduce((n, r) => n + Number(r.price) * r.quantity, 0));
        box.classList.toggle("has-order", cart.length > 0);
    }

    // the badge only changes when the words do, and fades the new word in
    let whoText = "";
    function setWho(text) {
        if (text === whoText) return;
        whoText = text;
        ui.who.textContent = text;
        ui.who.classList.remove("is-swap");
        void ui.who.offsetWidth;
        ui.who.classList.add("is-swap");
    }

    let calloutKey = "";
    function renderCallout(turn) {
        const key = turn ? `${turn.start}` : "";
        if (key === calloutKey) return;
        calloutKey = key;
        ui.callout.classList.remove("is-on", "is-done");
        if (turn) {
            ui.callout.textContent = turn.tag;
            ui.callout.classList.toggle("is-done", !!turn.sent);
            requestAnimationFrame(() => ui.callout.classList.add("is-on"));
        }
    }

    let shownSec = -1;
    function render(t) {
        const turns = data.turns;
        let cart = [];
        let sent = false;
        let current = null;
        let thinking = false;
        let lit = [];
        let tagged = null;

        let entered = -1;
        turns.forEach((turn, i) => {
            // the board follows the words: a card lights as it is named, the order changes as Nova enters it
            for (const m of turn.marks || []) {
                if (m.light && t >= m.at && t < m.until) lit.push(...m.light);
                if (m.cart && t >= m.entered && m.entered > entered) {
                    cart = m.cart;
                    entered = m.entered;
                }
            }
            if (t < turn.start) return;
            if (turn.sent) sent = true;
            current = turn;
            const next = turns[i + 1];
            thinking = t >= turn.end && next && next.side === "AGENT" && (turn.side === "GUEST" || turn.ack);
            if (turn.tag && t < turn.end + 2.5) tagged = turn;
        });

        const speaking = current && t < current.end;
        box.classList.toggle("is-agent", !!(speaking && current.side === "AGENT"));
        box.classList.toggle("is-guest", !!(speaking && current.side === "GUEST"));
        box.classList.toggle("is-thinking", !!thinking);
        box.classList.toggle("is-sent", sent && t >= turns[turns.length - 1].end);
        items.forEach((row, id) => row.classList.toggle("is-lit", lit.includes(id)));
        renderOrder(cart);
        setWho(sent && !speaking ? "Order sent" : speaking ? (current.side === "AGENT" ? "Nova is talking" : "Guest is talking") : thinking ? "Nova is entering it" : current ? "Nova is listening" : "Waiting for a car");
        renderCallout(tagged);

        const pct = Math.min(100, (t / data.duration) * 100);
        ui.waveOn.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
        ui.head.style.transform = `translateX(${pct}%)`;
        const sec = Math.round(t);
        if (sec !== shownSec) {
            shownSec = sec;
            ui.timeline.setAttribute("aria-valuetext", `${clock(t)} of ${clock(data.duration)}`);
            ui.timeline.setAttribute("aria-valuenow", sec);
        }
    }

    // the badge's equalizer: five voice bands read live off the track, each bar its own band
    const eqBars = [...$("#b-bars").children];
    const eqLevel = eqBars.map(() => 0);
    let analyser = null;
    let spectrum = null;
    function listen() {
        if (analyser || !window.AudioContext) return;
        try {
            const ctx = new AudioContext();
            const src = ctx.createMediaElementSource(audio);
            analyser = ctx.createAnalyser();
            analyser.fftSize = 512;
            analyser.smoothingTimeConstant = 0.55;
            src.connect(analyser);
            analyser.connect(ctx.destination);
            spectrum = new Uint8Array(analyser.frequencyBinCount);
            ctx.resume();
        } catch {
            analyser = null;
        }
    }
    // band edges in Hz — where a voice lives, low to high
    const BANDS = [[120, 300], [300, 700], [700, 1400], [1400, 2600], [2600, 5000]];
    function equalize(t) {
        const voiced = box.classList.contains("is-agent") || box.classList.contains("is-guest");
        let target;
        if (voiced && analyser) {
            analyser.getByteFrequencyData(spectrum);
            const hz = analyser.context.sampleRate / analyser.fftSize;
            target = BANDS.map(([lo, hi]) => {
                let peak = 0;
                for (let k = Math.floor(lo / hz); k <= Math.ceil(hi / hz); k++) peak = Math.max(peak, spectrum[k] || 0);
                return Math.max(0, (peak - 100) / 175);
            });
        } else if (voiced) {
            // no audio graph: the track's own loudness, spread unevenly across the bars
            const v = data.peaks[Math.min(data.peaks.length - 1, Math.floor((t / data.duration) * data.peaks.length))] / 100;
            target = eqBars.map((_, i) => v * (0.55 + 0.45 * Math.abs(Math.sin(t * (7 + i * 3.1) + i * 1.7))));
        } else target = eqBars.map(() => 0);
        eqBars.forEach((bar, i) => {
            // fast up, slower down — like a meter
            const next = Math.min(1, target[i]);
            eqLevel[i] = next > eqLevel[i] ? eqLevel[i] + (next - eqLevel[i]) * 0.6 : eqLevel[i] * 0.82;
            bar.style.transform = `scaleY(${(3 + eqLevel[i] * 13) / 16})`;
        });
    }

    let raf = 0;
    const tick = () => {
        render(audio.currentTime);
        equalize(audio.currentTime);
        raf = requestAnimationFrame(tick);
    };
    function play() {
        box.classList.remove("is-idle");
        listen();
        audio.play().catch(() => {});
    }
    function seek(t) {
        audio.currentTime = Math.max(0, Math.min(data.duration - 0.05, t));
        render(audio.currentTime);
        if (audio.paused) play();
    }
    audio.addEventListener("play", () => {
        box.classList.add("is-live");
        ui.play.setAttribute("aria-label", "Pause");
        cancelAnimationFrame(raf);
        tick();
    });
    audio.addEventListener("pause", () => {
        box.classList.remove("is-live");
        ui.play.setAttribute("aria-label", "Play");
        cancelAnimationFrame(raf);
        render(audio.currentTime);
        eqBars.forEach((bar, i) => { eqLevel[i] = 0; bar.style.transform = ""; });
    });
    const toggle = () => {
        if (!data) return;
        if (audio.paused) {
            if (audio.ended) audio.currentTime = 0;
            play();
        } else audio.pause();
    };
    ui.play.addEventListener("click", toggle);
    ui.start.addEventListener("click", toggle);
    ui.timeline.addEventListener("click", (e) => {
        if (!data) return;
        const r = ui.timeline.getBoundingClientRect();
        seek(((e.clientX - r.left) / r.width) * data.duration);
    });
    ui.timeline.addEventListener("keydown", (e) => {
        if (!data || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
        e.preventDefault();
        seek(audio.currentTime + (e.key === "ArrowLeft" ? -5 : 5));
    });

    fetch("assets/data/demo.json")
        .then((r) => r.json())
        .then((d) => {
            data = d;
            audio.src = d.audio;
            buildBoard();
            buildTimeline();
            ui.timeline.setAttribute("aria-valuemin", 0);
            ui.timeline.setAttribute("aria-valuemax", Math.round(d.duration));
            render(0);
            new IntersectionObserver(([e], o) => {
                if (e.isIntersecting) {
                    audio.preload = "auto";
                    audio.load();
                    o.disconnect();
                }
            }, { rootMargin: "400px" }).observe(box);
        })
        .catch(() => (ui.grid.textContent = "The demo could not be loaded."));
})();
