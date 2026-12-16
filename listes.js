// Les tier lists affichées sur la page d'accueil, dans cet ordre.
// dossier     : le nom du dossier de la tier list (le plus simple : le même que son "id" dans config.js)
// statut      : petit badge sur la carte, par exemple "Ouvert" ou "Nouveau"
// type        : "jeu" pour un jeu (boutons « Jouer » et « Voir le classement » vers classement.html) ; à omettre pour une tier list
// actif       : true = visible dans le menu, false = masqué (la ligne peut être omise : visible par défaut)
window.LISTES = [
  {
    dossier: "chanson-francaise",
    titre: "Chanson française",
    description: "Les artistes d'ici, des légendes vivantes aux surcôtés. Glisse les photos dans le bon tier.",
    statut: "Ouvert",
    actif: true
  },
  {
    dossier: "musique-actuelle",
    titre: "Musique actuelle",
    description: "Pop, rap, électro : les têtes d'affiche françaises des années 2000 à aujourd'hui.",
    statut: "Nouveau",
    actif: false
  },
  {
    dossier: "fruits",
    titre: "Meilleurs fruits",
    description: "De la fraise à la noix de coco : quel fruit mérite la première place ? Un seul peut gagner.",
    statut: "Nouveau",
    actif: true
  },
  {
    dossier: "fraude-detournement",
    titre: "Fraude et détournement de fonds",
    description: "Du génie de l'escroquerie au petit joueur : qui mérite la première place ? Un seul Goat.",
    statut: "Nouveau",
    actif: true
  },
  {
    dossier: "arrondissements-paris",
    titre: "Arrondissements de Paris",
    description: "Du 1er au 20e : lequel est le meilleur, et lequel tu fuis ? Un seul gagnant, un seul à éviter.",
    statut: "Nouveau",
    actif: true
  },
  {
    dossier: "villes-france",
    titre: "Villes de France",
    description: "De Paris à Basse-sur-le-Rupt : quelle ville mérite le S, et laquelle tu fuis ?",
    statut: "Nouveau",
    actif: true
  },
  {
    dossier: "cadavre-exquis",
    type: "jeu",
    titre: "Cadavre exquis",
    description: "Le front de l'un, les yeux d'un autre, le nez et la bouche de deux autres : fabrique ta créature, envoie-la, puis vote pour la meilleure.",
    statut: "Nouveau",
    actif: true
  },
  {
    dossier: "qui-se-cache",
    type: "jeu",
    titre: "Qui se cache ?",
    description: "Jeu d'Halloween : devine quel collègue se cache sous chaque fantôme.",
    statut: "Halloween",
    actif: true
  },
  {
    dossier: "patisseries",
    titre: "Meilleures pâtisseries",
    description: "De l'éclair au Paris-Brest : quelle pâtisserie mérite la première place ? Une seule gagne.",
    statut: "Nouveau",
    actif: true
  },
  {
    dossier: "emissions-tv",
    titre: "Émissions de TV",
    description: "Du prime inratable à l'émission guez : classe les programmes qui ont marqué la télé française.",
    statut: "Nouveau",
    actif: true
  },
  {
    dossier: "bangers-oublies",
    titre: "Bangers oubliés",
    description: "Les tubes qu'on écoutait sur l'iPod Nano : lequel est l'ultime banger, lequel est rincé ?",
    statut: "Nouveau",
    actif: true
  },
  {
    dossier: "wustiverse",
    titre: "Le Wustiverse",
    description: "Quinze versions de Philippe Wüst, du GOAT du conseil à celui qu'on fuit le vendredi à 18 h.",
    statut: "Nouveau",
    actif: true
  }
];
