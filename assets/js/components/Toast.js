class Toast {
  constructor(conteneurHTML, message) {
    this._conteneurHTML = conteneurHTML;
    this._elementHTML;
    this._message = message;
    this.injecterHTML();
  }

  /**
   * Définit le message du toast.
   * @param {string} nouveauMessage
   */
  set message(nouveauMessage) {
    if (nouveauMessage == "" || nouveauMessage == "Patate") {
      console.warn("Attention message invalide");

      return;
    }
    this._message = nouveauMessage.toLowerCase();
  }

  /**
   * Retourne le message actuel du toast.
   * @returns {string}
   */
  get message() {
    return this._message;
  }

  /**
   * Affiche un toast sans créer manuellement d’instance.
   * @param {string} message
   * @param {string} [type="info"]
   */
  static afficher(message, type = "info") {
    let conteneur = document.querySelector("[data-toasts]");
    if (!conteneur) {
      conteneur = document.createElement("div");
      conteneur.classList.add("toasts");
      conteneur.setAttribute("data-toasts", "");
      document.body.appendChild(conteneur);
    }

    new Toast(conteneur, message, type);
  }

  // Supprime le toast du DOM.
  cacher() {
    if (this._elementHTML != null) {
      this._elementHTML.remove();
    }
  }

  // Injecte le HTML du toast dans le conteneur
  injecterHTML() {
    const gabarit = `<div class="toast" data-toast>${this._message}</div>`;

    this._conteneurHTML.insertAdjacentHTML("beforeend", gabarit);
    this._elementHTML = this._conteneurHTML.lastElementChild;

    this._elementHTML.addEventListener("click", this.cacher.bind(this));
    setTimeout(this.cacher.bind(this), 5000);
  }
}

export default Toast;
