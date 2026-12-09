// ===== MENU TOGGLE FUNCTIONALITY =====
let menu = document.querySelector("#menu-btn");
let navbar = document.querySelector(".header .navbar");

menu.onclick = () => {
  menu.classList.toggle("fa-times"); // switch icon between bars (☰) and X
  navbar.classList.toggle("active"); // show/hide the navigation menu
};

// ===== CLOSE MENU WHEN SCROLLING =====
window.onscroll = () => {
  menu.classList.remove("fa-times");
  navbar.classList.remove("active");
};

const readToggle = document.getElementById("read-toggle");
const aboutExtra = document.getElementById("about-extra");

readToggle.addEventListener("click", () => {
  const isOpen = !aboutExtra.hidden;

  aboutExtra.hidden = isOpen;
  readToggle.textContent = isOpen ? "Lire plus" : "Lire moins";
  readToggle.setAttribute("aria-expanded", String(!isOpen));
});

/***********************************
 * CONTACT – WhatsApp + FormSubmit
 ***********************************/
// ⚠️ MODIFIE ICI AVEC TES VRAIES DONNÉES
// - Numéro WhatsApp: format international SANS "+"
const WHATSAPP_NUMBER = "213553741637";

// Références (le formulaire n’existe pas sur toutes les pages)
const form = document.getElementById("contactForm");
const whatsappBtn = document.getElementById("whatsappBtn");
const nom = document.getElementById("nom");
const prénom = document.getElementById("prénom");
const email = document.getElementById("email");
const tel = document.getElementById("tel");
const formation = document.getElementById("formation");
const message = document.getElementById("message");

// Safe-get value
const val = (el) => (el && el.value ? el.value.trim() : "");

// Construire le lien WhatsApp
function buildWhatsAppURL() {
  const lines = [
    "Bonjour, je souhaite m’inscrire à une formation.",
    "",
    `Nom: ${val(nom) || ""}`,
    `Prénom: ${val(prénom) || ""}`,
    `E-mail: ${val(email) || ""}`,
    `Téléphone: ${val(tel) || ""}`,
    `Formation: ${val(formation) || ""}`,
    `Message: ${val(message) || ""}`,
  ];
  const text = encodeURIComponent(lines.join("\n"));
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

// Appliquer le lien WhatsApp au(x) bouton(s)
function updateWhatsAppLink() {
  if (!whatsappBtn) return;
  whatsappBtn.href = buildWhatsAppURL();
}

// Init + live update (si le formulaire existe sur la page)
if (form) {
  // Pré-remplir formation depuis l’URL ?formation=...
  (function presetFormationFromURL() {
    const params = new URLSearchParams(location.search);
    const preset = params.get("formation");
    if (preset && formation) {
      // si l'option n'existe pas, on l’ajoute
      const exists = Array.from(formation.options).some(
        (o) => o.value === preset,
      );
      if (!exists) {
        const opt = document.createElement("option");
        opt.value = preset;
        opt.textContent = preset;
        formation.appendChild(opt);
      }
      formation.value = preset;
    }
  })();

  // Met à jour le lien WA selon les champs
  [nom, email, tel, formation, message].forEach((el) => {
    if (el) el.addEventListener("input", updateWhatsAppLink);
  });
  updateWhatsAppLink();
}

/****************************************
 * GALLERY – LightGallery + Filtres simples
 ****************************************/
(function () {
  const grid = document.getElementById("lightgallery");
  if (!grid) return;

  if (typeof lightGallery === "function") {
    lightGallery(grid, {
      selector: ".gitem",
      download: false,
      thumbnail: false,
      zoom: true,
      fullScreen: true,
    });
  }
})();
