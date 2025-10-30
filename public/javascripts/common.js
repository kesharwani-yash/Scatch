// Common utilities used across multiple pages

// Auto-hide flash messages
function initFlashMessages() {
    setTimeout(() => {
        const flashMessages = document.querySelectorAll('[id^="flash-"]');
        flashMessages.forEach(flash => {
            if (flash) {
                flash.classList.add('animate-slide-out');
                setTimeout(() => flash.remove(), 300);
            }
        });
    }, 5000);
}

// Manual close function for flash messages
function closeFlash(id) {
    const flash = document.getElementById(id);
    if (flash) {
        flash.classList.add('animate-slide-out');
        setTimeout(() => flash.remove(), 300);
    }
}

// Show loading spinner
function showLoading(button) {
    button.disabled = true;
    button.innerHTML = '<div class="spinner"></div>';
}

// Hide loading spinner
function hideLoading(button, originalHTML) {
    button.disabled = false;
    button.innerHTML = originalHTML;
}

// Format currency
function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

// Confirm action
function confirmAction(message) {
    return confirm(message);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    initFlashMessages();
});

function showTab(tabName) {
            // Hide all tabs
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.add('hidden');
            });

            // Reset all buttons
            document.querySelectorAll('[id^="tab-"]').forEach(btn => {
                btn.className = 'w-full flex items-center gap-3 px-4 py-3 text-gray-600 hover:bg-gray-50 rounded-xl transition-all';
            });

            // Show selected tab
            document.getElementById('content-' + tabName).classList.remove('hidden');
            
            // Highlight selected button
            const selectedBtn = document.getElementById('tab-' + tabName);
            selectedBtn.className = 'w-full flex items-center gap-3 px-4 py-3 bg-gray-100 rounded-xl font-medium text-gray-900 transition-all';
}