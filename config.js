// ─────────────────────────────────────────────────────────────
//  RÉGLAGES DE LA PAGE — tout ce qui se modifie est ici.
//  Les durées sont en secondes. Un réglage supprimé reprend sa valeur par défaut.
//  [min, max] = une valeur tirée au hasard entre les deux à chaque fois.
// ─────────────────────────────────────────────────────────────
window.CONFIG = {

  // ═════════════ TEXTES PRINCIPAUX ═════════════
  surtitre: "Joy River & La Chatoune présentent",
  titre: "LAN IS BACK",
  sousTitre: "Oh oui, ça arrive!",
  message: "Le highlight de 2027",
  signature: "La Chatoune",

  // ═════════════ DATE ET LIEU ═════════════
  // Date et heure de l'événement (format AAAA-MM-JJTHH:MM:SS)
  date: "2027-01-15T17:00:00",
  // Lieu affiché sous la date (laisse "" pour ne rien afficher)
  lieu: "",

  // ═════════════ JEUX AU PROGRAMME ═════════════
  // Encart sur le côté de l'écran. Un nom par ligne, entre guillemets, suivi d'une virgule.
  // Laisse la liste vide ([]) pour retirer l'encart.
  jeux: [
    "Schedule I",
    "Chained Beasts",
    "Sker Ritual",
    "Project Zomboid",
    "Ravenswatch"
  ],
  panneauJeux: {
    cote: "droite",          // "droite" ou "gauche" (sur mobile, il se replie toujours en bouton en haut à droite)
    surbrillance: 1.6,       // un jeu est mis en avant à tour de rôle, toutes les X secondes (0 = jamais)
    glitch: true,            // un nom bugue de temps en temps
  },

  // ═════════════ COMPTE À REBOURS ═════════════
  compte: {
    arriveeDuree: 20,      // temps pour venir du fond jusqu'à sa taille finale
    arriveeDelai: 1.6,      // attente avant qu'il commence à arriver
    devantLesHeros: true,   // true : les héros passent derrière ; false : ils passent devant
  },

  // ═════════════ MUSIQUE ET SONS ═════════════
  // Musique de fond : nom du fichier déposé dans le dossier "music" ("" = pas de musique).
  musique: "Joy River, La Chatoune.mp3",
  volume: 0.5,              // volume de la musique (0 à 1)
  volumeEffets: 0.35,       // volume des bruitages : explosions, combos… (0 = muets)

  // ═════════════ HYPERDRIVE (bonus de points) ═════════════
  // Se charge en dégommant des héros. Une fois utilisé, il faut le recharger.
  herosPourHyperdrive: 30,         // nombre de héros à dégommer pour (re)charger l'hyperdrive
  hyperdrive: {
    actif: true,                   // false : pas d'hyperdrive du tout
    duree: 5,                      // durée de l'hyperdrive (la jauge se vide pendant ce temps)
    vitesse: 6,                    // accélération du décor et des héros (1 = normal)
    multiplicateurPoints: 2,       // points multipliés pendant l'hyperdrive
    multiplicateurPersonnages: 3,  // nombre max de héros multiplié pendant l'hyperdrive
    rotation: 4,                   // inclinaison de la caméra, en degrés (0 = pas de roulis)
    accelerationMusique: 1.03,     // vitesse de la musique pendant l'hyperdrive (1 = normale)
    etouffement: 900,              // musique étouffée : plus c'est bas, plus c'est sourd (en Hz, 20000 = aucun effet)
  },

  // ═════════════ SURPRISE (quand la jauge de score est pleine) ═════════════
  // Tout se coupe, effet de vieille télé, puis ce son est joué.
  fin: {
    son: "révélation.mp3",      // fichier du dossier "music" ("" = aucun son)
    volume: 1,
    neige: 1.5,                    // durée de la neige (télé sans signal) avant que l'écran s'éteigne
    rejouer: true,                 // affiche un bouton pour rallumer et rejouer quand le son est fini

    // Silhouette sombre qui apparaît dans le noir, une fois l'écran éteint
    afficherSilhouette: true,
    silhouette: "",                // image du dossier "assets" ("" = silhouette encapuchonnée générée)
    silhouetteSombre: true,        // assombrit l'image pour n'en garder que la forme noire
    silhouetteDelai: 2,            // temps dans le noir avant qu'elle commence à apparaître
    silhouetteApparition: 6,       // durée de son apparition (lente)
    silhouetteOpacite: 0.95,       // visibilité finale (0 à 1)
    silhouetteTaille: 0.88,        // hauteur par rapport à l'écran (1 = toute la hauteur)
    contreJour: 0.45,              // lueur derrière elle pour la détacher du noir (0 = aucune)
    yeux: true,                    // deux yeux pâles s'allument (silhouette générée uniquement)
  },

  // ═════════════ PERSONNAGES ═════════════
  // Fichiers du dossier "assets". Pour en ajouter un, dépose le fichier dans "assets" et ajoute une ligne ici.
  //   regarde : sens dans lequel le personnage regarde sur l'image d'origine,
  //             "gauche" ou "droite" → il est retourné pour regarder là où il dérive ;
  //             "face" → il n'est jamais retourné.
  //   type: "geant" → ne fonce pas vers toi : surgit, immense, derrière l'horizon (JACKPOT).
  // Une même image n'est jamais affichée deux fois en même temps (sauf en hyperdrive).
  images: [
    { fichier: "Druide ancien au bâton d’or.png", regarde: "gauche" },
    { fichier: "Guerrier pixel chevauchant un ours enragé.png", regarde: "gauche" },
    { fichier: "absolum.png", regarde: "gauche" },
    { fichier: "project_zomboid.png", regarde: "gauche" },
    { fichier: "RL.png", regarde: "gauche" },
    { fichier: "phoenix.png", regarde: "face" },
    { fichier: "pubg.png", regarde: "gauche" },
    { fichier: "riskofrain.png", regarde: "gauche" },
    { fichier: "vrising.png", regarde: "face" },
    { fichier: "arcraider.png", regarde: "gauche" },
    { fichier: "crabe.png", regarde: "gauche" },
    { fichier: "hellcard.png", regarde: "droite" },
    { fichier: "ato.webp", regarde: "droite" },
    { fichier: "domekeeper.webp", regarde: "face" },
    // Géants : un seul à la fois, tiré au hasard
    { fichier: "benji.png", type: "geant" },
    // pikachu-detoure.png = pickachu.png avec le fond (damier blanc) retiré
    { fichier: "pikachu-detoure.png", type: "geant" },
  ],

  // Nombre maximum de personnages à l'écran en même temps
  maxPersonnages: 10,

  personnages: {
    apparition: [0.2, 1],        // temps entre deux apparitions
    apparitionHyper: [0.1, 0.25], // idem pendant l'hyperdrive
    vitesse: 1,                    // vitesse à laquelle ils foncent vers toi (1 = normal)
    taille: [1.7, 2.6],            // taille (en "mètres" du monde 3D)
    volants: 0.28,                 // part des héros qui volent au lieu de marcher (0 à 1)
    ecartement: 6,                 // écart max par rapport au centre de la route
    derive: 1.4,                   // vitesse max de dérive gauche/droite
    distance: 60,                  // distance d'où ils partent (plus grand = plus loin)
  },

  geant: {
    intervalle: [18, 35],   // temps entre deux apparitions du géant
    premierApres: 9,        // première apparition après l'ouverture
    hauteur: 0.92,          // hauteur par rapport au ciel (1 = touche le haut de l'écran)
    duree: [7, 9.5],        // temps qu'il reste à l'écran
    points: 1000,           // points du JACKPOT (avant combo)
  },

  // ═════════════ SCORE ═════════════
  score: {
    objectif: 100000,  // score à atteindre pour remplir la jauge et déclencher la surprise
    points: 100,      // points par héros (avant combo)
    comboMax: 12,     // combo maximum
    delaiCombo: 1.8,  // temps max entre deux coups pour enchaîner le combo
    record: true,     // garde le meilleur score dans le navigateur
  },

  // ═════════════ EFFETS ═════════════
  effets: {
    tremblement: 0.5,               // force des secousses d'écran (0 = aucune)
    flash: true,                  // flashs blancs (combos, jackpot, hyperdrive)
    morceaux: 20,                  // nombre de colonnes de morceaux quand un héros explose
    confettis: 1,                 // quantité de confettis (0 = aucun)
    crt: 0.2,                     // intensité des lignes de télé cathodique (0 = aucune)
    glitchTitre: true,            // le titre bugue de temps en temps
    glitchIntervalle: [2.5, 6],   // temps entre deux glitchs
  },

  // ═════════════ DÉCOR ═════════════
  decor: {
    horizon: 0.6,           // hauteur de l'horizon (0 = haut de l'écran, 1 = bas)
    tailleSoleil: 0.24,     // taille du soleil
    vitesseGrille: 7,       // vitesse de défilement du sol
    espacementGrille: 2.5,  // écart entre les lignes du sol
    etoiles: 1,             // quantité d'étoiles (0 = aucune)
    montagnes: true,        // affiche les montagnes
    hauteurMontagnes: 1,    // hauteur des montagnes (1 = normal)
  },

  // ═════════════ COULEURS ═════════════
  couleurs: {
    rose: "#ff3fd0",        // néons roses
    neon: "#ff4fd8",        // surtitre, libellés
    cyan: "#3ff4ff",        // boutons, chiffres, viseur
    soleil: "#ffe35a",      // date, jackpot
    texte: "#f3e9ff",       // texte principal
    discret: "#b9a6e0",     // texte secondaire
    nuit: "#05000d",        // fond de page
    ciel: ["#07001a", "#260a52", "#7a1a7c", "#ff3f9a"],  // du haut vers l'horizon
    sol: ["#2a0650", "#05000d"],                          // de l'horizon vers le bas
    disqueSoleil: ["#fff27a", "#ffa43a", "#ff2d95"],      // du haut vers le bas du soleil
    grille: "#ff3fd0",
    montagnesFond: "#3b0f63",
    montagnesAvant: "#150330",
    cretes: "#3ff4ff",
  },

  // ═════════════ TOUS LES AUTRES TEXTES ═════════════
  // {score}, {cible}, {touches}, {heros}, {combo}, {multi} sont remplacés automatiquement.
  textes: {
    lancement: "Lancement dans",
    unites: ["jours", "heures", "min", "sec"],
    fini: "C'EST L'HEURE !",
    finiLibelle: "La LAN a commencé",
    hyperdrive: "⚡ Hyperdrive ⚡",
    son: "♪ Son",
    muet: "♪ Muet",
    introTitre: "INSERT COIN",
    introBouton: "▶ Lancer la partie",
    introNote: "avec le son, c'est mieux",
    jaugeScore: "OBJECTIF · {score} / {cible}",
    hyperCharge: "Hyperdrive · {touches}/{heros} héros",
    sansHyper: "Dégomme les héros qui foncent sur toi",
    hyperPret: "Hyperdrive prêt — appuie sur le bouton !",
    hyperActif: "HYPERDRIVE · points x{multi}",
    debloque: "HYPERDRIVE PRÊT",
    finTexte: "",                     // texte affiché sur l'écran éteint ("" = rien)
    rallumer: "↻ Rallumer la télé",
    jeuxTitre: "Au programme",
    jeuxBouton: "🎮 Jeux",          // bouton qui ouvre l'encart sur mobile
    jackpot: "JACKPOT !",
    combo: "COMBO x{combo}",
    bandeau: "HYPERDRIVE ✦ ",
  },
};
