let siteData = null;

document.addEventListener("DOMContentLoaded", () => {
    setBangladeshYear();
    loadSiteConfig();
    setupCopyActions();
});

// Automatically updates year based on Bangladesh Time (Asia/Dhaka)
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
        // Fallback UTC+6 calculation if Intl timezone fails
        const nowUtc = new Date();
        const bdTime = new Date(nowUtc.getTime() + 6 * 60 * 60 * 1000);
        bdYearEl.textContent = String(bdTime.getUTCFullYear());
    }
}

async function loadSiteConfig() {
    try {
        const res = await fetch(`data.json?t=${Date.now()}`);
        siteData = await res.json();
        renderConfig(siteData);
    } catch (err) {
        console.error("Failed to load data.json:", err);
    }
}

function renderConfig(data) {
    // 1. Top Right-to-Left Moving Ticker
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

    // 2. Server Details
    document.getElementById("javaIp").textContent = data.server.javaIp;
    document.getElementById("bedrockIp").textContent = `${data.server.bedrockIp}:${data.server.bedrockPort}`;
    document.getElementById("serverVersion").textContent = data.server.version;

    // 3. Social / Discord / YouTube Links
    const linkIds = [
        "navDiscordBtn", "cardDiscordLink", "storeDiscordBtn", "ticketDiscordBtn", "footerDiscord"
    ];
    linkIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && data.server.discordUrl) el.href = data.server.discordUrl;
    });

    const ytIds = ["navYoutubeBtn", "cardYoutubeLink", "footerYoutube"];
    ytIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && data.server.youtubeUrl) el.href = data.server.youtubeUrl;
    });

    // 4. Names / Contributors List
    const listContainer = document.getElementById("highlightsList");
    listContainer.innerHTML = "";
    (data.highlights || []).forEach(entry => {
        const item = document.createElement("div");
        item.className = "name-card";
        item.textContent = entry;
        listContainer.appendChild(item);
    });
}

function setupCopyActions() {
    const toast = document.getElementById("toast");
    document.querySelectorAll(".btn-copy").forEach(btn => {
        btn.addEventListener("click", async () => {
            if (!siteData) return;
            const type = btn.getAttribute("data-copy");
            const value = type === "bedrock"
                ? `${siteData.server.bedrockIp}:${siteData.server.bedrockPort}`
                : siteData.server.javaIp;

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