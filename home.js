// 1. The player
let player = {
    name: "Keleo",
    id: "#2417#",
    points: 1250,
    lastGame: { won: true, points: 5, opponent: "Mvondo" }
};

// If the browser already saved a player, use that one
if (localStorage.getItem("nimPlayer")) {
    player = JSON.parse(localStorage.getItem("nimPlayer"));
}

// 2. Write a text inside an element
function write(selector, text) {
    document.querySelector(selector).textContent = text;
}

// 3. Show the player on the page
write(".player-name", player.name);
write(".player-id", player.id);
write(".balance", player.points + " cories");

let division = "Bronze";
if (player.points >= 1100) { division = "Argent"; }
if (player.points >= 1200) { division = "Or"; }
if (player.points >= 1300) { division = "Platine"; }
if (player.points >= 1400) { division = "Diamant"; }
if (player.points >= 1500) { division = "Légende"; }
write(".player-division", "Division " + division);

// % gives what is left after dividing by 100 (1250 gives 50)
let progress = player.points % 100;
if (player.points < 0) { progress = 0; }
document.querySelector(".progress-bar").value = progress;
write(".progress-text", progress + " / 100 pts · niveau suivant");

// 4. The last game (only if there is one)
if (player.lastGame) {
    document.querySelector("#last-game").hidden = false;
    write("#last-opponent", player.lastGame.opponent);

    if (player.lastGame.won) {
        write("#last-icon", "✓");
        write("#last-result", "Victoire +" + player.lastGame.points);
    } else {
        write("#last-icon", "✕");
        write("#last-result", "Défaite −" + player.lastGame.points);
        document.querySelector("#last-icon").classList.add("lost");
    }
}

// 5. Light and dark theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

document.querySelector("#theme-button").onclick = function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
};

// 6. Coming back with the Back button: reload to show the new data
// (the settings button is now a simple link in the HTML)
window.onpageshow = function (event) {
    if (event.persisted) {
        location.reload();
    }
};

// 7. No playing with a score under 0
document.querySelector(".play-button").onclick = function () {
    if (player.points < 0) {
        alert("Compte suspendu.");
        return false;   // stops the link from opening
    }
};