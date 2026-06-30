// ==========================================
// LIGHT/DARK MODE TOGGLE LOGIC
// ==========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

// Check for saved theme in localStorage, otherwise default to light
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateToggleIcon(savedTheme);

// Toggle theme on button click
themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'light';
    
    if (currentTheme === 'light') {
        newTheme = 'dark';
    }
    
    // Set theme attribute on <html> element
    document.documentElement.setAttribute('data-theme', newTheme);
    // Save theme to localStorage so it persists on refresh
    localStorage.setItem('theme', newTheme);
    // Update the icon
    updateToggleIcon(newTheme);
});

// Function to update the icon based on theme
function updateToggleIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fa-solid fa-sun'; // Sun icon for dark mode
    } else {
        themeIcon.className = 'fa-solid fa-moon'; // Moon icon for light mode
    }
}
// ==========================================
// PRICING INTERACTIVE TOGGLE LOGIC
// ==========================================
const pricingToggle = document.getElementById('pricing-toggle');
const labelMonthly = document.getElementById('billing-monthly');
const labelYearly = document.getElementById('billing-yearly');

const priceStarter = document.getElementById('price-starter');
const pricePro = document.getElementById('price-pro');

const typeStarter = document.getElementById('type-starter');
const typePro = document.getElementById('type-pro');

pricingToggle.addEventListener('change', () => {
    if (pricingToggle.checked) {
        // Switch to Yearly Plans
        labelYearly.classList.add('active');
        labelMonthly.classList.remove('active');
        
        priceStarter.innerText = priceStarter.getAttribute('data-yearly');
        pricePro.innerText = pricePro.getAttribute('data-yearly');
        
        typeStarter.innerText = '/yr';
        typePro.innerText = '/yr';
    } else {
        // Switch to Monthly Plans
        labelMonthly.classList.add('active');
        labelYearly.classList.remove('active');
        
        priceStarter.innerText = priceStarter.getAttribute('data-monthly');
        pricePro.innerText = pricePro.getAttribute('data-monthly');
        
        typeStarter.innerText = '/mo';
        typePro.innerText = '/mo';
    }
});
// ==========================================
// FAQ ACCORDION INTERACTIVE LOGIC
// ==========================================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const faqAnswer = faqItem.querySelector('.faq-answer');
        
        // Check if item is already active
        const isActive = faqItem.classList.contains('active');
        
        // Close all open FAQ items first (Accordion effect)
        document.querySelectorAll('.faq-item').forEach(item => {
            item.classList.remove('active');
            item.querySelector('.faq-answer').style.maxHeight = null;
        });
        
        // If it wasn't active, open it now
        if (!isActive) {
            faqItem.classList.add('active');
            // dynamically setting the height according to paragraph content size
            faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
        }
    });
});
// ==========================================
// CONTACT FORM VALIDATION LOGIC
// ==========================================
const leadForm = document.getElementById('lead-form');
const userName = document.getElementById('user-name');
const userEmail = document.getElementById('user-email');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const formSuccess = document.getElementById('form-success');

leadForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop default page refresh submit
    
    let isValid = true;
    
    // 1. Name Field Validation
    if (userName.value.trim() === "") {
        nameError.style.display = 'block';
        userName.style.borderColor = '#ef4444';
        isValid = false;
    } else {
        nameError.style.display = 'none';
        userName.style.borderColor = 'var(--border-color)';
    }
    
    // 2. Email Field Validation (Regex Match)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail.value.trim())) {
        emailError.style.display = 'block';
        userEmail.style.borderColor = '#ef4444';
        isValid = false;
    } else {
        emailError.style.display = 'none';
        userEmail.style.borderColor = 'var(--border-color)';
    }
    
    // 3. If everything is valid, display success message
    if (isValid) {
        formSuccess.style.display = 'block';
        leadForm.reset(); // clear input values
        
        // Hide success message after 4 seconds
        setTimeout(() => {
            formSuccess.style.display = 'none';
        }, 4000);
    }
});
// ==========================================
// BACK TO TOP INTERACTIVE LOGIC
// ==========================================
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    // Show button if page is scrolled down more than 400px
    if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

// Smoothly scroll back to top on click
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});