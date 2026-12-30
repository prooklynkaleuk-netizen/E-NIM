// Classe Joueur : un seul fichier = une seule classe (comme en Java)
class Joueur {
    // Attributs privés (le # veut dire "private")
    #pseudo;
    #peerId;
    #score;

    // Constructeur : appelé avec "new Joueur(...)"
    constructor(pseudo, peerId, score) {
        this.#pseudo = pseudo;
        this.#peerId = peerId;
        this.#score = score;
    }

    // Getters : pour lire les attributs
    getPseudo() { return this.#pseudo; }
    getPeerId() { return this.#peerId; }
    getScore() { return this.#score; }

    // Setters : pour modifier les attributs
    setPseudo(pseudo) { this.#pseudo = pseudo; }
    setScore(score) { this.#score = score; }

    // Le score avec un espace entre les milliers : 1255 -> "1 255"
    getScoreFormate() {
        return this.#score.toLocaleString("fr-FR");
    }

    // Un joueur est exclu quand son score est sous zéro
    estExclu() {
        return this.#score < 0;
    }

    // Écrit le joueur dans le LocalStorage (en texte JSON)
    sauvegarder() {
        const donnees = { pseudo: this.#pseudo, peerId: this.#peerId, score: this.#score };
        localStorage.setItem("joueur", JSON.stringify(donnees));
    }

    // static = s'appelle sur la classe : Joueur.charger()
    static charger() {
        const texte = localStorage.getItem("joueur");
        if (texte === null) {
            // Première visite : joueur par défaut (le vrai Peer ID viendra de PeerJS)
            return new Joueur("Keleo", "#2417#", 1255);
        }
        const donnees = JSON.parse(texte);
        return new Joueur(donnees.pseudo, donnees.peerId, donnees.score);
    }
}


// Classe Adversaire : un joueur proposé dans le mode Arcade
class Adversaire {
    #pseudo;
    #points;
    #enLigne;

    constructor(pseudo, points, enLigne) {
        this.#pseudo = pseudo;
        this.#points = points;
        this.#enLigne = enLigne;
    }

    getPseudo() { return this.#pseudo; }
    getPoints() { return this.#points; }
    estEnLigne() { return this.#enLigne; }

    // Écart = points de l'adversaire - points du joueur
    calculerEcart(pointsJoueur) {
        return this.#points - pointsJoueur;
    }
}


// Page "Mode Arcade"
$(document).ready(function () {

    const joueur = Joueur.charger();
    const pointsJoueur = joueur.getScore();

    // Liste de départ (plus tard, elle viendra des joueurs connectés)
    const adversaires = [
        new Adversaire("Ruth_M", 1255, true),
        new Adversaire("Dylan_B", 1255, false),
        new Adversaire("Sandrine_K", 1270, true),
        new Adversaire("Brice237", 1310, true),
        new Adversaire("Aïcha", 1395, false),
        new Adversaire("Loïc_Dev", 1460, true),
        new Adversaire("Ngu", 1540, true)
    ];

    function formater(nombre) {
        return nombre.toLocaleString("fr-FR");
    }

    // Construit une ligne du tableau pour un adversaire
    function creerLigne(adversaire) {
        const ecart = adversaire.calculerEcart(pointsJoueur);
        const gain = (ecart === 0) ? 5 : ecart;       // même niveau : ±5, sinon l'écart
        const classePoint = adversaire.estEnLigne() ? "en-ligne" : "hors-ligne";
        const texteEtat = adversaire.estEnLigne() ? "en ligne" : "hors ligne";

        const cellulePseudo = $("<td>");
        cellulePseudo.append($("<span>").addClass("point " + classePoint));
        cellulePseudo.append($("<span>").addClass("pseudo").text(adversaire.getPseudo()));  // .text() : pas de HTML injecté
        cellulePseudo.append(" ", $("<small>").text(texteEtat));

        const ligne = $("<tr>");
        ligne.append(cellulePseudo);
        ligne.append($("<td>").addClass("points").text(formater(adversaire.getPoints())));
        ligne.append($("<td>").text(ecart > 0 ? "+" + ecart : "0"));
        ligne.append($("<td>").html('<span class="gain">✓ + ' + gain + "</span>"));
        ligne.append($("<td>").html('<span class="perte">✕ − ' + gain + "</span>"));
        return ligne;
    }

    function creerTitreGroupe(texte) {
        return $('<tr class="groupe">').append($('<td colspan="5">').text(texte));
    }

    // Remplit tout l'écran
    function afficher() {
        $("#cories-entete").text(formater(pointsJoueur) + " cories");
        $("#nom-joueur").text(joueur.getPseudo());
        $("#points-joueur").text(formater(pointsJoueur));

        const egaux = adversaires.filter(function (a) { return a.getPoints() === pointsJoueur; });
        const plusForts = adversaires.filter(function (a) { return a.getPoints() > pointsJoueur; });
        // (les joueurs avec moins de points ne sont jamais proposés)

        const corps = $("#corps-tableau");
        corps.empty();
        corps.append(creerTitreGroupe("Même niveau · " + formater(pointsJoueur)));
        egaux.forEach(function (a) { corps.append(creerLigne(a)); });
        corps.append(creerTitreGroupe("Plus forts"));
        plusForts.forEach(function (a) { corps.append(creerLigne(a)); });
    }

    // Bouton "Trouver un adversaire" : d'abord les égaux en ligne, sinon les plus forts
    $(".bouton-principal").on("click", function () {
        let candidats = adversaires.filter(function (a) {
            return a.getPoints() === pointsJoueur && a.estEnLigne();
        });
        if (candidats.length === 0) {
            candidats = adversaires.filter(function (a) {
                return a.getPoints() > pointsJoueur && a.estEnLigne();
            });
        }
        if (candidats.length === 0) {
            alert("Aucun adversaire en ligne pour le moment.");
            return;
        }
        const choisi = candidats[Math.floor(Math.random() * candidats.length)];
        alert("Adversaire choisi : " + choisi.getPseudo());
    });

    afficher();
});

