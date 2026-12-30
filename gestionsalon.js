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


// Classe GestionSalons : la logique de la page (sans toucher à l'écran)
class GestionSalons {
    #typeChoisi;

    constructor() {
        this.#typeChoisi = "classique";       // la carte cochée au départ
    }

    getTypeChoisi() { return this.#typeChoisi; }
    setTypeChoisi(type) { this.#typeChoisi = type; }

    // Un code valide ressemble à NIM-7K4Q (4 à 6 lettres ou chiffres)
    codeEstValide(code) {
        return /^NIM-[A-Z0-9]{4,6}$/.test(code);
    }

    // Fabrique un code au hasard, sans les caractères qui se ressemblent (O, 0, I, 1)
    genererCode() {
        const caracteres = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let code = "NIM-";
        for (let i = 0; i < 4; i++) {
            const position = Math.floor(Math.random() * caracteres.length);
            code = code + caracteres.charAt(position);
        }
        return code;
    }
}


// Page "Gestion des salons"
$(document).ready(function () {

    const joueur = Joueur.charger();
    const gestion = new GestionSalons();

    $("#cories-entete").text(joueur.getScoreFormate() + " cories");

    // Zone de message sous le champ du code
    $(".bloc-salons .d-flex").first().after('<p id="message-code" class="message mb-0 mt-2"></p>');

    // Clic sur une carte : elle devient active, l'autre ne l'est plus
    $(".carte").on("click", function () {
        $(".carte").removeClass("carte-active");
        $(this).addClass("carte-active");
        gestion.setTypeChoisi($(this).data("type"));
    });

    // Bouton "Rejoindre" : on vérifie le code tapé
    $(".bloc-salons .bouton-secondaire").on("click", function () {
        const code = $("#code-salon").val().trim().toUpperCase();
        if (gestion.codeEstValide(code)) {
            $("#message-code").removeClass("erreur").text("Code accepté : " + code);
        } else {
            $("#message-code").addClass("erreur").text("Code invalide. Exemple : NIM-7K4Q");
        }
    });

    // Bouton "Continuer"
    $(".pied .bouton-principal").on("click", function () {
        if (gestion.getTypeChoisi() === "classique") {
            alert("Salon classique créé. Code à partager : " + gestion.genererCode());
        } else {
            alert("Tournoi choisi (page à venir).");
        }
    });

    // Bouton "Annuler" : retour à la page précédente
    $(".pied .bouton-secondaire").on("click", function () {
        window.history.back();
    });
});

