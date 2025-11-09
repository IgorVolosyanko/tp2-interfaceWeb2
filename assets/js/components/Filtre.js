class Filtre {
  constructor() {}

  /**
   * Trie une liste d’objets selon leur propriété prix
   * @param {Array<Object>} liste
   * @param {"ASC"|"DESC"} [ordre="ASC"]
   * @returns {Array<Object>}
   */
  trierParPrix(liste, ordre = "ASC") {
    const clone = [...liste];
    clone.sort((a, b) => {
      const pa = Number(a.prix) || 0;
      const pb = Number(b.prix) || 0;
      return ordre.toUpperCase() === "ASC" ? pa - pb : pb - pa;
    });
    return clone;
  }

  /**
   * Trie une liste d’objets selon leur propriété nom
   * @param {Array<Object>} liste
   * @param {"ASC"|"DESC"} [ordre="ASC"]
   * @returns {Array<Object>}
   */
  trierParNom(liste, ordre = "ASC") {
    const clone = [...liste];
    clone.sort((a, b) => {
      const na = (a.nom || "").toLowerCase();
      const nb = (b.nom || "").toLowerCase();
      if (na < nb) return ordre.toUpperCase() === "ASC" ? -1 : 1;
      if (na > nb) return ordre.toUpperCase() === "ASC" ? 1 : -1;
      return 0;
    });
    return clone;
  }
}

export default Filtre;
