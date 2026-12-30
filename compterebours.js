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