// Cart-specific functionality

async function updateQuantity(productId, quantity) {
    try {
        const response = await fetch('/cart/update', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({ productId, quantity })
        });
        
        const data = await response.json();
        
        if (data.success) {
            location.reload();
        } else {
            alert(data.message || 'Failed to update cart');
        }
    } catch (err) {
        console.error(err);
        alert('Failed to update cart');
    }
}

async function removeItem(productId) {
    if (!confirm('Remove this item?')) return;
    
    try {
        const response = await fetch(`/cart/remove/${productId}`, {
            method: 'DELETE',
            headers: { 'Accept': 'application/json' }
        });
        
        const data = await response.json();
        
        if (data.success) {
            location.reload();
        } else {
            alert(data.message || 'Failed to remove item');
        }
    } catch (err) {
        console.error(err);
        alert('Failed to remove item');
    }
}

async function clearCart() {
    if (!confirm('Are you sure you want to clear your entire cart?')) return;
    
    try {
        const response = await fetch('/cart/clear', {
            method: 'POST',
            headers: { 'Accept': 'application/json' }
        });
        
        const data = await response.json();
        
        if (data.success) {
            location.reload();
        } else {
            alert(data.message || 'Failed to clear cart');
        }
    } catch (err) {
        console.error(err);
        alert('Failed to clear cart');
    }
}
