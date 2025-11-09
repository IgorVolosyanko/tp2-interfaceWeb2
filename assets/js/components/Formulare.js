import Validation from "../utils/Validation.js";

class Formulaire {
  #application;
  #conteneurHTML;
  #elementHTML;

  constructor(application) {
    this.#application = application;
    this.#conteneurHTML = this.#application.conteneurHTML;
  }

  // Affiche le formulaire d’ajout d’une pizza dans le conteneur HTML
  render() {
    this.#conteneurHTML.innerHTML = `
      <section class="form-ajout">
        <h2>Ajouter une pizza</h2>
        <form id="form-ajout-pizza">
          <div>
            <label>Nom</label>
            <input name="nom" type="text" required />
          </div>
          <div>
            <label>Description</label>
            <textarea name="description"></textarea>
          </div>
          <div>
            <label>Prix</label>
            <input name="prix" type="number" step="0.01" required />
          </div>
          <div>
            <label>Nom du fichier image</label>
            <input name="image_url" type="text" placeholder="margherita.jpg" />
          </div>
          <button type="submit">Ajouter</button>
        </form>
      </section>
    `;

    this.#elementHTML = document.querySelector("#form-ajout-pizza");
    this.#elementHTML.addEventListener(
      "submit",
      this.#onSubmitFormulaire.bind(this)
    );
  }

  /**
   * Gère la soumission du formulaire
   * @param {SubmitEvent} e
   * @private
   */
  async #onSubmitFormulaire(e) {
    e.preventDefault();
    const form = this.#elementHTML;
    const nom = form.elements.nom.value.trim();
    const description = form.elements.description.value.trim();
    const prix = parseFloat(form.elements.prix.value);
    const image_url = form.elements.image_url.value.trim();

    if (!Validation.estTexteValide(nom, 1, 100)) {
      alert("Nom invalide");
      return;
    }
    if (!Validation.estNombreValide(prix, 0.01)) {
      alert("Prix invalide");
      return;
    }

    const donnees = { nom, description, prix, image_url };

    try {
      const id = await this.#application.ajouterPizza(donnees);
      this.#application.router.naviguer(`/pizza/${id}`);
    } catch (err) {
      alert(err.message || "Erreur lors de l'ajout");
    }
  }
}

export default Formulaire;
