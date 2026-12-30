// Classe CompteARebours : compte les secondes une par une
class CompteARebours {
    #duree;
    #secondesRestantes;
    #minuteur;
    #quandChange;     // fonction appelée à chaque seconde
    #quandTermine;    // fonction appelée à 0

    constructor(duree, quandChange, quandTermine) {
        this.#duree = duree;
        this.#secondesRestantes = duree;
        this.#quandChange = quandChange;
        this.#quandTermine = quandTermine;
    }

    getDuree() { return this.#duree; }
    getSecondesRestantes() { return this.#secondesRestantes; }

    demarrer() {
        this.arreter();                                   // évite deux minuteurs en même temps
        this.#quandChange(this.#secondesRestantes);       // affiche tout de suite la valeur de départ
        this.#minuteur = setInterval(() => {              // setInterval : répète toutes les 1000 ms
            this.#secondesRestantes = this.#secondesRestantes - 1;
            this.#quandChange(this.#secondesRestantes);
            if (this.#secondesRestantes <= 0) {
                this.arreter();
                this.#quandTermine();
            }
        }, 1000);
    }

    arreter() {
        clearInterval(this.#minuteur);
    }
}

// Page "Adversaire déconnecté" : compte à rebours de la pause réseau
$(document).ready(function () {

    const DUREE_PAUSE = 15;          // plus tard : valeur choisie par l'hôte
    const PERIMETRE = 440;           // périmètre du cercle (voir le CSS)

    // Appelée à chaque seconde : met à jour le chiffre et l'anneau
    function afficher(secondes) {
        $("#chiffre").text(secondes);
        const decalage = PERIMETRE * (1 - secondes / DUREE_PAUSE);
        $("#anneau-reste").css("stroke-dashoffset", decalage);
    }

    // Appelée à 0 : victoire par forfait
    function terminer() {
        $(".etape").removeClass("etape-active");
        $(".etape").eq(2).addClass("etape-active");       // 3e étape
        $("#explication").html("<strong>Victoire par forfait.</strong> Votre adversaire n'est pas revenu.");
    }

    const compteARebours = new CompteARebours(DUREE_PAUSE, afficher, terminer);
    compteARebours.demarrer();

    $("#btn-quitter").on("click", function () {
        compteARebours.arreter();
        window.location.href = "gestion-salons.html";
    });
});