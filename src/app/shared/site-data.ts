export const CONTACT = {
  phone: '+223 70 00 00 00',
  phoneRaw: '+22370000000',
  whatsapp: '22370000000',
  whatsappUrl:
    'https://wa.me/22370000000?text=Bonjour%20Douba%20Service%2C%20je%20souhaite%20commander%20un%20service.',
  email: 'contact@doubaservice.com',
  address: 'Bamako, Mali',
  hours: 'Lun – Sam : 8h – 20h',
};

export interface ServiceItem {
  slug: string;
  icon: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'pressing-mobile',
    icon: 'truck',
    title: 'Pressing mobile',
    short: 'Collecte et livraison de vos vêtements à domicile ou au bureau.',
    description:
      'Nous venons chercher vos vêtements et vous les livrons propres, repassés et impeccables. Gagnez du temps sans bouger.',
    features: [
      'Collecte à domicile ou au bureau',
      'Lavage des vêtements délicats',
      'Repassage professionnel',
      'Nettoyage costumes & tenues traditionnelles',
      'Livraison rapide',
    ],
    image:
      'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'pressing-classique',
    icon: 'shirt',
    title: 'Pressing classique',
    short: 'Lavage à sec, détachage et finition de haute qualité.',
    description:
      'Une expertise textile complète pour redonner éclat et fraîcheur à tous vos vêtements, même les plus fragiles.',
    features: [
      'Lavage à sec',
      'Lavage industriel',
      'Détachage professionnel',
      'Traitement des tissus fragiles',
      'Désinfection',
      'Finition soignée',
    ],
    image:
      'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'nettoyage-maison',
    icon: 'home',
    title: 'Nettoyage de maisons',
    short: 'Une maison propre, fraîche et désinfectée, sans effort.',
    description:
      'Notre équipe entretient votre intérieur dans les moindres détails. Idéal pour les emplois du temps chargés.',
    features: [
      'Nettoyage complet de maison',
      'Cuisine, salon, chambres, salles de bain',
      'Sols et tapis',
      'Désinfection des surfaces',
      'Nettoyage après déménagement',
    ],
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'nettoyage-bureaux',
    icon: 'building',
    title: 'Nettoyage de bureaux',
    short: 'Entretien régulier ou ponctuel de vos locaux professionnels.',
    description:
      'Offrez un environnement de travail sain et propre à vos équipes et à vos clients, en toute discrétion.',
    features: [
      'Entretien régulier ou ponctuel',
      'Espaces de travail',
      'Vitres',
      'Désinfection des surfaces',
      'Gestion des déchets',
      'Sanitaires',
    ],
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'nettoyage-vehicules',
    icon: 'car',
    title: 'Nettoyage de véhicules',
    short: 'Intérieur, extérieur et finition esthétique de votre véhicule.',
    description:
      'Redonnez de l’éclat à votre véhicule grâce à un nettoyage complet, intérieur et extérieur.',
    features: [
      'Nettoyage intérieur',
      'Nettoyage extérieur',
      'Désodorisation',
      'Nettoyage des sièges',
      'Polissage',
      'Entretien esthétique',
    ],
    image:
      'https://images.unsplash.com/photo-1605164599901-db7f68c4b1a1?auto=format&fit=crop&w=900&q=80',
  },
  {
    slug: 'services-speciaux',
    icon: 'sparkles',
    title: 'Services spéciaux',
    short: 'Prestations sur mesure : chantier, événement, urgence.',
    description:
      'Une demande particulière ? Nous nous adaptons à vos contraintes pour un résultat impeccable.',
    features: [
      'Nettoyage après chantier',
      'Nettoyage après événement',
      'Nettoyage urgent',
      'Prestations sur mesure',
    ],
    image:
      'https://images.unsplash.com/photo-1581578017093-cd30fce4eeb7?auto=format&fit=crop&w=900&q=80',
  },
];

export interface Testimonial {
  name: string;
  role: string;
  city: string;
  service: string;
  rating: number;
  text: string;
  avatar: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Aminata K.',
    role: 'Cliente particulière',
    city: 'Hamdallaye',
    service: 'Pressing mobile',
    rating: 5,
    text: 'Service impeccable ! Mes costumes sont rendus parfaitement repassés et la collecte à domicile est un vrai gain de temps.',
    avatar: 'https://i.pravatar.cc/120?img=47',
  },
  {
    name: 'Moussa T.',
    role: 'Directeur d’agence',
    city: 'ACI 2000',
    service: 'Nettoyage de bureaux',
    rating: 5,
    text: 'Équipe sérieuse et ponctuelle. Nos bureaux sont toujours propres avant l’arrivée des collaborateurs.',
    avatar: 'https://i.pravatar.cc/120?img=12',
  },
  {
    name: 'Fatoumata D.',
    role: 'Cliente particulière',
    city: 'Badalabougou',
    service: 'Nettoyage maison',
    rating: 5,
    text: 'Très professionnel et minutieux. J’ai retrouvé ma maison comme neuve, je recommande à 100%.',
    avatar: 'https://i.pravatar.cc/120?img=32',
  },
  {
    name: 'Ibrahim S.',
    role: 'Gérant',
    city: 'Magnambougou',
    service: 'Nettoyage véhicule',
    rating: 5,
    text: 'Ma voiture est comme sortie d’usine. Soin du détail incroyable et prix très accessible.',
    avatar: 'https://i.pravatar.cc/120?img=15',
  },
  {
    name: 'Awa B.',
    role: 'Cliente particulière',
    city: 'Kalaban Coura',
    service: 'Pressing classique',
    rating: 5,
    text: 'Détachage parfait sur une robe traditionnelle que je croyais perdue. Merci Douba Service !',
    avatar: 'https://i.pravatar.cc/120?img=44',
  },
  {
    name: 'Sékou C.',
    role: 'Responsable RH',
    city: 'Hippodrome',
    service: 'Nettoyage de bureaux',
    rating: 5,
    text: 'Service réactif et discret. Idéal pour un bureau qui ne peut pas se permettre d’être désorganisé.',
    avatar: 'https://i.pravatar.cc/120?img=33',
  },
];

export const GALLERY: { src: string; tag: string; alt: string }[] = [
  {
    src: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2?auto=format&fit=crop&w=800&q=80',
    tag: 'Pressing',
    alt: 'Vêtements après pressing',
  },
  {
    src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    tag: 'Maison',
    alt: 'Maison nettoyée',
  },
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
    tag: 'Bureau',
    alt: 'Bureau entretenu',
  },
  {
    src: 'https://images.unsplash.com/photo-1605164599901-db7f68c4b1a1?auto=format&fit=crop&w=800&q=80',
    tag: 'Véhicule',
    alt: 'Voiture après nettoyage',
  },
  {
    src: 'https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?auto=format&fit=crop&w=800&q=80',
    tag: 'Pressing',
    alt: 'Service pressing mobile',
  },
  {
    src: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80',
    tag: 'Maison',
    alt: 'Salon propre',
  },
  {
    src: 'https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=800&q=80',
    tag: 'Bureau',
    alt: 'Open space nettoyé',
  },
  {
    src: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?auto=format&fit=crop&w=800&q=80',
    tag: 'Véhicule',
    alt: 'Détailing voiture',
  },
];

export const ZONES = [
  'Bamako centre',
  'ACI 2000',
  'Hamdallaye',
  'Badalabougou',
  'Hippodrome',
  'Magnambougou',
  'Kalaban Coura',
  'Sotuba',
  'Faladiè',
  'Sébénikoro',
];
