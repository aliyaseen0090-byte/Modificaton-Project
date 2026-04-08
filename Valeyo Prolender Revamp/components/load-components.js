// Header component template (works without server)
const headerTemplate = `
<!-- Skip to main content link -->
<a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
    Skip to main content
</a>

<!-- Header -->
<header role="banner" class="bg-white border-b border-gray-200 px-3 sm:px-6 py-3 sm:py-4 flex-shrink-0 shadow-[0_1px_5px_rgba(0,0,0,0.15)]">
    <div class="flex justify-between items-center w-full">
        <div class="text-xl sm:text-2xl font-bold text-blue-600">
            <a href="index.html" aria-label="covaleyo home">
                <img src="images/logo.png" alt="covaleyo logo" class="h-8 sm:h-auto">
            </a>
        </div>
        <div class="flex items-center gap-3">
            <nav id="mobileMenu" role="navigation" aria-label="Main navigation" class="hidden sm:flex flex-wrap gap-3 sm:gap-6 text-sm sm:text-base">
                <!-- Applications Dropdown -->
                <div class="relative dropdown-container group">
                    <button class="text-gray-700 hover:text-nav-hover transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-1 flex items-center gap-1" aria-expanded="false" aria-haspopup="true" aria-controls="applications-menu">
                        Applications
                        <svg class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                    <div id="applications-menu" class="dropdown-menu absolute top-full left-0 w-56 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible transform translate-y-2 transition-all duration-300 ease-out z-50">
                        <div class="py-2">
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Rapid Applications</a>
                            <a href="check-new-applications.html" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Check New Applications</a>
                            <a href="pages/Applications/account-opening/account-opening.html" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Account Opening/Overdraft</a>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Member Services</a>
                            <div class="dropdown-item relative group/item">
                                <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">
                                    <span class="flex items-center justify-between">
                                        Approve
                                        <svg class="w-4 h-4 opacity-1 group-hover/item:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                </a>
                            
                                <!-- 3rd level -->
                                <div class="dropdown-submenu absolute left-full top-0 left-full -ml-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 
                                    translate-x-2 transition-all duration-200 
                                    group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-x-0 z-50">
                                    <div class="py-2">
                                        <a href="consumer-member.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">By Consumer</a>
                                        <a href="commercial-member.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">By Commercial</a>
                                        <a href="loan-officer.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">By Loan Officer</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">For Current Consumer Member</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">For Current Commercial Member</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">For Current Loan Officer</a>
                                    </div>
                                </div>
                            </div>
                            
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Quick Quote</a>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Calculators</a>
                            
                            <a href="print-blank-forms.html" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Print Blank Forms</a>
                            <div class="dropdown-item relative group/item">
                                <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">
                                    <span class="flex items-center justify-between">
                                        Renewals
                                        <svg class="w-4 h-4 opacity-1 group-hover/item:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                </a>
                            
                                <!-- 3rd level -->
                                <div class="dropdown-submenu absolute left-full top-0 left-full -ml-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 
                                    translate-x-2 transition-all duration-200 
                                    group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-x-0 z-50">
                                    <div class="py-2">
                                        <a href="investments-renewal.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">Mortgages and LOCs Up for Renewal</a>
                                        <a href="investments-renewal-mortgage.html" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">Investments Up For Renewal</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover">Com/Ag Accounts Up for Review</a>
                                    </div>
                                </div>
                            </div>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-400 transition-colors opacity-50 cursor-not-allowed">Commercial Loan Upload</a>
                        </div>
                    </div>
                </div>

                <!-- Consumer Member Dropdown -->
                <div class="relative dropdown-container group hidden sm:block">
                    <button class="text-gray-700 hover:text-nav-hover transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-1 flex items-center gap-1" aria-expanded="false" aria-haspopup="true" aria-controls="consumer-menu">
                        Consumer Member
                        <svg class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                    <div id="consumer-menu" class="dropdown-menu absolute top-full left-0 w-56 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible transform translate-y-2 transition-all duration-300 ease-out z-50">
                        <div class="py-2">
                            <div class="dropdown-item relative group/item">
                                <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">
                                    <span class="flex items-center justify-between">
                                        Add Member
                                        <svg class="w-4 h-4 opacity-1 group-hover/item:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                </a>
                                <div class="dropdown-submenu absolute left-full top-0 left-full -ml-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 
                                    translate-x-2 transition-all duration-200 
                                    group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-x-0 z-50">
                                    <div class="py-2">
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Individual</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Joint Account</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Business</a>
                                    </div>
                                </div>
                            </div>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Member Search</a>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Member Reports</a>
                        </div>
                    </div>
                </div>

                <!-- Agriculture/Commercial Member Dropdown -->
                <div class="relative dropdown-container group hidden md:block">
                    <button class="text-gray-700 hover:text-nav-hover transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-1 flex items-center gap-1" aria-expanded="false" aria-haspopup="true" aria-controls="agriculture-menu">
                        Agriculture/Commercial Member
                        <svg class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                    <div id="agriculture-menu" class="dropdown-menu absolute top-full left-0 w-64 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible transform translate-y-2 transition-all duration-300 ease-out z-50">
                        <div class="py-2">
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">New Member</a>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Existing Member</a>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Last Member</a>
                        </div>
                    </div>
                </div>

                <!-- Tasks Dropdown -->
                <div class="relative dropdown-container group">
                    <button class="text-gray-700 hover:text-nav-hover transition-colors font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-1 flex items-center gap-1" aria-expanded="false" aria-haspopup="true" aria-controls="tasks-menu" aria-current="page">
                        Tasks
                        <svg class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                        </svg>
                    </button>
                    <div id="tasks-menu" class="dropdown-menu absolute top-full right-0 w-40 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible transform translate-y-2 transition-all duration-300 ease-out z-50">
                        <div class="py-2">
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Manager's View</a>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">My Tasks</a>
                            <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">My Mail</a>
                            <div class="dropdown-item relative group/item">
                                <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">
                                    <span class="flex items-center justify-between">
                                        CRM PPSA
                                        <svg class="w-4 h-4 opacity-1 group-hover/item:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                </a>
                                <div class="dropdown-submenu absolute right-full top-0 right-full -ml-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 
                                    translate-x-2 transition-all duration-200 
                                    group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-x-0 z-50">
                                    <div class="py-2">
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Registration/Changes</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Search</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Search Log</a>
                                    </div>
                                </div>
                            </div>
                            <div class="dropdown-item relative group/item">
                                <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">
                                    <span class="flex items-center justify-between">
                                        Lender Options
                                        <svg class="w-4 h-4 opacity-1 group-hover/item:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                </a>
                                <div class="dropdown-submenu absolute right-full top-0 right-full -ml-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 
                                    translate-x-2 transition-all duration-200 
                                    group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-x-0 z-50">
                                    <div class="py-2">
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Pending Tasks</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Completed Tasks</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Overdue Tasks</a>
                                    </div>
                                </div>
                            </div>
                            <div class="dropdown-item relative group/item">
                                <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">
                                    <span class="flex items-center justify-between">
                                        Reports
                                        <svg class="w-4 h-4 opacity-1 group-hover/item:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                </a>
                                <div class="dropdown-submenu absolute right-full top-0 right-full -ml-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 
                                    translate-x-2 transition-all duration-200 
                                    group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-x-0 z-50">
                                    <div class="py-2">
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Pending Tasks</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Completed Tasks</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Overdue Tasks</a>
                                    </div>
                                </div>
                            </div>
                            <div class="dropdown-item relative group/item">
                                <a href="#" class="dropdown-item block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">
                                    <span class="flex items-center justify-between">
                                        External Links
                                        <svg class="w-4 h-4 opacity-1 group-hover/item:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                        </svg>
                                    </span>
                                </a>
                                <div class="dropdown-submenu absolute right-full top-0 right-full -ml-1 w-56 bg-white rounded-lg shadow-lg border border-gray-200 
                                    translate-x-2 transition-all duration-200 
                                    group-hover/item:opacity-100 group-hover/item:visible group-hover/item:translate-x-0 z-50">
                                    <div class="py-2">
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Pending Tasks</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Completed Tasks</a>
                                        <a href="#" class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-nav-hover transition-colors">Overdue Tasks</a>
                                    </div>
                                </div>
                            </div>
                            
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
            <!-- Applications Mobile -->
            <div class="mobile-dropdown-item">
                <button class="w-full text-left text-gray-700 hover:text-nav-hover transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-2 flex items-center justify-between" data-mobile-toggle="applications-mobile">
                    Applications
                    <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div id="applications-mobile" class="hidden pl-4 mt-1">
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Rapid Applications</a>
                    <a href="check-new-applications.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Check New Applications</a>
                    <a href="pages/Applications/account-opening/account-opening.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Account Opening/Overdraft</a>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Member Services</a>
                    <div class="mobile-dropdown-item">
                        <button class="w-full text-left text-gray-600 hover:text-nav-hover transition-colors py-1.5 px-2 text-sm flex items-center justify-between" data-mobile-toggle="approve-mobile">
                            Approve
                            <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        <div id="approve-mobile" class="hidden pl-4 mt-1">
                            <a href="consumer-member.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">By Consumer</a>
                            <a href="commercial-member.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">By Commercial</a>
                            <a href="loan-officer.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">By Loan Officer</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">For Current Consumer Member</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">For Current Commercial Member</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">For Current Loan Officer</a>
                        </div>
                    </div>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Quick Quote</a>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Calculators</a>
                    
                    <a href="print-blank-forms.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Print Blank Forms</a>
                    <div class="mobile-dropdown-item">
                        <button class="w-full text-left text-gray-600 hover:text-nav-hover transition-colors py-1.5 px-2 text-sm flex items-center justify-between" data-mobile-toggle="renewals-mobile">
                            Renewals
                            <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        <div id="renewals-mobile" class="hidden pl-4 mt-1">
                            <a href="investments-renewal.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Consumer Loan</a>
                            <a href="investments-renewal-mortgage.html" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Mortgage</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Commercial</a>
                        </div>
                    </div>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Commercial Loan Upload</a>
                </div>
            </div>
            
            <!-- Consumer Member Mobile -->
            <div class="mobile-dropdown-item">
                <button class="w-full text-left text-gray-700 hover:text-nav-hover transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-2 flex items-center justify-between" data-mobile-toggle="consumer-mobile">
                    Consumer Member
                    <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div id="consumer-mobile" class="hidden pl-4 mt-1">
                    <div class="mobile-dropdown-item">
                        <button class="w-full text-left text-gray-600 hover:text-nav-hover transition-colors py-1.5 px-2 text-sm flex items-center justify-between" data-mobile-toggle="add-member-mobile">
                            Add Member
                            <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        <div id="add-member-mobile" class="hidden pl-4 mt-1">
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Individual</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Joint Account</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Business</a>
                        </div>
                    </div>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Member Search</a>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Member Reports</a>
                </div>
            </div>
            
            <!-- Agriculture/Commercial Member Mobile -->
            <div class="mobile-dropdown-item">
                <button class="w-full text-left text-gray-700 hover:text-nav-hover transition-colors py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-2 flex items-center justify-between" data-mobile-toggle="agriculture-mobile">
                    Agriculture/Commercial Member
                    <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div id="agriculture-mobile" class="hidden pl-4 mt-1">
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">New Member</a>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Existing Member</a>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Last Member</a>
                </div>
            </div>
            
            <!-- Tasks Mobile -->
            <div class="mobile-dropdown-item">
                <button class="w-full text-left text-gray-700 hover:text-nav-hover transition-colors font-semibold py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-2 flex items-center justify-between" data-mobile-toggle="tasks-mobile" aria-current="page">
                    Tasks
                    <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
                <div id="tasks-mobile" class="hidden pl-4 mt-1">
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Manager's View</a>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">My Tasks</a>
                    <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">My Mail</a>
                    <div class="mobile-dropdown-item">
                        <button class="w-full text-left text-gray-600 hover:text-nav-hover transition-colors py-1.5 px-2 text-sm flex items-center justify-between" data-mobile-toggle="crm-ppsa-mobile">
                            CRM PPSA
                            <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        <div id="crm-ppsa-mobile" class="hidden pl-4 mt-1">
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Registration/Changes</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Search</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Search Log</a>
                        </div>
                    </div>
                    <div class="mobile-dropdown-item">
                        <button class="w-full text-left text-gray-600 hover:text-nav-hover transition-colors py-1.5 px-2 text-sm flex items-center justify-between" data-mobile-toggle="lender-options-mobile">
                            Lender Options
                            <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        <div id="lender-options-mobile" class="hidden pl-4 mt-1">
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Pending Tasks</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Completed Tasks</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Overdue Tasks</a>
                        </div>
                    </div>
                    <div class="mobile-dropdown-item">
                        <button class="w-full text-left text-gray-600 hover:text-nav-hover transition-colors py-1.5 px-2 text-sm flex items-center justify-between" data-mobile-toggle="reports-mobile">
                            Reports
                            <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        <div id="reports-mobile" class="hidden pl-4 mt-1">
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Pending Tasks</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Completed Tasks</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Overdue Tasks</a>
                        </div>
                    </div>
                    <div class="mobile-dropdown-item">
                        <button class="w-full text-left text-gray-600 hover:text-nav-hover transition-colors py-1.5 px-2 text-sm flex items-center justify-between" data-mobile-toggle="external-links-mobile">
                            External Links
                            <svg class="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </button>
                        <div id="external-links-mobile" class="hidden pl-4 mt-1">
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Pending Tasks</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Completed Tasks</a>
                            <a href="#" class="block text-gray-600 hover:text-nav-hover py-1.5 px-2 text-sm">Overdue Tasks</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </nav>
</header>
`;

// Load header component (works without server)
function loadHeader() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (!headerPlaceholder) {
        console.error('Header placeholder not found');
        return;
    }
    
    // Since all files are at root level, use template as-is
    headerPlaceholder.innerHTML = headerTemplate;
    
    // Re-initialize scripts after header is loaded
    // Wait a bit for DOM to be ready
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

// Load all components when DOM is ready
// Check if DOM is already loaded, if so run immediately, otherwise wait for DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        loadHeader();
    });
} else {
    // DOM is already loaded, run immediately
    loadHeader();
}
