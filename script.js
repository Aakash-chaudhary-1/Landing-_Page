document.addEventListener('DOMContentLoaded', () => {
    // 1. Dismiss Announcement Bar
    const announcementBar = document.querySelector('.announcement-bar');
    const closeBtn = document.getElementById('close-announcement');

    if (closeBtn && announcementBar) {
        closeBtn.addEventListener('click', () => {
            announcementBar.style.display = 'none';
        });
    }

    // 2. Mobile Menu Toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            if (mainNav.style.display === 'flex') {
                mainNav.style.display = 'none';
            } else {
                mainNav.style.display = 'flex';
                mainNav.style.flexDirection = 'column';
                mainNav.style.position = 'absolute';
                mainNav.style.top = '100%';
                mainNav.style.left = '0';
                mainNav.style.width = '100%';
                mainNav.style.backgroundColor = 'var(--color-background)';
                mainNav.style.padding = '20px';
                mainNav.style.borderBottom = '1px solid var(--color-border)';
            }
        });
    }

    // 3. Simple Add to Cart Interaction
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.querySelector('.cart-count');
    let cartCount = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Prevent the click from navigating if wrapped in a link
            e.preventDefault(); 
            
            // Increment cart
            cartCount++;
            cartCountElement.textContent = cartCount;

            // Visual feedback on the button
            const originalText = btn.textContent;
            btn.textContent = 'Added!';
            btn.style.backgroundColor = 'var(--color-text)';
            btn.style.color = 'var(--color-background)';

            // Reset button text after 2 seconds
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                btn.style.color = 'var(--color-text)';
            }, 2000);
        });
    });
});