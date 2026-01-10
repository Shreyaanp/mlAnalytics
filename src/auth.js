import { signal, effect } from '@preact/signals';

// Auth state
export const isAuthenticated = signal(localStorage.getItem('ml_admin_auth') === 'true');
export const currentUser = signal(localStorage.getItem('ml_admin_user') || null);

// Hardcoded credentials
const VALID_EMAIL = 'support@mercle.xyz';
const VALID_PASSWORD = 'designer@Panda123';

export function login(email, password) {
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
        localStorage.setItem('ml_admin_auth', 'true');
        localStorage.setItem('ml_admin_user', email);
        isAuthenticated.value = true;
        currentUser.value = email;
        return { success: true };
    }
    return { success: false, error: 'Invalid email or password' };
}

export function logout() {
    localStorage.removeItem('ml_admin_auth');
    localStorage.removeItem('ml_admin_user');
    isAuthenticated.value = false;
    currentUser.value = null;
}
