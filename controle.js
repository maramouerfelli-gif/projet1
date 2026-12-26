const boutonMenu = document.getElementById("bouton-menu");
const menu = document.getElementById("menu");

// Menu hamburger
boutonMenu.addEventListener("click", () => {
  const ouvert = menu.classList.toggle("ouvert");
  boutonMenu.setAttribute("aria-expanded", ouvert);
});

menu.querySelectorAll("a").forEach((lien) => {
  lien.addEventListener("click", () => {
    menu.classList.remove("ouvert");
    boutonMenu.setAttribute("aria-expanded", "false");
  });
});

// Filtres de la carte
const filtres = document.querySelectorAll(".filtre");
const categories = document.querySelectorAll(".categorie");

filtres.forEach((filtre) => {
  filtre.addEventListener("click", () => {
    filtres.forEach((f) => f.classList.toggle("actif", f === filtre));
    categories.forEach((categorie) => {
      const choix = filtre.dataset.filtre;
      categorie.hidden = choix !== "tout" && categorie.dataset.categorie !== choix;
    });
  });
});

// Apparition des sections au défilement
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      entree.target.classList.add("visible");
      observateur.unobserve(entree.target);
    }
  });
});

document.querySelectorAll(".section").forEach((section) => {
  section.classList.add("anime");
  observateur.observe(section);
});

// Bouton retour en haut
const boutonHaut = document.getElementById("haut");
window.addEventListener("scroll", () => {
  boutonHaut.hidden = window.scrollY < 500;
});
boutonHaut.addEventListener("click", () => window.scrollTo({ top: 0 }));

// Affiche l'erreur d'un champ et indique s'il est valide
function verifier(champ, valide, message) {
  document.getElementById(`erreur-${champ.id}`).textContent = valide ? "" : message;
  champ.classList.toggle("invalide", !valide);
  return valide;
}

// Réservation
const formReservation = document.getElementById("form-reservation");
const nom = document.getElementById("nom");
const date = document.getElementById("date");
const personnes = document.getElementById("personnes");
const succes = document.getElementById("succes");

function dateDuJour() {
  const d = new Date();
  const mois = String(d.getMonth() + 1).padStart(2, "0");
  const jour = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mois}-${jour}`;
}

date.min = dateDuJour();

formReservation.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  succes.textContent = "";
  const lundi = new Date(`${date.value}T00:00`).getDay() === 1;
  const nombre = Number(personnes.value);
  const resultats = [
    verifier(nom, nom.value.trim().length >= 3, "Entrez au moins 3 caractères."),
    verifier(date, date.value >= dateDuJour() && !lundi, "Date future, sauf le lundi."),
    verifier(personnes, Number.isInteger(nombre) && nombre >= 1 && nombre <= 12, "Entre 1 et 12 personnes.")
  ];
  if (resultats.every(Boolean)) {
    succes.textContent = "Formulaire valide. Appelez-nous pour confirmer votre table.";
    formReservation.reset();
  }
});

// Contact : ouvre l'application e-mail avec le message prêt
const formContact = document.getElementById("form-contact");
const expediteur = document.getElementById("expediteur");
const email = document.getElementById("email");
const message = document.getElementById("message");

formContact.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  const resultats = [
    verifier(expediteur, expediteur.value.trim() !== "", "Entrez votre nom."),
    verifier(email, /^\S+@\S+\.\S+$/.test(email.value), "E-mail invalide."),
    verifier(message, message.value.trim().length >= 10, "Au moins 10 caractères.")
  ];
  if (resultats.every(Boolean)) {
    const corps = `${message.value}\n\n${expediteur.value} (${email.value})`;
    window.location.href = `mailto:contact@darelbenna.example?subject=Message du site&body=${encodeURIComponent(corps)}`;
  }
});