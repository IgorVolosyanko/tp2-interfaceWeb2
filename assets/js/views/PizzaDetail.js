import Toast from "../components/Toast.js";
import Pizza from "../components/Pizza.js";

class PizzaDetail {
  #application;
  #id;
  #pizza;
  #btnSupprimer;

  constructor(application, id) {
    this.#application = application;
    this.#id = id;
  }

  /**
   * Génère le HTML détaillé d'une pizza
   * @param {Pizza|Object} pizza
   * @returns {string}
   */
  #genererDetail(pizza) {
    const imageHTML = pizza.image_url
      ? `<img src="assets/img/${pizza.image_url}" alt="${pizza.nom}" class="pizza-image">`
      : "";

    return `
      <div class="pizza-detail">
        <h2>${pizza.nom}</h2>
        ${imageHTML}
        <p><strong>Prix :</strong> ${pizza.prix}$</p>
        <p><strong>Description :</strong> ${pizza.description}</p>

        <div class="actions">
          <button class="bouton" data-supprimer>Supprimer</button>
          <a href="/" data-link class="bouton">Retour</a>
        </div>
      </div>
    `;
  }

  /**
   * Rend la vue de détail pour la pizza correspondante
   */
  async render() {
    this.#pizza = await this.#application.rechercherPizzaParId(this.#id);

    // Si aucune pizza trouvée → message d’erreur
    if (!this.#pizza) {
      this.#application.conteneurHTML.innerHTML = `
        <div class="erreur">
          <h2>Pizza introuvable</h2>
          <a href="/" data-link class="bouton">Retour à la liste</a>
        </div>`;
      return;
    }

    this.#application.conteneurHTML.innerHTML = "";

    const gabarit = this.#genererDetail(this.#pizza);
    this.#application.conteneurHTML.insertAdjacentHTML("beforeend", gabarit);

    // Le écouteur d’événement sur le bouton supprimer
    this.#btnSupprimer =
      this.#application.conteneurHTML.querySelector("[data-supprimer]");
    this.#btnSupprimer.addEventListener(
      "click",
      this.#onClickSupprimer.bind(this)
    );
  }

  /**
   * Méthode déclenchée lors du clic sur le bouton "Supprimer"
   */
  async #onClickSupprimer() {
    const resultat = await this.#application.supprimerPizza(this.#pizza.id);
    new Toast(document.body, resultat.message);
    setTimeout(() => this.#application.router.naviguer("/"), 2000);
  }
}

export default PizzaDetail;
