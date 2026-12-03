const galerie = document.getElementById("galerie");
const filtres = document.getElementById("filtres");
const zoom = document.getElementById("zoom");

function el(nom, parent, texte) {
  const e = document.createElement(nom);
  if (texte) e.textContent = texte;
  parent.appendChild(e);
  return e;
}

function afficherProjets() {
  if (typeof PROJETS === "undefined") {
    galerie.textContent = "Erreur dans projets.js : vérifiez les deux signes ` de la liste.";
    return;
  }
  galerie.textContent = "";
  const boutons = [];
  function bouton(titre, dossier) {
    const b = el("button", filtres, titre);
    boutons.push(b);
    b.onclick = () => {
      boutons.forEach(x => x.classList.toggle("actif", x === b));
      galerie.querySelectorAll("figure").forEach(f => f.hidden = dossier !== "" && f.dataset.d !== dossier);
    };
    return b;
  }
  bouton("Tous", "").classList.add("actif");

  PROJETS.split("\n").forEach(ligne => {
    const [titre, dossier, nombre] = ligne.split("|").map(x => (x || "").trim());
    const total = parseInt(nombre, 10);
    if (!titre || !dossier || !(total > 0)) return;   // ligne incomplète : ignorée
    bouton(titre, dossier);
    for (let n = 1; n <= Math.min(total, 200); n++) {
      const f = el("figure", galerie);
      f.dataset.d = dossier;
      const img = el("img", f);
      img.alt = "Maquette " + titre + " au Maroc - photo " + n;
      img.loading = "lazy";
      img.onerror = () => f.remove();                  // photo absente : masquée
      img.src = "images/" + encodeURIComponent(dossier) + "/image-" + encodeURIComponent(dossier) + "-" + n + ".jpg";
      img.onclick = () => { zoom.firstElementChild.nextElementSibling.src = img.src; zoom.hidden = false; };
      el("figcaption", f, titre);
    }
  });
}
afficherProjets();

zoom.onclick = () => zoom.hidden = true;
document.addEventListener("keydown", e => { if (e.key === "Escape") zoom.hidden = true; });

const menu = document.getElementById("menu");
const nav = document.querySelector("nav");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("ouvert"));
nav.onclick = () => { nav.classList.remove("ouvert"); menu.setAttribute("aria-expanded", false); };

document.getElementById("devis").onsubmit = e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const texte = `Bonjour, je suis ${d.get("nom")} (${d.get("ville")}). Projet : ${d.get("type")}. ${d.get("message")}`;
  const numero = typeof WHATSAPP === "undefined" ? "" : WHATSAPP;
  window.open("https://wa.me/" + numero + "?text=" + encodeURIComponent(texte), "_blank", "noopener");
};

document.getElementById("annee").textContent = new Date().getFullYear();
