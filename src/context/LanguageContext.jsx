import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const languages = {
  EN: {
    name: 'English',
    code: 'en',
    label: 'EN'
  },
  FR: {
    name: 'Français',
    code: 'fr',
    label: 'FR'
  },
  ES: {
    name: 'Español',
    code: 'es',
    label: 'ES'
  },
  DE: {
    name: 'Deutsch',
    code: 'de',
    label: 'DE'
  },
  JA: {
    name: '日本語',
    code: 'ja',
    label: 'JA'
  }
};

export const translations = {
  en: {
    // Navbar
    signIn: 'Sign In',
    destinations: 'Destinations',
    experiences: 'Experiences',
    promos: 'Exclusive Offers',
    search: 'Search destinations...',
    searchPlaceholder: 'Where do you want to go?',
    destination: 'Destination',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    searchButton: 'Search',
    popular: 'Popular',
    // Hero
    heroTitle: 'Travel to Explore',
    heroSubtitle: 'Discover your dream destinations',
    searchButton: 'Search',
    // Services
    servicesTitle: 'Our Services',
    accommodation: 'Accommodation',
    carRentals: 'Car Rentals',
    flights: 'Flights',
    activities: 'Activities',
    // Recommend
    recommendTitle: 'Top Destinations',
    recommendSubtitle: 'Tours give you the opportunity to see a lot, within a time frame',
    price: 'Price',
    tourDuration: 'Tour Duration',
    bookNow: 'Book Now',
    // Promos
    promosTitle: 'Exclusive Offers',
    promosSubtitle: 'Special deals just for you',
    validUntil: 'Valid until',
    // Footer
    contactUs: 'Contact Us',
    followUs: 'Follow Us',
    newsletter: 'Newsletter',
    subscribeText: 'Subscribe to our newsletter',
    subscribe: 'Subscribe',
    rights: 'All rights reserved'
  },
  fr: {
    // Navbar
    signIn: 'Se Connecter',
    destinations: 'Destinations',
    experiences: 'Expériences',
    promos: 'Offres Exclusives',
    search: 'Rechercher des destinations...',
    searchPlaceholder: 'Où voulez-vous aller ?',
    destination: 'Destination',
    checkIn: 'Arrivée',
    checkOut: 'Départ',
    searchButton: 'Rechercher',
    popular: 'Populaire',
    // Hero
    heroTitle: 'Voyagez pour Explorer',
    heroSubtitle: 'Découvrez vos destinations de rêve',
    searchButton: 'Rechercher',
    // Services
    servicesTitle: 'Nos Services',
    accommodation: 'Hébergement',
    carRentals: 'Location de Voitures',
    flights: 'Vols',
    activities: 'Activités',
    // Recommend
    recommendTitle: 'Meilleures Destinations',
    recommendSubtitle: 'Les circuits vous permettent de voir beaucoup de choses dans un délai donné',
    price: 'Prix',
    tourDuration: 'Durée du Circuit',
    bookNow: 'Réserver',
    // Promos
    promosTitle: 'Offres Exclusives',
    promosSubtitle: 'Des offres spéciales rien que pour vous',
    validUntil: 'Valable jusqu\'au',
    // Footer
    contactUs: 'Contactez-nous',
    followUs: 'Suivez-nous',
    newsletter: 'Newsletter',
    subscribeText: 'Abonnez-vous à notre newsletter',
    subscribe: 'S\'abonner',
    rights: 'Tous droits réservés'
  },
  es: {
    // Navbar
    signIn: 'Iniciar Sesión',
    destinations: 'Destinos',
    experiences: 'Experiencias',
    promos: 'Ofertas Exclusivas',
    search: 'Buscar destinos...',
    searchPlaceholder: '¿A dónde quieres ir?',
    destination: 'Destino',
    checkIn: 'Llegada',
    checkOut: 'Salida',
    searchButton: 'Buscar',
    popular: 'Popular',
    // Hero
    heroTitle: 'Viaja para Explorar',
    heroSubtitle: 'Descubre tus destinos soñados',
    searchButton: 'Buscar',
    // Services
    servicesTitle: 'Nuestros Servicios',
    accommodation: 'Alojamiento',
    carRentals: 'Alquiler de Coches',
    flights: 'Vuelos',
    activities: 'Actividades',
    // Recommend
    recommendTitle: 'Destinos Principales',
    recommendSubtitle: 'Los tours te dan la oportunidad de ver mucho en un período de tiempo',
    price: 'Precio',
    tourDuration: 'Duración del Tour',
    bookNow: 'Reservar Ahora',
    // Promos
    promosTitle: 'Ofertas Exclusivas',
    promosSubtitle: 'Ofertas especiales solo para ti',
    validUntil: 'Válido hasta',
    // Footer
    contactUs: 'Contáctanos',
    followUs: 'Síguenos',
    newsletter: 'Boletín',
    subscribeText: 'Suscríbete a nuestro boletín',
    subscribe: 'Suscribirse',
    rights: 'Todos los derechos reservados'
  },
  de: {
    // Navbar
    signIn: 'Anmelden',
    destinations: 'Reiseziele',
    experiences: 'Erlebnisse',
    promos: 'Exklusive Angebote',
    search: 'Reiseziele suchen...',
    searchPlaceholder: 'Wohin möchten Sie reisen?',
    destination: 'Reiseziel',
    checkIn: 'Anreise',
    checkOut: 'Abreise',
    searchButton: 'Suchen',
    popular: 'Beliebt',
    // Hero
    heroTitle: 'Reisen und Entdecken',
    heroSubtitle: 'Entdecke deine Traumziele',
    searchButton: 'Suchen',
    // Services
    servicesTitle: 'Unsere Dienstleistungen',
    accommodation: 'Unterkunft',
    carRentals: 'Mietwagen',
    flights: 'Flüge',
    activities: 'Aktivitäten',
    // Recommend
    recommendTitle: 'Top-Reiseziele',
    recommendSubtitle: 'Touren geben Ihnen die Möglichkeit, viel in einem Zeitrahmen zu sehen',
    price: 'Preis',
    tourDuration: 'Reisedauer',
    bookNow: 'Jetzt Buchen',
    // Promos
    promosTitle: 'Exklusive Angebote',
    promosSubtitle: 'Spezielle Angebote nur für Sie',
    validUntil: 'Gültig bis',
    // Footer
    contactUs: 'Kontaktiere uns',
    followUs: 'Folge uns',
    newsletter: 'Newsletter',
    subscribeText: 'Abonniere unseren Newsletter',
    subscribe: 'Abonnieren',
    rights: 'Alle Rechte vorbehalten'
  },
  ja: {
    // Navbar
    signIn: 'ログイン',
    destinations: '目的地',
    experiences: '体験',
    promos: '特別オファー',
    search: '目的地を検索...',
    searchPlaceholder: 'どこへ行きたいですか？',
    destination: '目的地',
    checkIn: 'チェックイン',
    checkOut: 'チェックアウト',
    searchButton: '検索',
    popular: '人気',
    // Hero
    heroTitle: '旅して発見しよう',
    heroSubtitle: '夢の目的地を見つけましょう',
    searchButton: '検索',
    // Services
    servicesTitle: 'サービス一覧',
    accommodation: '宿泊施設',
    carRentals: 'レンタカー',
    flights: '航空券',
    activities: 'アクティビティ',
    // Recommend
    recommendTitle: '人気の目的地',
    recommendSubtitle: 'ツアーで効率よく観光できます',
    price: '料金',
    tourDuration: 'ツアー期間',
    bookNow: '予約する',
    // Promos
    promosTitle: '特別オファー',
    promosSubtitle: 'お客様だけの特別な特典',
    validUntil: '有効期限',
    // Footer
    contactUs: 'お問い合わせ',
    followUs: 'フォローする',
    newsletter: 'ニュースレター',
    subscribeText: 'ニュースレターを購読する',
    subscribe: '購読',
    rights: '全著作権所有'
  }
};

export function LanguageProvider({ children }) {
  const [currentLanguage, setCurrentLanguage] = useState(languages.EN);

  const changeLanguage = (langCode) => {
    const newLang = Object.values(languages).find(lang => lang.code === langCode);
    if (newLang) {
      setCurrentLanguage(newLang);
      document.documentElement.lang = langCode;
    }
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage, translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
