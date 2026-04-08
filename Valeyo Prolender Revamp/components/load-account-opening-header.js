// Simplified Header component template for Account Opening/Overdraft page
// Using placeholder paths that will be adjusted dynamically
const accountOpeningHeaderTemplate = `
<!-- Skip to main content link -->
<a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
    Skip to main content
</a>

<!-- Header -->
<header role="banner" class="bg-white border-b border-gray-200 px-3 sm:px-6 py-3 sm:py-4 flex-shrink-0 shadow-[0_1px_5px_rgba(0,0,0,0.15)]">
    <div class="flex justify-between items-center w-full">
        <div class="text-xl sm:text-2xl font-bold text-blue-600">
            <a href="BASE_PATHindex.html" aria-label="covaleyo home">
                <img src="BASE_PATHimages/logo.png" alt="covaleyo logo" class="h-8 sm:h-auto">
            </a>
        </div>
        <div class="flex items-center gap-3">
            <nav id="mobileMenu" role="navigation" aria-label="Main navigation" class="hidden sm:flex flex-wrap gap-3 sm:gap-6 text-sm sm:text-base">
                <!-- Main Level Link -->
                <a href="BASE_PATHpages/Applications/account-opening/new-application.html" class="text-gray-700 hover:text-nav-hover transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-1">
                    Create new Account/Overdraft review
                </a>
                <!-- Single Dropdown Menu -->
                <div class="relative dropdown-container group">
                    <button class="text-gray-700 hover:text-nav-hover transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-1 flex items-center gap-1" aria-expanded="false" aria-haspopup="true" aria-controls="account-opening-menu">
                        Review Exiting Applications
                        <svg class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                    <div id="account-opening-menu" class="dropdown-menu absolute top-full left-0 w-56 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible transform translate-y-2 transition-all duration-300 ease-out z-50">
                        <div class="py-2">
                            <a href="BASE_PATHpages/Applications/account-opening/pending-applications.html" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">By Status</a>
                            <!-- Removed 3rd level dropdown - old code below -->
                            <div class="dropdown-item relative group/item" style="display: none;">
                                <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">
                                    <span class="flex items-center justify-between">
                                        By Status
                                        <svg class="w-4 h-4 opacity-1 group-hover/item:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                </a>
                                <!-- 3rd level submenu -->
                                <div class="dropdown-submenu absolute left-full top-0 left-full -ml-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 
                                    translate-x-2 transition-all duration-200 
                                    group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-x-0 z-50">
                                    <div class="py-2">
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Pending</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Approved</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Declined</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Override</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Committed</a>
                                    </div>

                                    








                                </div>
                            </div>
                            <a href="BASE_PATHpages/Applications/account-opening/by-member.html" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">By Member</a>
                            <a href="BASE_PATHpages/Applications/account-opening/by-current-member.html" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">By Current Member</a>
                            <a href="BASE_PATHpages/Applications/account-opening/by-lender.html" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">By Lender</a>
                            <a href="BASE_PATHpages/Applications/account-opening/by-current-lender.html" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">By Current Lender</a>
                        </div>
                    </div>
                </div>
            </nav>
            <button 
                id="mobileMenuToggle" 
                class="sm:hidden text-gray-700 hover:text-nav-hover focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded p-1" 
                aria-label="Toggle menu"
                aria-expanded="false"
                aria-controls="mobileMenuDropdown"
                type="button">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path id="menuIcon" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                    <path id="closeIcon" class="hidden" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
            <a 
                href="BASE_PATHindex.html"
                class="bg-[#137b6d] text-white hover:bg-[#0f5d52] focus:outline-none focus:ring-2 focus:ring-[#137b6d] focus:ring-offset-2 rounded px-3 py-1.5 text-sm font-medium transition-colors flex items-center gap-2"
                aria-label="Return to ProLender">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                </svg>
                Return to ProLender
            </a>
            <button 
                id="closeButton" 
                class="bg-[#137b6d] text-white hover:bg-[#0f5d52] focus:outline-none focus:ring-2 focus:ring-[#137b6d] focus:ring-offset-2 rounded px-3 py-1.5 text-sm font-medium transition-colors" 
                aria-label="Close"
                type="button">
                Close
            </button>
        </div>
    </div>
    <!-- Mobile Menu Dropdown -->
    <nav id="mobileMenuDropdown" role="navigation" aria-label="Mobile navigation" class="hidden sm:hidden mt-3 pt-3 border-t border-gray-200">
        <div class="flex flex-col gap-1">
            <a href="BASE_PATHpages/Applications/account-opening/new-application.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm font-semibold">Create new Account/Overdraft review</a>
            <a href="BASE_PATHindex.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Home</a>
            <a href="BASE_PATHcheck-new-applications.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Check New Applications</a>
            <a href="BASE_PATHpages/Applications/account-opening/account-opening.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Account Opening/Overdraft</a>
            <a href="BASE_PATHpages/Applications/account-opening/pending-applications.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">By Status</a>
            <a href="BASE_PATHpages/Applications/account-opening/by-member.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">By Member</a>
            <a href="BASE_PATHpages/Applications/account-opening/by-current-member.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">By Current Member</a>
            <a href="BASE_PATHpages/Applications/account-opening/by-lender.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">By Lender</a>
            <a href="BASE_PATHpages/Applications/account-opening/by-current-lender.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">By Current Lender</a>
        </div>
    </nav>
</header>
`;

// Function to get the base path based on current file location
function getAccountOpeningBasePath() {
    // Find the script tag that loaded this file
    const scripts = document.getElementsByTagName('script');
    let scriptElement = null;
    
    for (let i = 0; i < scripts.length; i++) {
        const src = scripts[i].src || scripts[i].getAttribute('src');
        if (src && src.includes('load-account-opening-header.js')) {
            scriptElement = scripts[i];
            break;
        }
    }
    
    // Method 1: Use the script's src attribute to determine depth
    if (scriptElement) {
        const scriptSrc = scriptElement.getAttribute('src') || scriptElement.src;
        if (scriptSrc) {
            // Count how many '../' are in the path to components/
            const match = scriptSrc.match(/^(\.\.\/)+/);
            if (match) {
                return match[0]; // Return the '../' sequence
            }
            
            // If no '../' found, check if it's a relative path from root
            if (!scriptSrc.startsWith('http') && !scriptSrc.startsWith('/') && !scriptSrc.includes('../')) {
                return ''; // We're at root level
            }
        }
    }
    
    // Method 2: Fallback - count directory depth from pathname
    const currentPath = window.location.pathname;
    const currentDir = currentPath.substring(0, currentPath.lastIndexOf('/'));
    const pathParts = currentDir.split('/').filter(segment => segment && segment !== '');
    const depth = pathParts.length;
    
    return depth > 0 ? '../'.repeat(depth) : '';
}

// Function to adjust paths in the template
function adjustAccountOpeningTemplatePaths(template, basePath) {
    // Replace BASE_PATH placeholder with actual base path
    let adjusted = template.replace(/BASE_PATH/g, basePath);
    
    return adjusted;
}

// Load header component for Account Opening page
function loadAccountOpeningHeader() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (!headerPlaceholder) {
        console.error('Header placeholder not found');
        return;
    }
    
    // Get the base path based on current file location
    const basePath = getAccountOpeningBasePath();
    
    // Debug logging (can be removed later)
    console.log('Account Opening Header - Current pathname:', window.location.pathname);
    console.log('Account Opening Header - Calculated basePath:', basePath);
    
    // Adjust paths in template based on current location
    const adjustedTemplate = adjustAccountOpeningTemplatePaths(accountOpeningHeaderTemplate, basePath);
    
    headerPlaceholder.innerHTML = adjustedTemplate;
    
    // Re-initialize scripts after header is loaded
    setTimeout(() => {
        if (typeof initDropdowns === 'function') {
            initDropdowns();
        }
        if (typeof initMobileMenu === 'function') {
            initMobileMenu();
        }
        if (typeof initCloseButton === 'function') {
            initCloseButton();
        }
    }, 100);
}

// Load header when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        loadAccountOpeningHeader();
    });
} else {
    // DOM is already loaded, run immediately
    loadAccountOpeningHeader();
}

