import Pizza from "../components/Pizza.js";
import Filtre from "../components/Filtre.js";

class Accueil {
  #application;
  #services = [];
  #filtre;

  constructor(application) {
    this.#application = application;
    this.#filtre = new Filtre();
  }

  /**
   * Génère le HTML d’une carte pour une pizza donnée.
   * @param {Object} service
   * @returns {string}
   */
  #genererCarte(service) {
    const gabarit = `
      <div class="carte">
        ${
          service.image_url
            ? `
              <div class="service-card-image">
                <img src="assets/img/${service.image_url}" alt="${service.nom}">
              </div>
            `
            : `
              <div class="service-card-image placeholder">
                <span class="placeholder-icon">🍕</span>
              </div>
            `
        }
        <div class="service-card-content">
          <h3 class="service-card-title">${service.nom}</h3>
          ${
            service.description
              ? `<p class="service-card-description">${service.description}</p>`
              : ""
          }
          <div class="service-card-footer">
            <span class="service-card-prix">${service.prix}$</span>
            <a href="/service/${
              service.id
            }" data-link class="bouton">Voir détail</a>
          </div>
        </div>
      </div>
    `;
    return gabarit;
  }

  /**
   * Génère la grille HTML de toutes les pizzas récupérées depuis l'API.
   * @returns {string}
   */
  #genererListe() {
    let grille = '<div class="grille">';
    this.#services.forEach((pizzaData) => {
      const pizza = new Pizza(pizzaData);
      grille += pizza.genererCarte();
    });
    grille += "</div>";
    return grille;
  }

  async render() {
    try {
      this.#services = await this.#application.rechercherPizzas();

      this.#application.conteneurHTML.innerHTML = "";

      const gabarit = `
        
          <div class="filtres">
            <label>Trier par :</label>
            <select id="tri-type" class="filfre">
              <option value="nom">Nom</option>
              <option value="prix">Prix</option>
            </select>

            <select id="tri-ordre" class="filfre">
              <option value="ASC">Croissant</option>
              <option value="DESC">Décroissant</option>
            </select>

            <button id="btn-trier" class="bouton">Appliquer</button>
          </div>

          <div class="services-section">
            ${this.#genererListe()}
          </div>
        
      `;

      this.#application.conteneurHTML.insertAdjacentHTML("beforeend", gabarit);

      document
        .querySelector("#btn-trier")
        .addEventListener("click", this.#onTrier.bind(this));
    } catch (erreur) {
      console.error("Erreur chargement pizzas:", erreur);
      this.#application.conteneurHTML.innerHTML =
        "<p>Erreur lors du chargement des pizzas</p>";
    }
  }

  // Gère le clic sur le bouton "Appliquer" du tri
  #onTrier() {
    const type = document.querySelector("#tri-type").value;
    const ordre = document.querySelector("#tri-ordre").value;

    let listeTriee;
    if (type === "prix") {
      listeTriee = this.#filtre.trierParPrix(this.#services, ordre);
    } else {
      listeTriee = this.#filtre.trierParNom(this.#services, ordre);
    }

    this.miseAjour(listeTriee);
  }

  /**
   * Met à jour dynamiquement la section contenant la liste des pizzas.
   * @param {Array<Object>}
   */
  miseAjour(liste) {
    const section =
      this.#application.conteneurHTML.querySelector(".services-section");
    section.innerHTML = this.#genererListeHTML(liste);
  }

  /**
   * Génère une nouvelle grille HTML à partir d'une liste donnée.
   * @param {Array<Object>} liste
   * @returns {string}
   */
  #genererListeHTML(liste) {
    let grille = '<div class="grille">';
    liste.forEach((pizzaData) => {
      const pizza = new Pizza(pizzaData);
      grille += pizza.genererCarte();
    });
    grille += "</div>";
    return grille;
  }
}

export default Accueil;
