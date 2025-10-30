// Shop-specific functionality

// Update cart badge count
function updateCartBadge(count) {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        if (count > 0) {
            badge.textContent = count;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
}

// Load cart count on page load
async function loadCartCount() {
    try {
        const response = await fetch('/cart/count', {
            headers: { 'Accept': 'application/json' }
        });
        const data = await response.json();
        if (data.success) {
            updateCartBadge(data.count);
        }
    } catch (err) {
        console.error('Failed to load cart count:', err);
    }
}

async function addToCart(productId, buttonElement) {
    try {
        // If buttonElement is not passed, show error
        if (!buttonElement) {
            console.error('❌ Button element is undefined! Make sure to pass "this" in onclick');
            alert('Error: Button element not found');
            return;
        }
        
        // Save original button HTML
        const originalHTML = buttonElement.innerHTML;
        
        // Disable button
        buttonElement.disabled = true;
        buttonElement.style.opacity = '0.5';
        
        const response = await fetch('/cart/add', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ productId })
        });
        
        const data = await response.json();
        
        if (response.ok && data.success) {
            
            // Remove opacity
            buttonElement.style.opacity = '1';
            
            // Show green checkmark
            buttonElement.innerHTML = '<svg class="w-4 h-4" style="color: #10b981;" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>';
            
            // Update cart badge
            if (data.cartCount) {
                updateCartBadge(data.cartCount);
            }
            
            // Add green background
            buttonElement.style.backgroundColor = '#dcfce7';
            
            // Reset button after 1.5 seconds
            setTimeout(() => {
                buttonElement.innerHTML = originalHTML;
                buttonElement.disabled = false;
                buttonElement.style.backgroundColor = '';
            }, 1500);
            
        } else {
            buttonElement.style.opacity = '1';
            buttonElement.innerHTML = originalHTML;
            buttonElement.disabled = false;
            alert(data.message || 'Failed to add to cart');
        }
        
    } catch (err) {
        console.error('❌ Add to cart error:', err);
        
        // Safely reset button if it exists
        if (buttonElement) {
            buttonElement.style.opacity = '1';
            buttonElement.disabled = false;
        }
        
        alert('Failed to add to cart. Please try again.');
    }
}

// Initialize cart count when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadCartCount();
});
