'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

export type Lang = 'EN' | 'FR'

// ── Translation dictionary ────────────────────────────────────────────────────
const translations = {
  EN: {
    // Navbar
    nav: {
      home: 'Home', categories: 'Categories', about: 'About', blog: 'Blog',
      myAccount: 'My Account', myOrders: 'My Orders', favorite: 'Favorite',
      language: 'Language', account: 'Account',
    },
    // Auth modal
    auth: {
      welcomeBack: 'Welcome Back',
      loginSubtitle: 'Enter your credentials to access your account.',
      orContinueWith: 'Or continue with',
      email: 'Email', emailPlaceholder: 'you@example.com',
      password: 'Password', passwordPlaceholder: '••••••••',
      forgotPassword: 'Forgot password?',
      show: 'Show', hide: 'Hide',
      logIn: 'Log In',
      noAccount: "Don't have an account?", signUp: 'Sign up',
      createAccount: 'Create Account',
      signupSubtitle: 'Join NADO and discover premium African heritage.',
      fullName: 'Full Name', namePlaceholder: 'Your name',
      passwordMin: 'Min. 8 characters',
      alreadyHaveAccount: 'Already have an account?', logInLink: 'Log in',
      premiumStore: 'Premium African Store', welcomeTo: 'Welcome to',
    },
    // Hero
    hero: {
      eyebrow: 'New Collection 2025',
      lines: ['Crafted', 'for the', 'Discerning'],
      subhead: 'Where African heritage meets modern precision. Every object tells a story.',
      shopNow: 'Shop Now', explore: 'Explore', scroll: 'Scroll',
    },
    // Products strip
    products: { title: 'Products Selection', viewAll: 'View All' },
    // Collections
    collections: {
      title: 'Collections',
      electronics: 'Electronics',
      electronicsDesc: 'Precision-engineered audio and wearable technology for the modern aesthetic.',
      apparel: 'Apparel', skincare: 'Skincare',
      audio: 'Audio', smartwatch: 'Smartwatch', smartHome: 'Smart Home',
      linen: 'Linen', heritage: 'Heritage', essentials: 'Essentials',
      serums: 'Serums', elixirs: 'Elixirs', rituals: 'Rituals',
    },
    // Testimonials
    testimonials: {
      eyebrow: 'Our Clients',
      title: 'Voice of Discretion',
      subtitle: 'Words from those who seek the space between notes.',
    },
    // Why choose us
    why: {
      eyebrow: 'Our Difference',
      title: 'Why Choose Us',
      features: [
        { title: "Excellence Craftsmanship", body: "Every piece is a work of art, fusing ancestral techniques with modern precision." },
        { title: 'Intuitive Technology', body: 'Cutting-edge engineering designed to simplify your daily life with complete discretion.' },
        { title: 'Natural Care', body: 'Pure ingredients carefully selected for a perfect harmony between body and mind.' },
      ],
      bento1Title: 'Awakening of the Senses',
      bento1Desc: 'A meeting between cutting-edge technology and ancestral care rituals.',
      bento2Label: 'HOUSE & DÉCOR',
      bento2Title: 'Heritage',
    },
    // Brand ambassador
    ambassador: {
      quote: '"NADO is not just a website — it\'s a celebration of our heritage with absolute ease. I feel completely satisfied."',
      name: 'Aissatou Keita, NADO Ambassador',
    },
    // Footer
    footer: {
      tagline: 'Engineering silence. Designing focus. Curating heritage for the modern individual.',
      sections: [
        {
          title: 'Discover',
          links: ['Our Story', 'Craftsmanship', 'Collections', 'Careers'],
        },
        {
          title: 'Support',
          links: ['FAQs', 'Shipping & Returns', 'Live Chat', 'Privacy Policy'],
        },
      ],
      contact: 'Contact',
      copyright: '© {year} NADO ONLINE SHOP. ALL RIGHTS RESERVED.',
    },
    account: {
      title: 'My Account',
      sideNav: { account: 'My Account', orders: 'My Orders', favourites: 'Favourites', signOut: 'Sign out' },
      stats: { orders: 'Orders', favourites: 'Favourites', reviews: 'Reviews' },
      profile: {
        title: 'Personal Information',
        fullName: 'Full Name', email: 'Email Address', phone: 'Phone',
        city: 'City / Country', deliveryAddress: 'Delivery Address',
        saveChanges: 'Save Changes', saved: 'Saved',
      },
      security: { title: 'Security', currentPassword: 'Current Password', newPassword: 'New Password', updatePassword: 'Update password →' },
      notifications: {
        title: 'Notifications',
        items: [
          { label: 'Order updates', desc: 'Shipping status and delivery alerts' },
          { label: 'Promotions', desc: 'Exclusive offers and new arrivals' },
          { label: 'Newsletter', desc: 'Curated content and editorial picks' },
        ],
      },
    },
    orders: {
      title: 'My Orders',
      tabs: ['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
      status: { processing: 'Processing', shipped: 'Shipped', delivered: 'Delivered', cancelled: 'Cancelled' },
      tracking: 'Tracking',
      deliveryAddress: 'Delivery Address',
      itemsLabel: 'Items',
      total: 'Total',
      panelTitle: 'Order Details',
      orderTotal: 'Order Total',
      viewProduct: 'View Product',
      writeReview: 'Write a Review',
      cancelOrder: 'Cancel order',
      modifyOrder: 'Modify Order',
      viewDetails: 'View Details',
      deleteLabel: 'Delete',
      noOrders: 'No orders found',
      browseCta: 'Browse our collections →',
      deleteConfirm: { title: 'Delete Order?', message: 'will be permanently removed.', cancel: 'Cancel', deleteBtn: 'Delete' },
    },
    favourites: {
      title: 'Favourites',
      emptyTitle: 'Nothing saved yet',
      emptyDesc: 'Tap the heart on any product to save it here for later.',
      browseCta: 'Browse Collections',
      addToCart: 'Add',
      added: 'Added!',
    },
    cart: {
      title: 'Shopping Cart',
      emptyTitle: 'Your cart is empty',
      emptyDesc: 'Discover our premium collections and find something you love.',
      browseCta: 'Browse Collections',
      orderSummary: 'Order Summary',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      tax: 'Tax (5%)',
      total: 'Total',
      free: 'Free',
      promoCode: 'Promo Code',
      promoPlaceholder: 'Enter promo code',
      apply: 'Apply',
      checkout: 'Proceed to Checkout',
      continueShopping: 'Continue Shopping',
      remove: 'Remove',
      saveForLater: 'Save',
      outOfStock: 'Out of Stock',
      freeShippingNote: 'Free shipping on orders over 50 000 FCFA',
      securePayment: 'Secure Payment',
      sslEncrypted: 'SSL Encrypted',
      freeReturns: 'Free Returns',
    },
    checkout: {
      secureCheckout: 'Secure Checkout',
      steps: ['Cart', 'Shipping', 'Payment', 'Confirm'],
      guestTitle: 'Checkout as Guest',
      guestSubtitle: 'Sign in to track your order and save your information for faster checkout.',
      signIn: 'Sign In',
      shipping: {
        title: 'Shipping Information',
        firstName: 'First Name', lastName: 'Last Name',
        address: 'Address', email: 'Email Address', zip: 'ZIP / Postal Code',
        region: 'Region / City', phone: 'Phone Number',
        saveInfo: 'Save this information for next time',
        continue: 'Continue to Payment →',
      },
      payment: {
        title: 'Payment Method',
        continue: 'Review Order →',
        back: '← Back',
        cardNumber: 'Card Number', expiry: 'Expiry Date', cvc: 'CVC', nameOnCard: 'Name on Card',
        phoneNumber: 'Phone Number',
        paypalNote: 'You will be redirected to PayPal to complete your payment.',
        podNote: 'Pay cash when your order is delivered to your door.',
        methods: { card: 'Credit / Debit Card', mtn: 'MTN MoMo', orange: 'Orange Money', paypal: 'PayPal', pod: 'Pay on Delivery' },
      },
      summary: {
        title: 'Review & Confirm',
        placeOrder: 'Place Order →',
        back: '← Back',
        shippingTo: 'Shipping to',
        paymentVia: 'Payment via',
      },
      confirmation: {
        title: 'Order Confirmed!',
        subtitle: "Thank you for your order. We'll send you a confirmation shortly.",
        orderId: 'Order ID',
        date: 'Date',
        paymentMethod: 'Payment',
        address: 'Delivery Address',
        continueShopping: 'Continue Shopping',
        trackOrder: 'Track Order',
      },
      orderSummary: 'Order Summary',
      subtotal: 'Subtotal',
      shippingLabel: 'Shipping',
      tax: 'Tax (5%)',
      total: 'Total',
      free: 'Free',
      securePayment: 'Secure Payment',
      sslEncrypted: 'SSL Encrypted',
      freeReturns: 'Free Returns',
    },
  },

  FR: {
    nav: {
      home: 'Accueil', categories: 'Catégories', about: 'À propos', blog: 'Blog',
      myAccount: 'Mon Compte', myOrders: 'Mes Commandes', favorite: 'Favoris',
      language: 'Langue', account: 'Compte',
    },
    auth: {
      welcomeBack: 'Bienvenue',
      loginSubtitle: 'Entrez vos identifiants pour accéder à votre compte.',
      orContinueWith: 'Ou continuer avec',
      email: 'E-mail', emailPlaceholder: 'vous@exemple.com',
      password: 'Mot de passe', passwordPlaceholder: '••••••••',
      forgotPassword: 'Mot de passe oublié ?',
      show: 'Afficher', hide: 'Masquer',
      logIn: 'Se connecter',
      noAccount: 'Pas encore de compte ?', signUp: "S'inscrire",
      createAccount: 'Créer un compte',
      signupSubtitle: "Rejoignez NADO et découvrez l'héritage africain premium.",
      fullName: 'Nom complet', namePlaceholder: 'Votre nom',
      passwordMin: '8 caractères minimum',
      alreadyHaveAccount: 'Déjà un compte ?', logInLink: 'Se connecter',
      premiumStore: 'Boutique Africaine Premium', welcomeTo: 'Bienvenue chez',
    },
    hero: {
      eyebrow: 'Nouvelle Collection 2025',
      lines: ['Créé', 'pour les', 'Exigeants'],
      subhead: "Là où l'héritage africain rencontre la précision moderne. Chaque objet raconte une histoire.",
      shopNow: 'Acheter', explore: 'Explorer', scroll: 'Défiler',
    },
    products: { title: 'Sélection de Produits', viewAll: 'Voir Tout' },
    collections: {
      title: 'Collections',
      electronics: 'Électronique',
      electronicsDesc: "Audio et technologie portable de précision pour l'esthétique moderne.",
      apparel: 'Vêtements', skincare: 'Soins de la Peau',
      audio: 'Audio', smartwatch: 'Montre Connectée', smartHome: 'Maison Connectée',
      linen: 'Lin', heritage: 'Héritage', essentials: 'Essentiels',
      serums: 'Sérums', elixirs: 'Élixirs', rituals: 'Rituels',
    },
    testimonials: {
      eyebrow: 'Nos Clients',
      title: 'Voix de la Discrétion',
      subtitle: "Les mots de ceux qui cherchent l'espace entre les notes.",
    },
    why: {
      eyebrow: 'Notre Différence',
      title: 'Pourquoi Nous Choisir',
      features: [
        { title: "Artisanat d'Excellence", body: "Chaque pièce est une œuvre d'art, fusionnant techniques ancestrales et précision moderne." },
        { title: 'Technologie Intuitive', body: 'Une ingénierie de pointe conçue pour simplifier votre quotidien en toute discrétion.' },
        { title: 'Soins Naturels', body: 'Des ingrédients purs sélectionnés avec soin pour une harmonie parfaite entre corps et esprit.' },
      ],
      bento1Title: "L'Éveil des Sens",
      bento1Desc: 'Une rencontre entre technologie de pointe et rituels de soins ancestraux.',
      bento2Label: 'MOBILIER',
      bento2Title: 'Héritage',
    },
    ambassador: {
      quote: "« NADO n'est pas seulement un site, c'est une célébration de notre héritage avec une facilité absolue. Je me sens satisfaite. »",
      name: 'Aissatou Keita, Ambassadrice NADO',
    },
    footer: {
      tagline: "Ingénierie du silence. Conception de la concentration. Curation de l'héritage pour l'individu moderne.",
      sections: [
        {
          title: 'Découvrir',
          links: ['Notre Histoire', 'Artisanat', 'Collections', 'Carrières'],
        },
        {
          title: 'Assistance',
          links: ['FAQ', 'Livraison & Retours', 'Chat en Direct', 'Confidentialité'],
        },
      ],
      contact: 'Contact',
      copyright: '© {year} NADO ONLINE SHOP. TOUS DROITS RÉSERVÉS.',
    },
    account: {
      title: 'Mon Compte',
      sideNav: { account: 'Mon Compte', orders: 'Mes Commandes', favourites: 'Favoris', signOut: 'Déconnexion' },
      stats: { orders: 'Commandes', favourites: 'Favoris', reviews: 'Avis' },
      profile: {
        title: 'Informations Personnelles',
        fullName: 'Nom Complet', email: 'Adresse E-mail', phone: 'Téléphone',
        city: 'Ville / Pays', deliveryAddress: 'Adresse de Livraison',
        saveChanges: 'Enregistrer', saved: 'Enregistré',
      },
      security: { title: 'Sécurité', currentPassword: 'Mot de passe actuel', newPassword: 'Nouveau mot de passe', updatePassword: 'Mettre à jour →' },
      notifications: {
        title: 'Notifications',
        items: [
          { label: 'Mises à jour commandes', desc: 'Statut de livraison et alertes' },
          { label: 'Promotions', desc: 'Offres exclusives et nouveautés' },
          { label: 'Newsletter', desc: 'Contenu éditorial et sélections' },
        ],
      },
    },
    orders: {
      title: 'Mes Commandes',
      tabs: ['Tout', 'En cours', 'Expédié', 'Livré', 'Annulé'],
      status: { processing: 'En cours', shipped: 'Expédié', delivered: 'Livré', cancelled: 'Annulé' },
      tracking: 'Suivi',
      deliveryAddress: 'Adresse de Livraison',
      itemsLabel: 'Articles',
      total: 'Total',
      panelTitle: 'Détails de la Commande',
      orderTotal: 'Total Commande',
      viewProduct: 'Voir le Produit',
      writeReview: 'Laisser un Avis',
      cancelOrder: 'Annuler',
      modifyOrder: 'Modifier',
      viewDetails: 'Voir Détails',
      deleteLabel: 'Supprimer',
      noOrders: 'Aucune commande',
      browseCta: 'Parcourir nos collections →',
      deleteConfirm: { title: 'Supprimer ?', message: 'sera supprimée définitivement.', cancel: 'Annuler', deleteBtn: 'Supprimer' },
    },
    favourites: {
      title: 'Favoris',
      emptyTitle: 'Rien de sauvegardé',
      emptyDesc: "Cliquez sur le cœur d'un produit pour le sauvegarder ici.",
      browseCta: 'Parcourir',
      addToCart: 'Ajouter',
      added: 'Ajouté !',
    },
    cart: {
      title: 'Panier',
      emptyTitle: 'Votre panier est vide',
      emptyDesc: 'Découvrez nos collections et trouvez quelque chose que vous aimez.',
      browseCta: 'Parcourir',
      orderSummary: 'Résumé',
      subtotal: 'Sous-total',
      shipping: 'Livraison',
      tax: 'Taxes (5%)',
      total: 'Total',
      free: 'Gratuit',
      promoCode: 'Code Promo',
      promoPlaceholder: 'Entrez un code promo',
      apply: 'Appliquer',
      checkout: 'Passer à la caisse',
      continueShopping: 'Continuer les achats',
      remove: 'Retirer',
      saveForLater: 'Sauvegarder',
      outOfStock: 'Rupture de stock',
      freeShippingNote: 'Livraison gratuite dès 50 000 FCFA',
      securePayment: 'Paiement Sécurisé',
      sslEncrypted: 'Chiffré SSL',
      freeReturns: 'Retours Gratuits',
    },
    checkout: {
      secureCheckout: 'Paiement Sécurisé',
      steps: ['Panier', 'Livraison', 'Paiement', 'Confirmation'],
      guestTitle: 'Commander sans compte',
      guestSubtitle: 'Connectez-vous pour suivre votre commande et accélérer les prochains achats.',
      signIn: 'Se connecter',
      shipping: {
        title: 'Informations de Livraison',
        firstName: 'Prénom', lastName: 'Nom',
        address: 'Adresse', email: 'Adresse e-mail', zip: 'Code Postal',
        region: 'Région / Ville', phone: 'Téléphone',
        saveInfo: 'Sauvegarder pour la prochaine fois',
        continue: 'Continuer vers le paiement →',
      },
      payment: {
        title: 'Méthode de Paiement',
        continue: 'Vérifier la commande →',
        back: '← Retour',
        cardNumber: 'Numéro de carte', expiry: "Date d'expiration", cvc: 'CVC', nameOnCard: 'Nom sur la carte',
        phoneNumber: 'Numéro de téléphone',
        paypalNote: 'Vous serez redirigé vers PayPal pour finaliser le paiement.',
        podNote: 'Payez en espèces à la réception de votre commande.',
        methods: { card: 'Carte Bancaire', mtn: 'MTN MoMo', orange: 'Orange Money', paypal: 'PayPal', pod: 'Paiement à la livraison' },
      },
      summary: {
        title: 'Vérifier & Confirmer',
        placeOrder: 'Passer la commande →',
        back: '← Retour',
        shippingTo: 'Livraison à',
        paymentVia: 'Paiement via',
      },
      confirmation: {
        title: 'Commande Confirmée !',
        subtitle: 'Merci pour votre commande. Vous recevrez une confirmation bientôt.',
        orderId: 'N° Commande',
        date: 'Date',
        paymentMethod: 'Paiement',
        address: 'Adresse de livraison',
        continueShopping: 'Continuer les achats',
        trackOrder: 'Suivre la commande',
      },
      orderSummary: 'Résumé',
      subtotal: 'Sous-total',
      shippingLabel: 'Livraison',
      tax: 'Taxes (5%)',
      total: 'Total',
      free: 'Gratuit',
      securePayment: 'Paiement Sécurisé',
      sslEncrypted: 'Chiffré SSL',
      freeReturns: 'Retours Gratuits',
    },
  },
}

type Translations = typeof translations.EN

// ── Context ───────────────────────────────────────────────────────────────────
interface LanguageContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  d: Translations
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('EN')
  return (
    <LanguageContext.Provider value={{ lang, setLang, d: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider')
  return ctx
}

export type AuthDict = typeof translations.EN.auth
