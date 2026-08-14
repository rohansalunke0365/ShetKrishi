/* ============================================
   FarmSathi — Application Logic
   Hash Router + Page Renderers + API Integration
   ============================================ */

const API_BASE = "http://localhost:8000";
const SUPABASE_URL = "https://YOUR_PROJECT_REF.supabase.co";
const SUPABASE_KEY = "YOUR_SUPABASE_PUBLISHABLE_KEY";
var supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

let currentLang = localStorage.getItem("farmSathiLang") || "en";
let currentPage = "dashboard";
let currentUser = null;
let userProfile = null;
let userFarms = [];
let userCrops = [];

/* ---------- Icon Helper ---------- */
function icon(name) {
    return ICONS[name] || "";
}

/* ---------- Translation Helper ---------- */
function t(key) {
    const keys = key.split(".");
    let val = TRANSLATIONS[currentLang];
    for (const k of keys) {
        if (!val) return key;
        val = val[k];
    }
    return val || key;
}

function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        el.textContent = t(el.dataset.i18n);
    });
    document.getElementById("langLabel").textContent = currentLang.toUpperCase();
    document.title = `${t("appName")} — ${t("tagline")}`;
}

/* ---------- Icon Injection ---------- */
function injectIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
        const name = el.dataset.icon;
        if (ICONS[name]) {
            el.innerHTML = ICONS[name];
        }
    });
}

/* ---------- API Helper ---------- */
async function fetchAPI(url, options = {}) {
    const response = await fetch(url, options);
    if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
    }
    return response.json();
}

/* ---------- Image URL Helper ---------- */
// Resolves relative image paths (like /uploads/...) against the backend API URL
function resolveImageUrl(url) {
    if (!url) return "";
    // If it's already a full URL (http, https, data), use as-is
    if (/^(https?:|data:)/i.test(url)) return url;
    // If it starts with /uploads/, prepend the backend base URL
    if (url.startsWith("/uploads/")) return `${API_BASE}${url}`;
    // If it's a Supabase storage path, return as-is
    if (url.startsWith("http")) return url;
    // Fallback: prepend backend base
    return `${API_BASE}${url.startsWith("/") ? "" : "/"}${url}`;
}

/* ---------- Skeleton Loader ---------- */
function skeletonLoader() {
    return `
        <div class="skeleton-card">
            <div class="skeleton-line short"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line medium"></div>
        </div>
        <div class="skeleton-card">
            <div class="skeleton-line short"></div>
            <div class="skeleton-line"></div>
            <div class="skeleton-line medium"></div>
        </div>
    `;
}

/* ---------- Error State ---------- */
function errorState(message) {
    return `
        <div class="error-state">
            ${icon("alert")}
            <span>${message}</span>
        </div>
    `;
}

/* ---------- Update Header with User ---------- */
function updateHeaderWithUser() {
    if (userProfile) {
        const name = userProfile.name || "Farmer";
        const location = userProfile.village 
            ? `${userProfile.village}, ${userProfile.district || ""}`
            : userProfile.district 
                ? `${userProfile.district}, ${userProfile.state || ""}` 
                : "Set your location";
        const avatar = document.querySelector(".avatar");
        const userInfo = document.querySelector(".user-info");
        const userName = document.getElementById("userName");
        const userLocation = document.getElementById("userLocation");
        if (avatar) avatar.textContent = "👨‍🌾";
        if (userInfo) {
            userInfo.innerHTML = `<strong>${name}</strong><span>${location}</span>`;
        }
        if (userName) userName.textContent = name;
        if (userLocation) userLocation.textContent = location;
    }
}

/* ============================================
   PAGE RENDERERS
   ============================================ */

/* ---------- Dashboard ---------- */
async function renderDashboard() {
    const hour = new Date().getHours();
    let greeting = t("dashboard.morning");
    if (hour >= 12 && hour < 17) greeting = t("dashboard.afternoon");
    if (hour >= 17) greeting = t("dashboard.evening");

    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="dashboard-greeting">
                <h2>${greeting}, ${userProfile?.name || t("dashboard.farmer")} 👋</h2>
                <p>${t("dashboard.subtitle")}</p>
            </div>
            <div class="summary-grid" id="summaryCards">
                ${skeletonLoader()}
            </div>
            <div class="advice-card" id="todayAdvice">
                <div class="advice-header">
                    <div class="advice-icon">${icon("sprout")}</div>
                    <h3>${t("dashboard.todaysAdvice")}</h3>
                </div>
                <div class="advice-body">
                    <div class="skeleton-line" style="background:rgba(255,255,255,0.2)"></div>
                    <div class="skeleton-line short" style="background:rgba(255,255,255,0.2)"></div>
                </div>
            </div>
            <div class="dashboard-grid">
                <div class="section-card" id="cropHealthCard">
                    <div class="section-card-header">
                        <h3>${t("dashboard.cropHealth")}</h3>
                        <div class="section-icon">${icon("leaf")}</div>
                    </div>
                    <div class="skeleton-line"></div>
                    <div class="skeleton-line short"></div>
                </div>
                <div class="section-card" id="marketWidget">
                    <div class="section-card-header">
                        <h3>${t("dashboard.marketIntel")}</h3>
                        <div class="section-icon">${icon("market")}</div>
                    </div>
                    <div class="skeleton-line"></div>
                    <div class="skeleton-line short"></div>
                </div>
            </div>
        </div>
    `;

    // Load weather + irrigation data
    try {
        const district = userProfile?.district || "";
        const village = userProfile?.village || "";
        const block = userProfile?.block || "";
        const state = userProfile?.state || "";
        if (!district) {
            document.getElementById("summaryCards").innerHTML = `
                <p style="color:var(--text-muted);grid-column:1/-1;padding:20px;text-align:center;">
                    ${t("common.setupLocation")}
                </p>
            `;
            return;
        }
        const weather = await fetchAPI(`${API_BASE}/api/weather?district=${encodeURIComponent(district)}&village=${encodeURIComponent(village)}&block=${encodeURIComponent(block)}&state=${encodeURIComponent(state)}&days=2`);
        const irrigation = await fetchAPI(`${API_BASE}/api/irrigation?district=${encodeURIComponent(district)}&village=${encodeURIComponent(village)}&block=${encodeURIComponent(block)}&state=${encodeURIComponent(state)}&crop=${userCrops[0]?.crop_name || ""}&crop_stage=${userCrops[0]?.crop_stage || "vegetative"}&days_since_irrigation=3&soil_moisture=normal`);

        document.getElementById("summaryCards").innerHTML = `
            <div class="summary-card temp">
                <div class="summary-card-header">
                    <span class="summary-card-label">${t("dashboard.temperature")}</span>
                    <div class="summary-card-icon">${icon("temperature")}</div>
                </div>
                <div class="summary-card-value">${weather.current.temperature}°C</div>
                <div class="summary-card-sub">${t("dashboard.feelsLike")} ${weather.current.temperature + 2}°C</div>
            </div>
            <div class="summary-card rain">
                <div class="summary-card-header">
                    <span class="summary-card-label">${t("dashboard.rainProb")}</span>
                    <div class="summary-card-icon">${icon("rain")}</div>
                </div>
                <div class="summary-card-value">${weather.daily[0].precip_probability}%</div>
                <div class="summary-card-sub">${weather.rain_expected_next_2_days ? t("dashboard.rainExpected") + " " + weather.rain_dates.join(", ") : "No rain expected"}</div>
            </div>
            <div class="summary-card crop">
                <div class="summary-card-header">
                    <span class="summary-card-label">${t("dashboard.currentCrop")}</span>
                    <div class="summary-card-icon">${icon("sprout")}</div>
                </div>
                <div class="summary-card-value">${userCrops[0]?.crop_name || "—"}</div>
                <div class="summary-card-sub">${t("dashboard.stage")}: ${userCrops[0]?.crop_stage || "—"}</div>
            </div>
        `;

        document.getElementById("todayAdvice").innerHTML = `
            <div class="advice-header">
                <div class="advice-icon">${icon("sprout")}</div>
                <h3>${t("dashboard.todaysAdvice")}</h3>
            </div>
            <div class="advice-body">
                <p>${irrigation.advice}</p>
                <span class="advice-action">${irrigation.action} · ${t("irrigation.confidence")}: ${irrigation.confidence}</span>
            </div>
        `;

        document.getElementById("cropHealthCard").innerHTML = `
            <div class="section-card-header">
                <h3>${t("dashboard.cropHealth")}</h3>
                <div class="section-icon">${icon("leaf")}</div>
            </div>
            <p style="font-size:0.95rem;color:var(--text-secondary);margin-bottom:8px;"><strong>${userCrops[0]?.crop_name || "—"}</strong> — ${t("dashboard.statusHealthy")} ✅</p>
            <button class="btn-secondary" onclick="location.hash='#/disease'">${t("dashboard.checkLeaf")}</button>
        `;

        document.getElementById("marketWidget").innerHTML = `
            <div class="section-card-header">
                <h3>${t("dashboard.marketIntel")}</h3>
                <div class="section-icon">${icon("market")}</div>
            </div>
            <p style="font-size:0.95rem;color:var(--text-secondary);margin-bottom:8px;"><strong>${userCrops[0]?.crop_name || "—"}</strong> — Check live prices</p>
            <button class="btn-secondary" onclick="location.hash='#/market'">${t("dashboard.compareMarkets")}</button>
        `;
    } catch (e) {
        document.getElementById("summaryCards").innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- My Farm ---------- */
function renderMyFarm() {
    const content = document.getElementById("pageContent");

    const stateOptions = Object.keys(INDIA_LOCATIONS).sort().map((s) =>
        `<option value="${s}" ${userProfile?.state === s ? "selected" : ""}>${s}</option>`
    ).join("");

    const districtOptions = userProfile?.state && INDIA_LOCATIONS[userProfile.state]
        ? Object.keys(INDIA_LOCATIONS[userProfile.state]).sort().map((d) =>
            `<option value="${d}" ${userProfile?.district === d ? "selected" : ""}>${d}</option>`
        ).join("")
        : "";

    const blockOptions = userProfile?.state && userProfile?.district && INDIA_LOCATIONS[userProfile.state]?.[userProfile.district]
        ? INDIA_LOCATIONS[userProfile.state][userProfile.district].map((b) =>
            `<option value="${b}" ${userProfile?.block === b ? "selected" : ""}>${b}</option>`
        ).join("")
        : "";

    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("myFarm.title")}</h2>
                <p>${t("myFarm.subtitle")}</p>
            </div>
            <div class="section-card">
                <div class="section-card-header">
                    <h3>${t("myFarm.location")}</h3>
                    <div class="section-icon">${icon("farm")}</div>
                </div>
                <div class="form-grid">
                    <div class="form-group">
                        <label>State</label>
                        <select id="farm-state" onchange="farmLoadDistricts()">
                            <option value="">Select State</option>
                            ${stateOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>District</label>
                        <select id="farm-district" onchange="farmLoadBlocks()">
                            <option value="">Select District</option>
                            ${districtOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Block / Taluka</label>
                        <select id="farm-block">
                            <option value="">Select Block</option>
                            ${blockOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Village</label>
                        <select id="farm-village" onchange="farmVillageChange()">
                            <option value="">Select Village</option>
                            ${userProfile?.district && VILLAGE_SUGGESTIONS[userProfile.district] 
                                ? VILLAGE_SUGGESTIONS[userProfile.district].map(v => 
                                    `<option value="${v}" ${userProfile?.village === v ? "selected" : ""}>${v}</option>`
                                ).join("") 
                                : ""}
                            <option value="__other__" ${userProfile?.village && !(userProfile.district && VILLAGE_SUGGESTIONS[userProfile.district]?.includes(userProfile.village)) ? "selected" : ""}>Other (type below)</option>
                        </select>
                        <input type="text" id="farm-village-other" value="${userProfile?.village && !(userProfile.district && VILLAGE_SUGGESTIONS[userProfile.district]?.includes(userProfile.village)) ? userProfile.village : ""}" placeholder="Type village name" style="margin-top:8px;${userProfile?.village && !(userProfile.district && VILLAGE_SUGGESTIONS[userProfile.district]?.includes(userProfile.village)) ? "" : "display:none;"}">
                    </div>
                </div>
                <div class="form-grid" style="margin-top:16px;">
                    <div class="form-group">
                        <label>${t("cropRec.soil")}</label>
                        <select id="farm-soil">
                            <option value="loamy" ${userFarms[0]?.soil_type === "loamy" ? "selected" : ""}>${t("common.loamy")}</option>
                            <option value="black" ${userFarms[0]?.soil_type === "black" ? "selected" : ""}>${t("common.black")}</option>
                            <option value="alluvial" ${userFarms[0]?.soil_type === "alluvial" ? "selected" : ""}>${t("common.alluvial")}</option>
                            <option value="clay" ${userFarms[0]?.soil_type === "clay" ? "selected" : ""}>${t("common.clay")}</option>
                            <option value="sandy" ${userFarms[0]?.soil_type === "sandy" ? "selected" : ""}>${t("common.sandy")}</option>
                            <option value="red" ${userFarms[0]?.soil_type === "red" ? "selected" : ""}>${t("common.red")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("cropRec.water")}</label>
                        <select id="farm-water">
                            <option value="medium" ${userFarms[0]?.water_availability === "medium" ? "selected" : ""}>${t("common.medium")}</option>
                            <option value="low" ${userFarms[0]?.water_availability === "low" ? "selected" : ""}>${t("common.low")}</option>
                            <option value="high" ${userFarms[0]?.water_availability === "high" ? "selected" : ""}>${t("common.high")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Area (Acres)</label>
                        <input type="number" id="farm-area" value="${userFarms[0]?.area_acres || ""}" placeholder="e.g., 2.5" min="0" step="0.1">
                    </div>
                </div>
                <button class="btn-primary" onclick="saveFarmProfile()">${t("myFarm.save")}</button>
                <div id="farm-save-result"></div>
            </div>

            <div class="section-card" style="margin-top:20px;">
                <div class="section-card-header">
                    <h3>🌾 My Crops</h3>
                    <div class="section-icon">${icon("sprout")}</div>
                </div>
                <div id="cropsList">
                    ${userCrops.length === 0
                        ? '<p style="color:var(--text-muted);font-size:0.9rem;">No crops added yet. Add a new crop below.</p>'
                        : userCrops.map((crop, i) => `
                            <div class="result-card" style="padding:12px;margin-bottom:8px;">
                                <div style="display:flex;justify-content:space-between;align-items:center;">
                                    <div>
                                        <strong>🌾 ${crop.crop_name}</strong>
                                        <div style="font-size:0.8rem;color:var(--text-muted);">
                                            ${crop.planted_date ? "Planted: " + crop.planted_date : ""}
                                            ${crop.expected_harvest_date ? " · Harvest: " + crop.expected_harvest_date : ""}
                                            · Stage: <span id="stage-${crop.id}" style="font-weight:600;color:var(--green-700);">${crop.crop_stage}</span>
                                        </div>
                                    </div>
                                    <div style="display:flex;gap:6px;align-items:center;">
                                        <select id="updstage-${crop.id}" style="padding:4px 8px;font-size:0.75rem;border-radius:6px;border:1px solid var(--green-200);background:var(--surface-alt);">
                                            <option value="germination" ${crop.crop_stage === "germination" ? "selected" : ""}>Germination</option>
                                            <option value="vegetative" ${crop.crop_stage === "vegetative" ? "selected" : ""}>Vegetative</option>
                                            <option value="flowering" ${crop.crop_stage === "flowering" ? "selected" : ""}>Flowering</option>
                                            <option value="maturity" ${crop.crop_stage === "maturity" ? "selected" : ""}>Maturity</option>
                                            <option value="harvest" ${crop.crop_stage === "harvest" ? "selected" : ""}>Harvest</option>
                                        </select>
                                        <button class="btn-secondary" style="padding:4px 10px;font-size:0.75rem;background:var(--green-600);color:white;border:none;border-radius:6px;cursor:pointer;" onclick="updateCropStage('${crop.id}')">Update Stage</button>
                                        <button class="btn-secondary" style="padding:4px 10px;font-size:0.75rem;background:var(--danger);color:white;border:none;border-radius:6px;cursor:pointer;" onclick="markCropHarvested('${crop.id}')">Harvested</button>
                                        <span class="action-badge action-${crop.status === "active" ? "IRRIGATE" : "WATCH"}">${crop.status}</span>
                                    </div>
                                </div>
                            </div>
                        `).join("")
                    }
                </div>
            </div>

            <div class="section-card" style="margin-top:20px;">
                <div class="section-card-header">
                    <h3>➕ Add New Crop</h3>
                    <div class="section-icon">${icon("sprout")}</div>
                </div>
                <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:12px;">Crop ended? Start a new crop by adding it below.</p>
                <div class="form-grid">
                    <div class="form-group">
                        <label>Crop Name</label>
                        <select id="newcrop-name">
                            <option value="onion">Onion</option>
                            <option value="wheat">Wheat</option>
                            <option value="maize">Maize</option>
                            <option value="rice">Rice</option>
                            <option value="cotton">Cotton</option>
                            <option value="sugarcane">Sugarcane</option>
                            <option value="tomato">Tomato</option>
                            <option value="potato">Potato</option>
                            <option value="groundnut">Groundnut</option>
                            <option value="soybean">Soybean</option>
                            <option value="chilli">Chilli</option>
                            <option value="grapes">Grapes</option>
                            <option value="pomegranate">Pomegranate</option>
                            <option value="banana">Banana</option>
                            <option value="tur">Tur (Arhar)</option>
                            <option value="gram">Gram (Chickpea)</option>
                            <option value="jowar">Jowar</option>
                            <option value="bajra">Bajra</option>
                            <option value="turmeric">Turmeric</option>
                            <option value="ginger">Ginger</option>
                            <option value="cabbage">Cabbage</option>
                            <option value="cauliflower">Cauliflower</option>
                            <option value="brinjal">Brinjal</option>
                            <option value="okra">Okra (Bhindi)</option>
                            <option value="coriander">Coriander</option>
                            <option value="fenugreek">Fenugreek</option>
                            <option value="moong">Moong</option>
                            <option value="urad">Urad</option>
                            <option value="sunflower">Sunflower</option>
                            <option value="safflower">Safflower</option>
                            <option value="citrus">Citrus (Orange/Lemon)</option>
                            <option value="strawberry">Strawberry</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Variety</label>
                        <input type="text" id="newcrop-variety" placeholder="e.g., N-53, Phule">
                    </div>
                    <div class="form-group">
                        <label>Planted Date</label>
                        <input type="date" id="newcrop-planted">
                    </div>
                    <div class="form-group">
                        <label>Expected Harvest</label>
                        <input type="date" id="newcrop-harvest">
                    </div>
                    <div class="form-group">
                        <label>Current Stage</label>
                        <select id="newcrop-stage">
                            <option value="germination">Germination</option>
                            <option value="vegetative" selected>Vegetative</option>
                            <option value="flowering">Flowering</option>
                            <option value="maturity">Maturity</option>
                            <option value="harvest">Harvest</option>
                        </select>
                    </div>
                </div>
                <button class="btn-primary" onclick="addNewCrop()">➕ Add Crop</button>
                <div id="newcrop-result"></div>
            </div>
        </div>
    `;
}

function farmLoadDistricts() {
    const state = document.getElementById("farm-state").value;
    const districtSelect = document.getElementById("farm-district");
    const blockSelect = document.getElementById("farm-block");
    const villageSelect = document.getElementById("farm-village");
    districtSelect.innerHTML = '<option value="">Select District</option>';
    blockSelect.innerHTML = '<option value="">Select Block</option>';
    if (villageSelect) {
        villageSelect.innerHTML = '<option value="">Select Village</option>';
        villageSelect.innerHTML += '<option value="__other__">Other (type below)</option>';
        farmVillageChange();
    }
    if (state && INDIA_LOCATIONS[state]) {
        Object.keys(INDIA_LOCATIONS[state]).sort().forEach((d) => {
            districtSelect.innerHTML += `<option value="${d}">${d}</option>`;
        });
    }
}

function farmLoadBlocks() {
    const state = document.getElementById("farm-state").value;
    const district = document.getElementById("farm-district").value;
    const blockSelect = document.getElementById("farm-block");
    blockSelect.innerHTML = '<option value="">Select Block</option>';
    if (state && district && INDIA_LOCATIONS[state]?.[district]) {
        INDIA_LOCATIONS[state][district].forEach((b) => {
            blockSelect.innerHTML += `<option value="${b}">${b}</option>`;
        });
    }
    // Also update village suggestions
    const villageSelect = document.getElementById("farm-village");
    if (villageSelect) {
        villageSelect.innerHTML = '<option value="">Select Village</option>';
        if (district && VILLAGE_SUGGESTIONS[district]) {
            VILLAGE_SUGGESTIONS[district].forEach((v) => {
                villageSelect.innerHTML += `<option value="${v}">${v}</option>`;
            });
        }
        villageSelect.innerHTML += '<option value="__other__">Other (type below)</option>';
        farmVillageChange();
    }
}

function farmVillageChange() {
    const select = document.getElementById("farm-village");
    const otherInput = document.getElementById("farm-village-other");
    if (select && otherInput) {
        otherInput.style.display = select.value === "__other__" ? "block" : "none";
    }
}

async function saveFarmProfile() {
    const state = document.getElementById("farm-state").value;
    const district = document.getElementById("farm-district").value;
    const block = document.getElementById("farm-block").value;
    const villageSelect = document.getElementById("farm-village");
    const otherInput = document.getElementById("farm-village-other");
    const village = villageSelect.value === "__other__" ? (otherInput.value || "") : villageSelect.value;
    const soil = document.getElementById("farm-soil").value;
    const water = document.getElementById("farm-water").value;
    const area = document.getElementById("farm-area").value;

    try {
        // Update profile
        const { error: profileError } = await supabaseClient
            .from("profiles")
            .update({ state, district, block, village })
            .eq("id", currentUser.id);
        if (profileError) throw profileError;

        // Update farm
        if (userFarms[0]) {
            const { error: farmError } = await supabaseClient
                .from("farms")
                .update({ state, district, block, village, soil_type: soil, water_availability: water, area_acres: area ? parseFloat(area) : null })
                .eq("id", userFarms[0].id);
            if (farmError) throw farmError;
        } else {
            // Create farm if none exists
            const { error: createError } = await supabaseClient
                .from("farms")
                .insert({ user_id: currentUser.id, farm_name: "My Farm", state, district, block, village, soil_type: soil, water_availability: water, area_acres: area ? parseFloat(area) : null });
            if (createError) throw createError;
        }

        // Refresh profile
        await loadUserData();
        document.getElementById("farm-save-result").innerHTML = `
            <div class="error-state" style="background:var(--success-bg);border-color:var(--green-200);color:var(--success);">
                ${icon("check")}
                <span>${t("myFarm.saved")}</span>
            </div>
        `;
        setTimeout(() => router(), 500);
    } catch (e) {
        document.getElementById("farm-save-result").innerHTML = errorState(e.message || "Failed to save");
    }
}

/* ---------- Crop Management: Update Stage / Harvested / Add New ---------- */
async function updateCropStage(cropId) {
    const select = document.getElementById(`updstage-${cropId}`);
    const newStage = select.value;
    try {
        const { error } = await supabaseClient
            .from("crops")
            .update({ crop_stage: newStage })
            .eq("id", cropId);
        if (error) throw error;

        // Update UI immediately
        const stageSpan = document.getElementById(`stage-${cropId}`);
        if (stageSpan) {
            stageSpan.textContent = newStage;
        }
        // Show success
        const card = select.closest(".result-card");
        if (card) {
            const existing = card.querySelector(".crop-update-msg");
            if (existing) existing.remove();
            const msg = document.createElement("div");
            msg.className = "crop-update-msg";
            msg.style.cssText = "color:var(--green-600);font-size:0.75rem;margin-top:4px;";
            msg.textContent = "✅ Stage updated to " + newStage;
            card.querySelector("div").appendChild(msg);
            setTimeout(() => msg.remove(), 3000);
        }

        // Refresh crops for dashboard
        await loadUserData();
    } catch (e) {
        alert("Failed to update crop stage: " + e.message);
    }
}

async function markCropHarvested(cropId) {
    if (!confirm("Mark this crop as harvested? It will be moved to harvest status.")) return;
    try {
        const { error } = await supabaseClient
            .from("crops")
            .update({ crop_stage: "harvest", status: "harvested" })
            .eq("id", cropId);
        if (error) throw error;
        await loadUserData();
        router();
    } catch (e) {
        alert("Failed to mark crop as harvested: " + e.message);
    }
}

async function addNewCrop() {
    const crop_name = document.getElementById("newcrop-name").value;
    const variety = document.getElementById("newcrop-variety").value;
    const planted_date = document.getElementById("newcrop-planted").value;
    const expected_harvest_date = document.getElementById("newcrop-harvest").value;
    const crop_stage = document.getElementById("newcrop-stage").value;

    if (!crop_name) {
        document.getElementById("newcrop-result").innerHTML = errorState("Please select a crop.");
        return;
    }

    try {
        const { error } = await supabaseClient
            .from("crops")
            .insert({
                user_id: currentUser.id,
                farm_id: userFarms[0]?.id || "",
                crop_name,
                variety,
                planted_date,
                expected_harvest_date,
                crop_stage,
                status: "active",
            });
        if (error) throw error;

        document.getElementById("newcrop-result").innerHTML = `
            <div class="error-state" style="background:var(--success-bg);border-color:var(--green-200);color:var(--success);">
                ${icon("check")} <span>✅ ${crop_name} added successfully!</span>
            </div>
        `;
        document.getElementById("newcrop-variety").value = "";
        document.getElementById("newcrop-planted").value = "";
        document.getElementById("newcrop-harvest").value = "";

        await loadUserData();
        setTimeout(() => router(), 800);
    } catch (e) {
        document.getElementById("newcrop-result").innerHTML = errorState("Failed to add crop: " + e.message);
    }
}

/* ---------- Weather ---------- */
async function renderWeather() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("weather.title")}</h2>
                <p>${t("weather.daily")}</p>
            </div>
            <div class="form-grid">
                <div class="form-group">
                    <label>${t("irrigation.district")}</label>
                    <input type="text" id="weather-district" value="${userProfile?.district || ""}" placeholder="e.g., Nashik">
                </div>
                <div class="form-group">
                    <label>Village</label>
                    <input type="text" id="weather-village" value="${userProfile?.village || ""}" placeholder="e.g., Sonewadi Khurd">
                </div>
                <div class="form-group">
                    <label>Block / Taluka</label>
                    <input type="text" id="weather-block" value="${userProfile?.block || ""}" placeholder="e.g., Niphad">
                </div>
            </div>
            <button class="btn-primary" onclick="loadWeather()">${t("common.get")}</button>
            <div id="weather-results" style="margin-top:20px;">${skeletonLoader()}</div>
        </div>
    `;
    loadWeather();
}

async function loadWeather() {
    const district = document.getElementById("weather-district").value || userProfile?.district || "";
    const village = document.getElementById("weather-village").value || userProfile?.village || "";
    const block = document.getElementById("weather-block").value || userProfile?.block || "";
    const state = userProfile?.state || "";
    const results = document.getElementById("weather-results");
    results.innerHTML = skeletonLoader();

    try {
        const data = await fetchAPI(`${API_BASE}/api/weather?district=${encodeURIComponent(district)}&village=${encodeURIComponent(village)}&block=${encodeURIComponent(block)}&state=${encodeURIComponent(state)}&days=5`);

        let html = `
            <div class="current-weather">
                <div class="current-weather-icon">${icon("weather")}</div>
                <div>
                    <div class="current-weather-temp">${data.current.temperature}°C</div>
                    <div class="current-weather-desc">${data.current.weather} — ${data.location}</div>
                </div>
                <div class="current-weather-stats">
                    <div class="weather-stat">
                        <div class="value">${data.current.humidity}%</div>
                        <div class="label">${t("weather.humidity")}</div>
                    </div>
                    <div class="weather-stat">
                        <div class="value">${data.current.wind_speed} km/h</div>
                        <div class="label">${t("weather.wind")}</div>
                    </div>
                    <div class="weather-stat">
                        <div class="value">${data.daily[0].precip_probability}%</div>
                        <div class="label">${t("dashboard.rainProb")}</div>
                    </div>
                </div>
            </div>
            <div class="weather-grid">
        `;

        data.daily.forEach((day) => {
            html += `
                <div class="weather-card">
                    <div class="date">${day.date}</div>
                    <div class="temp">${day.temp_max}° / ${day.temp_min}°</div>
                    <div class="desc">${day.weather}</div>
                    <div class="rain">🌧 ${day.precip_probability}%</div>
                </div>
            `;
        });

        html += `</div>`;

        if (data.rain_implication) {
            html += `
                <div class="advice-card" style="margin-top:20px;">
                    <div class="advice-header">
                        <div class="advice-icon">${icon("rain")}</div>
                        <h3>${t("weather.farmImplication")}</h3>
                    </div>
                    <div class="advice-body">
                        <p>🌧️ ${data.rain_implication}</p>
                    </div>
                </div>
            `;
        }

        results.innerHTML = html;
    } catch (e) {
        results.innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- Irrigation ---------- */
function renderIrrigation() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("irrigation.title")}</h2>
                <p>${t("irrigation.advice")}</p>
            </div>
            <div class="section-card">
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("irrigation.district")}</label>
                        <input type="text" id="irr-district" value="${userProfile?.district || ""}">
                    </div>
                    <div class="form-group">
                        <label>Village</label>
                        <input type="text" id="irr-village" value="${userProfile?.village || ""}">
                    </div>
                    <div class="form-group">
                        <label>${t("irrigation.crop")}</label>
                        <input type="text" id="irr-crop" value="${userCrops[0]?.crop_name || ""}">
                    </div>
                    <div class="form-group">
                        <label>${t("irrigation.stage")}</label>
                        <select id="irr-stage">
                            <option value="germination">Germination</option>
                            <option value="vegetative" selected>Vegetative</option>
                            <option value="flowering">Flowering</option>
                            <option value="maturity">Maturity</option>
                            <option value="harvest">Harvest</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("irrigation.daysSince")}</label>
                        <input type="number" id="irr-days" value="3" min="0" max="30">
                    </div>
                    <div class="form-group">
                        <label>${t("irrigation.moisture")}</label>
                        <select id="irr-moisture">
                            <option value="normal" selected>${t("common.normal")}</option>
                            <option value="low">${t("common.low")}</option>
                            <option value="high">${t("common.high")}</option>
                        </select>
                    </div>
                </div>
                <button class="btn-primary" onclick="loadIrrigation()">${t("irrigation.getAdvice")}</button>
                <div id="irrigation-results" style="margin-top:20px;"></div>
            </div>
        </div>
    `;
}

async function loadIrrigation() {
    const district = document.getElementById("irr-district").value;
    const village = document.getElementById("irr-village").value;
    const crop = document.getElementById("irr-crop").value;
    const stage = document.getElementById("irr-stage").value;
    const days = document.getElementById("irr-days").value;
    const moisture = document.getElementById("irr-moisture").value;
    const state = userProfile?.state || "";
    const block = userProfile?.block || "";

    const results = document.getElementById("irrigation-results");
    results.innerHTML = skeletonLoader();

    try {
        const url = `${API_BASE}/api/irrigation?district=${encodeURIComponent(district)}&village=${encodeURIComponent(village)}&block=${encodeURIComponent(block)}&state=${encodeURIComponent(state)}&crop=${encodeURIComponent(crop)}&crop_stage=${stage}&days_since_irrigation=${days}&soil_moisture=${moisture}`;
        const data = await fetchAPI(url);

        let aiPlan = "";
        if (data.ai_enhanced && data.ai_irrigation_plan) {
            aiPlan = `
                <div class="ai-plan-card" style="margin-top:16px;padding:16px;border-left:4px solid var(--green-500);background:var(--info-bg);border-radius:8px;">
                    <h3 style="font-size:0.95rem;font-weight:700;margin-bottom:8px;color:var(--green-700);">🤖 AI Irrigation Plan</h3>
                    <p style="font-size:0.9rem;line-height:1.6;white-space:pre-wrap;">${data.ai_irrigation_plan}</p>
                    <p style="font-size:0.7rem;color:var(--text-muted);margin-top:8px;">Generated for your ${data.village || data.district} field</p>
                </div>
            `;
        }

        results.innerHTML = `
            <div class="result-card">
                <span class="action-badge action-${data.action.replace(" ", "-")}">${data.action}</span>
                <p style="font-size:1rem;line-height:1.6;">${data.advice}</p>
                <p style="margin-top:12px;"><strong>${t("irrigation.confidence")}:</strong> ${data.confidence}</p>
                <p><strong>${t("irrigation.stage")}:</strong> ${data.crop_stage} | <strong>${t("cropRec.waterNeed")}:</strong> ${data.daily_water_need_mm} mm/day</p>
                ${data.rain_expected_next_2_days ? `<p>🌧️ ${t("dashboard.rainExpected")}: ${data.rain_dates.join(", ")}</p>` : ""}
            </div>
            ${aiPlan}
        `;
    } catch (e) {
        results.innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- Fertilizer ---------- */
function renderFertilizer() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("fertilizer.title")}</h2>
                <p>${t("fertilizer.advice")}</p>
            </div>
            <div class="section-card">
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("fertilizer.crop")}</label>
                        <input type="text" id="fert-crop" value="${userCrops[0]?.crop_name || ""}">
                    </div>
                    <div class="form-group">
                        <label>${t("fertilizer.stage")}</label>
                        <select id="fert-stage">
                            <option value="germination">Germination</option>
                            <option value="vegetative" selected>Vegetative</option>
                            <option value="flowering">Flowering</option>
                            <option value="maturity">Maturity</option>
                            <option value="harvest">Harvest</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("cropRec.soil")}</label>
                        <select id="fert-soil">
                            <option value="loamy" ${userFarms[0]?.soil_type === "loamy" ? "selected" : ""}>${t("common.loamy")}</option>
                            <option value="black" ${userFarms[0]?.soil_type === "black" ? "selected" : ""}>${t("common.black")}</option>
                            <option value="alluvial" ${userFarms[0]?.soil_type === "alluvial" ? "selected" : ""}>${t("common.alluvial")}</option>
                            <option value="clay" ${userFarms[0]?.soil_type === "clay" ? "selected" : ""}>${t("common.clay")}</option>
                            <option value="sandy" ${userFarms[0]?.soil_type === "sandy" ? "selected" : ""}>${t("common.sandy")}</option>
                            <option value="red" ${userFarms[0]?.soil_type === "red" ? "selected" : ""}>${t("common.red")}</option>
                        </select>
                    </div>
                </div>
                <p style="font-size:0.85rem;color:var(--text-muted);margin-top:8px;margin-bottom:12px;">
                    💡 Use simple fertilizer advice based on your crop stage and soil type.
                </p>
                <button class="btn-primary" onclick="loadFertilizer()">${t("fertilizer.getAdvice")}</button>
                <div id="fertilizer-results" style="margin-top:20px;"></div>
            </div>
        </div>
    `;
}

async function loadFertilizer() {
    const crop = document.getElementById("fert-crop").value;
    const stage = document.getElementById("fert-stage").value;
    const soil = document.getElementById("fert-soil").value;

    const results = document.getElementById("fertilizer-results");
    results.innerHTML = skeletonLoader();

    try {
        // Simple fertilizer advice - no NPK required
        let url = `${API_BASE}/api/fertilizer?crop=${encodeURIComponent(crop)}&stage=${stage}&soil_type=${soil}`;

        const data = await fetchAPI(url);

        let html = `
            <div class="result-card">
                <h3>${t("fertilizer.recommended")}</h3>
                <p><strong>${data.simple_fertilizer || data.recommended_fertilizer}</strong></p>
                <p><strong>${t("fertilizer.advice")}:</strong> ${data.simple_advice || data.general_advice}</p>
                ${data.soil_type_advice ? `<p style="margin-top:12px;"><strong>Soil Advice:</strong> ${data.soil_type_advice}</p>` : ""}
                ${data.soil_type_description ? `<p style="color:var(--text-muted);font-size:0.85rem;">${data.soil_type_description}</p>` : ""}
            </div>
        `;

        if (data.has_soil_report && data.soil_analysis) {
            html += `
                <div class="result-card">
                    <h3>${t("fertilizer.soilAnalysis")}</h3>
                    <ul>
                        ${data.soil_analysis.map((a) => `<li>${a}</li>`).join("")}
                    </ul>
                </div>
            `;
        }

        results.innerHTML = html;
    } catch (e) {
        results.innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- Disease Detection ---------- */
function renderDisease() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("disease.title")}</h2>
                <p>${t("disease.subtitle")}</p>
            </div>
            <div class="section-card">
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("disease.crop")} <button class="voice-btn" onclick="startVoiceInput('disease-crop')" title="Speak crop name">🎤</button></label>
                        <select id="disease-crop">
                            <option value="tomato">Tomato</option>
                            <option value="potato">Potato</option>
                            <option value="maize">Maize</option>
                            <option value="corn">Corn</option>
                            <option value="grape">Grape</option>
                            <option value="grapes">Grapes</option>
                            <option value="apple">Apple</option>
                            <option value="citrus">Citrus</option>
                            <option value="pepper">Pepper</option>
                            <option value="peach">Peach</option>
                            <option value="strawberry">Strawberry</option>
                            <option value="soybean">Soybean</option>
                            <option value="raspberry">Raspberry</option>
                            <option value="wheat">Wheat</option>
                            <option value="pomegranate">Pomegranate</option>
                            <option value="banana">Banana</option>
                            <option value="tur">Tur (Arhar)</option>
                            <option value="gram">Gram (Chickpea)</option>
                            <option value="jowar">Jowar (Sorghum)</option>
                            <option value="bajra">Bajra (Pearl Millet)</option>
                            <option value="turmeric">Turmeric</option>
                            <option value="ginger">Ginger</option>
                            <option value="cabbage">Cabbage</option>
                            <option value="cauliflower">Cauliflower</option>
                            <option value="brinjal">Brinjal (Eggplant)</option>
                            <option value="okra">Okra (Bhindi)</option>
                            <option value="coriander">Coriander</option>
                            <option value="fenugreek">Fenugreek (Methi)</option>
                            <option value="moong">Moong (Green Gram)</option>
                            <option value="urad">Urad (Black Gram)</option>
                            <option value="sunflower">Sunflower</option>
                            <option value="safflower">Safflower</option>
                        </select>
                    </div>
                </div>
                <div class="upload-area" id="uploadArea">
                    <div class="upload-icon">${icon("upload")}</div>
                    <h3>${t("disease.upload")}</h3>
                    <p>${t("disease.uploadHint")}</p>
                    <input type="file" id="disease-file" accept="image/*" style="display:none;">
                </div>
                <div class="camera-controls">
                    <button class="btn-secondary" onclick="openCamera()">📷 Take Photo</button>
                    <button class="btn-secondary" onclick="closeCamera()" id="closeCameraBtn" style="display:none;">✕ Close Camera</button>
                </div>
                <div id="cameraContainer" style="display:none;margin-bottom:16px;">
                    <video id="cameraVideo" autoplay playsinline style="width:100%;max-width:400px;border-radius:12px;"></video>
                    <div style="margin-top:8px;">
                        <button class="btn-primary" onclick="capturePhoto()">📸 Capture</button>
                    </div>
                </div>
                <div id="uploadPreview"></div>
                <button class="btn-primary" onclick="detectDisease()">${t("disease.analyze")}</button>
                <div id="disease-results" style="margin-top:20px;"></div>
            </div>
        </div>
    `;

    const uploadArea = document.getElementById("uploadArea");
    const fileInput = document.getElementById("disease-file");

    uploadArea.addEventListener("click", () => fileInput.click());
    uploadArea.addEventListener("dragover", (e) => {
        e.preventDefault();
        uploadArea.classList.add("dragover");
    });
    uploadArea.addEventListener("dragleave", () => uploadArea.classList.remove("dragover"));
    uploadArea.addEventListener("drop", (e) => {
        e.preventDefault();
        uploadArea.classList.remove("dragover");
        if (e.dataTransfer.files.length) {
            fileInput.files = e.dataTransfer.files;
            showPreview(e.dataTransfer.files[0]);
        }
    });
    fileInput.addEventListener("change", () => {
        if (fileInput.files.length) showPreview(fileInput.files[0]);
    });
}

function showPreview(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        document.getElementById("uploadPreview").innerHTML = `
            <div class="upload-preview">
                <img src="${e.target.result}" alt="Leaf preview">
            </div>
        `;
    };
    reader.readAsDataURL(file);
}

// Camera API for disease detection
let cameraStream = null;

async function openCamera() {
    const container = document.getElementById("cameraContainer");
    const closeBtn = document.getElementById("closeCameraBtn");
    try {
        cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        const video = document.getElementById("cameraVideo");
        video.srcObject = cameraStream;
        container.style.display = "block";
        closeBtn.style.display = "inline-flex";
    } catch (e) {
        alert("Camera not available. Please use file upload instead.");
    }
}

function closeCamera() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        cameraStream = null;
    }
    document.getElementById("cameraContainer").style.display = "none";
    document.getElementById("closeCameraBtn").style.display = "none";
}

function capturePhoto() {
    const video = document.getElementById("cameraVideo");
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Convert canvas to file
    canvas.toBlob((blob) => {
        const file = new File([blob], "camera-capture.jpg", { type: "image/jpeg" });
        const fileInput = document.getElementById("disease-file");
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInput.files = dt.files;
        showPreview(file);
        closeCamera();
    }, "image/jpeg", 0.9);
}

async function detectDisease() {
    const crop = document.getElementById("disease-crop").value;
    const fileInput = document.getElementById("disease-file");

    if (!fileInput.files || fileInput.files.length === 0) {
        document.getElementById("disease-results").innerHTML = errorState("Please select a leaf photo first.");
        return;
    }

    const results = document.getElementById("disease-results");
    results.innerHTML = `
        <div class="ai-processing">
            <div class="ai-spinner"></div>
            <p>${t("disease.analyzing")}</p>
        </div>
    `;

    try {
        const formData = new FormData();
        formData.append("file", fileInput.files[0]);
        formData.append("crop", crop);
        formData.append("language", currentLang);

        const response = await fetch(`${API_BASE}/api/disease-detection`, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) throw new Error(`API error: ${response.status}`);
        const data = await response.json();

        results.innerHTML = `
            <div class="result-card">
                <h3>${t("disease.result")}</h3>
                <p><strong>${t("disease.crop")}:</strong> ${data.crop}</p>
                <p><strong>${t("disease.result")}:</strong> ${data.disease}</p>
                <p><strong>${t("disease.confidence")}:</strong> <span class="confidence" style="color:var(--green-600);font-weight:700;">${data.confidence}%</span></p>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width:${data.confidence}%"></div>
                </div>
                <p><strong>${t("disease.symptoms")}:</strong> ${data.symptoms}</p>
                <p><strong>${t("disease.treatment")}:</strong></p>
                <ul>
                    ${data.treatment.map((t) => `<li>${t}</li>`).join("")}
                </ul>
                <p><strong>${t("disease.prevention")}:</strong> ${data.prevention}</p>
                ${data.detailed_explanation ? `
                <div class="detailed-explanation">
                    <h4>📖 ${t("disease.detailedPlan")}</h4>
                    <div style="white-space:pre-wrap;line-height:1.7;">${data.detailed_explanation}</div>
                </div>` : ""}
                <p style="font-size:0.75rem;color:var(--text-muted);margin-top:12px;text-align:right;">Model: ${data.model_used || "NVIDIA Vision AI"}</p>
            </div>
        `;
    } catch (e) {
        results.innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- Market ---------- */
function renderMarket() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("market.title")}</h2>
                <p>${t("market.subtitle")} — ${userProfile?.village || userProfile?.district || "Your area"}</p>
            </div>
            <div class="section-card">
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("market.crop")}</label>
                        <select id="market-crop">
                            <option value="onion">Onion</option>
                            <option value="wheat">Wheat</option>
                            <option value="maize">Maize</option>
                            <option value="rice">Rice</option>
                            <option value="cotton">Cotton</option>
                            <option value="sugarcane">Sugarcane</option>
                            <option value="tomato">Tomato</option>
                            <option value="potato">Potato</option>
                            <option value="groundnut">Groundnut</option>
                            <option value="soybean">Soybean</option>
                            <option value="chilli">Chilli</option>
                            <option value="mustard">Mustard</option>
                            <option value="grapes">Grapes</option>
                            <option value="pomegranate">Pomegranate</option>
                            <option value="banana">Banana</option>
                            <option value="tur">Tur (Arhar)</option>
                            <option value="gram">Gram (Chickpea)</option>
                            <option value="jowar">Jowar (Sorghum)</option>
                            <option value="bajra">Bajra (Pearl Millet)</option>
                            <option value="turmeric">Turmeric</option>
                            <option value="ginger">Ginger</option>
                            <option value="cabbage">Cabbage</option>
                            <option value="cauliflower">Cauliflower</option>
                            <option value="brinjal">Brinjal (Eggplant)</option>
                            <option value="okra">Okra (Bhindi)</option>
                            <option value="coriander">Coriander</option>
                            <option value="fenugreek">Fenugreek (Methi)</option>
                            <option value="moong">Moong (Green Gram)</option>
                            <option value="urad">Urad (Black Gram)</option>
                            <option value="sunflower">Sunflower</option>
                            <option value="safflower">Safflower</option>
                            <option value="apple">Apple</option>
                            <option value="citrus">Citrus (Orange/Lemon)</option>
                            <option value="strawberry">Strawberry</option>
                            <option value="peach">Peach</option>
                            <option value="pepper">Pepper (Bell)</option>
                            <option value="raspberry">Raspberry</option>
                        </select>
                    </div>
                </div>
                <button class="btn-primary" onclick="loadMarket()">${t("market.compare")} — Near ${userProfile?.village || userProfile?.district || "You"}</button>
                <div id="market-results" style="margin-top:20px;"></div>
            </div>
        </div>
    `;
}

async function loadMarket() {
    const crop = document.getElementById("market-crop").value;
    const results = document.getElementById("market-results");
    results.innerHTML = skeletonLoader();

    try {
        const district = userProfile?.district || "";
        const state = userProfile?.state || "";
        const village = userProfile?.village || "";
        const block = userProfile?.block || "";
        const url = `${API_BASE}/api/market-prices-nearby?crop=${crop}&district=${encodeURIComponent(district)}&state=${encodeURIComponent(state)}&village=${encodeURIComponent(village)}&block=${encodeURIComponent(block)}`;
        const data = await fetchAPI(url);
        const best = data.best_market;

        let html = `
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
                <span style="font-size:0.85rem;color:var(--text-muted);">${data.source} — Near: ${data.user_location}</span>
            </div>
            <div class="market-hero">
                <div class="market-icon">${icon("market")}</div>
                <div>
                    <div class="market-crop">${data.crop.charAt(0).toUpperCase() + data.crop.slice(1)}</div>
                    <div class="market-sub">${t("market.perQuintal")}</div>
                </div>
                <div style="margin-left:auto;text-align:right;">
                    <div class="market-price">₹${best ? best.price_per_quintal : "—"}</div>
                    <div class="market-sub">${best ? best.name : ""}</div>
                </div>
            </div>
            <div style="margin-bottom:20px;">
                <canvas id="marketChart" style="max-height:300px;"></canvas>
            </div>
        `;

        data.markets.forEach((market) => {
            const isBest = market.rank === 1;
            html += `
                <div class="result-card ${isBest ? "best-market" : ""}">
                    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                        <h3 style="margin:0;">${isBest ? "🏆 " : ""}${market.name} ${market.district ? `(${market.district})` : ""}</h3>
                        <span class="action-badge" style="margin:0;background:var(--info-bg);color:var(--info);">📍 ${market.distance_km} km</span>
                    </div>
                    <p><strong>${t("market.price")}:</strong> ₹${market.price_per_quintal}/${t("market.perQuintal")}</p>
                    <p><strong>Hamali:</strong> ₹${market.hamali_charges} | <strong>${t("market.transport")}:</strong> ₹${market.transport_cost} | <strong>${t("market.charges")}:</strong> ₹${market.hamali_charges}</p>
                    <p><strong>${t("market.netValue")}:</strong> <span style="color:var(--green-600);font-weight:700;">₹${market.net_value_per_quintal}/${t("market.perQuintal")}</span></p>
                    ${isBest ? `<p style="color:var(--green-600);font-weight:700;">${t("market.bestOpportunity")}</p>` : ""}
                </div>
            `;
        });

        results.innerHTML = html;

        // Render Chart.js bar chart
        if (window.Chart && data.markets.length > 0) {
            const ctx = document.getElementById("marketChart").getContext("2d");
            new Chart(ctx, {
                type: "bar",
                data: {
                    labels: data.markets.map(m => m.name),
                    datasets: [{
                        label: "Price (₹/quintal)",
                        data: data.markets.map(m => m.price_per_quintal),
                        backgroundColor: data.markets.map((m, i) => i === 0 ? "rgba(45, 106, 79, 0.8)" : "rgba(64, 145, 108, 0.5)"),
                        borderColor: "rgba(45, 106, 79, 1)",
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: { display: false },
                        title: { display: true, text: `${data.crop} Prices at Nearby Markets` }
                    },
                    scales: {
                        y: { beginAtZero: true, title: { display: true, text: "₹ per quintal" } }
                    }
                }
            });
        }
    } catch (e) {
        results.innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- Crop Recommendation ---------- */
function renderCropRec() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("cropRec.title")}</h2>
                <p>${t("cropRec.subtitle")}</p>
            </div>
            <div class="section-card">
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("cropRec.district")}</label>
                        <input type="text" id="crop-district" value="${userProfile?.district || ""}">
                    </div>
                    <div class="form-group">
                        <label>Village</label>
                        <input type="text" id="crop-village" value="${userProfile?.village || ""}">
                    </div>
                    <div class="form-group">
                        <label>${t("cropRec.season")}</label>
                        <select id="crop-season">
                            <option value="rabi">${t("common.rabi")}</option>
                            <option value="kharif">${t("common.kharif")}</option>
                            <option value="zaid">${t("common.zaid")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("cropRec.soil")}</label>
                        <select id="crop-soil">
                            <option value="loamy" ${userFarms[0]?.soil_type === "loamy" ? "selected" : ""}>${t("common.loamy")}</option>
                            <option value="black" ${userFarms[0]?.soil_type === "black" ? "selected" : ""}>${t("common.black")}</option>
                            <option value="alluvial" ${userFarms[0]?.soil_type === "alluvial" ? "selected" : ""}>${t("common.alluvial")}</option>
                            <option value="clay" ${userFarms[0]?.soil_type === "clay" ? "selected" : ""}>${t("common.clay")}</option>
                            <option value="sandy" ${userFarms[0]?.soil_type === "sandy" ? "selected" : ""}>${t("common.sandy")}</option>
                            <option value="red" ${userFarms[0]?.soil_type === "red" ? "selected" : ""}>${t("common.red")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("cropRec.water")}</label>
                        <select id="crop-water">
                            <option value="medium" ${userFarms[0]?.water_availability === "medium" ? "selected" : ""}>${t("common.medium")}</option>
                            <option value="low" ${userFarms[0]?.water_availability === "low" ? "selected" : ""}>${t("common.low")}</option>
                            <option value="high" ${userFarms[0]?.water_availability === "high" ? "selected" : ""}>${t("common.high")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Area (Acres)</label>
                        <input type="number" id="crop-area" value="${userFarms[0]?.area_acres || ""}" placeholder="e.g., 2.5" min="0" step="0.1">
                    </div>
                </div>
                <button class="btn-primary" onclick="loadCropRec()">${t("cropRec.getRec")}</button>
                <div id="crop-results" style="margin-top:20px;"></div>
            </div>
        </div>
    `;
}

async function loadCropRec() {
    const district = document.getElementById("crop-district").value;
    const village = document.getElementById("crop-village").value;
    const season = document.getElementById("crop-season").value;
    const soil = document.getElementById("crop-soil").value;
    const water = document.getElementById("crop-water").value;
    const area = document.getElementById("crop-area").value;
    const state = userProfile?.state || "";
    const block = userProfile?.block || "";

    const results = document.getElementById("crop-results");
    results.innerHTML = skeletonLoader();

    try {
        const url = `${API_BASE}/api/crop-recommendation?district=${encodeURIComponent(district)}&village=${encodeURIComponent(village)}&block=${encodeURIComponent(block)}&state=${encodeURIComponent(state)}&season=${season}&soil=${soil}&water=${water}&area_acres=${area || ""}`;
        const data = await fetchAPI(url);

        let html = `<h3 style="font-family:var(--font-display);font-size:1.1rem;font-weight:700;margin-bottom:16px;">${t("cropRec.recommended")}</h3>`;

        data.recommendations.forEach((rec) => {
            const matchLabel = rec.rank === 1 ? t("cropRec.bestMatch") : rec.rank === 2 ? t("cropRec.goodMatch") : t("cropRec.alt");
            html += `
                <div class="result-card">
                    <h3><span class="rank-badge">${rec.rank === 1 ? "🥇" : rec.rank === 2 ? "🥈" : "🥉"}</span> ${rec.crop}</h3>
                    <p><strong>${matchLabel}</strong> · ${t("cropRec.score")}: ${rec.score}/100</p>
                    <p><strong>${t("cropRec.why")}</strong></p>
                    <ul>
                        ${rec.reasons.map((r) => `<li>${r}</li>`).join("")}
                    </ul>
                    <p><strong>${t("cropRec.duration")}:</strong> ~${rec.duration_days} days | <strong>${t("cropRec.waterNeed")}:</strong> ${rec.water_need}</p>
                    ${rec.seed_quantity ? `<p><strong>Seeds needed:</strong> ${rec.seed_quantity} ${rec.seed_unit} for ${rec.area_acres} acres</p>` : ""}
                </div>
            `;
        });

        results.innerHTML = html;
    } catch (e) {
        results.innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- Farmer Connect (Social Platform) ---------- */
async function renderConnect() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("connect.title")}</h2>
                <p>${t("connect.subtitle")}</p>
            </div>
            <div class="section-card" style="margin-bottom:20px;">
                <div class="section-card-header">
                    <h3>${t("connect.newPost")}</h3>
                    <div class="section-icon">${icon("connect")}</div>
                </div>
                <div class="form-grid">
                    <div class="form-group">
                        <label>Type</label>
                        <select id="post-type">
                            <option value="crop_update">${t("connect.cropUpdate")}</option>
                            <option value="disease">${t("connect.diseasePost")}</option>
                            <option value="discussion">${t("connect.discussion")}</option>
                            <option value="tip">${t("connect.tip")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("connect.title")}</label>
                        <input type="text" id="post-title" placeholder="Enter title">
                    </div>
                    <div class="form-group">
                        <label>${t("connect.cropName")}</label>
                        <input type="text" id="post-crop" placeholder="e.g., Tomato">
                    </div>
                    <div class="form-group">
                        <label>${t("connect.location")}</label>
                        <input type="text" id="post-location" value="${userProfile?.village || userProfile?.district || ""}">
                    </div>
                </div>
                <div class="form-group" style="margin-bottom:16px;">
                    <label>${t("connect.content")}</label>
                    <textarea id="post-content" rows="3" placeholder="Share your experience..."></textarea>
                </div>
                <div class="form-group" style="margin-bottom:16px;">
                    <label>${t("connect.attachImage")} 📷</label>
                    <div class="upload-area" id="postUploadArea" style="padding:16px;text-align:center;cursor:pointer;">
                        <div class="upload-icon" style="font-size:1.5rem;">📷</div>
                        <p style="font-size:0.85rem;color:var(--text-muted);margin:4px 0 0;">${t("connect.attachImageHint")}</p>
                        <input type="file" id="post-image" accept="image/*" style="display:none;">
                    </div>
                    <div id="post-image-preview" style="margin-top:8px;"></div>
                </div>
                <button class="btn-primary" onclick="createPost()">${t("connect.post")}</button>
                <div id="post-result"></div>
            </div>
            <div class="section-card" style="margin-bottom:20px;">
                <div class="section-card-header">
                    <h3>${t("connect.searchTitle")} 🔍</h3>
                    <div class="section-icon">${icon("search")}</div>
                </div>
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("connect.search")}</label>
                        <input type="text" id="post-search" placeholder="${t("connect.searchPlaceholder")}" value="${window._postSearch || ""}">
                    </div>
                    <div class="form-group">
                        <label>${t("connect.scope")}</label>
                        <select id="post-scope">
                            <option value="all">${t("connect.scopeAll")} — ${t("connect.scopeDistrict")}</option>
                            <option value="block" ${window._postScope === "block" ? "selected" : ""}>${t("connect.scopeBlock")}</option>
                            <option value="village" ${window._postScope === "village" ? "selected" : ""}>${t("connect.scopeVillage")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("connect.sortBy")}</label>
                        <select id="post-sort">
                            <option value="latest">${t("connect.sortNewest")}</option>
                            <option value="oldest">${t("connect.sortOldest")}</option>
                            <option value="popular">${t("connect.sortPopular")}</option>
                        </select>
                    </div>
                </div>
                <button class="btn-secondary" onclick="applyPostFilters()">${t("connect.applyFilters")}</button>
            </div>
            <div id="posts-list">${skeletonLoader()}</div>
        </div>
    `;

    // Bind image upload area
    const uploadArea = document.getElementById("postUploadArea");
    const fileInput = document.getElementById("post-image");
    uploadArea.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => {
        if (fileInput.files.length) {
            const reader = new FileReader();
            reader.onload = (e) => {
                document.getElementById("post-image-preview").innerHTML = `
                    <div style="position:relative;display:inline-block;">
                        <img src="${e.target.result}" alt="Post image" style="max-width:200px;border-radius:8px;">
                        <button onclick="removePostImage()" style="position:absolute;top:-8px;right:-8px;background:var(--danger);color:white;border:none;border-radius:50%;width:24px;height:24px;cursor:pointer;font-size:12px;">✕</button>
                    </div>
                `;
            };
            reader.readAsDataURL(fileInput.files[0]);
        }
    });

    loadPosts();
}

function removePostImage() {
    document.getElementById("post-image").value = "";
    document.getElementById("post-image-preview").innerHTML = "";
}

function applyPostFilters() {
    window._postSearch = document.getElementById("post-search").value.trim();
    window._postScope = document.getElementById("post-scope").value;
    loadPosts();
}

async function loadPosts() {
    const postsList = document.getElementById("posts-list");
    try {
        // Build query params
        const params = new URLSearchParams();
        params.append("limit", "50");

        // Search
        const search = window._postSearch || "";
        if (search) params.append("search", search);

        // Scope filter
        const scope = window._postScope || "all";
        if (userProfile) {
            if (scope === "village" && userProfile.village) {
                params.append("village", userProfile.village);
            } else if (scope === "block" && userProfile.block) {
                params.append("block", userProfile.block);
            } else {
                // District scope (default) - filter by user's district
                if (userProfile.district) params.append("district", userProfile.district);
            }
        }

        // Sort
        const sortSelect = document.getElementById("post-sort");
        const sort = sortSelect ? sortSelect.value : "latest";
        params.append("sort", sort);

        const data = await fetchAPI(`${API_BASE}/api/posts?${params.toString()}`);
        if (!data || data.length === 0) {
            postsList.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">${icon("connect")}</div>
                    <h3>${t("connect.noPosts")}</h3>
                </div>
            `;
            return;
        }

        const currentUserId = currentUser?.id || "";

        postsList.innerHTML = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px;">' + data.map((post) => {
            const isOwner = String(post.user_id) === String(currentUserId);
            const postTypeLabel = post.post_type ? post.post_type.replace(/_/g, " ") : "post";
            const postImage = post.image_url ? resolveImageUrl(post.image_url) : "";
            const postDate = post.created_at ? new Date(post.created_at).toLocaleDateString() : "";
            // YouTube-style square card: square image on top, title below, then actions, then description
            return `
            <div class="result-card" style="margin-bottom:0;display:flex;flex-direction:column;overflow:hidden;border-radius:14px;box-shadow:0 2px 10px rgba(0,0,0,0.08);">
                <!-- Square thumbnail (aspect-ratio 1:1, image fills properly with object-fit:cover) -->
                <div style="position:relative;width:100%;aspect-ratio:1/1;background:var(--surface-alt);overflow:hidden;cursor:pointer;" onclick="window.open('${postImage || ""}','_blank')">
                    ${postImage ? `<img src="${postImage}" alt="Post image" style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy">` : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:3rem;color:var(--text-muted);">${icon("connect")}</div>`}
                    <!-- Type badge overlay on image -->
                    <span class="action-badge" style="position:absolute;top:8px;left:8px;background:rgba(0,0,0,0.65);color:white;margin:0;">${postTypeLabel}</span>
                    <!-- Delete button overlay for owner -->
                    ${isOwner ? `<button class="btn-danger" style="position:absolute;top:8px;right:8px;background:var(--danger);color:white;border:none;border-radius:6px;padding:4px 8px;font-size:0.75rem;cursor:pointer;" onclick="event.stopPropagation();deletePost('${post.id}')">🗑️</button>` : ""}
                    <!-- Date overlay bottom-right -->
                    <span style="position:absolute;bottom:8px;right:8px;background:rgba(0,0,0,0.65);color:white;font-size:0.7rem;border-radius:4px;padding:2px 6px;">${postDate}</span>
                </div>
                <!-- Title below image (like YouTube) -->
                <div style="padding:12px 14px 0;">
                    <h3 style="font-size:0.95rem;font-weight:600;margin:0 0 6px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${post.title}</h3>
                    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
                        ${post.crop_name ? `<span class="action-badge" style="background:var(--success-bg);color:var(--success);margin:0;">🌾 ${post.crop_name}</span>` : ""}
                        ${post.location ? `<span class="action-badge" style="background:var(--surface-alt);color:var(--text-muted);margin:0;">📍 ${post.location}</span>` : ""}
                    </div>
                </div>
                <!-- Like & Comment actions (like YouTube action bar) -->
                <div style="display:flex;gap:8px;padding:0 14px;margin-bottom:10px;">
                    <button class="btn-secondary" style="padding:6px 12px;font-size:0.8rem;flex:1;" onclick="likePost('${post.id}')">👍 ${post.likes_count ?? 0}</button>
                    <button class="btn-secondary" style="padding:6px 12px;font-size:0.8rem;flex:1;" onclick="toggleComments('${post.id}')">💬 ${post.comments_count ?? 0}</button>
                </div>
                <!-- Description below actions (like YouTube description) -->
                <div style="padding:0 14px 12px;">
                    <p style="font-size:0.8rem;color:var(--text-muted);margin:0 0 8px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${post.content}</p>
                    ${post.disease_name ? `<p style="color:var(--danger);font-weight:600;margin:0 0 4px;font-size:0.8rem;">🦠 ${post.disease_name}</p>` : ""}
                    ${post.symptoms ? `<p style="font-size:0.75rem;color:var(--text-muted);margin:0;">${t("connect.symptoms")}: ${post.symptoms}</p>` : ""}
                </div>
                <div id="comments-${post.id}" style="display:none;margin-top:12px;">
                    <div class="form-group" style="margin-bottom:8px;">
                        <input type="text" id="comment-input-${post.id}" placeholder="${t("connect.addComment")}...">
                    </div>
                    <button class="btn-primary" style="padding:8px 16px;font-size:0.85rem;" onclick="addComment('${post.id}')">${t("connect.comment")}</button>
                    <div id="comments-list-${post.id}" style="margin-top:12px;"></div>
                </div>
            </div>
        `}).join("") + '</div>';
    } catch (e) {
        postsList.innerHTML = errorState(t("common.backendError"));
    }
}

async function createPost() {
    const post_type = document.getElementById("post-type").value;
    const title = document.getElementById("post-title").value;
    const content = document.getElementById("post-content").value;
    const crop_name = document.getElementById("post-crop").value;
    const location = document.getElementById("post-location").value;
    const imageFile = document.getElementById("post-image")?.files?.[0];

    if (!title || !content) {
        document.getElementById("post-result").innerHTML = errorState("Please fill in title and content.");
        return;
    }

    try {
        const formData = new FormData();
        formData.append("user_id", currentUser.id);
        formData.append("post_type", post_type);
        formData.append("title", title);
        formData.append("content", content);
        formData.append("crop_name", crop_name);
        formData.append("location", location);
        formData.append("village", userProfile?.village || "");
        formData.append("block", userProfile?.block || "");
        formData.append("district", userProfile?.district || "");
        formData.append("state", userProfile?.state || "");

        let imageUrl = "";
        if (imageFile) {
            // Upload the image to Supabase Storage
            const fileName = `post-${Date.now()}-${imageFile.name.replace(/[^a-zA-Z0-9.]/g, "_")}`;
            const { data: uploadData, error: uploadError } = await supabaseClient.storage
                .from("post-images")
                .upload(fileName, imageFile, {
                    cacheControl: "3600",
                    upsert: false,
                });
            if (uploadError) {
                console.error("Image upload error:", uploadError);
                // Fallback: upload to backend
                formData.append("image", imageFile);
            } else {
                imageUrl = supabaseClient.storage.from("post-images").getPublicUrl(fileName).data.publicUrl;
            }
        }

        formData.append("image_url", imageUrl);

        const response = await fetch(`${API_BASE}/api/posts`, { method: "POST", body: formData });
        if (!response.ok) throw new Error("Failed to create post");
        
        document.getElementById("post-result").innerHTML = `
            <div class="error-state" style="background:var(--success-bg);border-color:var(--green-200);color:var(--success);">
                ${icon("check")} <span>Post created successfully!</span>
            </div>
        `;
        document.getElementById("post-title").value = "";
        document.getElementById("post-content").value = "";
        document.getElementById("post-crop").value = "";
        document.getElementById("post-image").value = "";
        document.getElementById("post-image-preview").innerHTML = "";
        loadPosts();
    } catch (e) {
        document.getElementById("post-result").innerHTML = errorState(e.message);
    }
}

async function deletePost(postId) {
    if (!confirm(t("connect.confirmDelete"))) return;
    try {
        const url = `${API_BASE}/api/posts/${postId}?user_id=${encodeURIComponent(currentUser.id)}`;
        const response = await fetch(url, { method: "DELETE" });
        if (!response.ok) {
            throw new Error("Failed to delete post");
        }
        loadPosts();
    } catch (e) {
        console.error("Failed to delete post:", e);
        alert("Failed to delete post. Please try again.");
    }
}

async function deleteComment(commentId, postId) {
    if (!confirm(t("connect.confirmDelete"))) return;
    try {
        const url = `${API_BASE}/api/comments/${commentId}?user_id=${encodeURIComponent(currentUser.id)}`;
        const response = await fetch(url, { method: "DELETE" });
        if (!response.ok) {
            throw new Error("Failed to delete comment");
        }
        loadComments(postId);
        loadPosts();
    } catch (e) {
        console.error("Failed to delete comment:", e);
        alert("Failed to delete comment. Please try again.");
    }
}

async function likePost(postId) {
    try {
        const formData = new FormData();
        formData.append("user_id", currentUser.id);
        const response = await fetch(`${API_BASE}/api/posts/${postId}/like`, { method: "POST", body: formData });
        const data = await response.json();
        loadPosts();
    } catch (e) {
        console.error("Failed to like post:", e);
    }
}

function toggleComments(postId) {
    const commentsDiv = document.getElementById(`comments-${postId}`);
    commentsDiv.style.display = commentsDiv.style.display === "none" ? "block" : "none";
    if (commentsDiv.style.display === "block") {
        loadComments(postId);
    }
}

async function loadComments(postId) {
    try {
        const data = await fetchAPI(`${API_BASE}/api/posts/${postId}/comments`);
        const commentsList = document.getElementById(`comments-list-${postId}`);
        if (!commentsList) return;
        if (!data || data.length === 0) {
            commentsList.innerHTML = '<p style="color:var(--text-muted);font-size:0.85rem;">No comments yet.</p>';
            return;
        }
        const currentUserId = currentUser?.id || "";
        commentsList.innerHTML = data.map((c) => {
            const isOwner = String(c.user_id) === String(currentUserId);
            return `
                <div style="background:var(--surface-alt);border-radius:8px;padding:8px 12px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                    <div style="flex:1;">
                        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                            <strong style="font-size:0.8rem;color:var(--green-700);">${c.user_name || "Farmer"}</strong>
                            ${c.user_village ? `<span style="font-size:0.7rem;color:var(--text-muted);">📍 ${c.user_village}</span>` : ""}
                        </div>
                        <p style="font-size:0.85rem;margin:0;">${c.content}</p>
                    </div>
                    ${isOwner ? `<button class="btn-danger" style="background:none;color:var(--danger);border:none;cursor:pointer;font-size:0.8rem;flex-shrink:0;" onclick="deleteComment('${c.id}', '${postId}')">🗑️</button>` : ""}
                </div>
            `;
        }).join("");
    } catch (e) {
        console.error("Failed to load comments:", e);
    }
}

async function addComment(postId) {
    const input = document.getElementById(`comment-input-${postId}`);
    const content = input.value.trim();
    if (!content) return;

    try {
        const formData = new FormData();
        formData.append("user_id", currentUser.id);
        formData.append("content", content);
        await fetch(`${API_BASE}/api/posts/${postId}/comments`, { method: "POST", body: formData });
        input.value = "";
        loadComments(postId);
        loadPosts();
    } catch (e) {
        console.error("Failed to add comment:", e);
    }
}

/* ---------- Farm Economy (Profit/Loss) ---------- */
async function renderEconomy() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("economy.title")}</h2>
                <p>${t("economy.subtitle")}</p>
            </div>
            <div class="section-card" style="margin-bottom:20px;">
                <div class="section-card-header">
                    <h3>${t("economy.addExpense")}</h3>
                    <div class="section-icon">${icon("economy")}</div>
                </div>
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("economy.itemName")}</label>
                        <input type="text" id="exp-item" placeholder="e.g., Seeds">
                    </div>
                    <div class="form-group">
                        <label>${t("economy.category")}</label>
                        <select id="exp-category">
                            <option value="seeds">${t("economy.seeds")}</option>
                            <option value="fertilizer">${t("economy.fertilizer")}</option>
                            <option value="pesticides">${t("economy.pesticides")}</option>
                            <option value="labour">${t("economy.labour")}</option>
                            <option value="irrigation">${t("economy.irrigation")}</option>
                            <option value="other">${t("economy.other")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("economy.amount")}</label>
                        <input type="number" id="exp-amount" placeholder="e.g., 2000" min="0">
                    </div>
                    <div class="form-group">
                        <label>${t("economy.crop")}</label>
                        <select id="exp-crop">
                            <option value="">Select Crop</option>
                            ${userCrops.map((c) => `<option value="${c.id}">${c.crop_name}</option>`).join("")}
                        </select>
                    </div>
                </div>
                <button class="btn-primary" onclick="addExpense()">${t("economy.save")}</button>
            </div>
            <div class="section-card" style="margin-bottom:20px;">
                <div class="section-card-header">
                    <h3>${t("economy.addRevenue")}</h3>
                    <div class="section-icon">${icon("economy")}</div>
                </div>
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("economy.crop")}</label>
                        <select id="rev-crop">
                            <option value="">Select Crop</option>
                            ${userCrops.map((c) => `<option value="${c.id}">${c.crop_name}</option>`).join("")}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("economy.quantity")}</label>
                        <input type="number" id="rev-qty" placeholder="e.g., 10" min="0">
                    </div>
                    <div class="form-group">
                        <label>${t("economy.unit")}</label>
                        <select id="rev-unit">
                            <option value="quintal">${t("economy.quintal")}</option>
                            <option value="kg">${t("economy.kg")}</option>
                            <option value="ton">${t("economy.ton")}</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>${t("economy.pricePerUnit")}</label>
                        <input type="number" id="rev-price" placeholder="e.g., 1500" min="0">
                    </div>
                </div>
                <button class="btn-primary" onclick="addRevenue()">${t("economy.save")}</button>
            </div>
            <div id="economy-summary">${skeletonLoader()}</div>
        </div>
    `;
    loadEconomySummary();
}

async function addExpense() {
    const item_name = document.getElementById("exp-item").value;
    const category = document.getElementById("exp-category").value;
    const amount = document.getElementById("exp-amount").value;
    const crop_id = document.getElementById("exp-crop").value;

    if (!item_name || !amount) {
        alert("Please fill in item name and amount.");
        return;
    }

    try {
        const formData = new FormData();
        formData.append("user_id", currentUser.id);
        formData.append("farm_id", userFarms[0]?.id || "");
        formData.append("crop_id", crop_id);
        formData.append("item_name", item_name);
        formData.append("category", category);
        formData.append("amount", parseFloat(amount));

        await fetch(`${API_BASE}/api/expenses`, { method: "POST", body: formData });
        document.getElementById("exp-item").value = "";
        document.getElementById("exp-amount").value = "";
        loadEconomySummary();
    } catch (e) {
        console.error("Failed to add expense:", e);
    }
}

async function addRevenue() {
    const crop_id = document.getElementById("rev-crop").value;
    const quantity = document.getElementById("rev-qty").value;
    const unit = document.getElementById("rev-unit").value;
    const price = document.getElementById("rev-price").value;

    if (!crop_id || !quantity || !price) {
        alert("Please fill in crop, quantity, and price.");
        return;
    }

    try {
        const formData = new FormData();
        formData.append("user_id", currentUser.id);
        formData.append("farm_id", userFarms[0]?.id || "");
        formData.append("crop_id", crop_id);
        formData.append("quantity", parseFloat(quantity));
        formData.append("unit", unit);
        formData.append("price_per_unit", parseFloat(price));

        await fetch(`${API_BASE}/api/revenues`, { method: "POST", body: formData });
        document.getElementById("rev-qty").value = "";
        document.getElementById("rev-price").value = "";
        loadEconomySummary();
    } catch (e) {
        console.error("Failed to add revenue:", e);
    }
}

async function loadEconomySummary() {
    const summaryDiv = document.getElementById("economy-summary");
    try {
        const data = await fetchAPI(`${API_BASE}/api/farm-summary/${currentUser.id}`);
        
        if (!data || data.expense_count === 0 && data.revenue_count === 0) {
            summaryDiv.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">${icon("economy")}</div>
                    <h3>${t("economy.noData")}</h3>
                </div>
            `;
            return;
        }

        summaryDiv.innerHTML = `
            <div class="summary-grid">
                <div class="summary-card temp">
                    <div class="summary-card-header">
                        <span class="summary-card-label">${t("economy.totalExpenses")}</span>
                        <div class="summary-card-icon">${icon("economy")}</div>
                    </div>
                    <div class="summary-card-value">₹${data.total_expenses.toLocaleString()}</div>
                </div>
                <div class="summary-card rain">
                    <div class="summary-card-header">
                        <span class="summary-card-label">${t("economy.totalRevenue")}</span>
                        <div class="summary-card-icon">${icon("economy")}</div>
                    </div>
                    <div class="summary-card-value">₹${data.total_revenue.toLocaleString()}</div>
                </div>
                <div class="summary-card crop">
                    <div class="summary-card-header">
                        <span class="summary-card-label">${t("economy.profitLoss")}</span>
                        <div class="summary-card-icon">${icon("economy")}</div>
                    </div>
                    <div class="summary-card-value" style="color:${data.is_profitable ? "var(--green-600)" : "var(--danger)"};">₹${data.profit_loss.toLocaleString()}</div>
                    <div class="summary-card-sub">${t("economy.roi")}: ${data.roi_percent}%</div>
                </div>
            </div>
            ${Object.keys(data.expense_by_category || {}).length > 0 ? `
                <div class="section-card" style="margin-top:20px;">
                    <h3 style="font-family:var(--font-display);font-size:1rem;font-weight:700;margin-bottom:16px;">Expenses by Category</h3>
                    <div class="nutrient-grid">
                        ${Object.entries(data.expense_by_category).map(([cat, amt]) => `
                            <div class="nutrient-card">
                                <div class="nutrient-label">${cat}</div>
                                <div class="nutrient-value">₹${amt.toLocaleString()}</div>
                            </div>
                        `).join("")}
                    </div>
                </div>
            ` : ""}
        `;
    } catch (e) {
        summaryDiv.innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- Crop Profit Comparison ---------- */
async function renderCompare() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("compare.title")}</h2>
                <p>${t("compare.subtitle")}</p>
            </div>
            <div id="compare-results">${skeletonLoader()}</div>
        </div>
    `;
    loadCompare();
}

async function loadCompare() {
    const results = document.getElementById("compare-results");
    try {
        const data = await fetchAPI(`${API_BASE}/api/crop-comparison/${currentUser.id}`);
        
        if (!data || data.total_crops_compared === 0) {
            results.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">${icon("compare")}</div>
                    <h3>${t("compare.noData")}</h3>
                </div>
            `;
            return;
        }

        let html = "";
        if (data.best_crop) {
            html += `
                <div class="advice-card" style="margin-bottom:20px;">
                    <div class="advice-header">
                        <div class="advice-icon">🏆</div>
                        <h3>${t("compare.bestCrop")}: ${data.best_crop.crop_name}</h3>
                    </div>
                    <div class="advice-body">
                        <p>${data.recommendation}</p>
                    </div>
                </div>
            `;
        }

        html += `<div class="summary-grid">`;
        data.crops.forEach((crop) => {
            const isBest = crop.crop_id === data.best_crop?.crop_id;
            html += `
                <div class="summary-card ${isBest ? "crop" : "temp"}" style="${isBest ? "border-color:var(--green-400);" : ""}">
                    <div class="summary-card-header">
                        <span class="summary-card-label">${crop.crop_name} ${isBest ? "🏆" : ""}</span>
                        <div class="summary-card-icon">${icon("sprout")}</div>
                    </div>
                    <div class="summary-card-value" style="font-size:1.4rem;">₹${crop.profit.toLocaleString()}</div>
                    <div class="summary-card-sub">${t("compare.profit")}</div>
                    <div style="margin-top:12px;font-size:0.85rem;color:var(--text-secondary);">
                        <div>${t("compare.expenses")}: ₹${crop.total_expenses.toLocaleString()}</div>
                        <div>${t("compare.revenue")}: ₹${crop.total_revenue.toLocaleString()}</div>
                        <div>${t("compare.roi")}: ${crop.roi.toFixed(1)}%</div>
                    </div>
                </div>
            `;
        });
        html += `</div>`;

        results.innerHTML = html;
    } catch (e) {
        results.innerHTML = errorState(t("common.backendError"));
    }
}

/* ---------- History ---------- */
function renderHistory() {
    const content = document.getElementById("pageContent");
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("history.title")}</h2>
                <p>${t("history.subtitle")}</p>
            </div>
            <div class="empty-state">
                <div class="empty-icon">${icon("history")}</div>
                <h3>${t("history.title")}</h3>
                <p>${t("history.empty")}</p>
            </div>
        </div>
    `;
}

/* ---------- Settings ---------- */
function renderSettings() {
    const content = document.getElementById("pageContent");
    const profile = userProfile || {};
    content.innerHTML = `
        <div class="page">
            <div class="page-hero">
                <h2>${t("settings.title")}</h2>
                <p>${t("settings.subtitle")}</p>
            </div>
            <div class="settings-section">
                <h3>${t("settings.language")}</h3>
                <p class="settings-desc">${t("settings.languageDesc")}</p>
                <div class="form-grid">
                    <div class="form-group">
                        <label>${t("settings.language")}</label>
                        <select id="settings-lang" onchange="changeLanguage(this.value)">
                            <option value="en" ${currentLang === "en" ? "selected" : ""}>English</option>
                            <option value="hi" ${currentLang === "hi" ? "selected" : ""}>हिंदी</option>
                            <option value="mr" ${currentLang === "mr" ? "selected" : ""}>मराठी</option>
                        </select>
                    </div>
                </div>
            </div>
            <div class="settings-section">
                <h3>${t("settings.profile")}</h3>
                <p class="settings-desc">${t("settings.profileDesc")}</p>
                <div class="settings-row">
                    <span class="settings-label">${t("settings.farmer")}</span>
                    <span class="settings-value">👨‍🌾 ${profile.name || "Farmer"}</span>
                </div>
                <div class="settings-row">
                    <span class="settings-label">Email</span>
                    <span class="settings-value">${profile.email || ""}</span>
                </div>
            </div>
            <div class="settings-section">
                <h3>📍 Update Location</h3>
                <p class="settings-desc">Update your state, district, block, and village for accurate weather, market, and irrigation recommendations.</p>
                <div class="form-grid">
                    <div class="form-group">
                        <label>State</label>
                        <select id="settings-state" onchange="settingsLoadDistricts()">
                            <option value="">Select State</option>
                            ${Object.keys(INDIA_LOCATIONS).sort().map((s) =>
                                `<option value="${s}" ${profile.state === s ? "selected" : ""}>${s}</option>`
                            ).join("")}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>District</label>
                        <select id="settings-district" onchange="settingsLoadBlocks()">
                            <option value="">Select District</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Block / Taluka</label>
                        <select id="settings-block">
                            <option value="">Select Block</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Village</label>
                        <select id="settings-village" onchange="settingsVillageChange()">
                            <option value="">Select Village</option>
                            <option value="__other__">Other (type below)</option>
                        </select>
                        <input type="text" id="settings-village-other" style="margin-top:8px;display:none;" placeholder="Type village name">
                    </div>
                </div>
                <button class="btn-primary" onclick="saveSettingsLocation()">Save Location</button>
                <div id="settings-location-result"></div>
            </div>
            <div class="settings-section">
                <h3>${t("settings.about")}</h3>
                <p class="settings-desc">${t("settings.version")} 4.0.0</p>
                <div class="settings-row">
                    <span class="settings-label">NexBuildOn Hack 2026</span>
                    <span class="settings-value">Smart Agriculture</span>
                </div>
            </div>
        </div>
    `;
}

/* ---------- Settings Location Update ---------- */
function settingsLoadDistricts() {
    const state = document.getElementById("settings-state").value;
    const districtSelect = document.getElementById("settings-district");
    const blockSelect = document.getElementById("settings-block");
    districtSelect.innerHTML = '<option value="">Select District</option>';
    blockSelect.innerHTML = '<option value="">Select Block</option>';
    if (state && INDIA_LOCATIONS[state]) {
        Object.keys(INDIA_LOCATIONS[state]).sort().forEach((d) => {
            districtSelect.innerHTML += `<option value="${d}">${d}</option>`;
        });
    }
    // Preselect user's district if matching
    if (state === userProfile?.state && userProfile?.district && districtSelect) {
        districtSelect.value = userProfile.district;
        settingsLoadBlocks();
    }
}

function settingsLoadBlocks() {
    const state = document.getElementById("settings-state").value;
    const district = document.getElementById("settings-district").value;
    const blockSelect = document.getElementById("settings-block");
    blockSelect.innerHTML = '<option value="">Select Block</option>';
    if (state && district && INDIA_LOCATIONS[state]?.[district]) {
        INDIA_LOCATIONS[state][district].forEach((b) => {
            blockSelect.innerHTML += `<option value="${b}">${b}</option>`;
        });
    }
    // Preselect block if matching
    if (state === userProfile?.state && district === userProfile?.district && userProfile?.block && blockSelect) {
        blockSelect.value = userProfile.block;
    }
    // Load villages
    const villageSelect = document.getElementById("settings-village");
    if (villageSelect) {
        villageSelect.innerHTML = '<option value="">Select Village</option>';
        if (district && VILLAGE_SUGGESTIONS[district]) {
            VILLAGE_SUGGESTIONS[district].forEach((v) => {
                villageSelect.innerHTML += `<option value="${v}">${v}</option>`;
            });
        }
        villageSelect.innerHTML += '<option value="__other__">Other (type below)</option>';
        if (userProfile?.village && VILLAGE_SUGGESTIONS[district]?.includes(userProfile.village)) {
            villageSelect.value = userProfile.village;
        } else if (userProfile?.village) {
            villageSelect.value = "__other__";
            document.getElementById("settings-village-other").value = userProfile.village;
            document.getElementById("settings-village-other").style.display = "block";
        }
    }
}

function settingsVillageChange() {
    const select = document.getElementById("settings-village");
    const otherInput = document.getElementById("settings-village-other");
    if (select && otherInput) {
        otherInput.style.display = select.value === "__other__" ? "block" : "none";
    }
}

async function saveSettingsLocation() {
    const state = document.getElementById("settings-state").value;
    const district = document.getElementById("settings-district").value;
    const block = document.getElementById("settings-block").value;
    const villageSelect = document.getElementById("settings-village");
    const otherInput = document.getElementById("settings-village-other");
    const village = villageSelect.value === "__other__" ? (otherInput.value || "") : villageSelect.value;

    if (!state || !district) {
        document.getElementById("settings-location-result").innerHTML = errorState("Please select State and District.");
        return;
    }

    try {
        // Update profile
        const { error: profileError } = await supabaseClient
            .from("profiles")
            .update({ state, district, block, village })
            .eq("id", currentUser.id);
        if (profileError) throw profileError;

        // Update farm if exists
        if (userFarms[0]) {
            const { error: farmError } = await supabaseClient
                .from("farms")
                .update({ state, district, block, village })
                .eq("id", userFarms[0].id);
            if (farmError) throw farmError;
        }

        await loadUserData();
        document.getElementById("settings-location-result").innerHTML = `
            <div class="error-state" style="background:var(--success-bg);border-color:var(--green-200);color:var(--success);">
                ${icon("check")} <span>✅ Location updated successfully!</span>
            </div>
        `;
        setTimeout(() => router(), 600);
    } catch (e) {
        document.getElementById("settings-location-result").innerHTML = errorState("Failed to update location: " + e.message);
    }
}

/* ============================================
   ROUTER
   ============================================ */
const PAGE_TITLES = {
    dashboard: "nav.dashboard",
    myfarm: "nav.myFarm",
    weather: "nav.weather",
    irrigation: "nav.irrigation",
    fertilizer: "nav.fertilizer",
    disease: "nav.disease",
    market: "nav.market",
    croprec: "nav.cropRec",
    connect: "nav.connect",
    economy: "nav.economy",
    compare: "nav.compare",
    history: "nav.history",
    settings: "nav.settings",
};

const PAGE_RENDERERS = {
    dashboard: renderDashboard,
    myfarm: renderMyFarm,
    weather: renderWeather,
    irrigation: renderIrrigation,
    fertilizer: renderFertilizer,
    disease: renderDisease,
    market: renderMarket,
    croprec: renderCropRec,
    connect: renderConnect,
    economy: renderEconomy,
    compare: renderCompare,
    history: renderHistory,
    settings: renderSettings,
};

function router() {
    const hash = window.location.hash.replace("#/", "") || "dashboard";
    const page = PAGE_RENDERERS[hash] ? hash : "dashboard";
    currentPage = page;
    document.body.dataset.page = page; // themed backgrounds hook (styles.css only)

    document.querySelectorAll(".nav-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.page === page);
    });

    document.getElementById("pageTitle").textContent = t(PAGE_TITLES[page]);

    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarOverlay").classList.remove("open");

    PAGE_RENDERERS[page]();
    updateHeaderWithUser();
}

/* ============================================
   LANGUAGE SWITCHING
   ============================================ */
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("farmSathiLang", lang);
    // Update profile language in Supabase
    if (currentUser) {
        supabaseClient.from("profiles").update({ language: lang }).eq("id", currentUser.id).then(() => {});
    }
    applyTranslations();
    router();
}

/* ============================================
   NOTIFICATIONS
   ============================================ */
async function showNotifications() {
    const panel = document.getElementById("notificationsPanel");
    panel.classList.toggle("open");
    if (panel.classList.contains("open")) {
        await loadNotifications();
    }
}

function closeNotifications() {
    document.getElementById("notificationsPanel").classList.remove("open");
}

async function loadNotifications() {
    const list = document.getElementById("notificationsList");
    try {
        const district = userProfile?.district || "";
        const village = userProfile?.village || "";
        const block = userProfile?.block || "";
        const state = userProfile?.state || "";
        
        const weather = await fetchAPI(`${API_BASE}/api/weather?district=${encodeURIComponent(district)}&village=${encodeURIComponent(village)}&block=${encodeURIComponent(block)}&state=${encodeURIComponent(state)}&days=2`);
        
        let notifications = [];
        
        // Heavy rain alert
        if (weather.rain_expected_next_2_days) {
            const maxPrecip = Math.max(...weather.daily.map(d => d.precipitation_mm || 0));
            if (maxPrecip >= 20) {
                notifications.push({
                    type: "danger",
                    icon: "⚠️",
                    title: "Heavy Rain Alert",
                    message: `Heavy rain expected (${maxPrecip}mm) in ${weather.location}. Take precautions to protect your crops.`
                });
            } else if (maxPrecip >= 10) {
                notifications.push({
                    type: "warning",
                    icon: "🌧️",
                    title: "Rain Alert",
                    message: `Moderate rain expected (${maxPrecip}mm) in ${weather.location}. Delay irrigation.`
                });
            } else {
                notifications.push({
                    type: "info",
                    icon: "🌦️",
                    title: "Light Rain Expected",
                    message: `Light rain expected in ${weather.location}. Good for sowing.`
                });
            }
        } else {
            notifications.push({
                type: "info",
                icon: "☀️",
                title: "No Rain Expected",
                message: `No significant rain expected in ${weather.location}. Good for field work.`
            });
        }

        // Crop stage reminders
        if (userCrops.length > 0) {
            userCrops.forEach(crop => {
                notifications.push({
                    type: "info",
                    icon: "🌾",
                    title: `${crop.crop_name} - ${crop.crop_stage} stage`,
                    message: `Your ${crop.crop_name} is in ${crop.crop_stage} stage. Check irrigation and fertilizer needs.`
                });
            });
        }

        if (notifications.length === 0) {
            list.innerHTML = '<p style="color:var(--text-muted);padding:20px;text-align:center;">No notifications</p>';
            return;
        }

        list.innerHTML = notifications.map(n => `
            <div class="notification-item notification-${n.type}">
                <div class="notification-icon">${n.icon}</div>
                <div>
                    <strong>${n.title}</strong>
                    <p>${n.message}</p>
                </div>
            </div>
        `).join("");
    } catch (e) {
        list.innerHTML = '<p style="color:var(--text-muted);padding:20px;text-align:center;">Could not load notifications</p>';
    }
}

/* ============================================
   LOAD USER DATA FROM SUPABASE
   ============================================ */
async function loadUserData() {
    try {
        const { data: { user } } = await supabaseClient.auth.getUser();
        if (!user) {
            window.location.href = "login.html";
            return false;
        }
        currentUser = user;

        // Get profile
        const { data: profile } = await supabaseClient
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single();
        userProfile = profile || {};

        // If no profile or no location set, redirect to onboarding
        if (!userProfile || !userProfile.district) {
            window.location.href = "onboarding.html";
            return false;
        }

        // Set language from profile
        if (userProfile.language) {
            currentLang = userProfile.language;
            localStorage.setItem("farmSathiLang", currentLang);
        }

        // Get farms
        const { data: farms } = await supabaseClient
            .from("farms")
            .select("*")
            .eq("user_id", user.id);
        userFarms = farms || [];

        // Get crops
        const { data: crops } = await supabaseClient
            .from("crops")
            .select("*")
            .eq("user_id", user.id)
            .eq("status", "active");
        userCrops = crops || [];

        applyTranslations();
        return true;
    } catch (e) {
        console.error("Failed to load user data:", e);
        return false;
    }
}

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener("DOMContentLoaded", async () => {
    injectIcons();

    // Check auth
    const authed = await loadUserData();
    if (!authed) return;

    // Router
    window.addEventListener("hashchange", router);
    router();

    // Mobile sidebar toggle
    const menuToggle = document.getElementById("menuToggle");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");

    menuToggle.addEventListener("click", () => {
        sidebar.classList.toggle("open");
        overlay.classList.toggle("open");
    });

    overlay.addEventListener("click", () => {
        sidebar.classList.remove("open");
        overlay.classList.remove("open");
    });

    // Language dropdown
    const langBtn = document.getElementById("langBtn");
    const langDropdown = document.getElementById("langDropdown");

    langBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle("open");
    });

    document.querySelectorAll(".lang-option").forEach((btn) => {
        btn.addEventListener("click", () => {
            changeLanguage(btn.dataset.lang);
            langDropdown.classList.remove("open");
        });
    });

    // User dropdown
    const userBtn = document.getElementById("userBtn");
    const userDropdown = document.getElementById("userDropdown");

    userBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        userDropdown.classList.toggle("open");
    });

    // Logout
    document.querySelector(".logout-btn").addEventListener("click", async () => {
        await supabaseClient.auth.signOut();
        window.location.href = "login.html";
    });

    // Close dropdowns on outside click
    document.addEventListener("click", (e) => {
        if (!e.target.closest(".language-selector")) {
            langDropdown.classList.remove("open");
        }
        if (!e.target.closest(".user-menu")) {
            userDropdown.classList.remove("open");
        }
        if (!e.target.closest(".notifications-panel") && !e.target.closest(".icon-btn")) {
            document.getElementById("notificationsPanel").classList.remove("open");
        }
    });

    // ============ AI ASSISTANT ============
    initAIAssistant();
});

/* ============================================
   AI ASSISTANT CHAT WIDGET
   ============================================ */
function initAIAssistant() {
    const fab = document.getElementById("aiAssistantFab");
    const widget = document.getElementById("aiChatWidget");
    const closeBtn = document.getElementById("aiChatClose");
    const sendBtn = document.getElementById("aiChatSend");
    const input = document.getElementById("aiChatInput");
    const messages = document.getElementById("aiChatMessages");

    // Toggle widget
    fab.addEventListener("click", () => {
        widget.classList.toggle("open");
        if (widget.classList.contains("open")) {
            input.focus();
        }
    });

    closeBtn.addEventListener("click", () => {
        widget.classList.remove("open");
    });

    // Voice input for AI chat
    const micBtn = document.getElementById("aiChatMic");
    let recognition = null;

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = currentLang === 'hi' ? 'hi-IN' : currentLang === 'mr' ? 'mr-IN' : 'en-IN';

        micBtn.addEventListener("click", () => {
            if (recognition) {
                recognition.lang = currentLang === 'hi' ? 'hi-IN' : currentLang === 'mr' ? 'mr-IN' : 'en-IN';
                recognition.start();
                micBtn.style.color = "var(--danger)";
                micBtn.style.transform = "scale(1.2)";
            }
        });

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            input.value = transcript;
            micBtn.style.color = "";
            micBtn.style.transform = "";
            sendMessage();
        };

        recognition.onerror = () => {
            micBtn.style.color = "";
            micBtn.style.transform = "";
        };

        recognition.onend = () => {
            micBtn.style.color = "";
            micBtn.style.transform = "";
        };
    } else {
        micBtn.style.display = "none";
    }

    // Send message on button click or Enter key
    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        // Add user message
        messages.innerHTML += `
            <div class="ai-message ai-user">
                <div class="ai-message-bubble">${escapeHtml(text)}</div>
            </div>
        `;

        // Clear input
        input.value = "";

        // Show typing indicator
        messages.innerHTML += `
            <div class="ai-message ai-bot" id="aiTyping">
                <div class="ai-message-bubble ai-typing">
                    <span class="ai-typing-dot"></span>
                    <span class="ai-typing-dot"></span>
                    <span class="ai-typing-dot"></span>
                </div>
            </div>
        `;
        messages.scrollTop = messages.scrollHeight;

        // Call API
        const formData = new FormData();
        formData.append("message", text);
        formData.append("language", currentLang);
        formData.append("user_id", currentUser?.id || "");

        fetch(`${API_BASE}/api/ai-assistant/chat`, {
            method: "POST",
            body: formData,
        })
        .then((res) => res.json())
        .then((data) => {
            // Remove typing indicator
            const typing = document.getElementById("aiTyping");
            if (typing) typing.remove();

            // Add bot response
            messages.innerHTML += `
                <div class="ai-message ai-bot">
                    <div class="ai-message-bubble">${escapeHtml(data.response || "Sorry, I couldn't process that.")}</div>
                </div>
            `;
            messages.scrollTop = messages.scrollHeight;
        })
        .catch((err) => {
            // Remove typing indicator
            const typing = document.getElementById("aiTyping");
            if (typing) typing.remove();

            // Add error message
            messages.innerHTML += `
                <div class="ai-message ai-bot">
                    <div class="ai-message-bubble">Sorry, I couldn't reach my AI brain right now. Please try again later.</div>
                </div>
            `;
            messages.scrollTop = messages.scrollHeight;
        });
    }

    sendBtn.addEventListener("click", sendMessage);
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            sendMessage();
        }
    });
}

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

/* ============================================
   VOICE COMMANDS (Web Speech API)
   ============================================ */
function startVoiceInput(elementId) {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        alert("Voice input not supported in this browser. Please use Chrome.");
        return;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = currentLang === 'hi' ? 'hi-IN' : currentLang === 'mr' ? 'mr-IN' : 'en-IN';

    recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const element = document.getElementById(elementId);
        if (element) {
            element.value = transcript;
            // Trigger change event for selects
            element.dispatchEvent(new Event('change'));
        }
    };

    recognition.onerror = (event) => {
        console.error("Voice input error:", event.error);
    };

    recognition.start();
}
