import { renderLogin } from './components/login.js';
import { renderDashboard } from './components/dashboard.js';

document.addEventListener('DOMContentLoaded', () => {
  const appContainer = document.getElementById('app');
  
  // Session key
  const SESSION_KEY = 'papersolve_student';

  // Bootstrapping the app
  function init() {
    const cachedSession = sessionStorage.getItem(SESSION_KEY);

    if (cachedSession) {
      try {
        const session = JSON.parse(cachedSession);
        showDashboard(session);
      } catch (e) {
        sessionStorage.removeItem(SESSION_KEY);
        showLogin();
      }
    } else {
      showLogin();
    }
  }

  // Route to Login Page
  function showLogin() {
    renderLogin(appContainer, (sessionData) => {
      // Save session
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData));
      showDashboard(sessionData);
    });
  }

  // Route to Dashboard Page
  function showDashboard(session) {
    renderDashboard(
      appContainer, 
      session, 
      // Logout handler
      () => {
        sessionStorage.removeItem(SESSION_KEY);
        showLogin();
      }
    );
  }

  // Run the bootstrapper
  init();
});
