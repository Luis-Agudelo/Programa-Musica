function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Buscar si el producto ya existe en el carrito
    let existingItem = cart.find(item => item.name === name && item.price === price);
    
    if (existingItem) {
        // Si existe, incrementar la cantidad
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        // Si no existe, agregarlo con cantidad 1
        cart.push({name, price, image, quantity: 1});
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    showToast('Agregado al carrito');
}

// Muestra un toast breve y centrado en la página
function showToast(message, duration = 1400) {
    if (typeof document === 'undefined') return;
    let existing = document.querySelector('.site-toast');
    if (existing) {
        existing.textContent = message;
        existing.classList.remove('show');
        // restart animation
        void existing.offsetWidth;
        existing.classList.add('show');
        clearTimeout(existing._hideTimeout);
        existing._hideTimeout = setTimeout(() => {
            existing.classList.remove('show');
            setTimeout(() => existing.remove(), 250);
        }, duration);
        return;
    }

    const toast = document.createElement('div');
    toast.className = 'site-toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    // force reflow then show
    requestAnimationFrame(() => toast.classList.add('show'));
    toast._hideTimeout = setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 250);
    }, duration);
}