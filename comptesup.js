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


// Page "Compte suspendu"
$(document).ready(function () {

    const joueur = Joueur.charger();

    // Affiche le score du joueur
    $("#cories-entete").text(joueur.getScoreFormate() + " cories");
    $("#score-actuel").text(joueur.getScoreFormate() + " cories");
    $("#texte-copie").text("Copier " + joueur.getPeerId());

    // Bouton "Copier" : met le Peer ID dans le presse-papiers
    $("#btn-copier").on("click", function () {
        navigator.clipboard.writeText(joueur.getPeerId());
        $("#texte-copie").text("Copié !");
    });

    // Pour tester dans la console du navigateur (F12) :
    // localStorage.setItem("joueur", JSON.stringify({pseudo:"Keleo", peerId:"#2417#", score:-35}))
});

