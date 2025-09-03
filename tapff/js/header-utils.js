/**
 * Header Utilities
 * Handles header loading and active state management
 */

function initializeHeader() {
    // Ensure header styles are loaded
    if (!document.querySelector('link[href*="header.css"]')) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = '/tapff/styles/header.css';
        document.head.appendChild(link);
    }

    // Load header
    fetch('/tapff/components/header.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to load header');
            }
            return response.text();
        })
        .then(html => {
            const headerPlaceholder = document.getElementById('header-placeholder');
            if (headerPlaceholder) {
                // Create a wrapper div for the header
                const headerWrapper = document.createElement('header');
                headerWrapper.className = 'header';
                headerWrapper.innerHTML = html;
                
                // Replace the placeholder with our new header
                headerPlaceholder.parentNode.replaceChild(headerWrapper, headerPlaceholder);
                
                updateActiveNavLink();
                initializeMobileMenu();
            }
        })
        .catch(error => {
            console.error('Error loading header:', error);
            // Fallback to a basic header if loading fails
            const headerPlaceholder = document.getElementById('header-placeholder');
            if (headerPlaceholder) {
                headerPlaceholder.outerHTML = `
                    <header class="header">
                        <div class="container nav-container">
                            <a href="/tapff/index.html" class="logo">
                                <img src="/tapff/LOGO/WhatsApp%20Image%20Sept%203%202025.jpeg" alt="TAPFF Logo" class="logo-image">
                                <span class="logo-text">TAP<span>FF</span></span>
                            </a>
                            <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle navigation">
                                <span></span>
                                <span></span>
                                <span></span>
                            </button>
                            <nav class="nav-links" id="mainNav">
                                <a href="/tapff/index.html#home">Home</a>
                                <a href="/tapff/index.html#about">About</a>
                                <a href="/tapff/index.html#objectives">Objectives</a>
                                <a href="/tapff/index.html#programs-events">Programs & Events</a>
                                <a href="/tapff/index.html#contact">Contact</a>
                            </nav>
                        </div>
                    </header>
                `;
                initializeMobileMenu();
            }
        });
}

function updateActiveNavLink() {
    const currentPath = window.location.pathname;
    const currentHash = window.location.hash;
    const navLinks = document.querySelectorAll('.nav-links a');
    const isHomePage = currentPath.endsWith('/') || currentPath.endsWith('/index.html') || currentPath.endsWith('/tapff/') || currentPath.endsWith('/tapff/index.html');
    
    // Remove active class from all links first
    navLinks.forEach(link => link.classList.remove('active'));
    
    // First, check for page-level active state
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        
        // Only process links that point to HTML files
        if (linkPath && (linkPath.endsWith('.html') || linkPath.startsWith('http'))) {
            // Handle full URLs
            if (linkPath.startsWith('http')) {
                if (window.location.href === linkPath || 
                   (isHomePage && linkPath.endsWith('index.html'))) {
                    link.classList.add('active');
                }
            } 
            // Handle relative paths
            else if (currentPath.endsWith(linkPath) || 
                    (isHomePage && (linkPath === 'index.html' || linkPath === '/index.html' || linkPath === '/tapff/index.html'))) {
                link.classList.add('active');
            }
        }
        // Handle section links on the home page
        else if (isHomePage && linkPath && linkPath.startsWith('#')) {
            if ((!currentHash && linkPath === '#home') || 
                (currentHash && linkPath === currentHash)) {
                link.classList.add('active');
            }
        }
    });
}

function initializeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeHeader);
