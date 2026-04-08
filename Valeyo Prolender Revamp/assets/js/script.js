// Sample task data
const tasksData = [
    {
        memberName: "Wilfredo Partnership Legal",
        personalId: "2151448",
        applicationType: "Commercial Loan",
        amount: 11360.00,
        status: "Pending",
        complete: 0,
        dueDate: "Jan 27, 2026",
        applicationDate: "Nov 15, 2025"
    },
    {
        memberName: "Macy Smith",
        personalId: "8951441",
        applicationType: "Consumer Mortgage",
        amount: 195060.00,
        status: "Approved",
        complete: 25,
        dueDate: "Feb 2, 2026",
        applicationDate: "Nov 20, 2025"
    },
    {
        memberName: "Wilfredo Partnership Legal",
        personalId: "2151448",
        applicationType: "Commercial Loan",
        amount: 11360.00,
        status: "Pending",
        complete: 0,
        dueDate: "Nov 27, 2025"
    },
    {
        memberName: "Wilfredo Partnership Legal",
        personalId: "2151448",
        applicationType: "Commercial Loan",
        amount: 11360.00,
        status: "Pending",
        complete: 0,
        dueDate: "Feb 25, 2026"
    },
    {
        memberName: "Wilfredo Partnership Legal",
        personalId: "2151448",
        applicationType: "Commercial Loan",
        amount: 11360.00,
        status: "Pending",
        complete: 0,
        dueDate: "Nov 27, 2025"
    },
    {
        memberName: "Wilfredo Partnership Legal",
        personalId: "2151448",
        applicationType: "Commercial Loan",
        amount: 11360.00,
        status: "Pending",
        complete: 0,
        dueDate: "Nov 27, 2026"
    },
    {
        memberName: "John Doe",
        personalId: "1234567",
        applicationType: "Consumer Loan",
        amount: 50000.00,
        status: "Committed (No Insurance)",
        complete: 50,
        dueDate: "Dec 15, 2026"
    },
    {
        memberName: "Jane Smith",
        personalId: "7654321",
        applicationType: "Consumer Mortgage",
        amount: 250000.00,
        status: "Approved",
        complete: 75,
        dueDate: "Dec 20, 2026"
    },
    {
        memberName: "ABC Corporation",
        personalId: "9876543",
        applicationType: "Commercial Loan",
        amount: 500000.00,
        status: "Pending",
        complete: 10,
        dueDate: "Nov 30, 2026"
    },
    {
        memberName: "Sarah Johnson",
        personalId: "4567890",
        applicationType: "Consumer Loan",
        amount: 30000.00,
        status: "Approved",
        complete: 100,
        dueDate: "Dec 10, 2026"
    },
    {
        memberName: "XYZ Enterprises",
        personalId: "1122334",
        applicationType: "Commercial Loan",
        amount: 750000.00,
        status: "Committed (No Insurance)",
        complete: 40,
        dueDate: "Mar 25, 2026"
    },
    {
        memberName: "Michael Brown",
        personalId: "5566778",
        applicationType: "Consumer Mortgage",
        amount: 180000.00,
        status: "Pending",
        complete: 15,
        dueDate: "Dec 5, 2025"
    },
    {
        memberName: "Emily Davis",
        personalId: "9988776",
        applicationType: "Consumer Loan",
        amount: 25000.00,
        status: "Approved",
        complete: 90,
        dueDate: "Dec 12, 2025"
    },
    {
        memberName: "Tech Solutions Inc",
        personalId: "3344556",
        applicationType: "Commercial Loan",
        amount: 1000000.00,
        status: "Committed (No Insurance)",
        complete: 60,
        dueDate: "Dec 28, 2026"
    },
    {
        memberName: "Robert Wilson",
        personalId: "7788990",
        applicationType: "Consumer Mortgage",
        amount: 320000.00,
        status: "Pending",
        complete: 5,
        dueDate: "Dec 1, 2026"
    },
    {
        memberName: "Lisa Anderson",
        personalId: "2233445",
        applicationType: "Consumer Loan",
        amount: 15000.00,
        status: "Approved",
        complete: 80,
        dueDate: "Dec 8, 2026"
    }
    
];

let currentSort = {
    column: null,
    direction: 'asc'
};

// Status badge styling
function getStatusBadgeClass(status) {
    const statusClasses = {
        'Pending': 'bg-yellow-100 text-yellow-800 border-yellow-300',
        'Approved': 'bg-green-100 text-green-800 border-green-300',
        'Committed (No Insurance)': 'bg-blue-100 text-blue-800 border-blue-300',
        'Rejected': 'bg-red-100 text-red-800 border-red-300'
    };
    return statusClasses[status] || 'bg-gray-100 text-gray-800 border-gray-300';
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(amount);
}

// Check if due date is in the past
function isPastDueDate(dueDateString) {
    if (!dueDateString) return false;
    
    try {
        // Parse date string like "Jan 27, 2026" or "Nov 27, 2025"
        const dueDate = new Date(dueDateString);
        const today = new Date();
        
        // Reset time to compare dates only
        today.setHours(0, 0, 0, 0);
        dueDate.setHours(0, 0, 0, 0);
        
        return dueDate < today;
    } catch (e) {
        console.error('Error parsing date:', dueDateString, e);
        return false;
    }
}

// Render table rows
function renderTable(data) {
    const tbody = document.getElementById('tasksTableBody');
    tbody.innerHTML = '';

    data.forEach((task, index) => {
        // Check if due date is past
        const isPastDue = isPastDueDate(task.dueDate);
        
        // Main row
        const row = document.createElement('tr');
        const pastDueClass = isPastDue ? 'bg-[#fbe4e4] hover:bg-red-100' : 'hover:bg-gray-50';
        row.className = `border-b border-gray-100 ${pastDueClass} transition-colors cursor-pointer expandable-row`;
        row.dataset.index = index;
        row.innerHTML = `
            <td class="py-2 sm:py-3 px-3 sm:px-6 text-xs sm:text-sm">
                <a href="task-detail.html?index=${index}" class="text-black hover:text-black underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded" aria-label="View details for ${task.memberName}">${task.memberName}</a>
            </td>
            <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-xs sm:text-sm hidden md:table-cell">${task.personalId}</td>
            <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-xs sm:text-sm">${task.applicationType}</td>
            <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-right text-xs sm:text-sm hidden lg:table-cell">${formatCurrency(task.amount)}</td>
            <td class="py-2 sm:py-3 px-3 sm:px-6 text-xs sm:text-sm">
                <span class="px-2 sm:px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadgeClass(task.status)}" aria-label="Status: ${task.status}">
                    ${task.status}
                </span>
            </td>
            <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-xs sm:text-sm hidden md:table-cell" aria-label="Completion: ${task.complete} percent">${task.complete}%</td>
            <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-xs sm:text-sm hidden sm:table-cell" aria-label="Due date: ${task.dueDate}">${task.dueDate}</td>
            <td class="py-2 sm:py-3 px-3 sm:px-6 text-xs sm:text-sm">
                <button 
                    class="expand-toggle text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded transition-transform" 
                    data-index="${index}"
                    aria-label="Expand row for ${task.memberName}"
                    aria-expanded="false"
                    aria-controls="expand-${index}"
                    type="button">
                    <svg class="w-4 h-4 sm:w-5 sm:h-5 expand-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>
            </td>
        `;
        row.setAttribute('role', 'row');
        if (isPastDue) {
            row.setAttribute('data-past-due', 'true');
        }
        tbody.appendChild(row);

        // Expandable content row
        const expandRow = document.createElement('tr');
        expandRow.className = 'expandable-content hidden bg-gray-50';
        expandRow.id = `expand-${index}`;
        expandRow.setAttribute('role', 'row');
        expandRow.setAttribute('aria-hidden', 'true');
        expandRow.innerHTML = `
            <td colspan="8" class="py-3 sm:py-4 px-3 sm:px-6 bg-gray-50">
                <div class="overflow-x-auto">
                    <table class="w-full bg-white border border-gray-200 min-w-[600px]">
                        <thead>
                            <tr class="bg-gray-100 border-b border-gray-200">
                                <th scope="col" class="text-left py-2 px-3 sm:px-4 font-semibold text-gray-700 text-xs sm:text-sm">Task Description</th>
                                <th scope="col" class="text-left py-2 px-3 sm:px-4 font-semibold text-gray-700 text-xs sm:text-sm hidden sm:table-cell">Assigned Date</th>
                                <th scope="col" class="text-left py-2 px-3 sm:px-4 font-semibold text-gray-700 text-xs sm:text-sm">Due Date</th>
                                <th scope="col" class="text-left py-2 px-3 sm:px-4 font-semibold text-gray-700 text-xs sm:text-sm">Time Left</th>
                                <th scope="col" class="text-left py-2 px-3 sm:px-4 font-semibold text-gray-700 text-xs sm:text-sm hidden md:table-cell">Comments</th>
                                <th scope="col" class="text-left py-2 px-3 sm:px-4 font-semibold text-gray-700 text-xs sm:text-sm hidden lg:table-cell">Priority</th>
                            </tr>
                        </thead>
                        <tbody>
                        <tr class="border-b border-gray-100 hover:bg-gray-50">
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                                <a href="#" class="text-blue-600 hover:text-blue-800 underline">Fax/Email insurance application to CRIC Service Centre</a>
                            </td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700 hidden sm:table-cell">Jan 01, 1900</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700">Jul 06, 2025</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                                <span class="text-black-600">177 day(s) overdue</span>
                            </td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-400 hidden md:table-cell">Added on 23-06-2025 at 4:41 PM by Selient1 Support: Your loans electronically.</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700 hidden lg:table-cell">Normal</td>
                        </tr>
                        <tr class="border-b border-gray-100 hover:bg-gray-50">
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                                Approve or Send to Approve
                            </td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700 hidden sm:table-cell">Jan 01, 1900</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700">Jul 06, 2025</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                                <span class="text-text-black-600">177 day(s) overdue</span>
                            </td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-400 hidden md:table-cell">Added on 23-06-2025 at 4:41 PM by Selient1 Support: Your loans electronically.</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700 hidden lg:table-cell">Normal</td>
                        </tr>
                        <tr class="border-b border-gray-100 hover:bg-gray-50">
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                                <a href="#" class="text-blue-600 hover:text-blue-800 underline">Update A/L from Banking</a>
                            </td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700 hidden sm:table-cell">Jan 01, 1900</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700">Jul 06, 2025</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                                <span class="text-text-black-600">177 day(s) overdue</span>
                            </td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-400 hidden md:table-cell">Added on 23-06-2025 at 4:41 PM by Selient1 Support: Your loans electronically.</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700 hidden lg:table-cell">Normal</td>
                        </tr>
                        <tr class="border-b border-gray-100 hover:bg-gray-50">
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                                Commit Application
                            </td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700 hidden sm:table-cell">Jan 01, 1900</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700">Jul 06, 2025</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm">
                                <span class="text-text-black-600">177 day(s) overdue</span>
                            </td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-400 hidden md:table-cell">-</td>
                            <td class="py-2 px-3 sm:px-4 text-xs sm:text-sm text-gray-700 hidden lg:table-cell">Normal</td>
                        </tr>
                        
                        
                        
                    </tbody>
                </table>
                </div>
            </td>
        `;
        tbody.appendChild(expandRow);
    });

    // Update task count
    const tasksCountElement = document.getElementById('tasks-count');
    if (tasksCountElement) {
        tasksCountElement.textContent = `My Tasks (${data.length})`;
        tasksCountElement.setAttribute('aria-live', 'polite');
    }

    // Attach expand/collapse event listeners
    attachExpandListeners();
}

// Sort functionality - only for Due Date
function sortTable(column) {
    const direction = currentSort.column === column && currentSort.direction === 'asc' ? 'desc' : 'asc';
    currentSort = { column, direction };

    const sortedData = [...tasksData].sort((a, b) => {
        let aVal, bVal;

        switch (column) {
            case 'dueDate':
                // Parse dates for comparison (assuming format like "Nov 27, 2025")
                aVal = new Date(a.dueDate);
                bVal = new Date(b.dueDate);
                break;
            default:
                return 0;
        }

        if (column === 'dueDate') {
            if (aVal < bVal) return direction === 'asc' ? -1 : 1;
            if (aVal > bVal) return direction === 'asc' ? 1 : -1;
            return 0;
        }

        return 0;
    });

    // Update sort icons and ARIA labels
    document.querySelectorAll('th[data-sort]').forEach(th => {
        th.classList.remove('sorted-asc', 'sorted-desc');
        const sortColumn = th.dataset.sort;
        const columnName = th.textContent.trim().replace('⇅', '').trim();
        
        if (sortColumn === column) {
            th.classList.add(direction === 'asc' ? 'sorted-asc' : 'sorted-desc');
            th.setAttribute('aria-sort', direction === 'asc' ? 'ascending' : 'descending');
            th.setAttribute('aria-label', `Sorted by ${columnName}, ${direction === 'asc' ? 'ascending' : 'descending'}. Click to sort ${direction === 'asc' ? 'descending' : 'ascending'}`);
            announceToScreenReader(`Table sorted by ${columnName}, ${direction === 'asc' ? 'ascending' : 'descending'}`);
        } else {
            th.removeAttribute('aria-sort');
            th.setAttribute('aria-label', `Sort by ${columnName}`);
        }
    });

    renderTable(sortedData);
}

// Expand/Collapse functionality
function attachExpandListeners() {
    // Attach to expandable rows
    document.querySelectorAll('.expandable-row').forEach(row => {
        row.addEventListener('click', (e) => {
            // Don't expand if clicking on the member name link
            if (e.target.closest('a')) {
                return;
            }
            
            const index = row.dataset.index;
            if (!index) return;

            toggleRow(index);
        });
    });

    // Attach to expand buttons separately
    document.querySelectorAll('.expand-toggle').forEach(button => {
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const index = button.dataset.index;
            if (!index) return;

            toggleRow(index);
        });

        // Keyboard support for expand buttons
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                const index = button.dataset.index;
                if (!index) return;
                toggleRow(index);
            }
        });
    });
}

// Toggle row expansion
function toggleRow(index) {
    const expandRow = document.getElementById(`expand-${index}`);
    const expandIcon = document.querySelector(`.expandable-row[data-index="${index}"] .expand-icon`);
    const expandButton = document.querySelector(`.expand-toggle[data-index="${index}"]`);
    const taskRow = document.querySelector(`.expandable-row[data-index="${index}"]`);
    const taskName = taskRow ? taskRow.querySelector('a')?.textContent || 'task' : 'task';
    
    if (expandRow && expandIcon && expandButton) {
        const isExpanded = !expandRow.classList.contains('hidden');
        
        // Close all other expanded rows
        document.querySelectorAll('.expandable-content').forEach(row => {
            if (row.id !== `expand-${index}`) {
                row.classList.add('hidden');
                row.setAttribute('aria-hidden', 'true');
                const otherIndex = row.id.replace('expand-', '');
                const otherIcon = document.querySelector(`.expandable-row[data-index="${otherIndex}"] .expand-icon`);
                const otherButton = document.querySelector(`.expand-toggle[data-index="${otherIndex}"]`);
                if (otherIcon) {
                    otherIcon.style.transform = 'rotate(0deg)';
                }
                if (otherButton) {
                    otherButton.setAttribute('aria-expanded', 'false');
                    otherButton.setAttribute('aria-label', `Expand row for ${otherButton.closest('tr')?.querySelector('a')?.textContent || 'task'}`);
                }
            }
        });

        // Toggle current row
        if (isExpanded) {
            expandRow.classList.add('hidden');
            expandRow.setAttribute('aria-hidden', 'true');
            expandIcon.style.transform = 'rotate(0deg)';
            expandButton.setAttribute('aria-expanded', 'false');
            expandButton.setAttribute('aria-label', `Expand row for ${taskName}`);
            announceToScreenReader(`Collapsed row for ${taskName}`);
        } else {
            expandRow.classList.remove('hidden');
            expandRow.setAttribute('aria-hidden', 'false');
            expandIcon.style.transform = 'rotate(180deg)';
            expandButton.setAttribute('aria-expanded', 'true');
            expandButton.setAttribute('aria-label', `Collapse row for ${taskName}`);
            announceToScreenReader(`Expanded row for ${taskName}. Showing task details.`);
            // Focus management - move focus to expanded content
            setTimeout(() => {
                const firstLink = expandRow.querySelector('a');
                if (firstLink) {
                    firstLink.focus();
                }
            }, 100);
        }
    }
}

// Screen reader announcements
function announceToScreenReader(message) {
    const announcement = document.getElementById('sr-announcements');
    if (announcement) {
        announcement.textContent = message;
        setTimeout(() => {
            announcement.textContent = '';
        }, 1000);
    }
}

// Mobile menu toggle
// Store handlers to prevent duplicate listeners
let mobileMenuHandlers = {
    toggleHandler: null,
    dropdownHandler: null,
    outsideClickHandler: null,
    escapeKeyHandler: null
};

function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuDropdown = document.getElementById('mobileMenuDropdown');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');

    if (!mobileMenuToggle || !mobileMenuDropdown) {
        return;
    }

    // Remove old event listeners if they exist
    if (mobileMenuHandlers.toggleHandler) {
        mobileMenuToggle.removeEventListener('click', mobileMenuHandlers.toggleHandler);
    }
    if (mobileMenuHandlers.dropdownHandler) {
        mobileMenuDropdown.removeEventListener('click', mobileMenuHandlers.dropdownHandler);
    }
    if (mobileMenuHandlers.outsideClickHandler) {
        document.removeEventListener('click', mobileMenuHandlers.outsideClickHandler);
    }
    if (mobileMenuHandlers.escapeKeyHandler) {
        document.removeEventListener('keydown', mobileMenuHandlers.escapeKeyHandler);
        mobileMenuToggle.removeEventListener('keydown', mobileMenuHandlers.escapeKeyHandler);
    }

    const toggleMenu = () => {
        const isHidden = mobileMenuDropdown.classList.contains('hidden');
        
        if (isHidden) {
            mobileMenuDropdown.classList.remove('hidden');
            if (menuIcon) menuIcon.classList.add('hidden');
            if (closeIcon) closeIcon.classList.remove('hidden');
            mobileMenuToggle.setAttribute('aria-expanded', 'true');
            // Focus first menu item
            const firstButton = mobileMenuDropdown.querySelector('button');
            if (firstButton) {
                setTimeout(() => firstButton.focus(), 100);
            }
        } else {
            mobileMenuDropdown.classList.add('hidden');
            if (menuIcon) menuIcon.classList.remove('hidden');
            if (closeIcon) closeIcon.classList.add('hidden');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            // Close all mobile submenus
            mobileMenuDropdown.querySelectorAll('[id$="-mobile"]').forEach(submenu => {
                submenu.classList.add('hidden');
                // Reset icon rotations
                const button = mobileMenuDropdown.querySelector(`[data-mobile-toggle="${submenu.id}"]`);
                if (button) {
                    const icon = button.querySelector('svg');
                    if (icon) icon.style.transform = 'rotate(0deg)';
                }
            });
        }
    };

    // Store handler reference
    mobileMenuHandlers.toggleHandler = toggleMenu;
    mobileMenuToggle.addEventListener('click', toggleMenu);

    // Handle mobile dropdown toggles (supports nested dropdowns)
    // Use event delegation to handle dynamically added elements
    const handleDropdownClick = (e) => {
        // Check if the clicked element or its parent has data-mobile-toggle
        const button = e.target.closest('[data-mobile-toggle]');
        if (!button) return;
        
        e.preventDefault();
        e.stopPropagation(); // Prevent event bubbling
        
        const targetId = button.getAttribute('data-mobile-toggle');
        const targetMenu = document.getElementById(targetId);
        const icon = button.querySelector('svg');
        
        if (targetMenu) {
            const isHidden = targetMenu.classList.contains('hidden');
            if (isHidden) {
                targetMenu.classList.remove('hidden');
                if (icon) icon.style.transform = 'rotate(180deg)';
            } else {
                // Close nested menus when closing parent
                targetMenu.querySelectorAll('[id$="-mobile"]').forEach(nestedMenu => {
                    nestedMenu.classList.add('hidden');
                    const nestedButton = mobileMenuDropdown.querySelector(`[data-mobile-toggle="${nestedMenu.id}"]`);
                    if (nestedButton) {
                        const nestedIcon = nestedButton.querySelector('svg');
                        if (nestedIcon) nestedIcon.style.transform = 'rotate(0deg)';
                    }
                });
                targetMenu.classList.add('hidden');
                if (icon) icon.style.transform = 'rotate(0deg)';
            }
        }
    };

    // Store handler reference
    mobileMenuHandlers.dropdownHandler = handleDropdownClick;
    mobileMenuDropdown.addEventListener('click', handleDropdownClick);

    // Keyboard support
    const handleKeydown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
        }
        if (e.key === 'Escape') {
            const isHidden = mobileMenuDropdown.classList.contains('hidden');
            if (!isHidden) {
                toggleMenu();
                mobileMenuToggle.focus();
            }
        }
    };
    
    mobileMenuToggle.addEventListener('keydown', handleKeydown);

    // Close menu when clicking outside
    const handleOutsideClick = (e) => {
        // Don't close if clicking on a dropdown toggle button
        if (e.target.closest('[data-mobile-toggle]')) {
            return;
        }
        
        if (!mobileMenuToggle.contains(e.target) && !mobileMenuDropdown.contains(e.target)) {
            const isHidden = mobileMenuDropdown.classList.contains('hidden');
            if (!isHidden) {
                toggleMenu();
            }
        }
    };

    // Store handler references
    mobileMenuHandlers.outsideClickHandler = handleOutsideClick;
    mobileMenuHandlers.escapeKeyHandler = handleKeydown;
    
    document.addEventListener('click', handleOutsideClick);
    
    // Close menu on Escape key (document level)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const isHidden = mobileMenuDropdown.classList.contains('hidden');
            if (!isHidden) {
                toggleMenu();
                mobileMenuToggle.focus();
            }
        }
    });
}

// Initialize dropdown menus - hover only for desktop
function initDropdowns() {
    const dropdownContainers = document.querySelectorAll('.dropdown-container');
    
    dropdownContainers.forEach(container => {
        const button = container.querySelector('button');
        const menu = container.querySelector('.dropdown-menu');
        const dropdownItems = container.querySelectorAll('.dropdown-item');
        
        if (!button || !menu) return;
        
        // Update ARIA attributes on hover (for accessibility)
        container.addEventListener('mouseenter', () => {
            button.setAttribute('aria-expanded', 'true');
        });
        
        container.addEventListener('mouseleave', () => {
            button.setAttribute('aria-expanded', 'false');
        });
        
        // Handle submenu hover for each dropdown item - only show on hover of the item link
        dropdownItems.forEach(item => {
            const submenu = item.querySelector('.dropdown-submenu');
            if (submenu) {
                // Ensure submenu is hidden by default
                submenu.classList.remove('show');
                submenu.style.opacity = '0';
                submenu.style.visibility = 'hidden';
                submenu.style.transform = 'translateX(0.5rem)';
                submenu.style.pointerEvents = 'none';
                
                let hideTimeout;
                
                // Show submenu only when hovering over the dropdown item link itself
                item.addEventListener('mouseenter', (e) => {
                    // Only show if hovering directly over the item, not its children initially
                    clearTimeout(hideTimeout);
                    submenu.classList.add('show');
                    submenu.style.opacity = '1';
                    submenu.style.visibility = 'visible';
                    submenu.style.transform = 'translateX(0)';
                    submenu.style.pointerEvents = 'auto';
                });
                
                // Keep submenu visible when hovering over it
                submenu.addEventListener('mouseenter', () => {
                    clearTimeout(hideTimeout);
                    submenu.classList.add('show');
                    submenu.style.opacity = '1';
                    submenu.style.visibility = 'visible';
                    submenu.style.transform = 'translateX(0)';
                    submenu.style.pointerEvents = 'auto';
                });
                
                // Hide submenu when leaving the item
                item.addEventListener('mouseleave', () => {
                    hideTimeout = setTimeout(() => {
                        // Only hide if not hovering over submenu
                        if (!submenu.matches(':hover')) {
                            submenu.classList.remove('show');
                            submenu.style.opacity = '0';
                            submenu.style.visibility = 'hidden';
                            submenu.style.transform = 'translateX(0.5rem)';
                            submenu.style.pointerEvents = 'none';
                        }
                    }, 150);
                });
                
                // Hide submenu when leaving the submenu itself
                submenu.addEventListener('mouseleave', () => {
                    hideTimeout = setTimeout(() => {
                        submenu.classList.remove('show');
                        submenu.style.opacity = '0';
                        submenu.style.visibility = 'hidden';
                        submenu.style.transform = 'translateX(0.5rem)';
                        submenu.style.pointerEvents = 'none';
                    }, 150);
                });
            }
        });
        
        // Handle keyboard navigation (for accessibility)
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                // Toggle on keyboard for accessibility
                const isExpanded = button.getAttribute('aria-expanded') === 'true';
                button.setAttribute('aria-expanded', !isExpanded);
                if (!isExpanded) {
                    menu.classList.add('show');
                } else {
                    menu.classList.remove('show');
                }
            }
            if (e.key === 'Escape') {
                button.setAttribute('aria-expanded', 'false');
                menu.classList.remove('show');
                button.focus();
            }
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                const firstItem = menu.querySelector('.dropdown-item a, .dropdown-item');
                if (firstItem) {
                    firstItem.focus();
                }
            }
        });
        
        // Handle dropdown item keyboard navigation
        dropdownItems.forEach((item, index) => {
            const submenu = item.querySelector('.dropdown-submenu');
            const itemLink = item.querySelector('a') || item;
            
            itemLink.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowRight' && submenu) {
                    e.preventDefault();
                    const firstSubItem = submenu.querySelector('a');
                    if (firstSubItem) {
                        firstSubItem.focus();
                    }
                }
                if (e.key === 'ArrowLeft' && submenu) {
                    e.preventDefault();
                    itemLink.focus();
                }
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const nextItem = dropdownItems[index + 1];
                    if (nextItem) {
                        const nextLink = nextItem.querySelector('a') || nextItem;
                        nextLink.focus();
                    }
                }
                if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prevItem = dropdownItems[index - 1];
                    if (prevItem) {
                        const prevLink = prevItem.querySelector('a') || prevItem;
                        prevLink.focus();
                    } else {
                        button.focus();
                    }
                }
                if (e.key === 'Escape') {
                    button.setAttribute('aria-expanded', 'false');
                    menu.classList.remove('show');
                    button.focus();
                }
            });
            
            // Handle submenu item keyboard navigation
            if (submenu) {
                const subItems = submenu.querySelectorAll('a');
                subItems.forEach((subItem, subIndex) => {
                    subItem.addEventListener('keydown', (e) => {
                        if (e.key === 'ArrowLeft') {
                            e.preventDefault();
                            itemLink.focus();
                        }
                        if (e.key === 'ArrowDown') {
                            e.preventDefault();
                            const nextSubItem = subItems[subIndex + 1];
                            if (nextSubItem) {
                                nextSubItem.focus();
                            }
                        }
                        if (e.key === 'ArrowUp') {
                            e.preventDefault();
                            const prevSubItem = subItems[subIndex - 1];
                            if (prevSubItem) {
                                prevSubItem.focus();
                            } else {
                                itemLink.focus();
                            }
                        }
                    });
                });
            }
        });
    });
}

// Initialize close button
function initCloseButton() {
    const closeButton = document.getElementById('closeButton');
    
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            // Add your close functionality here
            // For example, you could close the application, navigate away, or show a confirmation
            if (confirm('Are you sure you want to close?')) {
                // Close the window or navigate away
                window.close();
                // If window.close() doesn't work (due to browser restrictions), you could use:
                // window.location.href = '/';
            }
        });

        // Keyboard support
        closeButton.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                closeButton.click();
            }
        });
    }
}

// Initialize segmented control menu
function initSegmentedControl() {
    const tabs = document.querySelectorAll('.segmented-tab');
    
    // Handle tab switching
    tabs.forEach(tab => {
        const handleActivate = () => {
            // Remove active state from all tabs
            tabs.forEach(t => {
                t.classList.remove('active', 'bg-[#137B6D]', 'text-white');
                t.classList.add('bg-white', 'text-gray-700');
                t.setAttribute('aria-selected', 'false');
            });
            
            // Add active state to clicked tab
            tab.classList.add('active', 'bg-[#137B6D]', 'text-white');
            tab.classList.remove('bg-white', 'text-gray-700');
            tab.setAttribute('aria-selected', 'true');
        };
        
        tab.addEventListener('click', handleActivate);
        
        // Keyboard support for accessibility
        tab.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleActivate();
            }
        });
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile menu
    initMobileMenu();

    // Initialize dropdowns
    initDropdowns();

    // Initialize segmented control
    initSegmentedControl();

    // Initialize close button
    initCloseButton();

    // Attach sort listeners with keyboard support - only for Due Date
    document.querySelectorAll('th[data-sort="dueDate"]').forEach(th => {
        const sortColumn = th.dataset.sort;
        const columnName = th.textContent.trim().replace('⇅', '').trim();
        
        // Set initial ARIA attributes
        th.setAttribute('aria-label', `Sort by ${columnName}`);
        
        th.addEventListener('click', () => {
            sortTable(sortColumn);
        });

        // Keyboard support for sorting
        th.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                sortTable(sortColumn);
            }
        });
    });

    // Check if we're on the task detail page
    const isTaskDetailPage = window.location.pathname.includes('task-detail.html');
    
    if (isTaskDetailPage) {
        // Get task index from URL query parameter
        const urlParams = new URLSearchParams(window.location.search);
        const taskIndex = parseInt(urlParams.get('index'));
        
        if (taskIndex !== null && taskIndex >= 0 && taskIndex < tasksData.length) {
            renderTaskDetail(tasksData[taskIndex]);
        } else {
            // If no valid index, show error message
            const tbody = document.getElementById('taskDetailsTableBody');
            if (tbody) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="7" class="py-8 px-6 text-center text-gray-500">
                            Task not found. <a href="index.html" class="text-blue-600 hover:text-blue-800 underline">Return to tasks list</a>
                        </td>
                    </tr>
                `;
            }
        }
    } else {
        // Initial render for main tasks page
        renderTable(tasksData);
    }
});

// Render task detail page
function renderTaskDetail(task) {
    const tbody = document.getElementById('taskDetailsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    // Check if due date is past
    const isPastDue = isPastDueDate(task.dueDate);
    const pastDueClass = isPastDue ? 'bg-[#fbe4e4] hover:bg-red-100' : 'hover:bg-gray-50';
    
    const row = document.createElement('tr');
    row.className = `border-b border-gray-100 ${pastDueClass} transition-colors`;
    row.innerHTML = `
        <td class="py-2 sm:py-3 px-3 sm:px-6 text-xs sm:text-sm text-gray-700">${task.memberName}</td>
        <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-xs sm:text-sm hidden md:table-cell">${task.personalId}</td>
        <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-xs sm:text-sm">${task.applicationType}</td>
        <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-right text-xs sm:text-sm hidden lg:table-cell">${formatCurrency(task.amount)}</td>
        <td class="py-2 sm:py-3 px-3 sm:px-6 text-xs sm:text-sm">
            <span class="px-2 sm:px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadgeClass(task.status)}" aria-label="Status: ${task.status}">
                ${task.status}
            </span>
        </td>
        <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-xs sm:text-sm hidden md:table-cell" aria-label="Completion: ${task.complete} percent">${task.complete}%</td>
        <td class="py-2 sm:py-3 px-3 sm:px-6 text-gray-700 text-xs sm:text-sm hidden sm:table-cell" aria-label="Due date: ${task.dueDate}">${task.dueDate}</td>
    `;
    row.setAttribute('role', 'row');
    if (isPastDue) {
        row.setAttribute('data-past-due', 'true');
    }
    tbody.appendChild(row);
    
    // Update member status in footer
    const memberStatus = document.getElementById('member-status');
    if (memberStatus) {
        memberStatus.textContent = `Selected: ${task.memberName}`;
    }
}

