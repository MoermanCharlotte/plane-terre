# 📚 GUIDE TECHNIQUE COMPLET - PLANE & TERRE
## Documentation pour Développeurs

**Version:** 1.0  
**Date:** Février 2026  
**Statut:** Production  
**Auteur:** Équipe Technique

---

## 📋 TABLE DES MATIÈRES

1. [Vue d'ensemble du projet](#vue-densemble)
2. [Architecture et structure](#architecture)
3. [Guide des fichiers](#guide-des-fichiers)
4. [Technologies utilisées](#technologies)
5. [Guide détaillé du code](#guide-code)
6. [Fonctionnalités principales](#fonctionnalites)
7. [Guide de modification](#modifications)
8. [Déploiement](#deploiement)
9. [Dépannage](#depannage)
10. [Ressources et références](#ressources)

---

## 🎯 VUE D'ENSEMBLE

### Qu'est-ce que Plane & Terre ?

Plane & Terre est un site e-commerce spécialisé dans la vente de sièges d'avion premium. Le site permet aux clients de :
- Parcourir le catalogue de produits
- Ajouter des articles à un panier
- Gérer les quantités
- Procéder au paiement

### Objectifs du Site
- ✅ Offrir une expérience utilisateur fluide et moderne
- ✅ Présenter les produits de manière attrayante
- ✅ Gérer efficacement le panier d'achat
- ✅ Respecter les normes RGPD

### Audiences Principales
- **Utilisateurs finaux** : Clients achetant des sièges d'avion
- **Administrateurs** : Personnes gérant le contenu et les produits
- **Développeurs** : Équipe technique maintenant et évoluant le site

---

## 🏗️ ARCHITECTURE ET STRUCTURE

### Arborescence Complète

```
PLANE & TERRE/
│
├── 📁 images/                          # Dossier des assets visuels
│   ├── Design sans titre (16).png      # Logo (50x50px recommended)
│   ├── image-accueil.jpg               # Hero background (1920x1080)
│   ├── siege-economique.jpg            # Produit 1
│   ├── siege-affaire-prenium.jpg       # Produit 2
│   ├── siege-economique-plus.jfif      # Produit 3
│   ├── siege-premire-classe.jpg        # Produit 4
│   ├── siege-affaire-executive.jpg     # Produit 5
│   └── siege-première-classe-royale.jpg # Produit 6
│
├── 📄 index.html                       # Page d'accueil
├── 📄 produits.html                    # Catalogue des produits
├── 📄 panier.html                      # Panier et checkout
├── 📄 mentions-legales.html            # Mentions légales
├── 📄 conditions-utilisation.html      # Conditions d'utilisation
├── 📄 politique-confidentialite.html   # Politique de confidentialité
│
├── 🎨 styles.css                       # Feuille de styles principale
├── ⚙️ script.js                        # Logique métier (867 lignes)
│
├── 📚 DOCUMENTATION.md                 # Documentation générale
├── 📚 GUIDE_TECHNIQUE_COMPLET.md       # Ce fichier
└── 📦 package.json                     # Métadonnées du projet

```

### Stack Technologique

| Couche | Technologie | Version |
|--------|-------------|---------|
| **Frontend** | HTML5, CSS3, JavaScript ES6+ | Moderne |
| **Framework CSS** | Tailwind CSS | Via CDN |
| **État** | localStorage | Natif JS |
| **Animations** | CSS @keyframes | Natives |
| **Serveur** | Aucun (static) | N/A |
| **Base de données** | Aucune (JSON in JS) | N/A |

### Palette de Couleurs

```
Couleur Primaire (Bleu Foncé):  #163c61
  Utilisation: Boutons CTA, texte principal, navigation

Couleur Secondaire (Vert):      #578540
  Utilisation: Accents, highlights, animations

Couleur Neutre (Gris):          #f0f0f0, #e0e0e0, #gray-900
  Utilisation: Arrière-plans, bordures

Gradients:
  - Bleu -> Vert (utilisé sur boutons CTA)
  - #2563eb -> #1d4ed8 (buttons primaires)
```

---

## 📂 GUIDE DES FICHIERS

### 1️⃣ index.html - PAGE D'ACCUEIL

**Taille:** ~8.5 KB | **Lignes:** 212  
**Rôle:** Présentation du site et des services

#### Structure des Sections

```html
<!-- SECTION 1: MÉTADONNÉES -->
<head>
  - Charset UTF-8
  - Viewport pour responsive
  - Title: "Plane & Terre - Sièges d'Avion Premium"
  - Tailwind CDN
  - styles.css local
</head>

<!-- SECTION 2: BANNEAU COOKIES -->
<div id="cookie-banner">
  - Message RGPD
  - Boutons Accepter/Refuser
  - Lien vers politique confidentialité
</div>

<!-- SECTION 3: NAVIGATION -->
<nav class="sticky top-0">
  - Logo (20x20)
  - Titre "Plane & Terre"
  - Liens: Accueil, Produits
  - Icône panier + badge compteur
</nav>

<!-- SECTION 4: HERO -->
<section class="h-screen">
  - Image de fond (image-accueil.jpg)
  - Titre avec animation float
  - Sous-titre
  - 2 CTA boutons
</section>

<!-- SECTION 5: FEATURES -->
<section id="features">
  - Grille 3 colonnes
  - 3 Feature cards:
    1. Confort optimal
    2. Prix compétitif
    3. Qualité garantie
</section>

<!-- SECTION 6: CTA SECTION -->
<section class="gradient">
  - Titre "Prêt à Voler?"
  - Bouton CTA vers produits
</section>

<!-- SECTION 7: FOOTER -->
<footer>
  - 4 colonnes:
    1. À propos
    2. Navigation
    3. Légal
    4. Contact
  - Copyright
</footer>

<!-- SECTION 8: SCRIPTS -->
<script src="script.js"></script>
```

#### Événements JavaScript

```javascript
// Au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
  // Initialisé dans script.js
  checkCookieBanner();
});
```

---

### 2️⃣ produits.html - CATALOGUE

**Taille:** ~7.2 KB | **Lignes:** 160  
**Rôle:** Affichage et gestion des produits

#### Structure

```html
<!-- MÉTADONNÉES -->
<head>
  <title>Nos Sièges - Plane & Terre</title>
  <!-- Tailwind + styles.css -->
</head>

<!-- NAVIGATION (identique à index.html) -->
<nav class="sticky top-0">...</nav>

<!-- HEADER PAGE -->
<section class="gradient-bg">
  <h1>Nos Sièges Premium</h1>
  <p>Description</p>
</section>

<!-- FILTRES & TRI -->
<section class="border-b">
  <select id="filter-category">
    <option value="">Tous les sièges</option>
    <option value="economique">Économique</option>
    <option value="affaires">Affaires</option>
    <option value="premiere">Première Classe</option>
  </select>
  
  <select id="sort-price">
    <option value="">Par défaut</option>
    <option value="asc">Prix croissant</option>
    <option value="desc">Prix décroissant</option>
  </select>
</section>

<!-- GRILLE PRODUITS (générée dynamiquement) -->
<div id="products-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  <!-- Rempli par JavaScript: displayProducts() -->
</div>

<!-- FOOTER -->
<footer>...</footer>

<!-- SCRIPTS D'INITIALISATION -->
<script src="script.js"></script>
<script>
  document.addEventListener('DOMContentLoaded', displayProducts);
  document.getElementById('filter-category').addEventListener('change', displayProducts);
  document.getElementById('sort-price').addEventListener('change', displayProducts);
</script>
```

#### Génération Dynamique

Les cartes de produits sont générées en JavaScript. Chaque carte contient :

```html
<div class="product-card">
  <img src="images/..." />
  <h3>Nom du produit</h3>
  <p class="category">Catégorie</p>
  <p class="price">XXX€</p>
  <p class="features">Caractéristiques</p>
  
  <!-- Sélecteur de quantité -->
  <div class="flex gap-2">
    <button onclick="decreaseProductQuantity(id)">−</button>
    <span id="qty-display-${id}">1</span>
    <button onclick="increaseProductQuantity(id)">+</button>
  </div>
  
  <!-- Bouton ajouter au panier -->
  <button onclick="addToCart(id)">Ajouter au panier</button>
</div>
```

---

### 3️⃣ panier.html - PANIER & CHECKOUT

**Taille:** ~9.1 KB | **Lignes:** 195  
**Rôle:** Gestion du panier et paiement

#### Structure

```html
<!-- NAVIGATION (fixe) -->
<nav>...</nav>

<!-- HEADER -->
<h1>Mon Panier</h1>

<!-- SECTION PRINCIPALE (2 colonnes sur desktop) -->
<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
  
  <!-- COLONNE GAUCHE: Articles du panier -->
  <div class="lg:col-span-2">
    <div id="cart-items">
      <!-- Rempli par displayCart() -->
    </div>
    
    <!-- Message panier vide -->
    <div id="empty-cart" class="hidden">
      <p>Panier vide</p>
      <a href="produits.html">Voir les produits</a>
    </div>
  </div>
  
  <!-- COLONNE DROITE: Résumé (sticky) -->
  <div class="sticky top-24">
    <h2>Résumé de Commande</h2>
    
    <!-- Détails calcul -->
    <div>
      <div>Sous-total: <span id="subtotal">0€</span></div>
      <div>Livraison: <span id="shipping">Gratuit</span></div>
      <div>TVA (20%): <span id="tax">0€</span></div>
      <hr />
      <div><strong>Total: <span id="total">0€</span></strong></div>
    </div>
    
    <!-- Checkbox RGPD -->
    <label>
      <input type="checkbox" id="rgpd-consent" />
      J'accepte les conditions
    </label>
    
    <!-- Bouton paiement -->
    <button id="checkout-btn" onclick="checkout()" disabled>
      Procéder au Paiement
    </button>
    
    <!-- Lien retour -->
    <a href="produits.html">Continuer les achats</a>
  </div>
  
</div>

<!-- FOOTER -->
<footer>...</footer>

<!-- SCRIPTS -->
<script src="script.js"></script>
<script>
  document.addEventListener('DOMContentLoaded', displayCart);
  document.getElementById('rgpd-consent').addEventListener('change', function() {
    document.getElementById('checkout-btn').disabled = !this.checked;
  });
</script>
```

#### Structure d'un Article du Panier

```html
<div class="cart-item">
  <img src="images/..." />
  <div>
    <h3>Nom produit</h3>
    <p>Prix unitaire</p>
  </div>
  <div class="quantity-controls">
    <button onclick="decreaseCartQuantity(id)">−</button>
    <span id="cart-qty-${id}">1</span>
    <button onclick="increaseCartQuantity(id)">+</button>
  </div>
  <div>
    <p>Subtotal: XXX€</p>
  </div>
  <button onclick="removeFromCart(id)">Supprimer</button>
</div>
```

---

### 4️⃣ Pages Légales (3 fichiers)

- **mentions-legales.html**
- **conditions-utilisation.html**
- **politique-confidentialite.html**

#### Structure Commune

```html
<head>
  <meta charset="UTF-8" />
  <title>Page légale - Plane & Terre</title>
</head>

<body>
  <nav><!-- Navigation identique --></nav>
  
  <div class="max-w-4xl mx-auto px-4 py-16">
    <h1>Titre de la page</h1>
    
    <div class="prose prose-lg">
      <!-- Contenu HTML des mentions légales -->
    </div>
  </div>
  
  <footer><!-- Footer identique --></footer>
</body>
```

Ces pages sont statiques et ne nécessitent pas de JavaScript.

---

### 5️⃣ styles.css - FEUILLE DE STYLES

**Taille:** ~18 KB | **Lignes:** 530  
**Rôle:** Styles et animations

#### 14 Sections Documentées

```
SECTION 1: ANIMATIONS KEYFRAMES
├── @keyframes blob         - Animation morphing blob
├── @keyframes fadeIn       - Apparition douce
├── @keyframes slideInLeft  - Glissement depuis gauche
├── @keyframes slideInRight - Glissement depuis droite
├── @keyframes slideInUp    - Glissement depuis bas
├── @keyframes pulse-glow   - Effet glow pulsant
├── @keyframes shimmer      - Effet shimmer/loading
├── @keyframes float        - Effet flottant
├── @keyframes glow         - Effet glow texte
├── @keyframes buttonHoverPulse - Pulse sur boutons
└── @keyframes gradientShift - Gradient animé

SECTION 2: CLASSES D'ANIMATION
├── .animate-*              - Classes appliquant @keyframes
├── .animation-delay-*      - Délais d'animation

SECTION 3: TRANSITIONS GLOBALES
├── scroll-behavior: smooth
├── Curseur personnalisé

SECTION 4: CARTES DE PRODUITS
├── .product-card
├── .product-image
├── .product-badge

SECTION 5: ARTICLES DU PANIER
├── .cart-item
├── .cart-item.removing

SECTION 6: BOUTONS & FORMULAIRES
├── button: {color, shadow, transition}
├── .btn-primary: {gradient, effects}
├── input:focus: {outline, shadow}

SECTION 7: CARTES PRODUITS AVANCÉES
├── .product-card: {shine effect ::before}

SECTION 8: ANIMATIONS BOUTONS AVANCÉES
├── button::before - Effet shine blanc

SECTION 9: CARTES FEATURES
├── .feature-card: {animation, border-bottom}

SECTION 10: TOAST NOTIFICATIONS
├── .toast: {position, animation}
├── .toast.error, .warning

SECTION 11: MODALES
├── .modal, .modal-content

SECTION 12: RESPONSIVE & MEDIA QUERIES
├── Mobile: font-size reductions
├── Dark mode support

SECTION 13: ACCESSIBILITÉ
├── prefers-reduced-motion

SECTION 14: SCROLLBAR PERSONNALISÉ
├── ::-webkit-scrollbar styling
```

#### Animations Clés

```css
/* Animation flottante (utilisée sur "en Vol") */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}
.animate-float { animation: float 3s ease-in-out infinite; }

/* Effet de chargement (shimmer) */
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}
.product-image { animation: shimmer 2s infinite; }

/* Fade in au chargement */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

### 6️⃣ script.js - LOGIQUE MÉTIER

**Taille:** ~32 KB | **Lignes:** 870  
**Rôle:** Toute la logique fonctionnelle du site

#### 8 SECTIONS PRINCIPALES

```
SECTION 1: DONNÉES
├── Tableau products[]
│   ├── id, name, price
│   ├── category, image
│   ├── features, description
│   └── Total: 6 produits

SECTION 2: GESTION DES QUANTITÉS
├── 2.1 - initializeProductQuantities()
├── 2.2 - increaseProductQuantity(id)
├── 2.3 - decreaseProductQuantity(id)
├── 2.4 - updateProductQuantityDisplay(id)
├── 2.5 - resetProductQuantities()
├── 2.6 - getTotalProductQuantity()
├── 2.7 - getProductQuantity(id)
└── 2.8 - isProductInStock(id)

SECTION 3: GESTION DU PANIER (localStorage)
├── 3.1 - initializeCart()
├── 3.2 - getCart()
├── 3.3 - saveCart(cart)
├── 3.4 - updateCartBadge()
├── 3.5 - addToCart(productId)
├── 3.6 - removeFromCart(productId)
├── 3.7 - clearCart()
├── 3.8 - decreaseCartQuantity(productId)
└── 3.9 - increaseCartQuantity(productId)

SECTION 4: AFFICHAGE DES PRODUITS
├── displayProducts()
│   ├── Filtre par catégorie
│   ├── Tri par prix
│   ├── Génération HTML des cartes
│   └── Mise à jour des quantités
└── getCategoryLabel(code)

SECTION 5: AFFICHAGE DU PANIER
├── displayCart()
│   ├── Liste des articles
│   ├── Quantités par article
│   └── Message panier vide
└── updateCartSummary()
    ├── Calcul sous-total
    ├── Calcul TVA (20%)
    └── Calcul total

SECTION 6: NOTIFICATIONS & COOKIES
├── 6.1 - showToast(message, type)
├── 6.2 - acceptCookies()
├── 6.3 - rejectCookies()
└── checkCookieBanner()

SECTION 7: EFFETS SPÉCIAUX
├── 7.1 - Particle trail (curseur)
├── 7.2 - Smooth scroll
├── 7.3 - Scroll animations
└── 7.4 - Parallax effect

SECTION 8: INITIALISATION
└── document.addEventListener('DOMContentLoaded', ...)
```

---

## 🛠️ TECHNOLOGIES UTILISÉES

### Frontend

#### HTML5
- **DOCTYPE**: `<!DOCTYPE html>`
- **Meta tags**: charset, viewport, title
- **Sémantique**: `<nav>`, `<section>`, `<footer>`
- **Formulaires**: `<select>`, `<input>`, `<checkbox>`

#### CSS3
- **Tailwind CSS**: Framework CSS via CDN
- **Custom CSS**: Dans `styles.css`
- **Animations**: @keyframes + classes
- **Flexbox/Grid**: Layout responsive
- **Variables CSS**: Couleurs personnalisées

#### JavaScript (ES6+)
- **Vanilla JS**: Pas de framework
- **DOM API**: `document.querySelector`, `addEventListener`
- **localStorage**: Persistance des données
- **Array methods**: `filter`, `map`, `forEach`
- **String templates**: `${variable}`

### Architecture

#### Modèle de Données

```javascript
// Structure d'un produit
const product = {
  id: 1,                    // Identifiant unique
  name: "Siège Économique", // Nom
  price: 299,               // Prix en euros
  category: "economique",   // Catégorie (filter)
  image: "image.jpg",       // Image (dans images/)
  features: [...],          // Tableau de caractéristiques
  description: "..."        // Description
}

// Structure d'un article du panier
const cartItem = {
  id: 1,                    // ID du produit
  quantity: 2,              // Quantité achetée
  price: 299                // Prix unitaire
}

// Panier complet
const cart = [
  { id: 1, quantity: 2, price: 299 },
  { id: 3, quantity: 1, price: 499 },
  ...
]
```

#### État Global

```javascript
// Variables globales
let currentQuantity = 1;              // Quantité globale
let productQuantities = {};           // Quantités par produit
let cart = [];                        // Panier
let ticking = false;                  // Flag animation
```

---

## 💡 GUIDE DÉTAILLÉ DU CODE

### Flux Principal: Ajouter au Panier

```
1. Utilisateur clique "Ajouter au panier"
   ↓
2. addToCart(productId) est appelé
   ↓
3. La quantité est récupérée: getProductQuantity(productId)
   ↓
4. L'article est ajouté/mis à jour dans le panier
   ↓
5. saveCart() enregistre dans localStorage
   ↓
6. updateCartBadge() met à jour le compteur
   ↓
7. showToast() affiche une notification
   ↓
8. La page se met à jour (si sur panier.html)
```

### Code Source: addToCart()

```javascript
// Section 3.5: Ajouter un article au panier
// Function: addToCart(productId)
// Purpose: Ajoute ou met à jour un article dans le panier
// Parameters: productId (int) - l'ID du produit
// Returns: undefined, met à jour le panier directement
function addToCart(productId) {
  const quantity = getProductQuantity(productId);
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    console.error(`Produit ${productId} non trouvé`);
    return;
  }
  
  // Vérifier si l'article existe déjà
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    // Augmenter la quantité
    existingItem.quantity += quantity;
  } else {
    // Ajouter un nouvel article
    cart.push({
      id: productId,
      quantity: quantity,
      price: product.price,
      name: product.name,
      image: product.image
    });
  }
  
  // Sauvegarder et notifier
  saveCart();
  updateCartBadge();
  showToast(`${product.name} ajouté au panier!`, 'success');
  
  // Réinitialiser la quantité
  resetProductQuantities();
}
```

### Flux: Calcul du Total du Panier

```javascript
function updateCartSummary() {
  const subtotal = cart.reduce((sum, item) => {
    return sum + (item.price * item.quantity);
  }, 0);
  
  const tax = subtotal * 0.20;           // TVA 20%
  const shipping = 0;                    // Gratuit
  const total = subtotal + tax + shipping;
  
  document.getElementById('subtotal').textContent = 
    subtotal.toFixed(2) + ' €';
  document.getElementById('tax').textContent = 
    tax.toFixed(2) + ' €';
  document.getElementById('total').textContent = 
    total.toFixed(2) + ' €';
}
```

---

## ✨ FONCTIONNALITÉS PRINCIPALES

### 1. Gestion des Produits

**Description:** Affichage dynamique des produits avec filtres et tri

**Fichiers impliqués:**
- `produits.html` - Interface
- `script.js` - Section 4 (displayProducts)

**Fonctionnalités:**
- ✅ Affichage grille responsive (1/2/3 colonnes)
- ✅ Filtre par catégorie (dropdown)
- ✅ Tri par prix (asc/desc)
- ✅ Sélecteur de quantité par produit
- ✅ Bouton "Ajouter au panier"

**Code d'utilisation:**

```javascript
// Sur produits.html
document.getElementById('filter-category').addEventListener('change', displayProducts);
document.getElementById('sort-price').addEventListener('change', displayProducts);
displayProducts(); // Au chargement
```

### 2. Gestion du Panier

**Description:** CRUD complet du panier avec localStorage

**Fichiers impliqués:**
- `panier.html` - Interface
- `script.js` - Section 3 (cart functions)

**Fonctionnalités:**
- ✅ Ajouter au panier (quantité sélectionnée)
- ✅ Augmenter/Diminuer quantité
- ✅ Supprimer un article
- ✅ Vider le panier
- ✅ Persistance avec localStorage
- ✅ Calcul automatique des totaux

**Calculs financiers:**

```javascript
// Structure du calcul
const subtotal = cart.reduce((sum, item) => 
  sum + (item.price * item.quantity), 0);

const tax = subtotal * 0.20;      // TVA 20%
const shipping = 0;               // Livraison gratuite
const total = subtotal + tax;     // Total TTC
```

### 3. Animations et Effets Visuels

**Description:** Animations CSS pour une meilleure UX

**Types d'animations:**

| Animation | Durée | Utilisation | Fichier |
|-----------|-------|-------------|---------|
| fadeIn | 1s | Titres au chargement | styles.css |
| slideInUp | 0.6s | Cartes de produits | styles.css |
| slideInLeft | 0.4s | Articles panier | styles.css |
| float | 3s infinite | Texte "en Vol" | styles.css |
| glow | 2s infinite | En-têtes | styles.css |
| shimmer | 2s infinite | Images chargement | styles.css |
| pulse-glow | 2s infinite | Boutons CTA | styles.css |

**Appliquées avec:**

```html
<!-- En HTML -->
<h1 class="animate-fade-in animation-delay-500">Titre</h1>

<!-- Ou avec Tailwind -->
<div class="animate-float">Texte flottant</div>
```

### 4. Notifications (Toast)

**Description:** Système de notifications pour feedback utilisateur

**Types:** success (vert), error (rouge), warning (orange)

**Code:**

```javascript
// Afficher une notification
showToast('Article ajouté!', 'success');
showToast('Erreur lors du paiement', 'error');
showToast('Stock faible', 'warning');

// La notification disparaît après 4 secondes automatiquement
```

**Styles:**

```css
.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 16px 24px;
  background: #10b981;      /* vert pour success */
  border-radius: 8px;
  animation: slideInRight 0.4s ease-out;
  z-index: 100;
}

.toast.error { background: #ef4444; }    /* rouge */
.toast.warning { background: #f59e0b; }  /* orange */
```

### 5. Gestion RGPD / Cookies

**Description:** Banneau de consentement RGPD

**Localisation:** En bas à gauche de la page

**Fonctionnalités:**
- ✅ Affichage du banneau au 1er chargement
- ✅ Boutons Accepter/Refuser
- ✅ Mémorisation du choix en localStorage
- ✅ Ne pas réafficher après acceptation

**Code:**

```javascript
function acceptCookies() {
  localStorage.setItem('cookieConsent', 'accepted');
  document.getElementById('cookie-banner').style.transform = 
    'translateY(100%)';
}

function rejectCookies() {
  localStorage.setItem('cookieConsent', 'rejected');
  document.getElementById('cookie-banner').style.transform = 
    'translateY(100%)';
}

function checkCookieBanner() {
  const consent = localStorage.getItem('cookieConsent');
  if (!consent) {
    document.getElementById('cookie-banner').style.transform = 
      'translateY(0)';
  }
}
```

---

## 🔧 GUIDE DE MODIFICATION

### Ajouter un Nouveau Produit

**Étape 1:** Ajouter l'image

1. Placer le fichier image dans le dossier `/images`
2. Formats acceptés: `.jpg`, `.png`, `.jfif`
3. Taille recommandée: 400x300px

**Étape 2:** Ajouter les données dans script.js

```javascript
// Section 1: DONNÉES
const products = [
  // ... produits existants ...
  
  // Ajouter le nouveau produit
  {
    id: 7,                                    // ID unique
    name: "Siège Nouvelle Classe",
    price: 699,
    category: "premiere",                     // economique/affaires/premiere
    image: "images/nouveau-siege.jpg",
    features: [
      "Inclinaison 180°",
      "Écran personnel",
      "Système massant"
    ],
    description: "Le plus haut niveau de confort en vol"
  }
];
```

**Étape 3:** Tester

1. Aller sur `produits.html`
2. Vérifier que le nouveau produit apparaît
3. Tester l'ajout au panier
4. Vérifier l'image se charge

### Modifier les Couleurs

**Localisation:**

- `#163c61` - Bleu principal (navigation, CTA)
- `#578540` - Vert accent (boutons, highlights)

**Fichiers à modifier:**

```bash
# Dans tous les fichiers
grep -r "#163c61" .
grep -r "#578540" .

# Remplacer avec find/replace:
# Dans VSCode: Ctrl+Shift+H
```

**Exemples de changement:**

```html
<!-- Navigation -->
<span style="color: #163c61">Plane</span>

<!-- Boutons -->
<button style="background-color: #578540">Valider</button>

<!-- Gradients -->
<div style="background: linear-gradient(135deg, #163c61 0%, #578540 100%)">
```

**Fichiers principalement affectés:**
- `index.html` - Couleurs de texte, dégradés
- `produits.html` - Sélects, couleurs
- `panier.html` - Boutons, accents
- `styles.css` - Gradients, boutons

### Modifier le Logo

**Localisation:** `images/Design sans titre (16).png`

**Pour remplacer:**

1. Créer une nouvelle image de logo
2. Placer dans `/images` avec le même nom
3. Dimensions recommandées: 80x80px (sera affiché en 20x20)

**Dans le code:**

```html
<!-- Tous les fichiers -->
<img src="images/Design sans titre (16).png" alt="Plane & Terre" />
```

### Modifier les Conditions/Mentions Légales

**Fichiers:**
- `mentions-legales.html`
- `conditions-utilisation.html`
- `politique-confidentialite.html`

**Structure simple:**

```html
<h1>Titre de la section</h1>

<div class="prose prose-lg text-gray-700 space-y-8">
  <h2>Sous-section</h2>
  <p>Contenu du paragraphe</p>
  
  <h3>Détail</h3>
  <p>Plus de détails</p>
</div>
```

Pas de JavaScript à modifier, juste du contenu HTML.

### Ajouter une Nouvelle Page

**Modèle à suivre:**

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nouvelle Page - Plane & Terre</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="styles.css">
</head>

<body class="bg-white">
  
  <!-- COPIER LA NAVIGATION D'UN AUTRE FICHIER -->
  <nav class="sticky top-0 bg-white shadow-lg z-40">
    <!-- ... -->
  </nav>

  <!-- VOTRE CONTENU -->
  <section class="py-16 px-4">
    <div class="max-w-6xl mx-auto">
      <h1>Votre titre</h1>
      <p>Votre contenu</p>
    </div>
  </section>

  <!-- COPIER LE FOOTER D'UN AUTRE FICHIER -->
  <footer class="bg-gray-900 text-gray-300 py-12 px-4">
    <!-- ... -->
  </footer>

  <!-- SCRIPTS -->
  <script src="script.js"></script>
  <script>
    document.addEventListener('DOMContentLoaded', function() {
      // Votre code d'initialisation
    });
  </script>
  
</body>
</html>
```

**Points importants:**
- Garder la même structure de navigation
- Utiliser les mêmes couleurs
- Inclure le footer identique
- Importer `script.js` et `styles.css`

---

## 🚀 DÉPLOIEMENT

### Environnement Requis

- **Serveur web:** Apache, Nginx, ou simple serveur HTTP
- **Node.js:** Non requis (site statique)
- **Base de données:** Non requise
- **Certificat SSL:** Recommandé (HTTPS)

### Fichiers à Déployer

```
Fichiers OBLIGATOIRES:
├── index.html
├── produits.html
├── panier.html
├── mentions-legales.html
├── conditions-utilisation.html
├── politique-confidentialite.html
├── script.js
├── styles.css
└── images/ (dossier complet avec 8 images)

Fichiers OPTIONNELS:
├── DOCUMENTATION.md
├── GUIDE_TECHNIQUE_COMPLET.md
└── package.json
```

### Processus de Déploiement

**Via FTP/SFTP:**

```bash
# 1. Connecter à votre serveur
ftp user@host

# 2. Naviguer au dossier web
cd /var/www/html/

# 3. Uploader tous les fichiers
put index.html
put produits.html
put panier.html
# ... etc

# 4. Uploader le dossier images
mkdir images
cd images
put images/*
```

**Via Git:**

```bash
# 1. Initialiser repo
git init
git add .
git commit -m "Initial commit"

# 2. Pousser vers serveur
git push origin main

# 3. Sur le serveur
git pull origin main
```

### Vérifications Post-Déploiement

- [ ] Tous les fichiers HTML accessibles
- [ ] Les images s'affichent correctement
- [ ] Le CSS est appliqué (couleurs, polices)
- [ ] Les animations fonctionnent
- [ ] Le panier persiste (localStorage)
- [ ] Les filtres/tri fonctionnent
- [ ] Le formulaire cookies s'affiche
- [ ] Les liens internes marchent
- [ ] Pas d'erreurs console (F12)
- [ ] Responsive design OK (mobile/tablet)

### Performance

**Optimisations appliquées:**
- CSS via CDN Tailwind (cache global)
- Images optimisées pour web
- Pas de requêtes réseau pour les données
- localStorage pour persistance

**Taille des fichiers:**
- index.html: ~8.5 KB
- produits.html: ~7.2 KB
- panier.html: ~9.1 KB
- script.js: ~32 KB
- styles.css: ~18 KB
- **Total HTML/CSS/JS: ~74 KB** (sans images)
- Images: ~500 KB total

---

## 🐛 DÉPANNAGE

### Problèmes Courants

#### 1. Les images ne s'affichent pas

**Symptômes:** Images manquantes avec alt text visible

**Causes possibles:**
- Chemin incorrect (casse, espaces)
- Fichier image manquant dans `/images`
- Permissions d'accès au dossier

**Solutions:**

```javascript
// Vérifier la console pour erreurs 404
// Dans script.js, vérifier les chemins:
image: "images/siegeEconomique.jpg"  // ❌ Mauvaise casse

image: "images/siege-economique.jpg"  // ✅ Correct
```

**Vérifier les fichiers:**

```bash
# Lister les images
ls -la images/

# Vérifier les permissions
chmod 644 images/*
```

#### 2. Le panier ne persiste pas

**Symptômes:** Articles ajoutés au panier disparaissent au rechargement

**Causes:**
- localStorage désactivé
- Mode navigation privée
- Problème de bande passante

**Solution:**

```javascript
// Vérifier dans console
localStorage.setItem('test', 'value');
console.log(localStorage.getItem('test')); // Devrait afficher 'value'

// Si localStorage ne fonctionne pas:
// Vérifier privacy settings du navigateur
```

#### 3. Les animations ne fonctionnent pas

**Symptômes:** Éléments sans animations, pas de transitions

**Causes:**
- CSS mal chargé
- Préférence de l'utilisateur (prefers-reduced-motion)
- Problèmes de navigateur

**Solutions:**

```css
/* Vérifier que styles.css est chargé */
/* Dans F12 > Network > styles.css */

/* Vérifier Tailwind CDN */
/* Dans F12 > Network > cdn.tailwindcss.com */

/* Désactiver prefers-reduced-motion pour tester */
/* Paramètres OS > Accessibilité */
```

#### 4. Erreurs JavaScript (console)

**Symptômes:** Messages d'erreur en rouge dans F12 > Console

**Commandes de dépannage:**

```javascript
// Vérifier que products est chargé
console.log(products);  // Devrait afficher le tableau

// Vérifier le panier
console.log(getCart());  // Devrait retourner un array

// Vérifier localStorage
console.log(localStorage.getItem('cart'));

// Vérifier une fonction
console.log(typeof addToCart);  // Devrait afficher 'function'
```

#### 5. Problèmes de responsive

**Symptômes:** Layout cassé sur mobile

**Solutions:**

```html
<!-- Vérifier la meta viewport -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<!-- Vérifier les classes Tailwind responsive -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
  <!-- 1 colonne mobile, 2 sm, 3 lg -->
</div>
```

**Tester:**
- F12 > Toggle device toolbar (Ctrl+Shift+M)
- Tester iPhone 12, iPad, Android

### Debug Guide

**Ouvrir Developer Tools:**
- Chrome/Edge: `F12` ou `Ctrl+Shift+I`
- Firefox: `F12` ou `Ctrl+Shift+I`
- Safari: `Cmd+Option+I`

**Onglets importants:**
- **Console** (Ctrl+Shift+J): Erreurs JS, logs
- **Network**: Fichiers chargés, statut HTTP
- **Storage**: localStorage, cookies
- **Elements**: HTML, CSS appliqué

**Commandes console utiles:**

```javascript
// Afficher tous les produits
products.forEach(p => console.log(p.name, '-', p.price + '€'));

// Compter articles panier
getCart().length;

// Total panier
getCart().reduce((sum, item) => sum + (item.price * item.quantity), 0);

// Vider le panier (pour test)
clearCart(); updateCartBadge(); displayCart();
```

---

## 📚 RESSOURCES ET RÉFÉRENCES

### Documentation Externe

| Ressource | Lien | Utilisation |
|-----------|------|------------|
| Tailwind CSS | https://tailwindcss.com | Framework CSS |
| MDN HTML | https://developer.mozilla.org/en-US/docs/Web/HTML | Références HTML |
| MDN CSS | https://developer.mozilla.org/en-US/docs/Web/CSS | Références CSS |
| MDN JavaScript | https://developer.mozilla.org/en-US/docs/Web/JavaScript | Références JS |
| localStorage | https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage | API persistence |
| CSS @keyframes | https://developer.mozilla.org/en-US/docs/Web/CSS/@keyframes | Animations |

### Outils Recommandés

**Développement:**
- Visual Studio Code (éditeur)
- Chrome DevTools (debug)
- Live Server (local testing)

**Design:**
- Figma (mockups)
- Adobe XD (prototyping)

**Performance:**
- Google PageSpeed Insights
- GTmetrix
- WebPageTest

**Validation:**
- W3C HTML Validator
- W3C CSS Validator
- JSHint (JavaScript)

### Structure de Projet Recommandée pour Extension

```
future-project/
├── src/
│   ├── components/       (si utilisation framework)
│   ├── pages/
│   ├── styles/
│   └── js/
├── public/
│   └── images/
├── docs/
├── tests/
└── README.md
```

---

## 📝 CHECKLIST DE MAINTENANCE

### Quotidienne
- [ ] Vérifier les erreurs JavaScript (console)
- [ ] Tester l'ajout au panier
- [ ] Vérifier les images chargent

### Hebdomadaire
- [ ] Vérifier les analytics
- [ ] Tester sur plusieurs navigateurs
- [ ] Vérifier les performances (PageSpeed)

### Mensuelle
- [ ] Mettre à jour les prix si nécessaire
- [ ] Vérifier la sécurité (HTTPS, etc.)
- [ ] Analyser les bugs reportés

### Semestrielle
- [ ] Audit de code complet
- [ ] Test d'accessibilité complet
- [ ] Mise à jour des dépendances (Tailwind CDN)

---

## 📞 CONTACTS & SUPPORT

### Points de Contact

**Développement:**
- Email: dev@planeeterre.com
- Slack: #development
- GitHub Issues: [repo-url]/issues

**Opérations:**
- Serveur: ops@planeeterre.com
- Support: support@planeeterre.com

### Escalade des Problèmes

1. **Niveau 1** (Développeur): Problèmes de code
2. **Niveau 2** (DevOps): Problèmes d'infra/déploiement
3. **Niveau 3** (Manager): Problèmes critiques

---

## 📄 HISTORIQUE DES VERSIONS

| Version | Date | Changements |
|---------|------|-------------|
| 1.0 | Février 2026 | Version initiale, site complet |
| 0.9 | Janvier 2026 | Beta, en testing |
| 0.1 | Décembre 2025 | Prototype initial |

---

## 🎓 FORMATION POUR NOUVEAUX DEVS

### Jour 1: Orientation Générale
- Lecture du README
- Aperçu de l'architecture
- Exploration des fichiers

### Jour 2: Frontend
- Étude du HTML (structure pages)
- Compréhension du CSS (animations, responsive)
- Introduction au JavaScript

### Jour 3: Fonctionnalités Clés
- Gestion des produits (displayProducts)
- Gestion du panier (CRUD)
- localStorage et persistence

### Jour 4: Pratique
- Ajouter un produit (practice)
- Modifier les couleurs (practice)
- Créer une nouvelle page simple

### Jour 5: Déploiement & Tests
- Comprendre le déploiement
- Faire un test complet
- Introduction au dépannage

---

## ✅ CONCLUSION

Ce guide technique offre une documentation complète du site Plane & Terre. Il couvre:

✅ Architecture et structure du projet  
✅ Détails de chaque fichier  
✅ Explications du code  
✅ Guide de modification  
✅ Processus de déploiement  
✅ Dépannage courant  
✅ Ressources pour l'apprentissage  

**Le site est maintenant prêt pour:**
- Transfer à un autre développeur
- Maintenance long terme
- Extensions futures
- Scalability si nécessaire

---

**Merci d'utiliser ce guide!**

*Pour questions: Consultez les sections de dépannage ou contactez l'équipe technique.*

---

**Document généré:** Février 2026  
**Version:** 1.0  
**Statut:** Complet et validé
