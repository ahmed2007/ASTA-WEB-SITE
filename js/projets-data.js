// Données du portfolio — source unique pour la grille et la fiche détaillée.
// Chaque projet a un seul type (categories[0]) et une liste de missions réalisées (missions).
window.ASTA_CATEGORIES = {
  tertiaire: 'Tertiaire',
  residentiel: 'Résidentiel',
  rehabilitation: 'Réhabilitation',
  public: 'Équipement public',
};

window.ASTA_PROJETS = [
  {
    id: 'centre-medical-roissy',
    titre: 'Centre médical',
    support: 'Perspective 3D',
    categories: ['tertiaire'],
    lieu: 'Roissy-en-Brie (77)',
    image: 'img/centre-medical-roissy.jpg',
    alt: 'Vue aérienne 3D du centre médical, de son auvent en bois et des deux rues bordant la parcelle',
    resume: 'À l’angle de deux rues, un auvent en bois marque l’entrée du centre médical.',
    description: 'À Roissy-en-Brie, le centre médical reprend les toitures en pente et les façades claires des maisons voisines. Un auvent en bois s’avance vers la rue et signale l’entrée depuis le carrefour. Derrière la haie, un arbre de haute tige ponctue le parvis. La vue aérienne montre comment le bâtiment s’inscrit dans le quartier pavillonnaire.',
    points: ['Parcelle d’angle', 'Entrée sous auvent', 'Toitures à deux pans'],
    missions: [],
  },
  {
    "id": "maison-roissy",
    "titre": "Maison sous les tuiles",
    "categories": [
      "residentiel"
    ],
    "lieu": "Roissy-en-Brie (77)",
    "support": "Perspective 3D",
    "image": "img/maison-roissy.jpg",
    "alt": "Façade sur rue avec un balcon filant, une large lucarne et des toits de tuiles rouges",
    "resume": "Une lucarne large et basse reprend la ligne du balcon au-dessus du jardin.",
    "description": "Depuis la rue, deux lignes horizontales se répondent. La première suit le garde-corps du balcon, la seconde souligne la lucarne qui traverse la toiture. Sur le côté, un pignon plus étroit marque le passage vers la cour.",
    "points": [
      "Balcon filant",
      "Lucarne en toiture",
      "Accès latéral à la cour"
    ],
    "missions": []
  },
  {
    "id": "parvis",
    "titre": "Le chemin du parvis",
    "categories": [
      "public"
    ],
    "lieu": "",
    "support": "Perspective 3D",
    "image": "img/parvis.jpg",
    "alt": "Perspective aérienne du chemin piéton qui traverse le jardin entre le stationnement et la mosquée",
    "resume": "Depuis le parking, une allée claire traverse le jardin et conduit les piétons vers la mosquée.",
    "description": "Dans le prolongement du passage piéton, l’allée dessine une ligne droite entre les pelouses. Deux rectangles sombres encadrent le chemin à mi-parcours. De part et d’autre, les voies suivent une courbe et s’écartent de cet axe central.",
    "points": [
      "Accès à la mosquée",
      "Traversée piétonne",
      "Séparation des circulations"
    ],
    "missions": []
  },
  {
    "id": "maison-lagny",
    "titre": "Deux pignons sur rue",
    "categories": [
      "residentiel"
    ],
    "lieu": "Lagny-sur-Marne (77)",
    "support": "Perspective 3D",
    "image": "img/maison-lagny.jpg",
    "alt": "Maison à toiture sombre avec deux avancées à pignon, l’une blanche et l’autre grise",
    "resume": "Deux avancées de largeurs différentes encadrent l’entrée de la maison.",
    "description": "À gauche, un cadre blanc suit la pente du toit et abrite un petit balcon. À droite, un pignon gris descend jusqu’au sol. Les garde-corps sombres et les hautes fenêtres relient ces deux parties de la façade.",
    "points": [
      "Jeu de retraits",
      "Baies verticales",
      "Contraste des parements"
    ],
    "missions": []
  },
  {
    id: 'escalier-gabes',
    titre: 'Un escalier dans la lumière',
    categories: ['rehabilitation'],
    lieu: 'Gabès, Tunisie',
    support: 'Perspective IA',
    ia: true,
    image: 'img/escalier-gabes-ia.jpg',
    alt: 'Perspective IA de deux volées de marches en pierre claire éclairées à travers un claustra en terre cuite.',
    resume: 'À Gabès, un claustra en terre cuite pourrait filtrer la lumière au fil des marches.',
    description: 'Cette perspective générée par IA explore une ambiance possible à partir de la coupe de l’escalier. La lumière traverse le claustra et dessine des motifs sur le mur du palier. Une main courante en bois accompagne le changement de direction des marches. La pierre claire, le bois et la terre cuite sont des propositions de finition.',
    points: ['Deux volées et un palier', 'Lumière latérale filtrée', 'Garde-corps à barreaux fins'],
    missions: [],
  },
  {
    id: 'releve-vaudoy',
    titre: 'Maison de village en Brie',
    categories: ['rehabilitation'],
    lieu: 'Vaudoy-en-Brie (77)',
    support: 'Perspective IA',
    ia: true,
    image: 'img/releve-vaudoy-ia.jpg',
    alt: 'Perspective IA d’une façade claire avec des volets vert sauge, une double porte en bois et un auvent en tuiles.',
    resume: 'Une proposition de façade qui conserve le rythme des ouvertures et redonne sa place à l’entrée.',
    description: 'Cette perspective générée par IA reprend la disposition des ouvertures relevées sur rue. À côté de la grande porte en bois, un auvent en tuiles souligne l’entrée de la maison. L’enduit clair et les volets vert sauge illustrent une palette de rénovation possible.',
    points: ['Ouvertures existantes', 'Auvent au-dessus du seuil', 'Menuiseries en bois proposées'],
    missions: [],
  }
];
