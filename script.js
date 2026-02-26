// ============================================================
// PLANE & TERRE - SCRIPT PRINCIPAL
// ============================================================
// Ce script gère la logique de l'application e-commerce
// Fonctionnalités: panier, produits, quantités, localStorage
// ============================================================

// ============================================================
// 1. DONNÉES DES PRODUITS
// ============================================================
// Produits disponibles
const products = [
    {
        id: 1,
        name: "Siège Économique Comfort",
        category: "economique",
        price: 2500,
        image: "images/siege-economique.jpg",
        description: "Siège spacieux pour les vols courts et moyens",
        features: ["Rembourrage confortable", "Accoudoirs rabattables", "Espace pour jambes"]
    },
    {
        id: 2,
        name: "Siège Affaires Premium",
        category: "affaires",
        price: 8500,
        image: "images/siege-affaire-prenium.jpg",
        description: "Siège semi-lit avec écran intégré",
        features: ["Conversion en lit", "Écran 16 pouces", "Rangement spacieux"]
    },
    {
        id: 3,
        name: "Siège Économique Plus",
        category: "economique",
        price: 3200,
        image: "images/siege-economique-plus.jfif",
        description: "Plus d'espace et plus de confort",
        features: ["Repose-pieds", "Prise USB", "Écran personnel"]
    },
    {
        id: 4,
        name: "Siège Première Classe Deluxe",
        category: "premiere",
        price: 15000,
        image: "images/siege-premire-classe.jpg",
        description: "Lit entièrement plat avec masseur",
        features: ["Lit 6'6 complètement plat", "Masseur intégré", "Minibar personnel"]
    },
    {
        id: 5,
        name: "Siège Affaires Executive",
        category: "affaires",
        price: 9500,
        image: "images/siege-affaire-executive.jpg",
        description: "Fauteuil rotatif avec inclinaison optimale",
        features: ["Rotation 360°", "Inclinaison jusqu'à 180°", "Bureau intégré"]
    },
    {
        id: 6,
        name: "Siège Première Classe Royale",
        category: "premiere",
        price: 18000,
        image: "images/siege-première-classe-royale.jpg",
        description: "Le nec plus ultra du confort aérien",
        features: ["Espace privé fermé", "Douche intégrée", "Conciergerie"]
    }
];

// ============================================================
// 2. GESTION DE LA QUANTITÉ
// ============================================================
// currentQuantity: quantité globale (ancienne méthode, conservée pour compatibilité)
// productQuantities: objet trackant la quantité pour chaque produit
let currentQuantity = 1;
// Objet pour tracker la quantité de chaque produit
let productQuantities = {};

// ============================================================
// 2.1 INITIALISER LES QUANTITÉS DE PRODUITS
// ============================================================
// Définit la quantité initiale (1) pour chaque produit disponible
// Function: initializeProductQuantities()
// Purpose: Initialise la quantité de chaque produit à 1
function initializeProductQuantities() {
    products.forEach(product => {
        if (!productQuantities[product.id]) {
            productQuantities[product.id] = 1;
        }
    });
}

// ============================================================
// 2.2 AUGMENTER LA QUANTITÉ D'UN PRODUIT
// ============================================================
// Incrémente la quantité pour un produit spécifique
// Paramètre: productId - l'ID du produit
function increaseProductQuantity(productId) {
    if (!productQuantities[productId]) {
        productQuantities[productId] = 1;
    }
    productQuantities[productId]++;
    updateProductQuantityDisplay(productId);
}

// ============================================================
// 2.3 DIMINUER LA QUANTITÉ D'UN PRODUIT
// ============================================================
// Décrémente la quantité pour un produit spécifique (minimum 1)
// Paramètre: productId - l'ID du produit
function decreaseProductQuantity(productId) {
    if (!productQuantities[productId]) {
        productQuantities[productId] = 1;
    }
    if (productQuantities[productId] > 1) {
        productQuantities[productId]--;
        updateProductQuantityDisplay(productId);
    }
}

// ============================================================
// 2.4 METTRE À JOUR L'AFFICHAGE DE LA QUANTITÉ
// ============================================================
// Met à jour l'affichage et grise le bouton "-" si quantité = 1
// Paramètre: productId - l'ID du produit
function updateProductQuantityDisplay(productId) {
    const quantityDisplay = document.getElementById(`quantity-display-${productId}`);
    const btnDecrease = document.getElementById(`btn-decrease-${productId}`);
    
    if (quantityDisplay) {
        quantityDisplay.textContent = productQuantities[productId];
    }
    
    // Griser le bouton - quand la quantité est à 1
    if (btnDecrease) {
        if (productQuantities[productId] === 1) {
            btnDecrease.style.color = '#cbd5e1';
            btnDecrease.style.cursor = 'not-allowed';
            btnDecrease.style.opacity = '0.5';
        } else {
            btnDecrease.style.color = '#163c61';
            btnDecrease.style.cursor = 'pointer';
            btnDecrease.style.opacity = '1';
        }
    }
}

// ============================================================
// 2.5 AUGMENTER LA QUANTITÉ (GLOBALE - ANCIEN SYSTÈME)
// ============================================================
// Incrémente la quantité globale (conservé pour compatibilité)
function increaseQuantity() {
    currentQuantity++;
    updateQuantityDisplay();
}

// ============================================================
// 2.6 DIMINUER LA QUANTITÉ (GLOBALE - ANCIEN SYSTÈME)
// ============================================================
// Décrémente la quantité globale (minimum 1, conservé pour compatibilité)
function decreaseQuantity() {
    if (currentQuantity > 1) {
        currentQuantity--;
        updateQuantityDisplay();
    }
}

// ============================================================
// 2.7 METTRE À JOUR L'AFFICHAGE DE LA QUANTITÉ GLOBALE
// ============================================================
// Met à jour l'affichage et grise le bouton "-" si quantité = 1
function updateQuantityDisplay() {
    const quantityDisplay = document.getElementById('quantity-display');
    const btnDecrease = document.getElementById('btn-decrease');
    
    if (quantityDisplay) {
        quantityDisplay.textContent = currentQuantity;
    }
    
    // Griser le bouton - quand la quantité est à 1
    if (btnDecrease) {
        if (currentQuantity === 1) {
            btnDecrease.style.color = '#cbd5e1';  // Gris clair
            btnDecrease.style.cursor = 'not-allowed';
            btnDecrease.style.opacity = '0.5';
        } else {
            btnDecrease.style.color = '#163c61';
            btnDecrease.style.cursor = 'pointer';
            btnDecrease.style.opacity = '1';
        }
    }
}

// ============================================================
// 2.8 RÉINITIALISER LA QUANTITÉ GLOBALE
// ============================================================
// Remet la quantité globale à 1 (après ajout au panier)
function resetQuantity() {
    currentQuantity = 1;
    updateQuantityDisplay();
}

// ============================================================
// 3. GESTION DU PANIER (LOCAL STORAGE)
// ============================================================

// ============================================================
// 3.1 INITIALISER LE PANIER
// ============================================================
// Crée un panier vide dans localStorage s'il n'existe pas
function initializeCart() {
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
    updateCartCount();
}

// ============================================================
// 3.2 RÉCUPÉRER LE PANIER
// ============================================================
// Retourne le tableau des articles du panier depuis localStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

// ============================================================
// 3.3 SAUVEGARDER LE PANIER
// ============================================================
// Sauvegarde le panier dans localStorage et met à jour le badge
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// ============================================================
// 3.4 METTRE À JOUR LE BADGE DU PANIER
// ============================================================
// Met à jour le nombre d'articles affichés dans le badge panier
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');
    cartCountElements.forEach(el => {
        el.textContent = count;
        el.style.display = count > 0 ? 'flex' : 'none';
    });
}

// ============================================================
// 3.5 AJOUTER AU PANIER
// ============================================================
// Ajoute un produit au panier avec sa quantité
// Paramètres: productId (id du produit), quantity (quantité à ajouter)
function addToCart(productId, quantity = 1) {
    // Utiliser la quantité du produit spécifique si elle existe
    let quantityToAdd = quantity;
    if (productQuantities[productId] && productQuantities[productId] > 0) {
        quantityToAdd = productQuantities[productId];
    } else if (document.getElementById('quantity-selector') && 
               document.getElementById('quantity-selector').style.display !== 'none') {
        quantityToAdd = currentQuantity;
    }
    
    const product = products.find(p => p.id === productId);
    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantityToAdd;
    } else {
        cart.push({
            ...product,
            quantity: quantityToAdd
        });
    }

    saveCart(cart);
    showToast(`${product.name} x${quantityToAdd} ajouté au panier!`);
    
    // Réinitialiser la quantité du produit à 1
    productQuantities[productId] = 1;
    updateProductQuantityDisplay(productId);
    
    // Réinitialiser la quantité globale si on est sur la page produits
    if (document.getElementById('quantity-selector') && 
        document.getElementById('quantity-selector').style.display !== 'none') {
        resetQuantity();
    }
}

// ============================================================
// 3.6 SUPPRIMER DU PANIER
// ============================================================
// Supprime un produit complètement du panier
// Paramètre: productId (id du produit à supprimer)
function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    displayCart();
}

// ============================================================
// 3.7 METTRE À JOUR LA QUANTITÉ DANS LE PANIER
// ============================================================
// Modifie la quantité d'un produit déjà dans le panier
// Paramètres: productId (id du produit), quantity (nouvelle quantité)
function updateQuantity(productId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = Math.max(1, parseInt(quantity));
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart(cart);
            displayCart();
        }
    }
}

// ============================================================
// 3.8 DIMINUER LA QUANTITÉ DANS LE PANIER
// ============================================================
// Décrémente la quantité d'un article (minimum 1)
// Paramètre: productId (id du produit)
function decreaseCartQuantity(productId) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item && item.quantity > 1) {
        item.quantity--;
        saveCart(cart);
        displayCart();
    }
}

// ============================================================
// 3.9 AUGMENTER LA QUANTITÉ DANS LE PANIER
// ============================================================
// Incrémente la quantité d'un article du panier
// Paramètre: productId (id du produit)
function increaseCartQuantity(productId) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity++;
        saveCart(cart);
        displayCart();
    }
}

// ============================================================
// 3.10 METTRE A JOUR LA QUANTITÉ (INPUT DIRECT)
// ============================================================
// Permet de modifier directement la quantité via un champ input
// ============================================================
// 4. AFFICHAGE DES PRODUITS
// ============================================================
// Affiche les produits avec filtrage et tri possibles
// Utilise les sélecteurs #filter-category et #sort-price
function displayProducts() {
    const grid = document.getElementById('products-grid');
    const categoryFilter = document.getElementById('filter-category')?.value || '';
    const sortPrice = document.getElementById('sort-price')?.value || '';
    
    // Afficher le sélecteur de quantité si on est sur la page produits
    const quantitySelector = document.getElementById('quantity-selector');
    if (quantitySelector) {
        quantitySelector.style.display = 'flex';
    }

    let filtered = [...products]; // Créer une copie pour ne pas modifier l'array original

    // Filtrer par catégorie
    if (categoryFilter) {
        filtered = filtered.filter(p => p.category === categoryFilter);
    }

    // Trier par prix
    if (sortPrice === 'asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortPrice === 'desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else {
        // Tri par défaut: par catégorie puis par prix croissant
        filtered.sort((a, b) => {
            const categoryOrder = { economique: 1, affaires: 2, premiere: 3 };
            const catDiff = (categoryOrder[a.category] || 0) - (categoryOrder[b.category] || 0);
            return catDiff !== 0 ? catDiff : a.price - b.price;
        });
    }

    grid.innerHTML = filtered.map(product => `
        <div class="product-card bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
            <div class="relative h-48 sm:h-56 md:h-64 bg-gray-200 overflow-hidden">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover hover:scale-110 transition duration-500" onerror="this.src='https://via.placeholder.com/500x500?text=Siège+Avion'">
                <div class="absolute top-4 left-4">
                    <span class="px-3 py-1 rounded-full text-xs sm:text-sm font-semibold text-white" style="background-color: #163c61">
                        ${getCategoryLabel(product.category)}
                    </span>
                </div>
            </div>
            <div class="p-4 sm:p-6">
                <h3 class="text-lg sm:text-xl font-bold text-gray-900 mb-2">${product.name}</h3>
                <p class="text-gray-600 text-xs sm:text-sm mb-3">${product.description}</p>
                <ul class="space-y-1 sm:space-y-2 mb-4">
                    ${product.features.map(feature => `
                        <li class="flex items-center text-xs sm:text-sm text-gray-700">
                            <svg class="w-4 h-4 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" style="color: #163c61">
                                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                            </svg>
                            ${feature}
                        </li>
                    `).join('')}
                </ul>
                <div class="flex items-center justify-between gap-2">
                    <span class="text-2xl sm:text-3xl font-bold" style="color: #163c61">${product.price.toLocaleString('fr-FR')} €</span>
                    <div class="flex items-center gap-2">
                        <!-- Contrôles de quantité -->
                        <div class="flex items-center border rounded-lg" style="border-color: #163c61">
                            <button onclick="decreaseProductQuantity(${product.id})" id="btn-decrease-${product.id}" class="px-2 py-1 transition" style="color: #163c61; background-color: transparent">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                                </svg>
                            </button>
                            <span id="quantity-display-${product.id}" class="px-3 py-1 font-semibold text-center min-w-[2.5rem]" style="color: #163c61">1</span>
                            <button onclick="increaseProductQuantity(${product.id})" class="px-2 py-1 transition" style="color: #163c61; background-color: transparent">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                                </svg>
                            </button>
                        </div>
                        <!-- Bouton ajouter au panier -->
                        <button onclick="addToCart(${product.id}, productQuantities[${product.id}])" class="text-white px-3 sm:px-4 py-2 rounded-lg transition transform hover:scale-105 active:scale-95" style="background-color: #163c61">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 8m10 0l2-8m0 0h3.6"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// ============================================================
// 4.1 OBTENIR LE LABEL DE CATÉGORIE
// ============================================================
// Convertit le code catégorie en label affiché
// Paramètre: category (code de la catégorie)
// Retourne: label français de la catégorie
function getCategoryLabel(category) {
    const labels = {
        economique: 'Économique',
        affaires: 'Affaires',
        premiere: '1ère Classe'
    };
    return labels[category] || category;
}

// ============================================================
// 5. AFFICHAGE DU PANIER
// ============================================================
// Affiche les articles du panier avec leurs images, prix et quantités
function displayCart() {
    const cart = getCart();
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    // Masquer le sélecteur de quantité sur la page panier
    const quantitySelector = document.getElementById('quantity-selector');
    if (quantitySelector) {
        quantitySelector.style.display = 'none';
    }

    if (cart.length === 0) {
        if (cartItemsContainer) cartItemsContainer.style.display = 'none';
        if (emptyCart) emptyCart.style.display = 'block';
        if (checkoutBtn) checkoutBtn.disabled = true;
        updateCartSummary(0, 0, 0);
        return;
    }

    if (cartItemsContainer) {
        cartItemsContainer.style.display = 'block';
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item border-b border-gray-200 p-6 hover:bg-gray-50 transition" data-index="${index}">
                <div class="flex gap-6">
                    <div class="h-32 w-32 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" onerror="this.src='https://via.placeholder.com/200?text=Siège'">
                    </div>
                    <div class="flex-grow">
                        <div class="flex justify-between items-start mb-3">
                            <div>
                                <h3 class="text-lg font-bold text-gray-900">${item.name}</h3>
                                <p class="text-sm text-gray-600">${item.description}</p>
                                <span class="inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold text-white" style="background-color: #163c61\">
                                    ${getCategoryLabel(item.category)}
                                </span>
                            </div>
                            <button onclick="removeFromCart(${item.id})" class="text-red-600 hover:text-red-700 transition p-2">
                                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                                </svg>
                            </button>
                        </div>
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-3">
                                <label class="text-sm text-gray-600">Quantité:</label>
                                <div class="flex items-center border rounded-lg" style="border-color: #163c61">
                                    <button onclick="decreaseCartQuantity(${item.id})" class="cart-qty-btn-decrease px-2 py-1 transition" style="color: #163c61; background-color: transparent" data-product-id="${item.id}">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
                                        </svg>
                                    </button>
                                    <span class="w-16 py-1 text-center font-semibold border-l border-r" style="border-color: #163c61; color: #163c61; display: flex; align-items: center; justify-content: center;">${item.quantity}</span>
                                    <button onclick="increaseCartQuantity(${item.id})" class="px-2 py-1 transition" style="color: #163c61; background-color: transparent">
                                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                            <div class="text-right">
                                <p class="text-sm text-gray-600">Prix unitaire</p>
                                <p class="text-2xl font-bold" style="color: #163c61">${item.price.toLocaleString('fr-FR')} €</p>
                            </div>
                            <div class="text-right">
                                <p class="text-sm text-gray-600">Sous-total</p>
                                <p class="text-2xl font-bold text-gray-900">${(item.price * item.quantity).toLocaleString('fr-FR')} €</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    if (emptyCart) emptyCart.style.display = 'none';
    updateCartSummary(cart);
    
    // Mettre à jour l'état des boutons de quantité (griser le bouton - si quantité = 1)
    document.querySelectorAll('.cart-qty-btn-decrease').forEach(btn => {
        const productId = btn.getAttribute('data-product-id');
        const cartItem = cart.find(item => item.id === parseInt(productId));
        if (cartItem && cartItem.quantity === 1) {
            btn.style.color = '#cbd5e1';
            btn.style.cursor = 'not-allowed';
            btn.style.opacity = '0.5';
        } else {
            btn.style.color = '#163c61';
            btn.style.cursor = 'pointer';
            btn.style.opacity = '1';
        }
    });
}

// ============================================================
// 5.1 METTRE À JOUR LE RÉSUMÉ DU PANIER
// ============================================================
// Calcule et affiche le sous-total, TVA et total
// Paramètre: cart (tableau des articles du panier)
function updateCartSummary(cart) {
    if (typeof cart !== 'object' || !Array.isArray(cart)) {
        cart = getCart();
    }

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.20 * 100) / 100;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = subtotal.toLocaleString('fr-FR') + ' €';
    document.getElementById('tax').textContent = tax.toLocaleString('fr-FR') + ' €';
    document.getElementById('total').textContent = total.toLocaleString('fr-FR') + ' €';
}

// Finaliser la commande
function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        showToast('Votre panier est vide', 'error');
        return;
    }

    // Valider le formulaire de facturation
    const validationResult = validateBillingForm();
    if (!validationResult.valid) {
        showToast(validationResult.message, 'error');
        document.getElementById('form-error').textContent = validationResult.message;
        document.getElementById('form-error').classList.remove('hidden');
        return;
    }

    // Récupérer les données du formulaire
    const billingData = {
        lastname: document.getElementById('billing-lastname').value,
        firstname: document.getElementById('billing-firstname').value,
        company: document.getElementById('billing-company').value,
        address: document.getElementById('billing-address').value,
        phone: document.getElementById('billing-phone').value,
        email: document.getElementById('billing-email').value
    };

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.20 * 100) / 100;
    const total = subtotal + tax;

    const orderSummary = `
COMMANDE VALIDEE - MERCI DE VOTRE ACHAT
===============================================

INFORMATIONS DE FACTURATION
===============================================
Nom: ${billingData.lastname}
Prenom: ${billingData.firstname}
${billingData.company ? `Entreprise: ${billingData.company}\n` : ''}Adresse: ${billingData.address}
Telephone: ${billingData.phone}
Email: ${billingData.email}

ARTICLES COMMANDES
===============================================
${cart.map(item => `- ${item.name}\n  Quantite: ${item.quantity}\n  Prix unitaire: ${item.price.toLocaleString('fr-FR')} €\n  Sous-total: ${(item.price * item.quantity).toLocaleString('fr-FR')} €`).join('\n\n')}

TOTAL DE VOTRE COMMANDE
===============================================
Sous-total: ${subtotal.toLocaleString('fr-FR')} €
TVA (20%): ${tax.toLocaleString('fr-FR')} €
MONTANT TTC: ${total.toLocaleString('fr-FR')} €

Merci de votre commande!
Votre commande sera traitee dans les plus brefs delais.
    `;

    alert(orderSummary);
    localStorage.setItem('cart', JSON.stringify([]));
    updateCartCount();
    displayCart();
    showToast('Commande effectuée avec succès!');
    
    // Réinitialiser le formulaire
    document.getElementById('billing-lastname').value = '';
    document.getElementById('billing-firstname').value = '';
    document.getElementById('billing-company').value = '';
    document.getElementById('billing-address').value = '';
    document.getElementById('billing-phone').value = '';
    document.getElementById('billing-email').value = '';
    document.getElementById('form-error').classList.add('hidden');
}

// ============================================================
// FONCTION VALIDATION FORMULAIRE
// ============================================================
// Valide les champs obligatoires du formulaire de facturation
// Function: validateBillingForm()
// Purpose: Vérifier que tous les champs requis sont remplis correctement
// Returns: {valid: boolean, message: string}
function validateBillingForm() {
    const lastname = document.getElementById('billing-lastname').value.trim();
    const firstname = document.getElementById('billing-firstname').value.trim();
    const address = document.getElementById('billing-address').value.trim();
    const phone = document.getElementById('billing-phone').value.trim();
    const email = document.getElementById('billing-email').value.trim();
    const rgpdConsent = document.getElementById('rgpd-consent').checked;

    // Vérifier Nom
    if (!lastname) {
        return { valid: false, message: 'Le nom est obligatoire' };
    }

    // Vérifier Prénom
    if (!firstname) {
        return { valid: false, message: 'Le prénom est obligatoire' };
    }

    // Vérifier Adresse
    if (!address) {
        return { valid: false, message: 'L\'adresse est obligatoire' };
    }

    // Vérifier Téléphone (format simple)
    if (!phone) {
        return { valid: false, message: 'Le téléphone est obligatoire' };
    }
    if (!/^\d{10}$|^\+\d{11,}$|^\d{2}\s\d{2}\s\d{2}\s\d{2}\s\d{2}$/.test(phone.replace(/\s/g, ''))) {
        return { valid: false, message: 'Le téléphone n\'est pas valide' };
    }

    // Vérifier Email
    if (!email) {
        return { valid: false, message: 'L\'email est obligatoire' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { valid: false, message: 'L\'email n\'est pas valide' };
    }

    // Vérifier RGPD
    if (!rgpdConsent) {
        return { valid: false, message: 'Vous devez accepter les conditions' };
    }

    return { valid: true, message: '' };
}

// ============================================================
// 6. NOTIFICATIONS ET FEEDBACK
// ============================================================
// Affiche une notification toast temporaire à l'utilisateur
// Paramètres: message (texte), type (success/error/warning)
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'error' : type === 'warning' ? 'warning' : ''}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// ============================================================
// 6.1 GESTION DES COOKIES
// ============================================================
// Accepte les cookies et masque la banneau
function acceptCookies() {
    localStorage.setItem('cookiesAccepted', 'true');
    document.getElementById('cookie-banner').style.display = 'none';
}

// ============================================================
// 6.2 REFUSER LES COOKIES
// ============================================================
// Refuse les cookies et masque la banneau
function rejectCookies() {
    localStorage.setItem('cookiesAccepted', 'false');
    document.getElementById('cookie-banner').style.display = 'none';
}

// ============================================================
// 6.3 VÉRIFIER LA BANNEAU COOKIES
// ============================================================
// Affiche ou cache la banneau des cookies selon les préférences de l'utilisateur
function checkCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (banner) {
        const cookiesAccepted = localStorage.getItem('cookiesAccepted');
        if (!cookiesAccepted) {
            setTimeout(() => {
                banner.style.transform = 'translateY(0)';
            }, 1000);
        } else {
            banner.style.display = 'none';
        }
    }
}

// ============================================================
// 7. EFFETS SPÉCIAUX - CURSEUR ET PARTICULES
// ============================================================
// Traînée de particules vertes suivant le curseur
let mouseX = 0;
let mouseY = 0;
let particleTrailCount = 0;

// Ajouter l'animation des particules de traînée en CSS
const trailStyle = document.createElement('style');
trailStyle.textContent = `
    .particle-trail {
        position: fixed;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: radial-gradient(circle, #578540, #3d5a2f);
        pointer-events: none;
        z-index: 9999;
        opacity: 0.8;
        filter: blur(0.5px);
    }
    
    @keyframes trailRise {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.8;
        }
        50% {
            opacity: 0.6;
        }
        100% {
            transform: translate(0, -40px) scale(0.3);
            opacity: 0;
        }
    }
    
    @keyframes trailFloat {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.8;
        }
        100% {
            transform: translate(calc(var(--tx) * 1px), calc(var(--ty) * 1px)) scale(0.2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(trailStyle);

// Créer une traînée de particules qui suit la souris
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Créer une particule tous les 2 mouvements pour une traînée fluide
    particleTrailCount++;
    if (particleTrailCount % 2 === 0) {
        createTrailParticle(mouseX, mouseY);
    }
});

// Créer une particule de traînée
function createTrailParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle-trail';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    
    // Variation aléatoire pour l'effet de fumée
    const randomAngle = Math.random() * Math.PI * 2;
    const randomDistance = 5 + Math.random() * 8;
    const randomX = Math.cos(randomAngle) * randomDistance;
    const randomY = Math.sin(randomAngle) * randomDistance;
    
    document.body.appendChild(particle);
    
    // Animation de traînée vers le haut (comme de la fumée)
    const duration = 800 + Math.random() * 400;
    particle.style.setProperty('--tx', randomX);
    particle.style.setProperty('--ty', randomY - 20);
    particle.style.animation = `trailRise ${duration}ms ease-out forwards`;
    
    // Supprimer après animation
    setTimeout(() => particle.remove(), duration);
}

// Ajouter des particules au clic
document.addEventListener('click', (e) => {
    createParticles(e.clientX, e.clientY);
});

// Créer des particules à l'endroit du clic
function createParticles(x, y) {
    for (let i = 0; i < 6; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #578540;
            pointer-events: none;
            z-index: 9999;
            opacity: 0.8;
            animation: particleFloat ${1 + Math.random() * 0.5}s ease-out forwards;
        `;
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1500);
    }
}

// Ajouter l'animation des particules en CSS
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes particleFloat {
        0% {
            transform: translate(0, 0) scale(1);
            opacity: 0.8;
        }
        100% {
            transform: translate(${Math.random() * 100 - 50}px, -100px) scale(0);
            opacity: 0;
        }
    }
`;
document.head.appendChild(particleStyle);

// ============================================================
// 7.2 SCROLL FLUIDE POUR LES ANCRES
// ============================================================
// Active le scroll fluide pour les liens internes (#ancre)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================================
// 7.3 ANIMATIONS AU DÉFILEMENT
// ============================================================
// Utilise Intersection Observer pour animer les éléments quand ils deviennent visibles
// Observer pour animations au défilement
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            entry.target.style.animationDelay = `${index * 0.1}s`;
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Appliquer l'observer à tous les éléments animés
document.querySelectorAll('.product-card, .animate-fade-in, .animate-slide-in-left, .animate-slide-in-right, .animate-slide-in-up, .feature-card').forEach((el, index) => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
});

// ============================================================
// 7.4 EFFET PARALLAXE LÉGER
// ============================================================
// Les éléments avec data-parallax se déplacent avec le défilement
// Utilise requestAnimationFrame pour de meilleures performances
let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrollY = window.scrollY;
            const parallaxElements = document.querySelectorAll('[data-parallax]');
            
            parallaxElements.forEach(el => {
                const speed = el.getAttribute('data-parallax') || 0.5;
                el.style.transform = `translateY(${scrollY * speed}px)`;
            });
            
            ticking = false;
        });
        ticking = true;
    }
});

// ============================================================
// 8. INITIALISATION GÉNÉRALE AU CHARGEMENT DE LA PAGE
// ============================================================
// Lance toutes les initialisations nécessaires
document.addEventListener('DOMContentLoaded', function() {
    initializeCart();
    initializeProductQuantities();
    checkCookieBanner();
    
    // Initialiser l'affichage des boutons de quantité si on est sur la page produits
    setTimeout(() => {
        products.forEach(product => {
            updateProductQuantityDisplay(product.id);
        });
    }, 100);

    // ============================================================
    // GESTION DU BOUTON PAIEMENT (formulaire + RGPD)
    // ============================================================
    // Active/désactive le bouton paiement en fonction de la validation
    const checkoutBtn = document.getElementById('checkout-btn');
    const rgpdConsent = document.getElementById('rgpd-consent');
    const billingFields = [
        'billing-lastname',
        'billing-firstname',
        'billing-address',
        'billing-phone',
        'billing-email'
    ];

    if (checkoutBtn && rgpdConsent) {
        // Fonction pour vérifier si le formulaire est valide
        const updateCheckoutButton = () => {
            const cart = getCart();
            const carValid = cart.length > 0;
            
            // Vérifier que tous les champs obligatoires sont remplis
            const allFieldsFilled = billingFields.every(fieldId => {
                const field = document.getElementById(fieldId);
                return field && field.value.trim() !== '';
            });

            const isValid = carValid && allFieldsFilled && rgpdConsent.checked;
            checkoutBtn.disabled = !isValid;
        };

        // Mettre à jour à chaque changement
        rgpdConsent.addEventListener('change', updateCheckoutButton);
        billingFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field) {
                field.addEventListener('input', updateCheckoutButton);
                field.addEventListener('change', updateCheckoutButton);
            }
        });

        // Vérification initiale
        updateCheckoutButton();
    }
});
