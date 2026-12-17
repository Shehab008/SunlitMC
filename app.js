const DEFAULT_SITE_DATA = {
    ticker: {
        enabled: true,
        text: "SunlitMC is LIVE on 1.21.11! Vote daily for crate keys & open a ticket on Discord for store or support."
    },
    site: {
        title: "SunlitMC — Official Minecraft Server",
        brandName: "SunlitMC",
        heroBadge: "Online • Java & Bedrock Crossplay",
        heroTitle: "Welcome to SunlitMC",
        heroSubtitle: "A crisp, lag-free Survival SMP experience built and developed by Shozon. Dive into economy, PvP & PvE, parkour, and community events.",
        ownerName: "Shozon",
        tags: [
            "Survival",
            "SMP",
            "Economy",
            "PvE",
            "PvP",
            "Parkour"
        ],
        footerNote: "Not affiliated with Mojang AB or Microsoft."
    },
    server: {
        javaIp: "play.sunlitmc.top",
        bedrockIp: "play.sunlitmc.top",
        bedrockPort: "3045",
        version: "1.21.11",
        discordUrl: "https://discord.gg/4Bb7ZrKVBk",
        buyTicketUrl: "https://discord.com/channels/1567359173472157759/1582356305606221835",
        supportTicketUrl: "https://discord.com/channels/1567359173472157759/1567360479486287992",
        youtubeUrl: "https://www.youtube.com/@SunlitMC",
        voteUrl: "https://minecraftservers.org/server/697483",
        bannerUrl: "https://status.minecraftservers.org/forest/697483.png"
    },
    features: [
        {
            title: "Balanced Economy",
            description: "Trade with players, build shops, grind resources, and grow your wealth in a fair economy."
        },
        {
            title: "Survival SMP",
            description: "Explore a thriving survival world, build bases with friends, and progress at your own pace."
        },
        {
            title: "PvP & PvE Action",
            description: "Test your skills in competitive PvP or gear up to tackle PvE mobs and challenges."
        },
        {
            title: "Parkour Challenges",
            description: "Jump into fun parkour courses to test speed, timing, and precision."
        },
        {
            title: "Daily Quests & Keys",
            description: "Use /vote daily and complete quests to unlock rewards and crate keys."
        },
        {
            title: "Custom Ranks & Perks",
            description: "Stand out with custom tags, ranks, home slots, and fly time perks."
        }
    ],
    storeItems: [
        {
            name: "VIP Rank",
            quantity: "1x Permanent Rank",
            price: "$4.99",
            priceBdt: "৳550",
            description: "4 Home sets, 30-min Fly Time, 1 OP Key & custom chat tag."
        },
        {
            name: "OP Crate Key",
            quantity: "1x Key",
            price: "$1.99",
            priceBdt: "৳220",
            description: "Unlock high-tier gear, tools, and rare in-game rewards."
        },
        {
            name: "Fly Time Pack",
            quantity: "60 Minutes",
            price: "$1.49",
            priceBdt: "৳160",
            description: "Extra flight time to build and explore smoothly."
        },
        {
            name: "Server Donation",
            quantity: "1x Supporter Pack",
            price: "$3.00",
            priceBdt: "৳330",
            description: "Directly supports hosting, anti-cheat, and community events."
        }
    ],
    joinSteps: {
        java: [
            "Launch Minecraft Java Edition and select the supported version.",
            "Go to Multiplayer -> Add Server.",
            "Enter the Java server address and click Done.",
            "Double-click SunlitMC to jump right in!"
        ],
        bedrock: [
            "Open Minecraft Bedrock and tap Play.",
            "Switch to the Servers tab -> Add Server.",
            "Enter the Bedrock IP and Port carefully.",
            "Tap Save and join the server!"
        ]
    },
    highlights: [
        "Shozon — Owner & Developer",
        "Active Builders & Traders",
        "Daily Voters & Community Supporters"
    ]
};

const STORAGE_KEY = "sunlitmc_site_data_v2";
let siteData = null;

document.addEventListener("DOMContentLoaded", () => {
    setBangladeshYear();
    setupMobileMenu();
    loadSiteConfig();
    setupCopyActions();
});

function setBangladeshYear() {
    const bdYearEl = document.getElementById("bdYear");
    if (!bdYearEl) return;

    try {
        const bdFormatter = new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Dhaka",
            year: "numeric"
        });
        bdYearEl.textContent = bdFormatter.format(new Date());
    } catch {
        const nowUtc = new Date();
        const bdTime = new Date(nowUtc.getTime() + 6 * 60 * 60 * 1000);
        bdYearEl.textContent = String(bdTime.getUTCFullYear());
    }
}

function setupMobileMenu() {
    const toggleBtn = document.getElementById("menuToggleBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener("click", () => {
        const isOpen = drawer.classList.toggle("open");
        toggleBtn.classList.toggle("active", isOpen);
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    drawer.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            drawer.classList.remove("open");
            toggleBtn.classList.remove("active");
            toggleBtn.setAttribute("aria-expanded", "false");
        });
    });
}

function mergeWithDefaults(raw) {
    const legacyTicket = raw && raw.server && raw.server.ticketUrl;
    return {
        ticker: {
            ...DEFAULT_SITE_DATA.ticker,
            ...(raw && raw.ticker ? raw.ticker : {})
        },
        site: {
            ...DEFAULT_SITE_DATA.site,
            ...(raw && raw.site ? raw.site : {}),
            tags: Array.isArray(raw && raw.site && raw.site.tags) ? raw.site.tags : DEFAULT_SITE_DATA.site.tags
        },
        server: {
            ...DEFAULT_SITE_DATA.server,
            ...(raw && raw.server ? raw.server : {}),
            buyTicketUrl: (raw && raw.server && raw.server.buyTicketUrl) || DEFAULT_SITE_DATA.server.buyTicketUrl,
            supportTicketUrl: (raw && raw.server && raw.server.supportTicketUrl) || legacyTicket || DEFAULT_SITE_DATA.server.supportTicketUrl
        },
        features: Array.isArray(raw && raw.features) ? raw.features : DEFAULT_SITE_DATA.features,
        storeItems: Array.isArray(raw && raw.storeItems) ? raw.storeItems : DEFAULT_SITE_DATA.storeItems,
        joinSteps: {
            java: Array.isArray(raw && raw.joinSteps && raw.joinSteps.java) ? raw.joinSteps.java : DEFAULT_SITE_DATA.joinSteps.java,
            bedrock: Array.isArray(raw && raw.joinSteps && raw.joinSteps.bedrock) ? raw.joinSteps.bedrock : DEFAULT_SITE_DATA.joinSteps.bedrock
        },
        highlights: Array.isArray(raw && raw.highlights) ? raw.highlights : DEFAULT_SITE_DATA.highlights
    };
}

async function loadSiteConfig() {
    let localData = null;
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) localData = JSON.parse(saved);
    } catch {}

    try {
        const res = await fetch(`data.json?t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) throw new Error("data.json not found");
        const remoteData = await res.json();
        siteData = mergeWithDefaults(localData || remoteData);
    } catch {
        siteData = mergeWithDefaults(localData || DEFAULT_SITE_DATA);
    }

    renderConfig(siteData);
}

function formatBrandHtml(brandName) {
    const clean = (brandName || "SunlitMC").trim();
    if (clean.length > 2 && clean.toLowerCase().endsWith("mc")) {
        const prefix = clean.slice(0, -2);
        const suffix = clean.slice(-2);
        return `${escapeHtml(prefix)}<span>${escapeHtml(suffix)}</span>`;
    }
    return escapeHtml(clean);
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function renderConfig(data) {
    // 0. Page Title & Brand
    if (data.site && data.site.title) {
        document.title = data.site.title;
    }
    const brandTextEl = document.getElementById("brandText");
    if (brandTextEl && data.site) {
        brandTextEl.innerHTML = formatBrandHtml(data.site.brandName);
    }
    const footerBrandCopy = document.getElementById("footerBrandCopy");
    if (footerBrandCopy && data.site) {
        footerBrandCopy.textContent = data.site.brandName || "SunlitMC";
    }
    const footerDisclaimer = document.getElementById("footerDisclaimer");
    if (footerDisclaimer && data.site && data.site.footerNote) {
        footerDisclaimer.textContent = data.site.footerNote;
    }

    // 1. Top Ticker
    const tickerEl = document.getElementById("topTicker");
    const primaryEl = document.getElementById("tickerTextPrimary");
    const secondaryEl = document.getElementById("tickerTextSecondary");

    if (data.ticker && data.ticker.enabled && data.ticker.text && data.ticker.text.trim() !== "") {
        const msg = data.ticker.text.trim() + "   •   ";
        primaryEl.textContent = msg;
        secondaryEl.textContent = msg;
        tickerEl.style.display = "block";
    } else {
        tickerEl.style.display = "none";
    }

    // 2. Hero Content & Tags
    const badgeEl = document.getElementById("heroBadgeText");
    if (badgeEl && data.site) {
        badgeEl.textContent = data.site.heroBadge || "Online • Java & Bedrock Crossplay";
    }

    const headingEl = document.getElementById("heroHeading");
    if (headingEl && data.site) {
        const rawTitle = (data.site.heroTitle || "Welcome to SunlitMC").trim();
        const words = rawTitle.split(/\s+/);
        if (words.length > 1) {
            const last = words.pop();
            headingEl.innerHTML = `${escapeHtml(words.join(" "))} <br><span class="text-gradient">${escapeHtml(last)}</span>`;
        } else {
            headingEl.innerHTML = `<span class="text-gradient">${escapeHtml(rawTitle)}</span>`;
        }
    }

    const descEl = document.getElementById("heroDescription");
    if (descEl && data.site) {
        const sub = data.site.heroSubtitle || "";
        const owner = data.site.ownerName || "";
        if (owner && sub.includes(owner)) {
            const parts = sub.split(owner);
            descEl.innerHTML = `${escapeHtml(parts[0])}<strong>${escapeHtml(owner)}</strong>${escapeHtml(parts.slice(1).join(owner))}`;
        } else {
            descEl.textContent = sub;
        }
    }

    const tagsContainer = document.getElementById("heroTagsList");
    if (tagsContainer && data.site && Array.isArray(data.site.tags)) {
        tagsContainer.innerHTML = "";
        data.site.tags.filter(Boolean).forEach(tagText => {
            const span = document.createElement("span");
            span.className = "tag";
            span.textContent = tagText;
            tagsContainer.appendChild(span);
        });
    }

    // 3. Server IPs & Version
    const javaFull = data.server.javaIp || DEFAULT_SITE_DATA.server.javaIp;
    const bedrockFull = `${data.server.bedrockIp || DEFAULT_SITE_DATA.server.bedrockIp}:${data.server.bedrockPort || DEFAULT_SITE_DATA.server.bedrockPort}`;
    const ver = data.server.version || DEFAULT_SITE_DATA.server.version;

    document.getElementById("javaIp").textContent = javaFull;
    document.getElementById("bedrockIp").textContent = bedrockFull;
    document.getElementById("serverVersion").textContent = ver;

    document.querySelectorAll(".join-ver").forEach(el => { el.textContent = ver; });
    document.querySelectorAll(".join-java-ip").forEach(el => { el.textContent = javaFull; });
    document.querySelectorAll(".join-bedrock-ip").forEach(el => { el.textContent = bedrockFull; });

    // 4. Links
    const buyTicketUrl = data.server.buyTicketUrl || DEFAULT_SITE_DATA.server.buyTicketUrl;
    const supportTicketUrl = data.server.supportTicketUrl || DEFAULT_SITE_DATA.server.supportTicketUrl;
    const discordUrl = data.server.discordUrl || DEFAULT_SITE_DATA.server.discordUrl;
    const youtubeUrl = data.server.youtubeUrl || DEFAULT_SITE_DATA.server.youtubeUrl;
    const voteUrl = data.server.voteUrl || DEFAULT_SITE_DATA.server.voteUrl;

    ["navDiscordBtn", "drawerDiscordBtn", "cardDiscordLink", "footerDiscord"].forEach(id => {
        const el = document.getElementById(id);
        if (el && discordUrl) el.href = discordUrl;
    });

    ["cardBuyLink", "storeBuyBtn", "orderBuyBtn", "footerBuy"].forEach(id => {
        const el = document.getElementById(id);
        if (el && buyTicketUrl) el.href = buyTicketUrl;
    });

    ["cardSupportLink", "issueSupportBtn", "footerSupport"].forEach(id => {
        const el = document.getElementById(id);
        if (el && supportTicketUrl) el.href = supportTicketUrl;
    });

    ["navYoutubeBtn", "drawerYoutubeBtn", "footerYoutube"].forEach(id => {
        const el = document.getElementById(id);
        if (el && youtubeUrl) el.href = youtubeUrl;
    });

    ["navVoteBtn", "drawerVoteBtn", "cardVoteLink", "bannerVoteLink"].forEach(id => {
        const el = document.getElementById(id);
        if (el && voteUrl) el.href = voteUrl;
    });

    const bannerImg = document.getElementById("liveBannerImg");
    if (bannerImg && data.server.bannerUrl) {
        bannerImg.src = data.server.bannerUrl;
    }

    // 5. Features
    const featuresContainer = document.getElementById("featuresList");
    if (featuresContainer) {
        featuresContainer.innerHTML = "";
        (data.features || []).forEach(feat => {
            const card = document.createElement("div");
            card.className = "feature-card";

            const h3 = document.createElement("h3");
            h3.textContent = feat.title || "Feature";

            const p = document.createElement("p");
            p.textContent = feat.description || "";

            card.append(h3, p);
            featuresContainer.appendChild(card);
        });
    }

    // 6. Store Items (Name, Quantity, USD & BDT Price, Description)
    const storeContainer = document.getElementById("storeItemsList");
    if (storeContainer) {
        storeContainer.innerHTML = "";
        (data.storeItems || []).forEach(item => {
            const card = document.createElement("div");
            card.className = "store-card";

            const top = document.createElement("div");
            top.className = "store-card-top";

            const title = document.createElement("h3");
            title.textContent = item.name || "Item";

            const priceGroup = document.createElement("div");
            priceGroup.className = "price-group";

            const priceUsd = document.createElement("span");
            priceUsd.className = "price-pill";
            priceUsd.textContent = item.price || "Ticket";
            priceGroup.appendChild(priceUsd);

            if (item.priceBdt && item.priceBdt.trim() !== "") {
                const priceBdt = document.createElement("span");
                priceBdt.className = "price-pill price-bdt";
                priceBdt.textContent = item.priceBdt.trim();
                priceGroup.appendChild(priceBdt);
            }

            top.append(title, priceGroup);

            const qty = document.createElement("div");
            qty.className = "qty-badge";
            qty.textContent = `Amount: ${item.quantity || "1x"}`;

            const desc = document.createElement("p");
            desc.textContent = item.description || "";

            const action = document.createElement("a");
            action.className = "btn-ticket-sm";
            action.href = buyTicketUrl;
            action.target = "_blank";
            action.rel = "noopener noreferrer";
            action.textContent = "Open Buy Ticket ↗";

            card.append(top, qty, desc, action);
            storeContainer.appendChild(card);
        });
    }

    // 7. Join Steps
    const javaStepsEl = document.getElementById("javaStepsList");
    if (javaStepsEl && data.joinSteps && Array.isArray(data.joinSteps.java)) {
        javaStepsEl.innerHTML = "";
        data.joinSteps.java.forEach(stepText => {
            const li = document.createElement("li");
            li.textContent = stepText;
            javaStepsEl.appendChild(li);
        });
    }

    const bedrockStepsEl = document.getElementById("bedrockStepsList");
    if (bedrockStepsEl && data.joinSteps && Array.isArray(data.joinSteps.bedrock)) {
        bedrockStepsEl.innerHTML = "";
        data.joinSteps.bedrock.forEach(stepText => {
            const li = document.createElement("li");
            li.textContent = stepText;
            bedrockStepsEl.appendChild(li);
        });
    }

    // 8. Highlights / Contributors
    const listContainer = document.getElementById("highlightsList");
    if (listContainer) {
        listContainer.innerHTML = "";
        (data.highlights || []).forEach(entry => {
            const item = document.createElement("div");
            item.className = "name-card";
            item.textContent = entry;
            listContainer.appendChild(item);
        });
    }
}

function setupCopyActions() {
    const toast = document.getElementById("toast");
    document.querySelectorAll(".btn-copy").forEach(btn => {
        btn.addEventListener("click", async () => {
            const current = siteData ? siteData.server : DEFAULT_SITE_DATA.server;
            const type = btn.getAttribute("data-copy");
            const value = type === "bedrock"
                ? `${current.bedrockIp}:${current.bedrockPort}`
                : current.javaIp;

            try {
                await navigator.clipboard.writeText(value);
                toast.textContent = `Copied: ${value}`;
                toast.classList.add("show");
                setTimeout(() => toast.classList.remove("show"), 2200);
            } catch {
                alert(value);
            }
        });
    });
}
