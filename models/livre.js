export function Livre(id, titre, auteur) {
  if (typeof id !== "number") return false;
  if (typeof titre !== "string" || titre === "") return false;
  if (typeof auteur !== "string" || auteur === "") return false;

  return {
    id: id,
    titre: titre,
    auteur: auteur,
    disponible: true,
  };
}
console.log(Livre(1, "OOP with for noobies", "Jean Cultamaire"));
