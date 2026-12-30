
const me = {
    name: "Keleo",
    points: 1255
};

const pointsBox = document.querySelector("#my-points");
function showPoints() {
    pointsBox.textContent = me.points.toLocaleString("fr-FR");
}

showPoints();

const players = [
    { name: "Sandrine_K", points: 1270, id: "#3052#", division: "Or", color: "#C0C0C0" },
    { name: "Brice237", points: 1310, color: "#F2C230" },
    { name: "Aïcha", points: 1395, color: "#7ED6E0" },
    { name: "Loïc_Dev", points: 1460, color: "#6FA8FF" },
    { name: "Ngu", points: 1540, color: "#C77DFF" 
    },
    {
        name:"MrBeast",points:1200,
    }


];

function write(selector, text) {
    document.querySelector(selector).textContent = text;
}

const stronger = players.filter(player => player.points > me.points);
stronger.sort((a, b) => a.points - b.points);
const next = stronger[0];
const highest = stronger[stronger.length - 1];

if (next) {
    write("#next-opponent", next.name);
    write("#next-details", next.id + " · Division " + next.division);
    const gap = next.points - me.points;
    write("#next-points", next.points.toLocaleString("fr-FR") + " cories · +" + gap + " au-dessus de vous");
    write("#fight span", "Affronter " + next.name);
    document.querySelector(".hexagon").style.backgroundColor = next.color;
} else {
    write("#next-opponent", "Vous êtes au sommet !");
}

// "Ensuite": everyone after the next opponent
for (const player of stronger.slice(1)) {
    const item = document.createElement("li");
    const name = document.createElement("strong");
    const points = document.createElement("span");
    name.textContent = player.name;
    points.textContent = player.points.toLocaleString("fr-FR");
    if (player === highest) {
        points.textContent = points.textContent + " · sommet";
    }
    item.append(name, points);
    document.querySelector("#player-list").append(item);
}

// The map

const map = document.querySelector("#map");

function draw(shape, settings, text = "") {
    const element = document.createElementNS("http://www.w3.org/2000/svg", shape);

    for (const key in settings) {
        element.setAttribute(key, settings[key]);
    }

    element.textContent = text;
    map.append(element);
}

// Circle position (x, y) and name position (tx, ty)
const positions = [
    { x: 217, y: 315, tx: 217, ty: 363 },
    { x: 379, y: 347, tx: 379, ty: 387 },
    { x: 483, y: 250, tx: 556, ty: 242 },
    { x: 354, y: 186, tx: 354, ty: 219 },
    { x: 500, y: 97, tx: 500, ty: 142 }
];

const roads = [
    "M217 315 Q300 345 379 347",
    "M379 347 Q480 340 483 250",
    "M483 250 C480 170 390 200 354 186",
    "M354 186 C330 140 420 110 500 97"
];

// The lines are drawn first, so they stay behind the circles
draw("path", { d: "M72 379 Q110 372 145 347", fill: "none", stroke: "#FF7A1A", "stroke-width": 8 });
draw("path", { d: "M145 347 Q180 322 217 315", fill: "none", stroke: "#FF7A1A", "stroke-width": 8, "stroke-linecap": "round", "stroke-dasharray": "0 16" });

for (let i = 0; i < stronger.length - 1; i++) {
    draw("path", { d: roads[i], fill: "none", stroke: "#665C58", "stroke-width": 8, "stroke-linecap": "round", "stroke-dasharray": "0 16" });
}

// Départ
draw("circle", { cx: 72, cy: 379, r: 18, fill: "#1B1210", stroke: "#FF7A1A", "stroke-width": 4 });
draw("text", { x: 72, y: 412 }, "Départ");

// You
draw("circle", { cx: 145, cy: 347, r: 24, fill: "#FF7A1A", opacity: 0.2 });
draw("polygon", { points: "127,347 136,331 154,331 163,347 154,363 136,363", fill: "#F2C230", stroke: "#FF7A1A", "stroke-width": 2 });
draw("text", { x: 145, y: 353, class: "star" }, "★");
draw("text", { x: 145, y: 289, class: "name me" }, me.name);

// The opponents
for (let i = 0; i < stronger.length && i < positions.length; i++) {
    const player = stronger[i];
    const x = positions[i].x;
    const y = positions[i].y;

    let border = "#665C58";
    let details = player.points.toLocaleString("fr-FR");

    if (i === 0) {
        border = "#4DA3FF";
        details = details + " · prochain";
        draw("circle", { cx: x, cy: y, r: 32, fill: "none", stroke: "#FF7A1A", "stroke-width": 2, "stroke-dasharray": "5 5" });
    }

    if (player === highest) {
        border = "#F2C230";
        details = player.points.toLocaleString("fr-FR") + " · sommet";
    }

    draw("circle", { cx: x, cy: y, r: 24, fill: "#1B1210", stroke: border, "stroke-width": 4 });

    if (player === highest) {
        // trophy
        draw("path", {
            d: `M${x - 7} ${y - 9} h14 v5 a7 7 0 0 1 -14 0 z M${x - 7} ${y - 7} h-4 q0 6 6 6 M${x + 7} ${y - 7} h4 q0 6 -6 6 M${x} ${y + 3} v6 M${x - 6} ${y + 9} h12`,
            fill: "none", stroke: "#F2C230", "stroke-width": 2
        });
    } else {
        const corners = `${x - 15},${y} ${x - 8},${y - 13} ${x + 8},${y - 13} ${x + 15},${y} ${x + 8},${y + 13} ${x - 8},${y + 13}`;
        draw("polygon", { points: corners, fill: player.color });
        draw("text", { x: x, y: y + 5, class: "star" }, "★");
    }

    draw("text", { x: positions[i].tx, y: positions[i].ty, class: "name" }, player.name);
    draw("text", { x: positions[i].tx, y: positions[i].ty + 16 }, details);
}

// The "Affronter" button opens the game page
document.querySelector("#fight").onclick = function () {
    if (next) {
        // remember the opponent, so the game page knows who it is
        localStorage.setItem("opponent", JSON.stringify(next));
        window.location.href = "game.html";
    }
};