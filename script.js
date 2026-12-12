
// CraftCommands Website
// Navigation and Minecraft Command Generators

const $ = id => document.getElementById(id);

let currentShape = "circle";
let generatedCommands = [];

const pages = document.querySelectorAll("main > section");

// ==============================
// WEBSITE NAVIGATION
// ==============================

function showPage(pageId) {

    if (pageId === "home") {
        pageId = "categories";
    }

    pages.forEach(page => {
        page.hidden = true;
        page.classList.remove("active-page");
    });

    const page = $(pageId);

    if (page) {
        page.hidden = false;
        page.classList.add("active-page");
    }

    $("home").hidden = pageId !== "categories";

    window.scrollTo(0, 0);
}

document.querySelectorAll('a[href^="#"]')
.forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        const pageId = link
            .getAttribute("href")
            .substring(1);

        showPage(pageId);
    });
});

// Add Home buttons to categories

pages.forEach(page => {

    if (
        page.id !== "categories" &&
        page.id !== "buildingGenerator"
    ) {

        const button = document.createElement("button");

        button.textContent = "← Back to Home";
        button.className = "back-button";

        button.addEventListener("click", () => {
            showPage("categories");
        });

        page.prepend(button);
    }
});

// ==============================
// =================================
// CRAFTCOMMANDS FOUR THEME SYSTEM
// =================================

const availableThemes = [
    "overworld",
    "nether",
    "diamond",
    "inventory"
];

const themeSelector =
    document.getElementById("themeButton");

function applyCraftTheme(theme) {

    if (!availableThemes.includes(theme)) {
        theme = "overworld";
    }

    document.body.classList.remove("light-mode");
    document.body.dataset.theme = theme;
    updateMobsCategoryTheme();
    updateWeaponsCategoryTheme();
    updatePlayersCategoryTheme();

    themeSelector.value = theme;

    try {
        localStorage.setItem("craftTheme", theme);
    } catch (error) {
        // Theme still works without storage.
    }
}

let savedCraftTheme = "overworld";

try {
    savedCraftTheme =
        localStorage.getItem("craftTheme")
        || "overworld";
} catch (error) {
    savedCraftTheme = "overworld";
}

applyCraftTheme(savedCraftTheme);

themeSelector.addEventListener("change", () => {
    applyCraftTheme(themeSelector.value);
});
// BUILDING SHAPE SETTINGS
// ==============================

const shapeSettings = {

    circle: {
        title: "⭕ Build a Circle",
fields: ["radius", "height", "width"]
    },

    square: {
        title: "🔲 Build a Square",
        fields: ["length"]
    },

    sphere: {
        title: "🌐 Build a Sphere",
        fields: ["radius"]
    },

    cube: {
        title: "🧊 Build a Cube",
        fields: ["length"]
    },

    pyramid: {
        title: "🔺 Build a Pyramid",
        fields: ["length", "height"]
    },

    cylinder: {
        title: "🛢️ Build a Cylinder",
        fields: ["radius", "height"]
    },

    rectangle: {
        title: "▭ Build a Rectangle",
        fields: ["length", "width"]
    },

    wall: {
        title: "🧱 Build a Wall",
        fields: ["length", "height"]
    },

    house: {
        title: "🏠 Build a House",
        fields: ["length", "width", "height"]
    },

    tower: {
        title: "🏰 Build a Tower",
        fields: ["radius", "height"]
    },

    bridge: {
        title: "🌉 Build a Bridge",
        fields: ["length", "width"]
    },

    torus: {
        title: "🍩 Build a Torus",
        fields: ["radius", "minorRadius"]
    },

    spiral: {
        title: "🌀 Build a Spiral",
        fields: ["radius", "height"]
    },

    floor: {
        title: "🟫 Build a Floor",
        fields: ["length", "width"]
    },

    clear: {
        title: "💨 Clear an Area",
        fields: ["length", "width", "height"]
    }
};

// ==============================
// OPEN BUILDING GENERATOR
// ==============================

document.querySelectorAll(".shape-card")
.forEach(button => {

    button.addEventListener("click", () => {

        currentShape = button.dataset.shape;

        const settings = shapeSettings[currentShape];

        $("generatorTitle").textContent = settings.title;

        [
            "radius",
            "length",
            "width",
            "height",
            "minorRadius"
        ].forEach(field => {

            $(field + "Field").hidden =
                !settings.fields.includes(field);
        });

        $("block").disabled = currentShape === "clear";

        $("shapeType").disabled = [
            "clear", "house", "tower",
            "wall", "floor", "bridge", "spiral"
        ].includes(currentShape);

        generatedCommands = [];

        $("generatedCommand").value = "";
        $("blockCount").textContent = "0";
        $("generatedCount").textContent = "0";
        $("generatorWarning").textContent = "";

        showPage("buildingGenerator");

        drawPreview();
    });
});

$("backButton").addEventListener("click", () => {

    showPage("building");
});

// ==============================
// COORDINATE SYSTEM
// ==============================

function coordinate(base, offset) {

    base = base.trim();

    if (base.startsWith("~")) {

        const number =
            Number(base.substring(1) || 0) + offset;

        return number === 0 ? "~" : "~" + number;
    }

    return String(Number(base) + offset);
}

// ==============================
// GENERATE COMMANDS
// ==============================

function generateCommands() {

    const radius = Number($("radius").value);
    const length = Number($("length").value);
    const width = Number($("width").value);
    const height = Number($("height").value);
    const minor = Number($("minorRadius").value);
    // Circle dimension limits

if (currentShape === "circle") {

    if (!Number.isInteger(radius) ||
        radius < 1 || radius > 3000) {
        alert("Radius must be between 1 and 3000 blocks.");
        return;
    }

    if (!Number.isInteger(height) ||
        height < 1 || height > 300) {
        alert("Height must be between 1 and 300 blocks.");
        return;
    }

    if (!Number.isInteger(width) ||
        width < 1 || width > 200) {
        alert("Wall thickness must be between 1 and 200 blocks.");
        return;
    }
}

    const dimensions = {
        radius, length, width, height,
        minorRadius: minor
    };

    const block = currentShape === "clear"
        ? "air"
        : $("block").value.trim();

    const hollow =
        $("shapeType").value === "hollow";

    const X = $("positionX").value.trim();
    const Y = $("positionY").value.trim();
    const Z = $("positionZ").value.trim();

    generatedCommands = [];

    $("generatedCommand").value = "";
    $("generatedCount").textContent = "0";
    $("blockCount").textContent = "0";
    $("generatorWarning").textContent = "";

    let blockCount = 0;

    // Validate dimensions

    for (const field of shapeSettings[currentShape].fields) {

        const value = dimensions[field];

        if (
            !Number.isInteger(value) ||
            value < 1 ||
            value > 3000
        ) {
            $("generatorWarning").textContent =
                "Enter whole-number dimensions from 1 to 3000.";

            return;
        }
    }

    // Validate block identifier

    if (!/^(?:[a-z0-9_]+:)?[a-z0-9_]+$/.test(block)) {

        $("generatorWarning").textContent =
            "Enter a valid Minecraft block identifier.";

        return;
    }

    // Validate coordinates

    if (![X, Y, Z].every(value =>
        /^(?:~-?\d*|-?\d+)$/.test(value) &&
        value !== "~-"
    )) {

        $("generatorWarning").textContent =
            "Use integer coordinates or relative coordinates such as ~ or ~-1.";

        return;
    }

    // Prevent extremely large browser workloads

    if (
        (currentShape === "sphere" && radius > 150) ||
        (currentShape === "torus" && radius + minor > 150)
    ) {

        $("generatorWarning").textContent =
            "This 3D generator currently supports a maximum outer radius of 150 blocks. Circles support up to 3000.";

        return;
    }

    const MAX_COMMANDS = 100000;

    // Split large fill operations into smaller regions

    function fill(x1, y1, z1, x2, y2, z2, material = block) {

        if (x1 > x2 || y1 > y2 || z1 > z2) {
            return;
        }

        const dx = x2 - x1 + 1;
        const dy = y2 - y1 + 1;
        const dz = z2 - z1 + 1;

        const volume = dx * dy * dz;

        if (volume > 32768) {

            const sizes = [dx, dy, dz];

            const axis = sizes.indexOf(Math.max(...sizes));

            const low = [x1, y1, z1];
            const high = [x2, y2, z2];

            const middle = Math.floor(
                (low[axis] + high[axis]) / 2
            );

            const firstHigh = [...high];
            firstHigh[axis] = middle;

            const secondLow = [...low];
            secondLow[axis] = middle + 1;

            fill(...low, ...firstHigh, material);
            fill(...secondLow, ...high, material);

            return;
        }

        if (generatedCommands.length >= MAX_COMMANDS) {
            throw new Error(
                "This structure requires too many commands. Try smaller dimensions."
            );
        }

        const start = [
            coordinate(X, x1),
            coordinate(Y, y1),
            coordinate(Z, z1)
        ].join(" ");

        const end = [
            coordinate(X, x2),
            coordinate(Y, y2),
            coordinate(Z, z2)
        ].join(" ");

        if (volume === 1) {

            generatedCommands.push(
                `/setblock ${start} ${material}`
            );

        } else {

            generatedCommands.push(
                `/fill ${start} ${end} ${material}`
            );
        }

        blockCount += volume;
    }

    // Generate a disk or circular ring

    function circle(r, y1, y2, ring, thickness = 1) {

        for (let z = -r; z <= r; z++) {

            const outer = Math.floor(
                Math.sqrt(r * r - z * z)
            );

            const innerRadius = r - thickness;

            if (!ring || innerRadius <= 0 || Math.abs(z) > innerRadius) {

                fill(-outer, y1, z, outer, y2, z);

            } else {

                const inner = Math.floor(
                    Math.sqrt(
                        innerRadius * innerRadius - z * z
                    )
                );

                fill(-outer, y1, z, -inner - 1, y2, z);

                fill(inner + 1, y1, z, outer, y2, z);
            }
        }
    }

    // Generate rectangular outlines

    function rectangle(l, w, y, outline) {

        if (!outline || l <= 2 || w <= 2) {

            fill(0, y, 0, l - 1, y, w - 1);

        } else {

            fill(0, y, 0, l - 1, y, 0);

            fill(0, y, w - 1, l - 1, y, w - 1);

            fill(0, y, 1, 0, y, w - 2);

            fill(l - 1, y, 1, l - 1, y, w - 2);
        }
    }

    // Generate a hollow or solid box

    function box(l, w, h, outline) {

        if (!outline || Math.min(l, w, h) <= 2) {

            fill(0, 0, 0, l - 1, h - 1, w - 1);

        } else {

            fill(0, 0, 0, l - 1, 0, w - 1);

            fill(0, h - 1, 0, l - 1, h - 1, w - 1);

            fill(0, 1, 0, 0, h - 2, w - 1);

            fill(l - 1, 1, 0, l - 1, h - 2, w - 1);

            fill(1, 1, 0, l - 2, h - 2, 0);

            fill(1, 1, w - 1, l - 2, h - 2, w - 1);
        }
    }

    try {

        switch (currentShape) {

            case "circle":

                circle(radius, 0, height - 1, hollow, width);
                break;

            case "square":

                rectangle(length, length, 0, hollow);
                break;

            case "rectangle":

                rectangle(length, width, 0, hollow);
                break;

            case "floor":
            case "bridge":

                rectangle(length, width, 0, false);
                break;

            case "cube":

                box(length, length, length, hollow);
                break;

            case "wall":

                fill(0, 0, 0, length - 1, height - 1, 0);
                break;

            case "cylinder":

                circle(radius, 0, height - 1, hollow);
                break;

            case "tower":

                circle(radius, 0, height - 1, true);
                break;

            case "pyramid":

                for (let y = 0; y < height; y++) {

                    const inset = height === 1 ? 0 :
                        Math.floor(
                            y * Math.floor((length - 1) / 2)
                            / (height - 1)
                        );

                    const end = length - 1 - inset;

                    if (!hollow || end - inset < 2 || y === 0) {

                        fill(inset, y, inset, end, y, end);

                    } else {

                        fill(inset, y, inset, end, y, inset);

                        fill(inset, y, end, end, y, end);

                        fill(inset, y, inset + 1,
                            inset, y, end - 1);

                        fill(end, y, inset + 1,
                            end, y, end - 1);
                    }
                }

                break;

            case "sphere":

                for (let y = -radius; y <= radius; y++) {

                    const outerSquared =
                        radius * radius - y * y;

                    const layerRadius =
                        Math.floor(Math.sqrt(outerSquared));

                    for (
                        let z = -layerRadius;
                        z <= layerRadius;
                        z++
                    ) {

                        const outer = Math.floor(
                            Math.sqrt(outerSquared - z * z)
                        );

                        const innerSquared =
                            (radius - 1) ** 2 - y * y - z * z;

                        if (!hollow || innerSquared < 0) {

                            fill(-outer, y, z, outer, y, z);

                        } else {

                            const inner = Math.floor(
                                Math.sqrt(innerSquared)
                            );

                            fill(-outer, y, z, -inner - 1, y, z);

                            fill(inner + 1, y, z, outer, y, z);
                        }
                    }
                }

                break;

            case "house":

                if (length < 3 || width < 3 || height < 4) {

                    throw new Error(
                        "A house needs length and width of at least 3 and height of at least 4."
                    );
                }

                box(length, width, height, true);

                const door = Math.floor(length / 2);

                fill(door, 1, 0, door, 2, 0, "air");

                break;

            case "torus":

                if (minor >= radius) {

                    throw new Error(
                        "Minor radius must be smaller than the main radius."
                    );
                }

                for (let y = -minor; y <= minor; y++) {

                    for (
                        let z = -radius - minor;
                        z <= radius + minor;
                        z++
                    ) {

                        let start = null;

                        for (
                            let x = -radius - minor;
                            x <= radius + minor + 1;
                            x++
                        ) {

                            const d = Math.hypot(
                                Math.hypot(x, z) - radius,
                                y
                            );

                            const inside =
                                d <= minor &&
                                (!hollow || d > minor - 1);

                            if (inside && start === null) {
                                start = x;
                            }

                            if (!inside && start !== null) {

                                fill(start, y, z, x - 1, y, z);

                                start = null;
                            }
                        }
                    }
                }

                break;

            case "spiral":

                const visited = new Set();

                for (let y = 0; y < height; y++) {

                    const steps = Math.min(
                        20000,
                        Math.max(16, Math.ceil(2 * Math.PI * radius))
                    );

                    // One full turn every 10 blocks

                    const angle = 2 * Math.PI * y / 10;

                    const x = Math.round(
                        radius * Math.cos(angle)
                    );

                    const z = Math.round(
                        radius * Math.sin(angle)
                    );

                    const key = `${x},${y},${z}`;

                    if (!visited.has(key)) {

                        fill(x, y, z, x, y, z);

                        visited.add(key);
                    }
                }

                break;

            case "clear":

                box(length, width, height, false);
                break;
        }

    } catch (error) {

        generatedCommands = [];

        $("generatorWarning").textContent = error.message;

        return;
    }

    
// Optimize generated commands

function optimizeCommands(commands) {

    const limit = 32768;
    const output = [];

    const relative = [X, Y, Z].map(
        value => value.startsWith("~")
    );

    function parse(value) {
        return Number(value.replace("~", "") || 0);
    }

    function format(value, axis) {
        if (relative[axis]) {
            return value === 0 ? "~" : "~" + value;
        }

        return String(value);
    }

    function volume(region) {
        return region.max.reduce(
            (v, n, i) => v * (n - region.min[i] + 1),
            1
        );
    }

    function merge(regions, axis) {

        const groups = new Map();

        for (const region of regions) {

            const key = JSON.stringify(
                [0, 1, 2]
                .filter(i => i !== axis)
                .map(i => [region.min[i], region.max[i]])
            );

            if (!groups.has(key)) {
                groups.set(key, []);
            }

            groups.get(key).push(region);
        }

        const merged = [];

        for (const group of groups.values()) {

            group.sort(
                (a, b) => a.min[axis] - b.min[axis]
            );

            let current = group[0];

            for (let i = 1; i < group.length; i++) {

                const next = group[i];

                const candidate = {
                    min: [...current.min],
                    max: [...current.max],
                    block: current.block
                };

                candidate.max[axis] = next.max[axis];

                if (
                    current.max[axis] + 1 === next.min[axis] &&
                    volume(candidate) <= limit
                ) {
                    current = candidate;
                } else {
                    merged.push(current);
                    current = next;
                }
            }

            merged.push(current);
        }

        return merged;
    }

    function process(regions) {

        for (let pass = 0; pass < 2; pass++) {

            for (let axis = 0; axis < 3; axis++) {
                regions = merge(regions, axis);
            }
        }

        for (const region of regions) {

            const start = region.min
                .map(format).join(" ");

            const end = region.max
                .map(format).join(" ");

            if (volume(region) === 1) {

                output.push(
                    `/setblock ${start} ${region.block}`
                );

            } else {

                output.push(
                    `/fill ${start} ${end} ${region.block}`
                );
            }
        }
    }

    let regions = [];

    for (const command of commands) {

        const p = command.trim().split(/\s+/);

        const single = p[0] === "/setblock";

        const start = p.slice(1, 4).map(parse);

        const end = single
            ? [...start]
            : p.slice(4, 7).map(parse);

        const material = single ? p[4] : p[7];

        if (
            regions.length &&
            regions[0].block !== material
        ) {
            process(regions);
            regions = [];
        }

        regions.push({
            min: start,
            max: end,
            block: material
        });
    }

    if (regions.length) {
        process(regions);
    }

    return output;
}

const originalCount = generatedCommands.length;

const optimized = optimizeCommands(generatedCommands);

if (
    optimized.length <= generatedCommands.length &&
    optimized.join("\n").length <= generatedCommands.join("\n").length
) {
    generatedCommands = optimized;
}
const optimizedCount = generatedCommands.length;

console.log(
    "Commands reduced from " +
    originalCount + " to " + optimizedCount
);


    // Display generated commands

    $("generatedCommand").value =
        generatedCommands.join("\n");

    $("blockCount").textContent =
        blockCount.toLocaleString();

    $("generatedCount").textContent =
        generatedCommands.length.toLocaleString();

    $("generatorWarning").textContent =
        "Run commands from the same origin with cheats enabled. Large structures require loaded chunks and may cause lag.";

    if (generatedCommands.length > 1000) {

        $("generatorWarning").textContent +=
            " Downloading the command list is recommended.";
    }

    if (currentShape === "house") {

        $("generatorWarning").textContent +=
            " The count includes blocks modified when opening the doorway.";
    }

    drawPreview();
}

$("generateButton").addEventListener(
    "click",
    generateCommands
);

// ==============================
// BUILDING PREVIEW
// ==============================

function drawPreview() {

    updateBlockCount();
    
    drawSolidPreview();
    
    const canvas = $("shapePreview");
    const ctx = canvas.getContext("2d");

    const radius = Number($("radius").value);

    const hollow =
        $("shapeType").value === "hollow";

    const block = $("block").value.trim()
        .replace("minecraft:", "");

    const colors = {

        diamond_block: "#50dfd8",
        gold_block: "#f4d03f",
        emerald_block: "#25c76c",
        stone: "#999999",
        glass: "#afdce8",
        oak_planks: "#b78b50",
        obsidian: "#594574",
        red_concrete: "#b52a2a",
        blue_concrete: "#344bc4",
        white_concrete: "#eeeeee",
        light_gray_concrete: "#aaaaaa",
        black_concrete: "#222222",
        grass_block: "#70b641"
    };

    const color = colors[block] || "#70b641";

    ctx.fillStyle = "#111a11";

    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    ctx.beginPath();

    if ([
        "circle", "sphere",
        "cylinder", "tower"
    ].includes(currentShape)) {

        ctx.arc(cx, cy, 130, 0, Math.PI * 2);

        if (hollow || currentShape === "tower") {
            ctx.stroke();
        } else {
            ctx.fill();
        }

    } else if (currentShape === "torus") {

        ctx.lineWidth = 35;

        ctx.arc(cx, cy, 115, 0, Math.PI * 2);

        ctx.stroke();

    } else if (currentShape === "spiral") {

        for (let a = 0; a <= 6 * Math.PI; a += 0.04) {

            const r = 7 * a;

            const x = cx + r * Math.cos(a);
            const y = cy + r * Math.sin(a);

            if (a === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }

        ctx.stroke();

    } else if (currentShape === "pyramid") {

        ctx.moveTo(cx, 60);
        ctx.lineTo(cx - 150, 320);
        ctx.lineTo(cx + 150, 320);
        ctx.closePath();

        hollow ? ctx.stroke() : ctx.fill();

    } else {

        const l = Math.max(1, Number($("length").value));
        const w = ["square", "cube"].includes(currentShape)
            ? l
            : currentShape === "wall"
            ? Number($("height").value)
            : Math.max(1, Number($("width").value));

        const scale = 260 / Math.max(l, w);

        const drawW = l * scale;
        const drawH = w * scale;

        const x = cx - drawW / 2;
        const y = cy - drawH / 2;

        if (hollow || currentShape === "house") {

            ctx.strokeRect(x, y, drawW, drawH);

        } else {

            ctx.fillRect(x, y, drawW, drawH);
        }
    }

    ctx.fillStyle = "#ffffff";
    ctx.font = "16px monospace";
    ctx.textAlign = "center";

    ctx.fillText(
        "Scaled shape preview",
        cx,
        25
    );

    if (shapeSettings[currentShape].fields.includes("radius")) {

        ctx.fillText(
            "Radius: " + radius + " blocks",
            cx,
            canvas.height - 15
        );
    }
}

// Update preview when values change

[
    "radius",
    "length",
    "width",
    "height",
    "minorRadius",
    "block",
    "shapeType"
].forEach(id => {

    $(id).addEventListener("input", () => {

        generatedCommands = [];

        $("generatedCommand").value = "";
        $("blockCount").textContent = "0";
        $("generatedCount").textContent = "0";

        drawPreview();
    });
});

// ==============================
// COPY AND DOWNLOAD COMMANDS
// ==============================

async function copyText(text) {

    if (!text) {
        alert("Generate commands first!");
        return;
    }

    try {

        await navigator.clipboard.writeText(text);

        alert("Commands copied!");

    } catch {

        alert("Unable to copy automatically. Select and copy the text manually.");
    }
}

$("copyGenerated").addEventListener("click", () => {

    copyText(generatedCommands.join("\n"));
});

$("downloadCommands").addEventListener("click", () => {

    if (generatedCommands.length === 0) {

        alert("Generate commands first!");

        return;
    }

    const content = generatedCommands
        .map(command => command.replace(/^\//, ""))
        .join("\n");

    const file = new Blob(
        [content],
        { type: "text/plain" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;

    link.download =
        currentShape + ".mcfunction";

    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
});

// Invalidate commands when position or edition changes

[
    "positionX",
    "positionY",
    "positionZ",
    "edition"
].forEach(id => {

    $(id).addEventListener("input", () => {

        generatedCommands = [];

        $("generatedCommand").value = "";
        $("generatedCount").textContent = "0";
        $("blockCount").textContent = "0";
    });
});

// ==============================
// COPY BUTTONS FOR OTHER COMMANDS
// ==============================

document.querySelectorAll(".command-card")
.forEach(card => {

    const command = card.querySelector("code");

    if (command) {

        const button = document.createElement("button");

        button.textContent = "📋 Copy Command";

        button.addEventListener("click", () => {

            copyText(command.textContent.trim());
        });

        card.appendChild(button);
    }
});

// ==============================
// COMMAND DATABASE
// ==============================

let commandDatabase = [];

async function loadCommands() {

    try {

        const response = await fetch("commands.json");

        if (!response.ok) {
            throw new Error("Database not found");
        }

        commandDatabase = await response.json();

        displayCommands();

    } catch {

        $("commandCount").textContent =
            "Command database will be added in Step 5.";
    }
}

function displayCommands() {

    const search = $("searchInput")
        .value.toLowerCase();

    const edition = $("editionFilter").value;

    const filtered = commandDatabase.filter(command => {

        const matchesSearch = (
            command.name + " " +
            command.description + " " +
            command.example
        ).toLowerCase().includes(search);

        const matchesEdition =
            edition === "all" ||
            command.edition === "both" ||
            command.edition === edition;

        return matchesSearch && matchesEdition;
    });

    $("commandCount").textContent =
        filtered.length + " commands found";

    $("commandList").replaceChildren();

    filtered.forEach(command => {

        const card = document.createElement("div");
        card.className = "command-card";

        const title = document.createElement("h3");
        title.textContent = command.name;

        const description = document.createElement("p");
        description.textContent = command.description;

        const code = document.createElement("code");
        code.textContent = command.example;

        const button = document.createElement("button");
        button.textContent = "📋 Copy Command";

        button.addEventListener("click", () => {

            copyText(command.example);
        });

        card.append(title, description, code, button);

        $("commandList").appendChild(card);
    });
}

$("searchInput").addEventListener(
    "input",
    displayCommands
);

$("editionFilter").addEventListener(
    "change",
    displayCommands
);

// ==============================
// START WEBSITE
// ==============================

showPage("categories");

loadCommands();

// UPDATED CATEGORY COMMAND SYSTEM

const categoryIcons = {
    weapons: "⚔️",
    mobs: "🧟",
    players: "👤",
    world: "🌍",
    special: "⚡",
    commandblocks: "🟫"
};

function displayCategoryCommands() {

    Object.keys(categoryIcons).forEach(category => {

        const container = document.getElementById(
            category + "List"
        );

        if (!container) return;

        container.replaceChildren();

        const commands = commandDatabase.filter(
            command => command.category === category
        );

        if (commands.length === 0) {
            container.textContent =
                "No commands available yet.";
            return;
        }

        commands.forEach(command => {

            const card = document.createElement("button");
            card.className = "shape-card";

            const icon = document.createElement("span");
            icon.textContent =
                command.icon || categoryIcons[category];

            const title = document.createElement("h3");
            title.textContent =
                command.title || command.name;

            card.append(icon, title);

            card.addEventListener("click", () => {
                openCommandDetails(command, category);
            });

            container.appendChild(card);
        });
    });
}

// INDIVIDUAL COMMAND PAGES

function openCommandDetails(command, category) {

    const container = document.getElementById(
        category + "List"
    );

    container.replaceChildren();

    const panel = document.createElement("div");
    panel.className = "command-card";

    const back = document.createElement("button");
    back.textContent = "← Back to Commands";

    back.addEventListener("click", () => {
        displayCategoryCommands();
    });

    const title = document.createElement("h2");
    title.textContent = command.title || command.name;

    const description = document.createElement("p");
    description.textContent = command.description;

    const edition = document.createElement("p");

    edition.textContent =
        command.edition === "both"
        ? "Java and Bedrock Edition"
        : command.edition + " Edition";

    const code = document.createElement("code");
    code.textContent = command.example;

    const copyButton = document.createElement("button");
    copyButton.textContent = "📋 Copy Command";

    copyButton.addEventListener("click", () => {
        copyText(command.example);
    });

    panel.append(
        back,
        title,
        description,
        edition,
        code,
        copyButton
    );

    container.appendChild(panel);
}

// CLEAR OLD GENERATED COMMANDS

function clearOldCommands() {

    generatedCommands = [];

    $("generatedCommand").value = "";
    $("blockCount").textContent = "0";
    $("generatedCount").textContent = "0";
    $("generatorWarning").textContent = "";
}

$("generateButton").addEventListener(
    "click",
    clearOldCommands,
    true
);

document.querySelectorAll(".shape-card")
.forEach(button => {
    button.addEventListener(
        "click",
        clearOldCommands,
        true
    );
});

document.querySelectorAll('a[href^="#"]')
.forEach(link => {
    link.addEventListener(
        "click",
        clearOldCommands
    );
});

$("backButton").addEventListener(
    "click",
    clearOldCommands
);

// LOAD UPDATED COMMAND DATABASE

async function loadUpdatedDatabase() {

    try {

        const response = await fetch(
            "commands.json",
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("Database unavailable");
        }

        commandDatabase = await response.json();

        displayCommands();
        displayCategoryCommands();

    } catch (error) {

        $("commandCount").textContent =
            "Unable to load commands.";

        console.error(error);
    }
}

loadUpdatedDatabase();
// =================================
// 3D SOLID PREVIEW
// =================================

function drawSolidPreview() {

    const canvas = $("solidPreview");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const radius = Math.max(1, Number($("radius").value) || 1);
    const length = Math.max(1, Number($("length").value) || 1);
    const width = Math.max(1, Number($("width").value) || 1);
    const height = Math.max(1, Number($("height").value) || 1);
    const minor = Math.max(1, Number($("minorRadius").value) || 1);

    const hollow = $("shapeType").value === "hollow";

    const colors = getComputedStyle(document.body);

    const background =
        colors.getPropertyValue("--code").trim() || "#121b10";

    const accent =
        colors.getPropertyValue("--green").trim() || "#d9b47c";

    const textColor =
        colors.getPropertyValue("--text").trim() || "#ffffff";

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.textAlign = "center";
    ctx.font = "bold 20px monospace";
    ctx.fillStyle = textColor;
    ctx.fillText("3D Solid Preview", 300, 30);

    ctx.lineWidth = 2;
    ctx.strokeStyle = accent;

    function polygon(points, color) {

        ctx.beginPath();

        points.forEach((p, i) => {
            if (i === 0) {
                ctx.moveTo(p[0], p[1]);
            } else {
                ctx.lineTo(p[0], p[1]);
            }
        });

        ctx.closePath();

        ctx.fillStyle = color;
        ctx.fill();
        ctx.stroke();
    }

    function ellipse(x, y, rx, ry, color) {

        ctx.beginPath();

        ctx.ellipse(
            x, y, rx, ry,
            0, 0, Math.PI * 2
        );

        ctx.fillStyle = color;
        ctx.fill();
        ctx.stroke();
    }

    function cylinder(r, h, thickness, ring) {

        const cx = 280;
        const rx = 180;
        const ry = 60;

        const depth = Math.max(
            5,
            Math.min(180, 180 * h / Math.max(1, 2 * r))
        );

        const bottom = 260;
        const top = bottom - depth;

        const inner = ring
            ? Math.max(0, 1 - thickness / r)
            : 0;

        ctx.beginPath();

        ctx.moveTo(cx - rx, top);
        ctx.lineTo(cx - rx, bottom);

        ctx.ellipse(
            cx, bottom, rx, ry,
            0, Math.PI, 0, true
        );

        ctx.lineTo(cx + rx, top);
        ctx.closePath();

        ctx.fillStyle = "#806039";
        ctx.fill();
        ctx.stroke();

        ellipse(cx, top, rx, ry, "#cba269");

        if (inner > 0) {
            ellipse(
                cx, top,
                rx * inner,
                ry * inner,
                background
            );
        }

        ctx.fillStyle = textColor;
        ctx.font = "15px monospace";
        ctx.fillText("Radius: " + r, 280, 350);
    }

    function cuboid(l, w, h, outline = false) {

        const scale = 300 / Math.max(l, w, h);

        const a = Math.max(8, l * scale * 0.75);
        const b = Math.max(5, w * scale * 0.35);
        const c = Math.max(5, h * scale * 0.55);

        const x = 300 - (a + b) / 2;
        const y = 265;

        polygon([
            [x, y - c],
            [x + b, y - c - b / 2],
            [x + a + b, y - c - b / 2],
            [x + a, y - c]
        ], "#cba269");

        polygon([
            [x, y - c],
            [x + a, y - c],
            [x + a, y],
            [x, y]
        ], "#a47c46");

        polygon([
            [x + a, y - c],
            [x + a + b, y - c - b / 2],
            [x + a + b, y - b / 2],
            [x + a, y]
        ], "#806039");

        if (outline && l > 2 && w > 2) {

            const t = Math.min(a, b) * 0.12;

            polygon([
                [x + t + b * 0.12, y - c - b * 0.06],
                [x + b * 0.88 + t, y - c - b * 0.44],
                [x + a + b * 0.88 - t, y - c - b * 0.44],
                [x + a - t + b * 0.12, y - c - b * 0.06]
            ], background);
        }
    }

    switch (currentShape) {

        case "circle":
            cylinder(radius, height, width, hollow);
            break;

        case "square":
            cuboid(length, length, 1, hollow);
            break;

        case "sphere": {

            const gradient =
                ctx.createRadialGradient(
                    250, 120, 10,
                    300, 185, 125
                );

            gradient.addColorStop(0, "#f0d5a0");
            gradient.addColorStop(1, "#806039");

            ellipse(300, 185, 125, 125, gradient);

            ctx.beginPath();
            ctx.ellipse(
                300, 185, 125, 40,
                0, 0, Math.PI * 2
            );
            ctx.stroke();

            break;
        }

        case "cube":
            cuboid(length, length, length);
            break;

        case "pyramid":

            polygon([
                [120, 260],
                [300, 300],
                [480, 240],
                [300, 200]
            ], "#806039");

            polygon([
                [120, 260],
                [300, 65],
                [300, 300]
            ], "#cba269");

            polygon([
                [300, 65],
                [480, 240],
                [300, 300]
            ], "#a47c46");

            break;

        case "cylinder":
            cylinder(radius, height, 1, hollow);
            break;

        case "rectangle":
            cuboid(length, width, 1, hollow);
            break;

        case "wall":
            cuboid(length, 1, height);
            break;

        case "house":

            cuboid(length, width, height);

            polygon([
                [170, 180],
                [300, 65],
                [430, 180]
            ], "#cba269");

            ctx.fillStyle = background;
            ctx.fillRect(270, 210, 45, 55);

            break;

        case "tower":
            cylinder(radius, height, 1, true);
            break;

        case "bridge":

            cuboid(length, width, 1);

            ctx.fillStyle = "#806039";

            ctx.fillRect(180, 265, 20, 55);
            ctx.fillRect(380, 265, 20, 55);

            break;

        case "torus": {

            const inner = Math.max(
                0,
                (radius - minor) / (radius + minor)
            );

            ellipse(300, 205, 180, 90, "#806039");
            ellipse(300, 175, 180, 75, "#cba269");

            if (inner > 0) {
                ellipse(
                    300, 175,
                    180 * inner,
                    75 * inner,
                    background
                );
            }

            break;
        }

        case "spiral":

            ctx.beginPath();

            for (let i = 0; i <= 360; i++) {

                const t = i / 360;
                const angle = t * Math.PI * 8;

                const x =
                    300 + 130 * Math.cos(angle);

                const y =
                    290 - t * 200
                    + 35 * Math.sin(angle);

                if (i === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }

            ctx.lineWidth = 10;
            ctx.stroke();

            break;

        case "floor":
            cuboid(length, width, 1);
            break;

        case "clear":

            ctx.setLineDash([8, 5]);

            cuboid(length, width, height);

            ctx.setLineDash([]);

            break;
    }

    // Display selected dimensions

    const dimensions = {
        radius: radius,
        length: length,
        width: width,
        height: height,
        minorRadius: minor
    };

    const labels = {
        radius: "Radius",
        length: "Length",
        width: currentShape === "circle"
            ? "Wall thickness" : "Width",
        height: "Height",
        minorRadius: "Tube radius"
    };

    const fields = shapeSettings[currentShape].fields;

    ctx.font = "bold 14px monospace";
    ctx.fillStyle = textColor;

    const spacing = 600 / fields.length;

    fields.forEach((field, i) => {

        const x = spacing * (i + 0.5);

        ctx.fillText(labels[field], x, 365);

        ctx.fillText(
            dimensions[field] + " blocks",
            x,
            385
        );
    });
}
// LIVE BLOCK COUNT

function updateBlockCount() {

    const radius = Number($("radius").value);
    const length = Number($("length").value);
    const width = Number($("width").value);
    const height = Number($("height").value);
    const minor = Number($("minorRadius").value);

    const hollow = $("shapeType").value === "hollow";

    const dimensions = {
        radius,
        length,
        width,
        height,
        minorRadius: minor
    };

    const fields = shapeSettings[currentShape].fields;

    if (fields.some(field =>
        !Number.isInteger(dimensions[field]) ||
        dimensions[field] < 1 ||
        dimensions[field] > 3000
    )) {
        $("blockCount").textContent = "0";
        return;
    }

    let total = 0;

    function disk(r) {

        if (r < 0) return 0;

        let count = 0;

        for (let x = -r; x <= r; x++) {

            count += 2 * Math.floor(
                Math.sqrt(r * r - x * x)
            ) + 1;
        }

        return count;
    }

    function ring(r, thickness) {

        return disk(r) -
            (thickness >= r
                ? 0
                : disk(r - thickness));
    }

    function rectangle(l, w, outline) {

        return outline
            ? l * w -
              Math.max(0, l - 2) *
              Math.max(0, w - 2)
            : l * w;
    }

    function box(l, w, h, outline) {

        return outline
            ? l * w * h -
              Math.max(0, l - 2) *
              Math.max(0, w - 2) *
              Math.max(0, h - 2)
            : l * w * h;
    }

    function sphere(r) {

        if (r < 0) return 0;

        let count = 0;

        for (let y = -r; y <= r; y++) {

            const remaining = r * r - y * y;
            const limit = Math.floor(
                Math.sqrt(remaining)
            );

            for (let z = -limit; z <= limit; z++) {

                count += 2 * Math.floor(
                    Math.sqrt(remaining - z * z)
                ) + 1;
            }
        }

        return count;
    }

    switch (currentShape) {

        case "circle":

            total = hollow
                ? ring(radius, width) * height
                : disk(radius) * height;
            break;

        case "square":

            total = rectangle(length, length, hollow);
            break;

        case "rectangle":

            total = rectangle(length, width, hollow);
            break;

        case "sphere":

            if (radius > 150) {
                $("blockCount").textContent = "Invalid radius";
                return;
            }

            total = sphere(radius);

            if (hollow) {
                total -= sphere(radius - 1);
            }

            break;

        case "cube":

            total = box(length, length, length, hollow);
            break;

        case "pyramid":

            for (let y = 0; y < height; y++) {

                const inset = height === 1 ? 0 :
                    Math.floor(
                        y * Math.floor((length - 1) / 2)
                        / (height - 1)
                    );

                const side = length - 2 * inset;

                total += rectangle(
                    side,
                    side,
                    hollow && y !== 0
                );
            }

            break;

        case "cylinder":

            total = hollow
                ? ring(radius, 1) * height
                : disk(radius) * height;
            break;

        case "wall":

            total = length * height;
            break;

        case "house":

            if (length < 3 || width < 3 || height < 4) {
                $("blockCount").textContent = "Invalid dimensions";
                return;
            }

            total = box(length, width, height, true) - 2;
            break;

        case "tower":

            total = ring(radius, 1) * height;
            break;

        case "bridge":
        case "floor":

            total = length * width;
            break;

        case "torus":

            if (minor >= radius || radius + minor > 150) {
                $("blockCount").textContent = "Invalid radius";
                return;
            }

            for (let y = -minor; y <= minor; y++) {

                const outer = Math.sqrt(
                    minor * minor - y * y
                );

                const outerRadius = radius + outer;
                const innerRadius = radius - outer;

                let layerCount = 0;
                const limit = Math.floor(outerRadius);

                for (let z = -limit; z <= limit; z++) {

                    const outerX = Math.floor(
                        Math.sqrt(
                            outerRadius ** 2 - z ** 2
                        )
                    );

                    let innerCount = 0;

                    if (Math.abs(z) < innerRadius) {

                        const innerX = Math.ceil(
                            Math.sqrt(
                                innerRadius ** 2 - z ** 2
                            )
                        ) - 1;

                        innerCount = 2 * innerX + 1;
                    }

                    layerCount += 2 * outerX + 1 -
                        innerCount;
                }

                total += layerCount;
            }

            if (hollow) {
                // Hollow torus surface count is estimated.
                total = Math.round(
                    total * (1 - ((minor - 1) / minor) ** 2)
                );

                $("blockCount").textContent =
                    "≈ " + total.toLocaleString();

                return;
            }

            break;

        case "spiral":

            total = height;
            break;

        case "clear":

            total = length * width * height;
            break;
    }

    $("blockCount").textContent =
        Math.max(0, total).toLocaleString();
}
// MOBS CATEGORY THEME

function updateMobsCategoryTheme() {

    const left = document.getElementById("mobLeft");
    const right = document.getElementById("mobRight");

    if (!left || !right) return;

    const theme = document.body.dataset.theme || "overworld";

    if (theme === "overworld") {
        left.src = "creeper.png";
        right.src = "zombie.png";
        left.alt = "Creeper";
        right.alt = "Zombie";
    }

    else if (theme === "nether") {
        left.src = "blaze.png";
        right.src = "ghast.png";
        left.alt = "Blaze";
        right.alt = "Ghast";
    }

    else if (theme === "diamond") {
        left.src = "allay.png";
        right.src = "warden.png";
        left.alt = "Allay";
        right.alt = "Warden";
    }

    else if (theme === "inventory") {
        left.src = "skeleton.png";
        right.src = "enderman.png";
        left.alt = "Skeleton";
        right.alt = "Enderman";
    }
}
// WEAPONS CATEGORY THEME

function updateWeaponsCategoryTheme() {

    const left = document.getElementById("weaponLeft");
    const right = document.getElementById("weaponRight");

    if (!left || !right) return;

    const theme = document.body.dataset.theme || "overworld";

    if (theme === "overworld") {
        left.src = "iron-chestplate.png";
        right.src = "iron-sword.png";
        left.alt = "Iron Chestplate";
        right.alt = "Iron Sword";
    }

    else if (theme === "nether") {
        left.src = "netherite-chestplate.png";
        right.src = "netherite-sword.png";
        left.alt = "Netherite Chestplate";
        right.alt = "Netherite Sword";
    }

    else if (theme === "diamond") {
        left.src = "diamond-chestplate.png";
        right.src = "diamond-sword.png";
        left.alt = "Diamond Chestplate";
        right.alt = "Diamond Sword";
    }

    else if (theme === "inventory") {
        left.src = "shield.png";
        right.src = "bow.png";
        left.alt = "Shield";
        right.alt = "Bow";
    }
}


// PLAYERS CATEGORY THEME

function updatePlayersCategoryTheme() {

    const left = document.getElementById("playerLeft");
    const right = document.getElementById("playerRight");

    if (!left || !right) return;

    const theme = document.body.dataset.theme || "overworld";

    if (theme === "overworld") {
        left.src = "alex.png";
        right.src = "steve.png";
        left.alt = "Alex";
        right.alt = "Steve";
    }

    else if (theme === "nether") {
        left.src = "alex-netherite.png";
        right.src = "steve-netherite.png";
        left.alt = "Netherite Alex";
        right.alt = "Netherite Steve";
    }

    else if (theme === "diamond") {
        left.src = "alex-diamond.png";
        right.src = "steve-diamond.png";
        left.alt = "Diamond Alex";
        right.alt = "Diamond Steve";
    }

    else if (theme === "inventory") {
        left.src = "alex-iron.png";
        right.src = "steve-iron.png";
        left.alt = "Iron Alex";
        right.alt = "Iron Steve";
    }
}
