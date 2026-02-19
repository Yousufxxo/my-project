// API Configuration
const API_BASE_URL = 'http://localhost:3000/api'; // Update with your backend URL

// Utility Functions
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer') || createToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${getToastIcon(type)}"></i>
        <span>${message}</span>
    `;
    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toastContainer';
    document.body.appendChild(container);
    return container;
}

function getToastIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle',
        warning: 'fa-exclamation-triangle'
    };
    return icons[type] || icons.info;
}

// Loading State
function showLoading(element) {
    element.innerHTML = '<div class="spinner"></div>';
}

function hideLoading(element, content) {
    element.innerHTML = content;
}

// Authentication Functions
async function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember')?.checked || false;

    try {
        // Show loading state
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
        submitBtn.disabled = true;

        // Simulate API call - Replace with actual API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock successful login
        const userData = {
            name: 'John Doe',
            email: email,
            role: email.includes('admin') ? 'admin' : 'user'
        };

        // Store user data
        localStorage.setItem('fuk_user', JSON.stringify(userData));
        if (remember) {
            localStorage.setItem('fuk_remember', 'true');
        }

        showToast('Login successful! Redirecting...', 'success');

        // Redirect based on role
        setTimeout(() => {
            if (userData.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'dashboard.html';
            }
        }, 1500);

    } catch (error) {
        showToast('Login failed. Please check your credentials.', 'error');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

async function handleRegister(e) {
    e.preventDefault();
    
    const fullname = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm_password').value;

    // Validation
    if (password !== confirmPassword) {
        showToast('Passwords do not match!', 'error');
        return;
    }

    if (password.length < 8) {
        showToast('Password must be at least 8 characters long!', 'error');
        return;
    }

    try {
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating account...';
        submitBtn.disabled = true;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        showToast('Registration successful! Please login.', 'success');
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);

    } catch (error) {
        showToast('Registration failed. Please try again.', 'error');
        submitBtn.innerHTML = 'Register';
        submitBtn.disabled = false;
    }
}

function logout() {
    localStorage.removeItem('fuk_user');
    localStorage.removeItem('fuk_remember');
    showToast('Logged out successfully', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

function checkAuth() {
    const user = localStorage.getItem('fuk_user');
    if (!user) {
        window.location.href = 'login.html';
        return null;
    }
    return JSON.parse(user);
}

function checkAdminAuth() {
    const user = checkAuth();
    if (user && user.role !== 'admin') {
        window.location.href = 'dashboard.html';
        return null;
    }
    return user;
}

// Dashboard Functions
async function loadUserDashboard() {
    const user = checkAuth();
    if (!user) return;

    // Update user greeting
    const userNameEl = document.getElementById('userName');
    if (userNameEl) {
        userNameEl.textContent = user.name.split(' ')[0];
    }

    // Mock data - Replace with API calls
    const stats = {
        totalSubmissions: 24,
        verifiedTrue: 12,
        verifiedFalse: 8,
        pending: 4
    };

    const submissions = [
        {
            id: 1,
            title: "Climate change effects in Nigeria",
            submitted: "2024-01-15",
            status: "true",
            explanation: "Verified by Department of Geography"
        },
        {
            id: 2,
            title: "New agricultural technique increases yield",
            submitted: "2024-01-18",
            status: "pending",
            explanation: "Under review by Faculty of Agriculture"
        },
        {
            id: 3,
            title: "Health benefits of local herbs",
            submitted: "2024-01-10",
            status: "false",
            explanation: "Claims exaggerated - requires clinical trials"
        }
    ];

    // Update stats
    document.getElementById('totalSubmissions').textContent = stats.totalSubmissions;
    document.getElementById('verifiedTrue').textContent = stats.verifiedTrue;
    document.getElementById('verifiedFalse').textContent = stats.verifiedFalse;
    document.getElementById('pendingSubmissions').textContent = stats.pending;

    // Populate submissions table
    const tbody = document.getElementById('userSubmissionsBody');
    if (tbody) {
        tbody.innerHTML = submissions.map(sub => `
            <tr>
                <td>${sub.title}</td>
                <td>${sub.submitted}</td>
                <td><span class="status-badge status-${sub.status}">${sub.status.toUpperCase()}</span></td>
                <td>${sub.explanation}</td>
                <td>
                    <button class="btn-link" onclick="viewSubmission(${sub.id})">
                        <i class="fas fa-eye"></i> View
                    </button>
                </td>
            </tr>
        `).join('');
    }
}

async function handleSubmission(e) {
    e.preventDefault();

    const title = document.getElementById('claimTitle').value;
    const type = document.getElementById('claimType').value;
    const content = document.getElementById('claimContent').value;
    const description = document.getElementById('description')?.value || '';

    try {
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitBtn.disabled = true;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        showToast('Claim submitted successfully! It will be reviewed shortly.', 'success');
        
        // Reset form and hide it
        e.target.reset();
        hideSubmitForm();

        // Reload dashboard data
        loadUserDashboard();

    } catch (error) {
        showToast('Submission failed. Please try again.', 'error');
    } finally {
        const submitBtn = e.target.querySelector('button[type="submit"]');
        submitBtn.innerHTML = 'Submit for Verification';
        submitBtn.disabled = false;
    }
}

function showSubmitForm() {
    document.getElementById('submitForm').style.display = 'block';
    document.getElementById('submitForm').scrollIntoView({ behavior: 'smooth' });
}

function hideSubmitForm() {
    document.getElementById('submitForm').style.display = 'none';
    document.getElementById('submissionForm').reset();
}

// Admin Functions
async function loadAdminDashboard() {
    const user = checkAdminAuth();
    if (!user) return;

    // Mock data - Replace with API calls
    const stats = {
        totalUsers: 1250,
        totalSubmissions: 3420,
        verifiedTrue: 2145,
        verifiedFalse: 875,
        pending: 400,
        totalReports: 45
    };

    const submissions = [
        {
            id: 101,
            user: "John Doe",
            claim: "New discovery in quantum physics",
            submitted: "2024-01-20",
            status: "pending"
        },
        {
            id: 102,
            user: "Jane Smith",
            claim: "COVID-19 vaccine side effects",
            submitted: "2024-01-19",
            status: "pending"
        }
    ];

    // Update stats
    document.getElementById('totalUsers').textContent = stats.totalUsers;
    document.getElementById('totalSubmissions').textContent = stats.totalSubmissions;
    document.getElementById('verifiedTrue').textContent = stats.verifiedTrue;
    document.getElementById('verifiedFalse').textContent = stats.verifiedFalse;
    document.getElementById('pendingSubmissions').textContent = stats.pending;
    document.getElementById('totalReports').textContent = stats.totalReports;

    // Populate submissions table
    const tbody = document.getElementById('adminSubmissionsBody');
    if (tbody) {
        tbody.innerHTML = submissions.map(sub => `
            <tr>
                <td>#${sub.id}</td>
                <td>${sub.user}</td>
                <td>${sub.claim}</td>
                <td>${sub.submitted}</td>
                <td><span class="status-badge status-${sub.status}">${sub.status.toUpperCase()}</span></td>
                <td>
                    <button class="btn btn-primary btn-small" onclick="openVerifyModal(${sub.id})">
                        Verify
                    </button>
                </td>
            </tr>
        `).join('');
    }
}

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-pane').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(`${tabName}Tab`).classList.add('active');
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

function openVerifyModal(submissionId) {
    const modal = document.getElementById('verifyModal');
    const content = document.getElementById('verificationContent');
    
    // Load submission details (mock)
    content.innerHTML = `
        <div class="submission-details">
            <h4>Claim: New discovery in quantum physics</h4>
            <p><strong>Submitted by:</strong> John Doe</p>
            <p><strong>Date:</strong> 2024-01-20</p>
            <p><strong>Content:</strong> Scientists have discovered a new particle that...</p>
        </div>
    `;

    modal.classList.add('active');
}

function closeVerifyModal() {
    document.getElementById('verifyModal').classList.remove('active');
    document.getElementById('verificationForm').reset();
}

async function handleVerification(e) {
    e.preventDefault();

    const status = document.getElementById('verificationStatus').value;
    const explanation = document.getElementById('verificationExplanation').value;
    const sources = document.getElementById('verificationSources').value;

    try {
        showToast('Verification submitted successfully!', 'success');
        closeVerifyModal();
        loadAdminDashboard(); // Reload data

    } catch (error) {
        showToast('Failed to submit verification', 'error');
    }
}

// Public Page Functions
async function loadPublicVerifications() {
    // Mock data
    const verifications = [
        {
            id: 1,
            title: "Climate change is primarily caused by human activities",
            status: "true",
            submitted: "2024-01-15",
            verifiedDate: "2024-01-20",
            explanation: "Supported by 99% of peer-reviewed scientific papers",
            category: "Science"
        },
        {
            id: 2,
            title: "New study shows coffee prevents all cancers",
            status: "false",
            submitted: "2024-01-18",
            verifiedDate: "2024-01-22",
            explanation: "Claim overstates research findings - coffee has both benefits and risks",
            category: "Health"
        },
        {
            id: 3,
            title: "Ancient city discovered in Amazon rainforest",
            status: "unknown",
            submitted: "2024-01-19",
            verifiedDate: "2024-01-23",
            explanation: "Preliminary evidence exists but requires further verification",
            category: "Archaeology"
        },
        {
            id: 4,
            title: "New treatment shows promise for Alzheimer's",
            status: "pending",
            submitted: "2024-01-21",
            verifiedDate: "Pending",
            explanation: "Under review by academic committee",
            category: "Medicine"
        }
    ];

    const grid = document.getElementById('verificationsGrid');
    if (grid) {
        grid.innerHTML = verifications.map(v => `
            <div class="verification-card" onclick="viewClaimDetails(${v.id})">
                <div class="card-header">
                    <span class="status-badge status-${v.status}">${v.status.toUpperCase()}</span>
                    <span class="claim-category">${v.category}</span>
                </div>
                <div class="card-body">
                    <h3>${v.title}</h3>
                    <div class="claim-meta">
                        <span><i class="far fa-calendar"></i> Verified: ${v.verifiedDate}</span>
                    </div>
                    <p>${v.explanation.substring(0, 100)}...</p>
                </div>
                <div class="card-footer">
                    <button class="btn-link">
                        Read More <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `).join('');

        // Update results count
        document.getElementById('resultsCount').textContent = 
            `Showing ${verifications.length} results`;
    }
}

function filterByStatus(status) {
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter logic here
    loadPublicVerifications(); // Reload with filter
}

function sortVerifications() {
    const sortBy = document.getElementById('sortBy').value;
    // Sort logic here
    loadPublicVerifications();
}

function searchVerifications() {
    const searchTerm = document.getElementById('publicSearch').value;
    // Search logic here
    loadPublicVerifications();
}

function viewClaimDetails(claimId) {
    const modal = document.getElementById('claimModal');
    const details = document.getElementById('claimDetails');
    
    // Mock details
    details.innerHTML = `
        <h3>Climate change is primarily caused by human activities</h3>
        <div class="claim-status">
            <span class="status-badge status-true">VERIFIED TRUE</span>
            <span class="verification-date">Verified: January 20, 2024</span>
        </div>
        
        <div class="claim-content">
            <h4>Original Claim:</h4>
            <p>Human activities, particularly the burning of fossil fuels, are the primary driver of climate change.</p>
        </div>
        
        <div class="verification-explanation">
            <h4>Verification Explanation:</h4>
            <p>This claim is supported by 99% of peer-reviewed scientific papers on climate change. Major scientific organizations worldwide, including the IPCC, NASA, and NOAA, have concluded that human activities are the primary cause of global warming since the mid-20th century.</p>
        </div>
        
        <div class="sources">
            <h4>Sources:</h4>
            <ul>
                <li>IPCC Sixth Assessment Report (2021)</li>
                <li>NASA: Climate Change Evidence</li>
                <li>NOAA: Global Climate Report</li>
            </ul>
        </div>
    `;

    modal.classList.add('active');
}

function closeClaimModal() {
    document.getElementById('claimModal').classList.remove('active');
}

function reportClaim() {
    closeClaimModal();
    showToast('Thank you for your report. Our team will review it.', 'success');
}

// Homepage Functions
async function loadRecentVerifications() {
    // Mock data
    const recent = [
        {
            id: 1,
            title: "Climate change effects in Nigeria",
            status: "true",
            verifiedDate: "2024-01-20"
        },
        {
            id: 2,
            title: "New agricultural technique",
            status: "pending",
            verifiedDate: "Pending"
        },
        {
            id: 3,
            title: "Health benefits of local herbs",
            status: "false",
            verifiedDate: "2024-01-10"
        }
    ];

    const container = document.getElementById('recentVerifications');
    const tableBody = document.getElementById('recentTableBody');

    if (container && container.classList.contains('verification-grid')) {
        // Grid layout for homepage
        container.innerHTML = recent.map(v => `
            <div class="verification-card">
                <div class="card-header">
                    <span class="status-badge status-${v.status}">${v.status.toUpperCase()}</span>
                </div>
                <div class="card-body">
                    <h3>${v.title}</h3>
                    <div class="claim-meta">
                        <span><i class="far fa-calendar"></i> ${v.verifiedDate}</span>
                    </div>
                </div>
                <div class="card-footer">
                    <a href="public.html?id=${v.id}" class="btn-link">View Details</a>
                </div>
            </div>
        `).join('');
    } else if (tableBody) {
        // Table layout for homepage
        tableBody.innerHTML = recent.map(v => `
            <tr>
                <td>${v.title}</td>
                <td><span class="status-badge status-${v.status}">${v.status.toUpperCase()}</span></td>
                <td>${v.verifiedDate}</td>
            </tr>
        `).join('');
    }
}

async function loadHomeStats() {
    // Mock stats
    const stats = {
        totalSubmissions: 3420,
        verifiedClaims: 3020,
        activeUsers: 1250
    };

    const statsContainer = document.getElementById('homeStats');
    if (statsContainer) {
        const statElements = statsContainer.querySelectorAll('.stat-number');
        if (statElements.length >= 3) {
            statElements[0].textContent = stats.totalSubmissions.toLocaleString();
            statElements[1].textContent = stats.verifiedClaims.toLocaleString();
            statElements[2].textContent = stats.activeUsers.toLocaleString();
        }
    }
}

// Utility function for debouncing
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (navMenu && navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });

    // File upload handling
    const fileUpload = document.getElementById('fileUpload');
    const fileInput = document.getElementById('fileInput');

    if (fileUpload && fileInput) {
        fileUpload.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                const file = e.target.files[0];
                fileUpload.innerHTML = `
                    <i class="fas fa-check-circle" style="color: var(--fuk-green);"></i>
                    <p>${file.name}</p>
                    <small>Click to change</small>
                `;
            }
        });
    }
});

// Export functions for global use
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.logout = logout;
window.showSubmitForm = showSubmitForm;
window.hideSubmitForm = hideSubmitForm;
window.handleSubmission = handleSubmission;
window.switchTab = switchTab;
window.openVerifyModal = openVerifyModal;
window.closeVerifyModal = closeVerifyModal;
window.handleVerification = handleVerification;
window.filterByStatus = filterByStatus;
window.sortVerifications = sortVerifications;
window.viewClaimDetails = viewClaimDetails;
window.closeClaimModal = closeClaimModal;
window.reportClaim = reportClaim;
window.debounce = debounce;