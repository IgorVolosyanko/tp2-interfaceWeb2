class Pizza {
  constructor(data = {}) {
    this.id = data.id ?? null;
    this.nom = data.nom ?? "Pizza sans nom";
    this.description = data.description ?? "Aucune description disponible.";
    this.prix = parseFloat(data.prix ?? 0).toFixed(2);
    this.image_url = data.image_url ?? "placeholder.jpg";
    this.ingredients = Array.isArray(data.ingredients)
      ? data.ingredients
      : (data.ingredients ?? "").split(",").map((i) => i.trim());
    this.sansGluten = Boolean(Number(data.est_sans_gluten ?? 0));
    this.vegan = Boolean(Number(data.est_vegan ?? 0));
  }

  /**
   * Retourne le chemin complet de l’image de la pizza
   * @returns {string}
   */
  getImageSrc() {
    return `assets/img/${this.image_url}`;
  }

  /**
   * Génère le code HTML d'une carte de pizza (affichage résumé)
   * @returns {string}
   */
  genererCarte() {
    return `
      <div class="carte pizza-carte" data-pizza-id="${this.id}">
        <div class="service-card-image">
          <img src="${this.getImageSrc()}" alt="${this.nom}">
        </div>

        <div class="service-card-content">
          <h3 class="service-card-title">${this.nom}</h3>
          <p class="service-card-description">${this.description}</p>

          <div class="service-card-tags">
            ${
              this.sansGluten
                ? `<span class="tag gluten">Sans gluten</span>`
                : ""
            }
            ${this.vegan ? `<span class="tag vegan">Vegan</span>` : ""}
          </div>

          <div class="pizza-card-footer">
            <span class="pizza-card-prix">${this.prix}$</span>
            <a href="/service/${
              this.id
            }" data-link class="bouton">Voir détail</a>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Génère le code HTML complet des détails d'une pizza
   * @returns {string}
   */
  genererDetail() {
    const listeIngredients =
      this.ingredients && this.ingredients.length
        ? `<ul class="liste-ingredients">
            ${this.ingredients.map((ing) => `<li>${ing}</li>`).join("")}
          </ul>`
        : "<p>Aucun ingrédient spécifié.</p>";

    return `
      <div class="pizza-detail">
        <h1>${this.nom}</h1>
        <img src="${this.getImageSrc()}" alt="${this.nom}" class="pizza-image">

        <p class="pizza-description">${this.description}</p>
        <p class="pizza-prix"><strong>Prix :</strong> ${this.prix}$</p>

        <div class="pizza-options">
          ${
            this.sansGluten
              ? `<span class="badge gluten">Sans gluten</span>`
              : ""
          }
          ${this.vegan ? `<span class="badge vegan">Vegan</span>` : ""}
        </div>

        <h3>Ingrédients :</h3>
        ${listeIngredients}
      </div>
    `;
  }
}

export default Pizza;
