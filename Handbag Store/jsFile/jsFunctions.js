document.addEventListener('DOMContentLoaded', () => {
    /* =========================
       GLOBAL NAV STYLES
    ========================= */
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navUl = document.querySelector('nav ul');

    if (menuToggle && navUl) {
        menuToggle.addEventListener('click', () => {
            navUl.classList.toggle('open');
        });
    }

    /* =========================
       CART PAGE LOGIC
    ========================= */
    // 1. Quantity Controls Logic
    const qtyControls = document.querySelectorAll('.qty-control');
    if (qtyControls.length > 0) {
        qtyControls.forEach(control => {
            const input = control.querySelector('.qty-input');
            const btns = control.querySelectorAll('.qty-btn');
            
            btns.forEach(btn => {
                btn.addEventListener('click', () => {
                    let currentVal = parseInt(input.value);
                    if (btn.textContent === '+') {
                        input.value = currentVal + 1;
                    } else if (btn.textContent === '-' && currentVal > 1) {
                        input.value = currentVal - 1;
                    }
                });
            });
        });
    }

    // 2. Remove Item Simulation Logic
    const removeBtns = document.querySelectorAll('.remove-btn');
    if (removeBtns.length > 0) {
        removeBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Find closest row
                const row = e.target.closest('tr');
                if (row) {
                    // Animate out
                    row.style.transition = 'all 0.4s ease';
                    row.style.opacity = '0';
                    row.style.transform = 'translateX(20px)';
                    
                    // Remove from DOM after animation
                    setTimeout(() => {
                        row.remove();
                        checkIfCartEmpty();
                    }, 400);
                }
            });
        });
    }

    // 3. Display Empty Cart design
    function checkIfCartEmpty() {
        const tbody = document.querySelector('.cart-table tbody');
        if (!tbody) return;
        
        // If there are no rows left
        if (tbody.children.length === 0) {
            const cartItemsContainer = document.getElementById('cartItemsContainer');
            const cartSummaryContainer = document.getElementById('cartSummaryContainer');
            const emptyCartView = document.querySelector('.empty-cart-view');
            
            if (cartItemsContainer) cartItemsContainer.style.display = 'none';
            if (cartSummaryContainer) cartSummaryContainer.style.display = 'none';
            if (emptyCartView) emptyCartView.style.display = 'block';
        }
    }

    /* =========================
       DASHBOARD PAGE LOGIC
    ========================= */
    // 1. Animate Bar Chart Data visualization on load
    const bars = document.querySelectorAll('.bar');
    if (bars.length > 0) {
        bars.forEach(bar => {
            // Save initial height from inline style
            const targetHeight = bar.style.height;
            // Reset to simulate growth
            bar.style.height = '0'; 
            
            // Timeout to allow CSS transition to grab
            setTimeout(() => {
                bar.style.height = targetHeight;
            }, 300);
        });
    }

    // 2. Simulate sidebar link activation
    const navLinks = document.querySelectorAll('.admin-nav a');
    if (navLinks.length > 0) {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Prevent default just for dummy links
                if (link.getAttribute('href') === '#') {
                    e.preventDefault();
                    // Remove active from all
                    navLinks.forEach(l => l.classList.remove('active'));
                    // Add active to current
                    link.classList.add('active');
                }
            });
        });
    }
});