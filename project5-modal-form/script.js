// Project 5: Modal & Form Validator
// Your code goes here!

// Hints:
// - Use event listeners for opening/closing the modal
// - Validate each field as the user types (input event)
// - Check for: empty fields, email format, password strength, matching passwords
// - Use a Promise or setTimeout to simulate form submission
// - Show loading state, then success state after "submission"


// DOM Elements
const registerBtn = document.querySelector('#openModalBtn');
const modal = document.querySelector('#modalOverlay');
const closeBtn = document.querySelector('#closeModalBtn');
const registerForm = document.querySelector('#registrationForm');
const loadingState = document.querySelector('#loadingState');
const successState = document.querySelector('#successState');
const closeSuccessBtn = document.querySelector('#closeSuccessBtn');
const toggleSignupBtn = document.querySelector('#toggleSignup');
const toggleLoginBtn = document.querySelector('#toggleLogin');
const modalTitle = document.querySelector('.modal-header h2');
const submitBtn = document.querySelector('#submitBtn');

// Inputs
const usernameInput = document.querySelector('#username');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const confirmPasswordInput = document.querySelector('#confirmPassword');

// State
let isLoginMode = false;

// Helper Functions
function showError(input, message) {
    const formGroup = input.parentElement.parentElement.classList.contains('password-container')
        ? input.parentElement.parentElement
        : input.parentElement;

    // Handle password container structure
    const errorSpan = formGroup.querySelector('.error-message') || input.parentElement.querySelector('.error-message');

    input.classList.add('error');
    input.classList.remove('valid');
    if (errorSpan) errorSpan.textContent = message;
}

function showSuccess(input) {
    const formGroup = input.parentElement.parentElement.classList.contains('password-container')
        ? input.parentElement.parentElement
        : input.parentElement;

    const errorSpan = formGroup.querySelector('.error-message') || input.parentElement.querySelector('.error-message');

    input.classList.remove('error');
    input.classList.add('valid');
    if (errorSpan) errorSpan.textContent = '';
}

function resetValidation(input) {
    const formGroup = input.parentElement.parentElement.classList.contains('password-container')
        ? input.parentElement.parentElement
        : input.parentElement;

    const errorSpan = formGroup.querySelector('.error-message') || input.parentElement.querySelector('.error-message');

    input.classList.remove('error');
    input.classList.remove('valid');
    if (errorSpan) errorSpan.textContent = '';
}

function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

function toggleMode(mode) {
    isLoginMode = mode === 'login';

    // Update UI
    if (isLoginMode) {
        toggleLoginBtn.classList.add('active');
        toggleSignupBtn.classList.remove('active');
        modalTitle.textContent = 'Welcome Back';
        submitBtn.textContent = 'Login';

        // Hide non-login fields
        usernameInput.parentElement.classList.add('hidden');
        confirmPasswordInput.parentElement.classList.add('hidden');
    } else {
        toggleSignupBtn.classList.add('active');
        toggleLoginBtn.classList.remove('active');
        modalTitle.textContent = 'Create Account';
        submitBtn.textContent = 'Register';

        // Show all fields
        usernameInput.parentElement.classList.remove('hidden');
        confirmPasswordInput.parentElement.classList.remove('hidden');
    }

    // Reset form and validation
    registerForm.reset();
    [usernameInput, emailInput, passwordInput, confirmPasswordInput].forEach(resetValidation);

    // Reset strength meter
    const strengthMeter = document.querySelector('#strengthMeter');
    if (strengthMeter) strengthMeter.classList.add('hidden');
}

// Validation Handlers
function validateUsername() {
    if (isLoginMode) return true; // Skip for login

    const value = usernameInput.value.trim();
    if (value === '') {
        showError(usernameInput, 'Username is required');
        return false;
    } else if (value.length < 3) {
        showError(usernameInput, 'Username must be at least 3 characters');
        return false;
    } else {
        showSuccess(usernameInput);
        return true;
    }
}

function validateEmail() {
    const value = emailInput.value.trim();
    if (value === '') {
        showError(emailInput, 'Email is required');
        return false;
    } else if (!isValidEmail(value)) {
        showError(emailInput, 'Email is not valid');
        return false;
    } else {
        showSuccess(emailInput);
        return true;
    }
}

function validatePassword() {
    const value = passwordInput.value.trim();
    if (value === '') {
        showError(passwordInput, 'Password is required');
        return false;
    } else if (!isLoginMode && value.length < 6) {
        showError(passwordInput, 'Password must be at least 6 characters');
        return false;
    } else {
        showSuccess(passwordInput);
        return true;
    }
}

function validateConfirmPassword() {
    if (isLoginMode) return true; // Skip for login

    const value = confirmPasswordInput.value.trim();
    const passwordValue = passwordInput.value.trim();

    if (value === '') {
        showError(confirmPasswordInput, 'Please confirm your password');
        return false;
    } else if (value !== passwordValue) {
        showError(confirmPasswordInput, 'Passwords do not match');
        return false;
    } else {
        showSuccess(confirmPasswordInput);
        return true;
    }
}

// Auth Logic
function getUsers() {
    return JSON.parse(localStorage.getItem('users') || '[]');
}

function saveUser(user) {
    const users = getUsers();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
}

function findUser(email) {
    const users = getUsers();
    return users.find(u => u.email === email);
}

// Form Submission
async function handleSubmit(e) {
    e.preventDefault();

    // Validate all fields
    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();

    if (isUsernameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
        // Show loading state
        registerForm.classList.add('hidden');
        loadingState.classList.remove('hidden');

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        if (isLoginMode) {
            // Login Logic
            const user = findUser(email);
            if (user && user.password === password) {
                // Success
                loadingState.classList.add('hidden');
                successState.classList.remove('hidden');
                const successTitle = successState.querySelector('h3');
                const successText = successState.querySelector('p');
                successTitle.textContent = 'Login Successful!';
                successText.textContent = `Welcome back, ${user.username}!`;
            } else {
                // Failure
                loadingState.classList.add('hidden');
                registerForm.classList.remove('hidden');
                showError(emailInput, 'Invalid email or password');
                showError(passwordInput, 'Invalid email or password');
            }
        } else {
            // Registration Logic
            if (findUser(email)) {
                // Duplicate Email
                loadingState.classList.add('hidden');
                registerForm.classList.remove('hidden');
                showError(emailInput, 'Email already registered');
            } else {
                // Success
                saveUser({
                    username: usernameInput.value.trim(),
                    email: email,
                    password: password
                });

                loadingState.classList.add('hidden');
                successState.classList.remove('hidden');
                const successTitle = successState.querySelector('h3');
                const successText = successState.querySelector('p');
                successTitle.textContent = 'Registration Successful!';
                successText.textContent = 'Your account has been created.';

                // Reset form
                registerForm.reset();
                [usernameInput, emailInput, passwordInput, confirmPasswordInput].forEach(resetValidation);
            }
        }
    }
}

// Event Listeners
function initApp() {
    // Modal Toggles
    registerBtn.addEventListener('click', () => modal.classList.remove('hidden'));
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    closeSuccessBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
        // Reset view for next time
        setTimeout(() => {
            successState.classList.add('hidden');
            registerForm.classList.remove('hidden');
        }, 300);
    });

    // Auth Toggles
    toggleSignupBtn.addEventListener('click', () => toggleMode('signup'));
    toggleLoginBtn.addEventListener('click', () => toggleMode('login'));

    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Input Validation
    usernameInput.addEventListener('input', validateUsername);
    emailInput.addEventListener('input', validateEmail);
    passwordInput.addEventListener('input', validatePassword);
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);

    // Form Submit
    registerForm.addEventListener('submit', handleSubmit);

    // Initialize to signup mode
    toggleMode('signup');

    // Password Toggle
    const togglePasswordBtn = document.querySelector('#togglePassword');
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            togglePasswordBtn.textContent = type === 'password' ? '👁️' : '🔒';
        });
    }

    // Password Strength Meter
    const strengthMeter = document.querySelector('#strengthMeter');
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');

    passwordInput.addEventListener('input', () => {
        if (isLoginMode) {
            strengthMeter.classList.add('hidden');
            return;
        }

        const password = passwordInput.value;
        if (password.length > 0) {
            strengthMeter.classList.remove('hidden');
        } else {
            strengthMeter.classList.add('hidden');
            return;
        }

        let strength = 0;
        if (password.length >= 6) strength++;
        if (password.length >= 10) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        if (/[^A-Za-z0-9]/.test(password)) strength++;

        strengthMeter.className = 'strength-meter'; // Reset classes
        if (strength < 3) {
            strengthMeter.classList.add('strength-weak');
            strengthText.textContent = 'Weak';
        } else if (strength < 5) {
            strengthMeter.classList.add('strength-medium');
            strengthText.textContent = 'Medium';
        } else {
            strengthMeter.classList.add('strength-strong');
            strengthText.textContent = 'Strong';
        }
    });

    // Dark Mode Toggle
    const themeToggleBtn = document.querySelector('#themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            themeToggleBtn.textContent = isDark ? '☀️' : '🌙';
        });
    }
}

initApp();