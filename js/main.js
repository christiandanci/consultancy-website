// Ascend — site scripts
// No cookies, no tracking, no local storage: nothing here stores data about visitors.
// The one exception is live chat (tawk.to), which only loads after a visitor
// chooses "Talk to an agent" — see the live chat section below.

document.addEventListener("DOMContentLoaded", function () {

    // Mobile menu
    const menuButton = document.querySelector(".menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuButton && navLinks) {
        menuButton.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.textContent = isOpen ? "Close" : "Menu";
        });
    }

    // "Learn more" toggles: any button with data-toggle="panel-id"
    document.querySelectorAll("[data-toggle]").forEach(function (button) {
        const panel = document.getElementById(button.dataset.toggle);
        if (!panel) return;

        button.addEventListener("click", function () {
            const isHidden = panel.hasAttribute("hidden");
            if (isHidden) {
                panel.removeAttribute("hidden");
            } else {
                panel.setAttribute("hidden", "");
            }
            button.setAttribute("aria-expanded", isHidden);
            button.textContent = isHidden ? "Show less" : "Learn more";
        });
    });

    // Email links: the address is put together here, so spam bots
    // that read the raw page don't find it.
    document.querySelectorAll(".js-email").forEach(function (link) {
        const address = link.dataset.user + "@" + link.dataset.domain;
        link.href = "mailto:" + address;
        link.textContent = address;
    });

    // Phone and WhatsApp links: numbers are joined here, like the email.
    document.querySelectorAll(".js-wa").forEach(function (link) {
        link.href = "https://wa.me/44" + link.dataset.a + link.dataset.b +
            "?text=" + encodeURIComponent("Hi Ascend, I need some help with ");
        link.target = "_blank";
        link.rel = "noopener";
    });
    document.querySelectorAll(".js-tel").forEach(function (link) {
        link.href = "tel:+44" + link.dataset.a + link.dataset.b;
    });

    // Footer year
    document.querySelectorAll(".year").forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });
});

// =========================================================
// "Ask Ascend" helper
// A simple built-in FAQ helper. It runs entirely in the
// visitor's browser: nothing typed here is sent anywhere,
// saved, or stored in cookies.
// =========================================================
(function () {
    const EMAIL = "contact" + "@" + "ascenddigitalhelp.co.uk";

    // Each topic: a button label, words that trigger it, and the answer (HTML).
    const TOPICS = [
        {
            id: "person", label: "Talk to an agent",
            words: ["person", "human", "real person", "someone", "agent", "live chat", "chat to", "talk to", "speak to", "talk to an agent"],
            answer: "<p>Happy to put you through to the Ascend team on live chat. We'll get an agent to you ASAP.</p>" +
                "<p><button type=\"button\" class=\"btn btn-primary js-livechat\">Start live chat</button></p>" +
                "<p class=\"helper-small\">Live chat is run by tawk.to and uses a few cookies to keep your chat going. Nothing loads until you press the button. <a href=\"privacy.html#cookies\">Privacy policy</a></p>",
            next: ["book"]
        },
        {
            id: "prices", label: "Prices",
            words: ["price", "cost", "how much", "charge", "fee", "pay", "cheap", "expensive", "rate", "hour"],
            answer: "<p>Every job gets a clear price before any work starts, so you know the cost upfront.</p><ul>" +
                "<li><strong>Home and everyday jobs:</strong> post it on the <a href=\"https://fix.ascenddigitalhelp.co.uk\">Ascend Fix app</a> for an estimate. Your payment is only taken once it's sorted.</li>" +
                "<li><strong>Business work and longer bookings:</strong> tell us what you need and we'll send a quote to accept, decline or discuss.</li></ul>",
            next: ["packages", "book"]
        },
        {
            id: "help", label: "What can you help with?",
            words: ["help with", "what do you", "services", "fix", "support", "can you", "what can"],
            answer: "<p>Lots of everyday tech, including:</p><ul>" +
                "<li>Phones, tablets, laptops and computers</li>" +
                "<li>Wi-Fi, printers, smart TVs, email and apps</li>" +
                "<li>Learning new skills at your own pace</li>" +
                "<li>Spotting scams and staying safe online</li>" +
                "<li>Setting up new devices, and installing or removing business equipment</li>" +
                "<li>New office setups and adding devices or staff as a business grows</li>" +
                "<li>Small business IT advice and automating repetitive tasks</li>" +
                "<li>Hands-on on-site technician work, including for other IT companies</li>" +
                "<li>For businesses: IT support, cloud, networks, security and websites</li></ul>" +
                "<p><a href=\"services.html\">See all our services</a></p>",
            next: ["prices", "book"]
        },
        {
            id: "packages", label: "Day, week & month packages",
            words: ["package", "day rate", "half day", "full day", "a week", "per week", "a month", "per month", "a year", "yearly", "long term", "long-term", "contract", "hire you", "hire someone", "book a day", "book a week", "retainer"],
            answer: "<p>Need someone for a day, a week, a month or longer? We can book vetted IT people for a set block of time, on site or remote. Job too big for one person? Book several technicians or engineers at once.</p>" +
                "<p>Tell us the roles, how many people, the dates and where, and we'll send you a written quote. <a href=\"contact.html\">Ask for a quote</a></p>",
            next: ["book"]
        },
        {
            id: "discount", label: "Do you offer discounts?",
            words: ["discount", "negotiate", "haggle", "bulk", "cheaper", "best price", "deal", "price match", "money off", "lower price", "reduce"],
            answer: "<p>We don't haggle, so everyone gets a fair price from the start.</p>" +
                "<p>Longer bookings and long-term contracts get a reduced rate, agreed in writing.</p>",
            next: ["packages", "prices"]
        },
        {
            id: "quickfix", label: "Just a quick question",
            words: ["quick fix", "quick question", "quick help", "few minutes", "only need", "5 minutes", "small problem"],
            answer: "<p>Post it on the <a href=\"https://fix.ascenddigitalhelp.co.uk\">Ascend Fix app</a> as a remote job and you'll see the price before anything starts.</p>" +
                "<p>Or start a live chat and we'll point you in the right direction.</p>",
            next: ["remote", "book"]
        },
        {
            id: "business", label: "Help for businesses",
            words: ["business", "company", "small business", "office", "new office", "moving office", "expand", "new staff", "new starter", "network setup", "microsoft 365", "google workspace", "consult", "advice", "automate", "automation", "save time", "spreadsheet", "cloud", "aws", "power bi"],
            answer: "<p>For businesses we offer:</p><ul>" +
                "<li><strong>IT consulting:</strong> honest advice on your tech and costs</li>" +
                "<li><strong>Automation:</strong> save hours on repetitive tasks</li>" +
                "<li><strong>New office setup:</strong> internet, Wi-Fi, devices, email and shared files</li>" +
                "<li><strong>On-site technician</strong> work and <strong>equipment setup &amp; removal</strong></li>" +
                "<li><strong>Cloud, network, security</strong> and <strong>websites</strong></li></ul>" +
                "<p>Every business job gets a written quote first. <a href=\"services.html#business\">See business services</a></p>",
            next: ["packages", "itcompany", "book"]
        },
        {
            id: "itcompany", label: "For IT companies",
            words: ["it company", "it companies", "msp", "managed service", "subcontract", "trade rate", "trade price", "smart hands", "field engineer", "technician", "engineer", "hands on", "on-site", "local engineer"],
            answer: "<p>Need a reliable engineer <strong>anywhere in the UK</strong>? We can be your hands on site.</p><ul>" +
                "<li>Installing and swapping hardware, mounting screens and tidying cables</li>" +
                "<li>Patching network cables and connecting switches, routers and access points</li>" +
                "<li>Following your instructions over the phone, with photos and notes when done</li></ul>" +
                "<p>Email us to ask about our <strong>trade rates</strong>: <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a></p>",
            next: ["equipment", "book"]
        },
        {
            id: "equipment", label: "Equipment setup & removal",
            words: ["install", "set up", "setup", "new laptop", "new phone", "new device", "new computer", "unbox", "remove", "removal", "decommission", "collect", "dispose", "recycle", "old equipment", "old laptops", "old computers", "take away", "wipe", "mount"],
            answer: "<p>We set up new devices and equipment, and take old equipment away:</p><ul>" +
                "<li>New laptops, phones, PCs, printers and network kit set up and ready to use</li>" +
                "<li>Old equipment safely disconnected, removed and dropped off wherever you need it: your recycler, storage or another office</li></ul>" +
                "<p><strong>Please note:</strong> we don't access, wipe or handle the data on old devices. Please make sure your data is removed or backed up, and devices are signed out of your accounts, before we collect them.</p>",
            next: ["business", "book"]
        },
        {
            id: "websites", label: "Do you build websites?",
            words: ["website", "web site", "web design", "webpage", "online presence", "domain"],
            answer: "<p>Yes. We build clean, fast and secure websites for small businesses, sole traders and local services, designed to work well on phones too.</p>" +
                "<p>Websites are priced per project, with a <strong>fixed quote agreed before any work starts</strong>. We can also help with your domain and email.</p>",
            next: ["book"]
        },
        {
            id: "travel", label: "Do you visit homes?",
            words: ["visit", "come to", "travel", "area", "doncaster", "near", "local", "miles", "where are you", "on site", "england", "uk", "scotland", "wales", "northern ireland", "glasgow", "edinburgh", "cardiff", "belfast", "london", "manchester", "leeds", "sheffield", "nationwide", "cover", "far"],
            answer: "<p>Yes. We provide vetted technicians and engineers on site for homes and businesses across the UK.</p>" +
                "<p>Lots of problems can also be fixed <strong>remotely</strong> by phone, video call or secure screen sharing, wherever you are.</p>",
            next: ["remote", "book"]
        },
        {
            id: "remote", label: "Is remote help safe?",
            words: ["remote", "safe", "screen share", "access my", "connect to my", "control my", "trust", "secure"],
            answer: "<p>Yes, and you stay in control the whole time:</p><ul>" +
                "<li>We only connect with your permission</li>" +
                "<li>You can see everything we do on your screen</li>" +
                "<li>You can end the session at any time</li>" +
                "<li>We don't copy or keep your files</li></ul>" +
                "<p><strong>Important:</strong> we will never call you out of the blue asking for remote access. If someone does, it isn't us. Hang up.</p>",
            next: ["scam", "book"]
        },
        {
            id: "book", label: "How do I book?",
            words: ["book", "appointment", "contact", "email", "get in touch", "reach you", "phone number", "call you", "whatsapp"],
            answer: "<p>Chat to us live (press <strong>Talk to an agent</strong> at the top of this helper), WhatsApp us on <a href=\"https://wa.me/44" + "7471" + "365924\" target=\"_blank\" rel=\"noopener\">07471 365924</a>, call <a href=\"tel:+44" + "7424" + "804241\">07424 804241</a> (Monday to Saturday, 9am to 6pm), or email <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a>.</p>" +
                "<p>Tell us what the problem is, which device it's on, roughly where you are, and a few times that suit you. We'll reply to agree a time and price.</p>" +
                "<p><a href=\"contact.html\">Go to the contact page</a></p>",
            next: ["prices"]
        },
        {
            id: "privacy", label: "What about my data?",
            words: ["data", "privacy", "gdpr", "personal information", "cookies", "keep my", "store"],
            answer: "<p>We keep as little information as possible, only use it to help you, never sell it, and delete it when we no longer need it. We follow UK GDPR.</p>" +
                "<p>This website uses no trackers and no adverts, and this helper doesn't save anything you type. The only cookies are from live chat, and only if you choose to start a chat.</p>" +
                "<p><a href=\"privacy.html\">Read our privacy policy</a></p>",
            next: ["book"]
        },
        {
            id: "scam", label: "Is this a scam?",
            words: ["scam", "phishing", "fake", "suspicious", "fraud", "hacked", "virus", "text message", "dodgy"],
            answer: "<p>Warning signs that a message or call is a scam:</p><ul>" +
                "<li>It's urgent or threatening (\"your account will be closed today\")</li>" +
                "<li>It asks for passwords, PINs, bank details or codes sent to your phone</li>" +
                "<li>It wants you to click a link, open an attachment or install something</li>" +
                "<li>The sender's address or number looks slightly wrong</li></ul>" +
                "<p><strong>What to do:</strong> don't click or reply. Contact the company using a number or website you already know. Forward scam emails to <strong>report@phishing.gov.uk</strong> and scam texts to <strong>7726</strong>.</p>" +
                "<p>If you've already given away bank details, call your bank straight away using the number on the back of your card.</p>",
            next: ["book"]
        },
        {
            id: "wifi", label: "Wi-Fi not working",
            words: ["wifi", "wi-fi", "internet", "broadband", "router", "no connection", "slow internet", "offline"],
            answer: "<p>Try these steps in order:</p><ol>" +
                "<li>Check whether other devices are also offline. If only one is, restart that device.</li>" +
                "<li>Turn your router off at the plug, wait 30 seconds, then turn it back on. Give it 3 to 5 minutes to start up.</li>" +
                "<li>Check the cables going into the router are pushed in firmly.</li>" +
                "<li>Check your broadband provider's website or app for a service problem in your area.</li></ol>" +
                "<p>Still not working? <a href=\"contact.html\">Get in touch</a> and we'll help.</p>",
            next: ["book"]
        },
        {
            id: "slow", label: "Computer running slow",
            words: ["slow", "freezing", "laggy", "frozen", "crash", "taking ages", "not responding"],
            answer: "<p>A few quick things to try:</p><ol>" +
                "<li>Restart the computer properly (choose Restart, don't just close the lid).</li>" +
                "<li>Install any waiting updates, then restart again.</li>" +
                "<li>Close programs and browser tabs you aren't using.</li>" +
                "<li>Check you have free storage space. Very full drives slow everything down.</li></ol>" +
                "<p>If it's still slow, it may need a closer look. <a href=\"contact.html\">We can help</a>.</p>",
            next: ["prices", "book"]
        },
        {
            id: "printer", label: "Printer not printing",
            words: ["printer", "printing", "print", "ink", "paper jam"],
            answer: "<p>Try these steps:</p><ol>" +
                "<li>Check the printer is switched on, has paper, and shows no error lights.</li>" +
                "<li>Turn the printer and your computer off and on again.</li>" +
                "<li>Make sure the printer is connected to the same Wi-Fi as your device.</li>" +
                "<li>On your computer, check the right printer is selected when you press Print.</li></ol>" +
                "<p>Still stuck? <a href=\"contact.html\">Get in touch</a>.</p>",
            next: ["book"]
        },
        {
            id: "storage", label: "Phone storage full",
            words: ["storage", "full", "space", "memory", "photos"],
            answer: "<p>To free up space on your phone:</p><ol>" +
                "<li>Open <strong>Settings</strong> and look for <strong>Storage</strong> to see what's using the most space.</li>" +
                "<li>Delete apps you no longer use.</li>" +
                "<li>Back up photos and videos (for example to Google Photos or iCloud), then remove them from the phone.</li>" +
                "<li>Clear out old videos and large files in your messaging apps, such as WhatsApp.</li></ol>" +
                "<p>Worried about losing photos? <a href=\"contact.html\">We can help you back them up safely</a>.</p>",
            next: ["book"]
        }
    ];

    const START = ["person", "help", "prices", "business", "travel", "book", "scam"];
    const byId = {};
    TOPICS.forEach(function (t) { byId[t.id] = t; });

    function findTopic(text) {
        const q = " " + text.toLowerCase() + " ";
        let best = null, bestScore = 0;
        TOPICS.forEach(function (t) {
            let score = 0;
            t.words.forEach(function (w) { if (q.indexOf(w) !== -1) score += w.length; });
            if (score > bestScore) { best = t; bestScore = score; }
        });
        return best;
    }

    document.addEventListener("DOMContentLoaded", function () {
        const launcher = document.createElement("button");
        launcher.className = "helper-launcher";
        launcher.type = "button";
        launcher.setAttribute("aria-expanded", "false");
        launcher.setAttribute("aria-controls", "helper-panel");
        launcher.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><span>Ask Ascend</span>';

        const panel = document.createElement("section");
        panel.className = "helper-panel";
        panel.id = "helper-panel";
        panel.hidden = true;
        panel.setAttribute("aria-label", "Ask Ascend helper");
        panel.innerHTML =
            '<div class="helper-head"><div><strong>Ask Ascend</strong><span>Quick answers and simple how-tos</span></div>' +
            '<div class="helper-head-actions"><button type="button" class="helper-person js-livechat">Talk to an agent</button>' +
            '<button type="button" class="helper-close" aria-label="Close helper">&times;</button></div></div>' +
            '<div class="helper-log" aria-live="polite"></div>' +
            '<form class="helper-form"><label class="sr-only" for="helper-input">Type your question</label>' +
            '<input id="helper-input" type="text" autocomplete="off" maxlength="200" placeholder="Type a question, e.g. how much?">' +
            '<button type="submit" class="btn btn-primary">Ask</button></form>' +
            '<p class="helper-note">This helper doesn\'t save anything you type. Please don\'t enter personal details.</p>';

        document.body.appendChild(panel);
        document.body.appendChild(launcher);

        const log = panel.querySelector(".helper-log");
        const form = panel.querySelector(".helper-form");
        const input = panel.querySelector("#helper-input");

        function bubble(html, who) {
            const div = document.createElement("div");
            div.className = "helper-msg helper-" + who;
            if (who === "user") { div.textContent = html; } else { div.innerHTML = html; }
            log.appendChild(div);
            log.scrollTop = log.scrollHeight;
        }

        function chips(ids) {
            const wrap = document.createElement("div");
            wrap.className = "helper-chips";
            ids.concat(ids.indexOf("menu") === -1 ? ["menu"] : []).forEach(function (id) {
                const b = document.createElement("button");
                b.type = "button";
                b.className = "helper-chip";
                b.textContent = id === "menu" ? "Other questions" : byId[id].label;
                b.addEventListener("click", function () {
                    if (id === "menu") { bubble("Other questions", "user"); showMenu(); return; }
                    bubble(byId[id].label, "user");
                    answer(byId[id]);
                });
                wrap.appendChild(b);
            });
            log.appendChild(wrap);
            log.scrollTop = log.scrollHeight;
        }

        function answer(topic) {
            bubble(topic.answer, "bot");
            chips(topic.next || []);
        }

        function showMenu() {
            bubble("<p>What would you like to know? Pick a topic or type your question below.</p>", "bot");
            const wrap = document.createElement("div");
            wrap.className = "helper-chips";
            TOPICS.forEach(function (t) {
                const b = document.createElement("button");
                b.type = "button";
                b.className = "helper-chip";
                b.textContent = t.label;
                b.addEventListener("click", function () { bubble(t.label, "user"); answer(t); });
                wrap.appendChild(b);
            });
            log.appendChild(wrap);
            log.scrollTop = log.scrollHeight;
        }

        let started = false;
        function open() {
            panel.hidden = false;
            launcher.setAttribute("aria-expanded", "true");
            launcher.classList.add("is-open");
            if (!started) {
                started = true;
                bubble("<p>Hi! I'm the Ascend helper. I can answer common questions and walk you through simple fixes. What can I help with?</p>", "bot");
                chips(START);
            }
            input.focus();
        }
        function close() {
            panel.hidden = true;
            launcher.setAttribute("aria-expanded", "false");
            launcher.classList.remove("is-open");
            launcher.focus();
        }

        launcher.addEventListener("click", function () { panel.hidden ? open() : close(); });
        panel.querySelector(".helper-close").addEventListener("click", close);
        document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(); });

        // -----------------------------------------------------
        // Live chat (tawk.to)
        // Only loads when the visitor asks for it, so no chat cookies
        // are set for people who just browse. If they've already started
        // a chat, it reloads quietly on the next page so the chat carries on.
        // -----------------------------------------------------
        const TAWK_SRC = "https://embed.tawk.to/6b1a9576a176bc43c45cec09/1k9ftfm0e";
        let tawkState = "idle"; // idle | loading | ready
        let openWhenReady = false;

        function showChat() {
            launcher.hidden = true;
            window.Tawk_API.showWidget();
            window.Tawk_API.maximize();
        }

        function loadTawk() {
            if (tawkState !== "idle") return;
            tawkState = "loading";
            window.Tawk_API = window.Tawk_API || {};
            window.Tawk_LoadStart = new Date();
            window.Tawk_API.onLoad = function () {
                tawkState = "ready";
                // Ask Ascend always comes first. tawk.to can reopen a chat left open on the last page,
                // so tuck it away unless the visitor just pressed "Talk to an agent".
                if (openWhenReady) { showChat(); }
                else {
                    if (typeof window.Tawk_API.minimize === "function") window.Tawk_API.minimize();
                    window.Tawk_API.hideWidget();
                    launcher.hidden = false;
                }
            };
            window.Tawk_API.onChatMaximized = function () { launcher.hidden = true; };
            window.Tawk_API.onChatMinimized = function () {
                window.Tawk_API.hideWidget();
                launcher.hidden = false;
            };
            // A reply arrived while the chat was hidden: show it.
            window.Tawk_API.onUnreadCountChanged = function (count) {
                if (count > 0 && tawkState === "ready") showChat();
            };
            const s = document.createElement("script");
            s.async = true;
            s.src = TAWK_SRC;
            s.charset = "UTF-8";
            s.setAttribute("crossorigin", "*");
            s.onerror = function () {
                tawkState = "idle";
                launcher.hidden = false;
                open();
                bubble("<p>Sorry, live chat couldn't load (it may be blocked by your browser). You can WhatsApp us on <a href=\"https://wa.me/447471365924\" target=\"_blank\" rel=\"noopener\">07471 365924</a> or email <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a>.</p>", "bot");
            };
            document.head.appendChild(s);
        }

        function startLiveChat() {
            if (!panel.hidden) close();
            if (tawkState === "ready") { showChat(); return; }
            openWhenReady = true;
            launcher.hidden = true;
            loadTawk();
        }

        panel.addEventListener("click", function (e) {
            if (e.target.closest(".js-livechat")) startLiveChat();
        });

        // Visitor already chatting from an earlier page? Reconnect in the background.
        if (/(?:^|;\s*)(twk_|TawkConnectionTime)/.test(document.cookie)) loadTawk();

        form.addEventListener("submit", function (e) {
            e.preventDefault();
            const text = input.value.trim();
            if (!text) return;
            input.value = "";
            bubble(text, "user");
            const t = findTopic(text);
            if (t) {
                answer(t);
            } else {
                bubble("<p>Sorry, I don't have an answer for that one yet. A real person can help: start a live chat, or email <a href=\"mailto:" + EMAIL + "\">" + EMAIL + "</a> and we'll get back to you as soon as we can.</p>", "bot");
                chips(["person", "help", "prices"]);
            }
        });
    });
})();
