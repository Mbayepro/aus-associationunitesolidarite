/**
 * FICHIER DE CONTENU UNIQUE DU SITE VITRINE AUS
 *
 * Pour ajouter ou modifier des informations, des actions, des actualités, des photos
 * ou des vidéos, modifiez simplement les données ci-dessous.
 * Aucun composant technique n'a besoin d'être retouché !
 */

export interface ActionItem {
  id: string;
  title: string;
  date: string;
  formattedDate: string;
  location: string;
  image: string;
  summary: string;
  description: string;
  category: "Santé" | "Jeunesse" | "Citoyenneté" | "Solidarité" | "Développement";
  partners?: string[];
  specialties?: string[];
  status: "À venir" | "Réalisée" | "En cours";
  highlight?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  author: string;
  category: string;
  summary: string;
  content: string;
  image: string;
  readTime: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Santé" | "Jeunesse" | "Citoyenneté" | "Communauté";
  image: string;
  caption: string;
  date: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  url: string; // URL directe ou lien d'intégration de Reel Facebook ou vidéo
  type: "facebook-reel" | "facebook-video" | "youtube" | "generic";
  date: string;
  thumbnail?: string;
}

export interface PartnerItem {
  name: string;
  role: string;
  logoText: string;
  logoImage?: string;
  description?: string;
}

export interface CommissionPole {
  title: string;
  role: string;
  description: string;
  icon: "users" | "stethoscope" | "sparkles" | "heart";
}

export interface StatItem {
  value: string;
  label: string;
  subtext: string;
  icon: "users" | "heart" | "stethoscope" | "award" | "map-pin" | "calendar";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Adhésion & Bénévolat" | "Santé & Actions" | "Dons & Soutien" | "Organisation";
}

export interface DonationConfig {
  title: string;
  subtitle: string;
  waveNumber: string;
  waveNumberSecondary?: string;
  waveRecipient: string;
  orangeMoneyNumber: string;
  orangeMoneyNumberSecondary?: string;
  orangeMoneyRecipient: string;
  phoneDisplay: string;
  impactExamples: {
    amount: string;
    description: string;
  }[];
  transparencyNote: string;
}

export interface AssociationContent {
  meta: {
    siteName: string;
    fullName: string;
    acronym: string;
    slogans: string[];
    description: string;
    keywords: string[];
    url: string;
  };
  contact: {
    phone: string;
    phoneSecondary?: string;
    phoneDisplay: string;
    email: string;
    address: string;
    commune: string;
    departement: string;
    pays: string;
    facebookUrl: string;
    facebookDisplayName: string;
    whatsappNumber: string; // Sans le + ni espaces pour lien API wa.me
    whatsappNumberSecondary?: string;
    whatsappMessageIntro: string;
    googleMapsSearchUrl: string;
  };
  hero: {
    badge: string;
    title: string;
    highlight: string;
    subtitle: string;
    primaryButtonText: string;
    secondaryButtonText: string;
    emergencyCallout: string;
  };
  about: {
    historyTitle: string;
    historyParagraphs: string[];
    missionTitle: string;
    mission: string;
    vision: string;
    values: {
      title: string;
      description: string;
      color: "blue" | "red" | "orange" | "green";
      icon: string;
    }[];
  };
  stats: StatItem[];
  actions: ActionItem[];
  news: NewsItem[];
  gallery: GalleryItem[];
  videos: VideoItem[];
  partners: PartnerItem[];
  commissions: CommissionPole[];
  join: {
    title: string;
    subtitle: string;
    volunteerBenefits: string[];
    rolesAvailable: string[];
  };
  donations: DonationConfig;
  faq: FaqItem[];
}

export const content: AssociationContent = {
  meta: {
    siteName: "AUS – Association pour l'Unité et la Solidarité",
    fullName: "Association pour l'Unité et la Solidarité",
    acronym: "AUS",
    slogans: ["Unis pour un impact durable", "AUS en action"],
    description:
      "Site officiel de l'Association pour l'Unité et la Solidarité (AUS), basée dans la Banlieue au Sénégal. Actions communautaires, consultations médicales gratuites, citoyenneté et épanouissement de la jeunesse.",
    keywords: [
      "AUS",
      "Association pour l'Unité et la Solidarité",
      "Association Unité Solidarité",
      "Banlieue Dakar",
      "Yeumbeul",
      "Diamalaye",
      "Sénégal",
      "Santé solidaire",
      "Consultation médicale gratuite",
      "Bokk Xalaat",
      "Jeunesse Sénégal",
      "Impact Hub Dakar",
      "Engage Sénégal",
    ],
    url: "https://associationpourluniteetlasolidarite.com",
  },

  contact: {
    phone: "+221762937754",
    phoneSecondary: "+221771576755",
    phoneDisplay: "76 293 77 54 / 77 157 67 55",
    email: "ausyeumbeulnord@gmail.com",
    address: "Banlieue (Yeumbeul)",
    commune: "Yeumbeul",
    departement: "Banlieue de Dakar",
    pays: "Sénégal",
    facebookUrl: "https://www.facebook.com/profile.php?id=100054573154913",
    facebookDisplayName: "Association pour l'Unité et la Solidarité - AUS",
    whatsappNumber: "221762937754",
    whatsappNumberSecondary: "221771576755",
    whatsappMessageIntro:
      "Bonjour AUS, je souhaite vous contacter au sujet de vos actions communautaires dans la Banlieue.",
    googleMapsSearchUrl: "https://maps.google.com/?q=Yeumbeul+Dakar+Senegal",
  },

  hero: {
    badge: "Basée & active dans la Banlieue",
    title: "Unis pour un impact",
    highlight: "durable & solidaire",
    subtitle:
      "L'Association pour l'Unité et la Solidarité (AUS) mobilise les énergies citoyennes dans la Banlieue pour la santé gratuite, l'éducation, le civisme et le développement socio-communautaire.",
    primaryButtonText: "Nous rejoindre",
    secondaryButtonText: "Voir nos actions",
    emergencyCallout:
      "Grand succès de la Journée Médicale Gratuite du 10 Octobre à l'École Aliou Kébé : découvrez le bilan et les vidéos !",
  },

  about: {
    historyTitle: "Notre histoire et notre ancrage dans la Banlieue",
    historyParagraphs: [
      "Née de la volonté citoyenne de jeunes engagés, l'AUS (Association pour l'Unité et la Solidarité) est basée dans la Banlieue et déploie ses actions de proximité pour apporter des réponses concrètes et bienveillantes aux défis quotidiens des populations.",
      "À travers toute la Banlieue, notre engagement s'articule autour de piliers fondamentaux : la santé préventive et curative accessible gratuitement, l'accompagnement citoyen de la jeunesse, la cohésion sociale et le soutien aux familles vulnérables.",
      "Guidés par notre devise « Unis pour un impact durable » et notre dynamique « AUS en action », nous faisons de la solidarité fraternelle le moteur de l'action communautaire.",
    ],
    missionTitle: "Notre Mission & Notre Vision",
    mission:
      "Fédérer les forces vives de la Banlieue pour promouvoir le bien-être communautaire, faciliter l'accès aux soins de santé gratuits, encourager l'émancipation citoyenne des jeunes et bâtir une solidarité agissante et pérenne.",
    vision:
      "Une communauté unie, solidaire, éduquée et en bonne santé, où chaque citoyen devient un acteur engagé du progrès partagé.",
    values: [
      {
        title: "Unité",
        description:
          "Resserrer les liens fraternels entre toutes les couches sociales, les générations et les quartiers de la Banlieue.",
        color: "blue",
        icon: "users",
      },
      {
        title: "Solidarité",
        description:
          "Agir avec bienveillance et altruisme auprès des familles démunies, des malades, des enfants et des personnes âgées.",
        color: "red",
        icon: "heart",
      },
      {
        title: "Santé",
        description:
          "Organiser des dépistages, consultations gratuites, sensibilisations bucco-dentaires et dons de médicaments pour préserver la vie.",
        color: "green",
        icon: "stethoscope",
      },
      {
        title: "Jeunesse",
        description:
          "Valoriser les compétences, le leadership et l'engagement citoyen de la jeunesse pour en faire le moteur du développement local.",
        color: "orange",
        icon: "sparkles",
      },
      {
        title: "Développement",
        description:
          "Promouvoir des initiatives durables, l'éducation environnementale et les projets à fort impact communautaire.",
        color: "blue",
        icon: "globe",
      },
    ],
  },

  stats: [
    {
      value: "100%",
      label: "Soins & Médicaments Gratuits",
      subtext: "Consultations et ordonnances offertes sans frais aux patients",
      icon: "heart",
    },
    {
      value: "5",
      label: "Spécialités médicales",
      subtext: "Dentaire, médecine générale, gériatrie, pédiatrie, gynécologie",
      icon: "stethoscope",
    },
    {
      value: "Banlieue",
      label: "Zone d'intervention",
      subtext: "Actions de terrain au service des populations de la Banlieue",
      icon: "map-pin",
    },
    {
      value: "100%",
      label: "Engagement bénévole",
      subtext: "Praticiens, étudiants UCAD et membres dévoués sur le terrain",
      icon: "award",
    },
  ],

  actions: [
    {
      id: "journee-medicale-gratuite-2026",
      title: "Journée de consultation médicale gratuite & Don de médicaments",
      date: "2026-10-10",
      formattedDate: "Samedi 10 Octobre 2026",
      location: "École Aliou Kébé près du Poste de Santé de Diamalaye (Terrain Bokk Xalaat)",
      image: "/images/action-medicale.jpg",
      summary:
        "Grande journée de santé communautaire ayant offert des consultations gratuites multidisciplinaires et une distribution gracieuse de médicaments.",
      description:
        "Organisée avec un immense succès par l'AUS en étroite collaboration avec la promotion sortante d'Odontologie de l'UCAD et le Poste de Santé de Diamalaye. Les populations de Yeumbeul Nord ont bénéficié de consultations et soins spécialisés sans frais assurés par des praticiens bénévoles dévoués, accompagnés d'un don direct de médicaments prescrits.",
      category: "Santé",
      partners: [
        "Promotion sortante d'Odontologie UCAD",
        "Poste de Santé de Diamalaye",
        "École Aliou Kébé",
      ],
      specialties: [
        "Chirurgie dentaire (soins, extractions, détartrage)",
        "Médecine générale",
        "Gériatrie (santé des aînés)",
        "Gynécologie & santé maternelle",
        "Pédiatrie (santé infantile)",
        "Dons gracieux de médicaments essentiels",
      ],
      status: "Réalisée",
      highlight: true,
    },
    {
      id: "sante-solidaire-sourire-sain",
      title: "Santé solidaire : un sourire sain, un avenir serein",
      date: "2026-06-15",
      formattedDate: "Campagne 2026",
      location: "Écoles élémentaires et Daaras de Yeumbeul Nord",
      image: "/images/action-sourire.jpg",
      summary:
        "Sensibilisation intensive à l'hygiène bucco-dentaire des enfants, distribution de kits de brossage et dépistage précoce des caries.",
      description:
        "Initiative majeure de santé préventive soutenue par le Fonds Yaakaar (Impact Hub Dakar). Ce programme forme les élèves, les maîtres coraniques et les parents aux bons réflexes d'hygiène buccale, procède à des examens buccaux et dote chaque enfant d'un kit complet brosse-dentifrice pour garantir un sourire éclatant et un avenir en pleine santé.",
      category: "Santé",
      partners: [
        "Fonds Yaakaar",
        "Impact Hub Dakar",
        "Odontologie UCAD",
      ],
      specialties: [
        "Éducation à l'hygiène bucco-dentaire",
        "Distribution de kits de brossage",
        "Dépistage des caries et affections de gencives",
      ],
      status: "Réalisée",
      highlight: true,
    },
    {
      id: "grand-panel-citoyen-yeumbeul",
      title: "Grand Panel Citoyen : Dialogue Structuré & Participation de la Jeunesse",
      date: "2026-04-20",
      formattedDate: "Rencontre Citoyenne",
      location: "Salle polyvalente / Foyer des jeunes de Yeumbeul Nord",
      image: "/images/action-panel.jpg",
      summary:
        "Construction d'un cadre de dialogue structuré et concerté autour des enjeux de la jeunesse et de la participation citoyenne locale.",
      description:
        "En partenariat avec l'initiative citoyenne Engage Sénégal, ce grand panel a rassemblé associations de jeunesse, notables, élus territoriaux et acteurs de la société civile pour co-construire une feuille de route sur l'insertion professionnelle, la citoyenneté active, la salubrité environnementale et la prévention communautaire.",
      category: "Citoyenneté",
      partners: [
        "Engage Sénégal",
        "Collectif des jeunes de la Banlieue",
        "Acteurs territoriaux locaux",
      ],
      specialties: [
        "Leadership et gouvernance locale",
        "Démocratie participative",
        "Ateliers de propositions citoyennes",
      ],
      status: "Réalisée",
      highlight: true,
    },
    {
      id: "eco-edu-yeumbeul-nord",
      title: "Projet Eco Edu (2ᵉ phase) : Sensibilisation & Éducation Environnementale",
      date: "2026-09-20",
      formattedDate: "Dimanche 20 Septembre 2026",
      location: "École So Trac de Yeumbeul, Yeumbeul Nord",
      image: "/images/galerie-6.jpg",
      summary:
        "Journée d'engagement, de partage et de sensibilisation autour de l'éducation environnementale avec les jeunes et les encadreurs.",
      description:
        "La 2ᵉ phase du projet Eco Edu à l'école So Trac a permis aux jeunes participants de renforcer leur conscience écologique et leur engagement pour la protection de l'environnement, avec l'accompagnement et la contribution du Consortium Jeunesse Sénégal.",
      category: "Jeunesse",
      partners: [
        "Consortium Jeunesse Sénégal",
        "Yaakaar Dakar",
        "École So Trac",
      ],
      specialties: [
        "Éducation environnementale",
        "Sensibilisation au cadre de vie sain",
        "Ateliers d'engagement citoyen pour l'écologie",
      ],
      status: "Réalisée",
      highlight: true,
    },
  ],

  news: [
    {
      id: "preparation-journee-medicale-aliou-kebe",
      title: "Bilan et grand succès de la Journée Médicale Gratuite du 10 Octobre à l'École Aliou Kébé",
      date: "2026-10-12",
      author: "Comité de pilotage AUS Santé",
      category: "Santé & Prévention",
      summary:
        "De nombreux patients consultés gratuitement en chirurgie dentaire, médecine générale, pédiatrie, gynécologie et gériatrie avec don gracieux de médicaments.",
      content:
        "La grande journée de santé communautaire organisée par l'AUS à l'École Aliou Kébé (Terrain Bokk Xalaat) a rencontré un franc succès. En partenariat avec la promotion sortante d'Odontologie de l'UCAD et le personnel du Poste de Santé de Diamalaye, les populations vulnérables ont été soignées avec bienveillance et ont reçu gratuitement leurs ordonnances complètes.",
      image: "/images/news-1.jpg",
      readTime: "3 min de lecture",
    },
    {
      id: "fonds-yaakaar-impact-hub-partenariat",
      title: "Succès retentissant du programme 'Santé Solidaire' soutenu par le Fonds Yaakaar",
      date: "2026-07-02",
      author: "Pôle Jeunesse & Projets",
      category: "Partenariat & Impact",
      summary:
        "Grâce au soutien d'Impact Hub Dakar, les enfants des écoles et daaras ont bénéficié de séances d'hygiène bucco-dentaire et de kits offerts.",
      content:
        "Le partenariat avec le Fonds Yaakaar (Impact Hub Dakar) a permis d'investir les écoles et Daaras pour sensibiliser aux maladies parodontales et aux caries infantiles. Une démonstration concrète de la synergie entre société civile et incubateurs au profit des populations de la Banlieue.",
      image: "/images/news-2.jpg",
      readTime: "2 min de lecture",
    },
    {
      id: "restitution-panel-engage-senegal",
      title: "Restitution du Panel Citoyen : Les jeunes au cœur des décisions locales",
      date: "2026-05-10",
      author: "Commission Citoyenneté",
      category: "Engagement Civique",
      summary:
        "Le rapport issu du panel avec Engage Sénégal formule des recommandations concrètes pour le cadre de vie et la jeunesse de la Banlieue.",
      content:
        "L'AUS a transmis aux autorités communales les conclusions du grand panel citoyen. Le document insiste sur la création d'espaces dédiés aux initiatives de jeunes, l'éclairage public des zones sensibles et la pérennisation des journées de nettoiement (Set-Setal).",
      image: "/images/news-3.jpg",
      readTime: "4 min de lecture",
    },
  ],

  gallery: [
    {
      id: "gal-1",
      title: "Consultations dentaires en plein air",
      category: "Santé",
      image: "/images/galerie-1.jpg",
      caption: "Étudiants d'Odontologie de l'UCAD et praticiens soignant les résidents à Diamalaye.",
      date: "Octobre 2026",
    },
    {
      id: "gal-2",
      title: "Distribution de kits de brossage",
      category: "Santé",
      image: "/images/galerie-2.jpg",
      caption: "Des sourires radieux après la séance de sensibilisation bucco-dentaire du Fonds Yaakaar.",
      date: "Juin 2026",
    },
    {
      id: "gal-3",
      title: "Grand Panel Citoyen Engage Sénégal",
      category: "Citoyenneté",
      image: "/images/galerie-3.jpg",
      caption: "Débats animés et constructifs pour la jeunesse de Yeumbeul Nord.",
      date: "Avril 2026",
    },
    {
      id: "gal-4",
      title: "Pharmacie solidaire & Don de médicaments",
      category: "Santé",
      image: "/images/galerie-4.jpg",
      caption: "Remise ordonnée des médicaments prescrits gratuitement aux familles vulnérables.",
      date: "Octobre 2026",
    },
    {
      id: "gal-5",
      title: "Mobilisation bénévole de quartier",
      category: "Communauté",
      image: "/images/galerie-5.jpg",
      caption: "L'équipe de l'AUS réunie pour l'aménagement du site Bokk Xalaat.",
      date: "Septembre 2026",
    },
    {
      id: "gal-6",
      title: "Sensibilisation dans les Daaras",
      category: "Jeunesse",
      image: "/images/galerie-6.jpg",
      caption: "Atelier pédagogique d'hygiène avec les talibés et maîtres coraniques.",
      date: "Mai 2026",
    },
    {
      id: "gal-famille-aus",
      title: "La grande famille des membres de l'AUS",
      category: "Communauté",
      image: "/images/aus-couverture.jpg",
      caption: "Les membres engagés de l'Association pour l'Unité et la Solidarité réunis autour de la banderole officielle.",
      date: "2026",
    },
  ],

  videos: [
    {
      id: "vid-1",
      title: "Dox dieum le 10 Octobre… Consultation Médicale Gratuite",
      description:
        "Consultation médicale gratuite avec comme spécialités : Chirurgie Dentaire, Médecine générale, Gériatrie, Gynécologie, Pédiatrie, avec don de médicaments. En direct avec les acteurs communautaires et les partenaires de santé.",
      url: "https://www.facebook.com/reel/1134057982391038/",
      type: "facebook-reel",
      date: "Octobre 2026",
      thumbnail: "/images/action-medicale.jpg",
    },
    {
      id: "vid-2",
      title: "Grand Panel Citoyen : Cadre de Dialogue Structuré pour la Jeunesse",
      description:
        "Retour en images sur le Grand Panel citoyen sur la construction d’un cadre de dialogue structuré. Un moment riche en échanges et en réflexions autour de la jeunesse, de la participation citoyenne et des synergies nécessaires pour construire l’avenir de Yeumbeul Nord. Yeumbeul regorge de jeunes dynamiques qui sont une force de proposition et d’action.",
      url: "https://www.facebook.com/reel/2115390012406795/",
      type: "facebook-reel",
      date: "Mai 2026",
      thumbnail: "/images/action-panel.jpg",
    },
    {
      id: "vid-3",
      title: "Projet Eco Edu (2ᵉ phase) : Éducation Environnementale à l'École So Trac",
      description:
        "Retour en images sur la 2ᵉ phase du projet Eco Edu à l’école So Trac de Yeumbeul. Une belle journée d’engagement, de partage et de sensibilisation autour de l’éducation environnementale permettant aux jeunes de renforcer leur conscience écologique et leur engagement pour la protection de l’environnement.",
      url: "https://www.facebook.com/reel/1653854189183582/",
      type: "facebook-reel",
      date: "Septembre 2026",
      thumbnail: "/images/galerie-6.jpg",
    },
  ],

  partners: [
    {
      name: "Promotion sortante d'Odontologie UCAD",
      role: "Partenaire médical & chirurgie dentaire",
      logoText: "UCAD Dentaire",
      description: "Mobilisation de chirurgiens-dentistes et étudiants pour des soins et extractions de qualité.",
    },
    {
      name: "Poste de Santé de Diamalaye",
      role: "Partenaire sanitaire institutionnel",
      logoText: "Poste Diamalaye",
      description: "Appui logistique, suivi médical des patients et ancrage dans la zone de santé.",
    },
    {
      name: "Fonds Yaakaar / Impact Hub Dakar",
      role: "Partenaire financier & accompagnement",
      logoText: "Fonds Yaakaar",
      description: "Soutien du projet bucco-dentaire 'Santé solidaire : un sourire sain, un avenir serein'.",
    },
    {
      name: "Engage Sénégal",
      role: "Partenaire citoyenneté & démocratie",
      logoText: "Engage Sénégal",
      description: "Co-organisation du grand panel citoyen sur le dialogue structuré de la jeunesse.",
    },
    {
      name: "École Aliou Kébé",
      role: "Partenaire hôte",
      logoText: "École Aliou Kébé",
      description: "Mise à disposition des infrastructures scolaires pour l'accueil des patients.",
    },
    {
      name: "Collectivités locales de la Banlieue",
      role: "Appui institutionnel territorial",
      logoText: "Collectivités Locales",
      description: "Accompagnement institutionnel de la vie associative et citoyenne dans la Banlieue.",
    },
    {
      name: "Consortium Jeunesse Sénégal",
      role: "Partenaire jeunesse & environnement",
      logoText: "CJS",
      description: "Accompagnement et contribution au projet Eco Edu et à l'autonomie des jeunes.",
    },
    {
      name: "Ministère de la Santé et de l'Action sociale",
      role: "Appui institutionnel santé",
      logoText: "MSAS Sénégal",
      description: "Soutien et cadre de référence des actions de santé publique communautaire.",
    },
  ],

  commissions: [
    {
      title: "Bureau Exécutif & Coordination",
      role: "Pilotage associatif & Partenariats",
      description:
        "Assure l'orientation générale de l'AUS, la transparence associative et les relations avec les partenaires institutionnels.",
      icon: "users",
    },
    {
      title: "Commission Santé & Prévention",
      role: "Consultations gratuites & Pharmacie solidaire",
      description:
        "Coordonne les campagnes médicales multidisciplinaires, la prévention bucco-dentaire dans les écoles et daaras et la dotation en médicaments.",
      icon: "stethoscope",
    },
    {
      title: "Pôle Jeunesse, Éducation & Citoyenneté",
      role: "Panels citoyens & Éducation environnementale",
      description:
        "Anime les cadres de dialogue citoyen, le leadership des jeunes et les activités éducatives sur le terrain.",
      icon: "sparkles",
    },
    {
      title: "Pôle Solidarité & Mobilisation",
      role: "Action sociale & Logistique communautaire",
      description:
        "Mobilise les bénévoles dans les quartiers de la Banlieue pour accompagner les familles, enfants et personnes âgées.",
      icon: "heart",
    },
  ],

  join: {
    title: "Rejoignez l'AUS ou apportez votre soutien",
    subtitle:
      "Chaque compétence, chaque heure donnée et chaque contribution renforce nos actions solidaires dans la Banlieue. Choisissez votre manière d'agir avec nous !",
    volunteerBenefits: [
      "Agir directement pour les enfants et les familles de la Banlieue",
      "Participer à des actions médicales concrètes de haute utilité publique",
      "Développer ses compétences en gestion de projet associatif et leadership",
      "Faire partie d'une équipe fraternelle, dynamique et reconnue sur le terrain",
    ],
    rolesAvailable: [
      "Bénévole de terrain (accueil, logistique, organisation lors des événements)",
      "Personnel de santé bénévole (médecins, dentistes, infirmiers, sages-femmes)",
      "Communication & multimédia (photos, vidéos, réseaux sociaux, graphisme)",
      "Membre adhérent / cotisant actif",
      "Partenaire / Donateur (médicaments, matériel, soutien financier)",
    ],
  },

  donations: {
    title: "Soutenez nos actions sur le terrain",
    subtitle:
      "Chaque don finance directement l'achat de médicaments essentiels, les kits d'hygiène pour les enfants et le déploiement logistique de nos journées citoyennes dans la Banlieue.",
    waveNumber: "762937754",
    waveNumberSecondary: "771576755",
    waveRecipient: "AUS – Solidarité",
    orangeMoneyNumber: "771576755",
    orangeMoneyNumberSecondary: "762937754",
    orangeMoneyRecipient: "AUS – Solidarité",
    phoneDisplay: "76 293 77 54 / 77 157 67 55",
    impactExamples: [
      {
        amount: "Pharmacie Gratuite",
        description: "Médicaments essentiels complets distribués gratuitement sur ordonnance aux enfants et personnes âgées vulnérables.",
      },
      {
        amount: "Santé Scolaire",
        description: "Kits complets d'hygiène bucco-dentaire et ateliers de sensibilisation dans les écoles et daaras.",
      },
      {
        amount: "Soins Spécialisés",
        description: "Matériel médical et dentaire à usage unique pour nos journées de consultations multidisciplinaires.",
      },
      {
        amount: "Actions de Terrain",
        description: "Logistique communautaire pour nos campagnes médicales et citoyennes dans la Banlieue.",
      },
    ],
    transparencyNote:
      "Toutes les contributions sont gérées dans la transparence totale avec publication de bilans aux adhérents et partenaires. Reçu de don sur simple demande WhatsApp.",
  },

  faq: [
    {
      id: "faq-adhesion",
      question: "Comment puis-je adhérer à l'Association pour l'Unité et la Solidarité (AUS) ?",
      answer:
        "L'adhésion est ouverte à toute personne partageant nos valeurs de solidarité, d'entraide et de citoyenneté. Vous pouvez remplir le formulaire d'adhésion sur ce site pour être mis en relation directe avec notre bureau via WhatsApp, ou venir nous rencontrer lors de nos activités dans la Banlieue.",
      category: "Adhésion & Bénévolat",
    },
    {
      id: "faq-geographie",
      question: "Faut-il obligatoirement résider dans la Banlieue pour participer ?",
      answer:
        "Non. Même si notre base et nos actions prioritaires sont ancrées dans la Banlieue, de nombreux membres, sympathisants et professionnels de santé viennent de tout Dakar, de l'UCAD, d'autres régions ou de la diaspora sénégalaise.",
      category: "Adhésion & Bénévolat",
    },
    {
      id: "faq-sante",
      question: "Je suis professionnel ou étudiant en santé, comment participer aux consultations ?",
      answer:
        "Nous accueillons avec honneur les médecins généralistes, dentistes, pédiatres, gynécologues, infirmiers, pharmaciens et étudiants en fin de cycle (UCAD et autres facultés). Contactez-nous par WhatsApp ou téléphone au 76 293 77 54 ou au 77 157 67 55 avec l'objet 'Pôle Médical' pour intégrer l'équipe lors des prochaines journées.",
      category: "Santé & Actions",
    },
    {
      id: "faq-dons",
      question: "Comment sont gérés les dons financiers (Wave, Orange Money) et matériels ?",
      answer:
        "100% des fonds reçus sont alloués aux actions sociales et à la pharmacie communautaire. Pour les dons de médicaments, un pharmacien et notre commission médicale vérifient minutieusement les dates d'expiration et la conformité avant toute distribution aux patients sous ordonnance.",
      category: "Dons & Soutien",
    },
    {
      id: "faq-partenariat",
      question: "Notre structure ou école souhaite organiser une action conjointe avec l'AUS. Comment faire ?",
      answer:
        "Nous collaborons régulièrement avec les postes de santé, les associations de jeunesse, les ONG (Fonds Yaakaar, Impact Hub Dakar, Engage Sénégal) et les établissements scolaires. Écrivez-nous à ausyeumbeulnord@gmail.com ou appelez le 76 293 77 54 / 77 157 67 55 pour soumettre un projet de partenariat.",
      category: "Organisation",
    },
    {
      id: "faq-suivi",
      question: "Où puis-je suivre les résultats et les vidéos des actions réalisées ?",
      answer:
        "Toutes nos activités font l'objet de restitutions publiques sur notre page Facebook officielle, dans la rubrique Vidéos & Galerie de ce site, ainsi que via nos communiqués officiels diffusés dans les médias locaux.",
      category: "Organisation",
    },
  ],
};

