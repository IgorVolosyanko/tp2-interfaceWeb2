import Router from "./Router.js";
import Toast from "./components/Toast.js";

class Application {
  #router;
  #listeServices;
  #conteneurHTML;
  #formulaireConnexion;
  #utilisateur;

  constructor() {
    this.#conteneurHTML = document.querySelector("[data-application]");

    // Gestion de la connexion
    this.#formulaireConnexion = document.querySelector("#connexion");
    if (this.#formulaireConnexion) {
      this.#formulaireConnexion.addEventListener(
        "submit",
        this.onEnvoiFormConnexion.bind(this)
      );
    }

    // Gestion de la déconnexion
    const deconnexionBtn = document.querySelector("[data-deconnexion]");
    if (deconnexionBtn) {
      deconnexionBtn.addEventListener("click", this.deconnexion.bind(this));
    }

    // Initialisation du routeur
    this.#router = new Router(this);

    this.mettreAJourNavigation();

    // Gestion du thème
    // if (localStorage.getItem("theme")) {
    //   document.body.dataset.theme = localStorage.getItem("theme");
    // }
  }

  // Obtenir le conteneur
  get conteneurHTML() {
    return this.#conteneurHTML;
  }

  // Obtenir le router
  get router() {
    return this.#router;
  }

  // Définit la liste des pizzas
  set listeServices(nouvelleListe) {
    this.#listeServices = nouvelleListe;
  }

  /**
   * Récupère la liste des pizzas depuis l’API (avec filtres éventuels)
   * @param {Object} [params={}]
   * @returns {Promise<Array>}
   */
  async rechercherPizzas(params = {}) {
    const query = new URLSearchParams(params).toString();
    const url = `api/pizzas/rechercherTout.php${query ? `?${query}` : ""}`;

    const reponse = await fetch(url);
    if (!reponse.ok)
      throw new Error("Erreur lors de la récupération des pizzas");
    const resultat = await reponse.json();

    return resultat.data;
  }

  /**
   * Recherche une pizza spécifique par son ID
   * @param {number} id
   * @returns {Promise<Object|null>}
   */
  async rechercherPizzaParId(id) {
    const reponse = await fetch(`api/pizzas/rechercherUn.php?id=${id}`);
    if (!reponse.ok) return null;

    const resultat = await reponse.json();
    return resultat || null;
  }

  /**
   * Ajoute une nouvelle pizza dans la base de données
   * @param {Object} donnees
   * @returns {Promise<number|undefined>}
   */
  async ajouterPizza(donnees) {
    try {
      const config = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(donnees),
      };
      const reponse = await fetch("api/pizzas/ajouterUn.php", config);
      const resultat = await reponse.json();

      if (!reponse.ok) {
        throw new Error(resultat.message || "Erreur lors de l'ajout");
      }
      Toast.afficher("Pizza ajoutée avec succès", "success");
      return resultat.id;
    } catch (erreur) {
      Toast.afficher("Erreur : " + erreur.message, "error");
    }
  }

  /**
   * Supprime une pizza par son identifiant
   * @param {number} id
   * @returns {Promise<Object>}
   */
  async supprimerPizza(id) {
    try {
      const reponse = await fetch(`api/pizzas/supprimerUn.php?id=${id}`);
      const resultat = await reponse.json();

      if (!reponse.ok) {
        throw new Error(resultat.message || "Erreur suppression");
      }

      return resultat;
    } catch (erreur) {
      new Toast(document.body, erreur.message);
      throw erreur;
    }
  }
}

export default Application;
