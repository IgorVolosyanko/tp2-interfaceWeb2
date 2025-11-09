import Accueil from "./views/Accueil.js";
import Page404View from "./views/Pizza404.js";
import PizzaAjout from "./views/PizzaAjout.js";
import PizzaDetail from "./views/PizzaDetail.js";

class Router {
  #application;
  #routes;
  #vueActuelle;
  #basename;
  constructor(application) {
    this.#application = application;
    // Correspond à la racine du projet
    this.#basename = "/interfaceWeb2/pizzeria";

    // Table des routes disponibles : chemin vers la classe de vue
    this.#routes = {
      "": Accueil,
      admin: PizzaAjout,
      service: PizzaDetail,
    };
    // Charger la vue correspondant à l’URL actuelle
    this.miseAJour();

    // Gestion des clics sur les liens internes avec [data-link]
    document.body.addEventListener("click", this.#onClicLien.bind(this));

    // Gestion du bouton "Retour" / "Suivant" du navigateur
    window.addEventListener("popstate", this.miseAJour.bind(this));
  }

  /**
   * Intercepte les clics sur les liens <a data-link>
   * et empêche le rechargement de la page.
   * @param {MouseEvent} evenement
   */
  #onClicLien(evenement) {
    const declencheur = evenement.target;

    // Si le clic vient d’un lien interne (attribut data-link)
    if (declencheur.closest("[data-link]")) {
      evenement.preventDefault();

      const url = new URL(declencheur.href);
      this.naviguer(url.pathname);
    }
  }

  /**
   * Navigue vers une nouvelle route
   * @param {string} chemin
   */
  naviguer(chemin) {
    // Reconstitue l’URL complète avec la base du projet
    const baseComplete = window.location.origin + this.#basename;
    const href = baseComplete + chemin;

    // Met à jour l'historique du navigateur (sans rechargement)
    history.pushState({}, "", href);

    // Recharge la vue correspondante
    this.miseAJour();
  }

  /**
   * Analyse l’URL actuelle et détermine quelle vue afficher
   * (Accueil, Détail, Ajout, ou 404)
   */
  miseAJour() {
    const url = new URL(window.location.href);
    let pathname = url.pathname;
    const searchParams = url.searchParams;

    // Supprime le "basename" pour isoler la vraie route
    if (pathname.startsWith(this.#basename)) {
      pathname = pathname.slice(this.#basename.length);
    }

    const tableau = pathname.split("/").filter((element) => {
      return element != "";
    });
    const route = tableau.length > 0 ? tableau[0] : "";
    const parametreDynamique = tableau[1];

    // Recherche de la vue correspondante
    let Vue = this.#routes[route];
    if (Vue) {
      this.#vueActuelle = new Vue(
        this.#application,
        parametreDynamique,
        searchParams
      );
    } else {
      this.#vueActuelle = new Page404View(this.#application);
    }

    // Affiche la vue sélectionnée
    this.#vueActuelle.render();
  }
}

export default Router;
