// Product Detail Page Script
document.addEventListener('DOMContentLoaded', function() {
    loadProductDetails();
});

function loadProductDetails() {
    // Récupérer l'ID du produit depuis l'URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const productType = urlParams.get('type'); // 'phare' ou 'special'

    if (!productId || !productType) {
        console.error('ID ou type de produit manquant');
        return;
    }

    // Charger les produits depuis le localStorage ou le JSON
    let products = JSON.parse(localStorage.getItem('products'));
    
    if (!products) {
        // Si pas dans localStorage, charger depuis le fichier JSON
        fetch('products.json')
            .then(response => response.json())
            .then(data => {
                localStorage.setItem('products', JSON.stringify(data));
                displayProduct(data, productId, productType);
            })
            .catch(error => {
                console.error('Erreur lors du chargement des produits:', error);
            });
    } else {
        displayProduct(products, productId, productType);
    }
}

function displayProduct(products, productId, productType) {
    let product = null;

    // Trouver le produit selon son type
    if (productType === 'phare') {
        product = products.produitsPhares.find(p => p.id === productId);
    } else if (productType === 'special') {
        product = products.offresSpeciales.find(p => p.id === productId);
    }

    if (!product) {
        console.error('Produit non trouvé');
        return;
    }

    // Afficher les informations du produit
    document.getElementById('product-main-image').src = product.image;
    document.getElementById('product-main-image').alt = product.titre;
    document.getElementById('product-title').textContent = product.titre;
    document.getElementById('product-description').textContent = product.description;
    // Formater la catégorie avec une majuscule
    const categoryFormatted = product.categorie.charAt(0).toUpperCase() + product.categorie.slice(1);
    document.getElementById('product-category').textContent = categoryFormatted;
    document.getElementById('current-price').textContent = product.prix;

    // Gérer la réduction si elle existe
    if (product.reduction && product.prixOriginal) {
        document.getElementById('discount-badge').style.display = 'block';
        document.getElementById('discount-percent').textContent = product.reduction;
        
        document.getElementById('original-price').style.display = 'inline-block';
        document.getElementById('original-price-value').textContent = product.prixOriginal;

        // Calculer les économies
        const prixOriginal = parseFloat(product.prixOriginal.replace(/[^\d.]/g, ''));
        const prixActuel = parseFloat(product.prix.replace(/[^\d.]/g, ''));
        const economie = prixOriginal - prixActuel;
        
        if (economie > 0) {
            document.getElementById('savings').style.display = 'flex';
            document.getElementById('savings-amount').textContent = economie.toLocaleString() + 'F';
        }
    } else {
        document.getElementById('discount-badge').style.display = 'none';
        document.getElementById('original-price').style.display = 'none';
        document.getElementById('savings').style.display = 'none';
    }

    // Ajouter les event listeners aux boutons
    document.getElementById('add-to-cart-btn').addEventListener('click', function() {
        addToCart(product);
    });

    document.getElementById('buy-now-btn').addEventListener('click', function() {
        buyNow(product);
    });
}

function addToCart(product) {
    // Récupérer le panier depuis localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Vérifier si le produit est déjà dans le panier
    const existingProduct = cart.find(item => item.id === product.id);
    
    if (existingProduct) {
        existingProduct.quantity = (existingProduct.quantity || 1) + 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // Sauvegarder le panier
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Afficher une notification
    showNotification('Produit ajouté au panier !', 'success');
}

function buyNow(product) {
    // Ajouter au panier et rediriger vers la page de paiement
    addToCart(product);
    // Ici vous pouvez rediriger vers une page de checkout
    // window.location.href = 'checkout.html';
    showNotification('Redirection vers le paiement...', 'info');
}

function showNotification(message, type) {
    // Créer une notification élégante
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Styles inline pour la notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #28a745, #20c997)' : 'linear-gradient(135deg, #667eea, #764ba2)'};
        color: white;
        padding: 20px 30px;
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 600;
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    // Retirer la notification après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Ajouter les animations CSS pour les notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
