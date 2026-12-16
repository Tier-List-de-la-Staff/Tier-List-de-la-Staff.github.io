// Configuration de la tier list « Wustiverse ».
window.TIERLIST = {
  id: "wustiverse",
  titre: "Le Wustiverse",
  consigne: "Touchez une image pour l'afficher en grand et la classer, ou glissez-la directement dans un tier.",
  mots: { un: "un Wüst", ce: "ce Wüst", pluriel: "Wüst" },
  // Le nom est déjà écrit sur chaque image.
  afficherNoms: false,
  // Propre à cette liste (assets/zoom.js) : vignettes plus grandes et affichage en grand au clic.
  grandesImages: true,
  tiers: [
    { id: "goat",     nom: "Le GOAT du conseil",                      court: "GOAT du conseil",   couleur: "#ff7f7f" },
    { id: "legende",  nom: "Partner de légende",                      court: "Partner de légende", couleur: "#ffbf7f" },
    { id: "wust",     nom: "Un Philippe Wüst qui Wüst",               court: "Qui Wüst",          couleur: "#ffdf7f" },
    { id: "mission",  nom: "À mettre sur une autre mission",          court: "Autre mission",     couleur: "#ffff7f" },
    { id: "vendredi", nom: "À ne surtout pas croiser un vendredi à 18 h", court: "Vendredi 18 h", couleur: "#bfff7f" }
  ],
  elements: [
    { nom: "Philippe Wüst", image: "img/philippe-wust.jpg", grande: "img/grand/philippe-wust.jpg" },
    { nom: "Philanthrope Wüst", image: "img/philanthrope-wust.jpg", grande: "img/grand/philanthrope-wust.jpg" },
    { nom: "Philippe Chewing Gum Wüst", image: "img/philippe-chewing-gum-wust.jpg", grande: "img/grand/philippe-chewing-gum-wust.jpg" },
    { nom: "Philippe Düst", image: "img/philippe-dust.jpg", grande: "img/grand/philippe-dust.jpg" },
    { nom: "Philippe Würtz", image: "img/philippe-wurtz.jpg", grande: "img/grand/philippe-wurtz.jpg" },
    { nom: "Philippe Wüst Disney", image: "img/philippe-wust-disney.jpg", grande: "img/grand/philippe-wust-disney.jpg" },
    { nom: "Philippe Wüstache", image: "img/philippe-wustache.jpg", grande: "img/grand/philippe-wustache.jpg" },
    { nom: "Philippe Wüstafari", image: "img/philippe-wustafari.jpg", grande: "img/grand/philippe-wustafari.jpg" },
    { nom: "Philippe Wüstagram", image: "img/philippe-wustagram.jpg", grande: "img/grand/philippe-wustagram.jpg" },
    { nom: "Philippe Wüstinator", image: "img/philippe-wustinator.jpg", grande: "img/grand/philippe-wustinator.jpg" },
    { nom: "Philippe Wüstini", image: "img/philippe-wustini.jpg", grande: "img/grand/philippe-wustini.jpg" },
    { nom: "Philippe Wüstiti", image: "img/philippe-wustiti.jpg", grande: "img/grand/philippe-wustiti.jpg" },
    { nom: "Philippe Wüstival", image: "img/philippe-wustival.jpg", grande: "img/grand/philippe-wustival.jpg" },
    { nom: "Philippe Wüstminster", image: "img/philippe-wustminster.jpg", grande: "img/grand/philippe-wustminster.jpg" },
    { nom: "Philosophe Wüst", image: "img/philosophe-wust.jpg", grande: "img/grand/philosophe-wust.jpg" }
  ]
};
