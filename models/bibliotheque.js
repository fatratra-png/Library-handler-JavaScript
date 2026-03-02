export function Bibliotheque() {
  const livres = [];

  function ajouterLivre(livre) {
    if (livre === false) return false;

    for (let i = 0; i < livres.length; i++) {
      if (livres[i].id === livre.id) {
        return false;
      }
    }

    livres.push(livre);
    return true;
  }
}
