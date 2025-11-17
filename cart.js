const CART_STORAGE_KEY = 'comicverse_cart';

function getCart() {
    const cartJson = localStorage.getItem(CART_STORAGE_KEY);
    return cartJson ? JSON.parse(cartJson) : [];
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function addToCart(comicId, quantity = 1) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === comicId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        const comic = getComicById(comicId);
        if (comic) {
            cart.push({
                id: comic.id,
                title: comic.title,
                price: comic.price,
                coverImage: comic.coverImage,
                publisher: comic.publisher,
                quantity: quantity
            });
        }
    }

    saveCart(cart);
    updateCartCount();
    showToast('Item added to cart!');
    return cart;
}

function removeFromCart(comicId) {
    const cart = getCart();
    const filteredCart = cart.filter(item => item.id !== comicId);
    saveCart(filteredCart);
    updateCartCount();
    showToast('Item removed from cart');
    return filteredCart;
}

function updateCartQuantity(comicId, quantity) {
    if (quantity <= 0) {
        return removeFromCart(comicId);
    }

    const cart = getCart();
    const item = cart.find(item => item.id === comicId);
    if (item) {
        item.quantity = quantity;
        saveCart(cart);
        updateCartCount();
    }
    return cart;
}

function getCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const count = getCartItemCount();
    cartCountElements.forEach(el => {
        if (count > 0) {
            el.textContent = count;
            el.style.display = 'flex';
        } else {
            el.style.display = 'none';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    updateCartCount();
}

