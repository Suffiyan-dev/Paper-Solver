export function renderLogin(container, onLoginSuccess) {
  container.innerHTML = `
    <div class="auth-page">
      <div class="login-card">
        <div class="brand-wrapper">
          <div class="logo-icon">
            <!-- Graduation Cap + AI Sparks SVG -->
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="white" class="w-8 h-8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.904 59.904 0 0 1 10.399 5.84a50.562 50.562 0 0 0-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A57.778 57.778 0 0 1 12 12c1.927 0 3.799-.186 5.25-.536V15M12 14v3" />
            </svg>
          </div>
          <h1 class="logo-text">Paper<span>Solve</span></h1>
          <p class="brand-tagline">AI board-exam style answers for Pakistani Matric & FSc students</p>
        </div>

        <form id="login-form">
          <div class="form-group">
            <label class="form-label" for="board-select">Select BISE Board</label>
            <div class="input-wrapper">
              <select id="board-select" class="form-input" style="padding-left: 1rem;" required>
                <option value="" disabled selected>Choose your Board...</option>
                <option value="fbise">Federal Board (FBISE)</option>
                <option value="biselahore">BISE Lahore</option>
                <option value="bisekarachi">BISE Karachi</option>
                <option value="biserawalpindi">BISE Rawalpindi</option>
                <option value="bisepeshawar">BISE Peshawar</option>
                <option value="bisemultan">BISE Multan</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="roll-no">Board Roll Number</label>
            <div class="input-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="input-icon">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
              </svg>
              <input type="text" id="roll-no" class="form-input" placeholder="e.g. 549302" pattern="[0-9]{5,8}" title="Enter a valid 5-8 digit Roll Number" required>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="passcode">Student Passcode</label>
            <div class="input-wrapper">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" class="input-icon">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <input type="password" id="passcode" class="form-input" placeholder="••••••••" required>
            </div>
          </div>

          <button type="submit" id="login-button" class="login-btn">
            <span>Unlock Workspace</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" style="width: 18px; height: 18px;">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </form>

        <div class="guest-info">
          Just exploring? 
          <span id="guest-login-link" class="guest-link">Enter as Guest</span>
        </div>
      </div>
    </div>
  `;

  // Grab form elements and set up submission
  const form = container.querySelector('#login-form');
  const loginBtn = container.querySelector('#login-button');
  const guestLink = container.querySelector('#guest-login-link');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const rollNo = container.querySelector('#roll-no').value;
    const boardSelect = container.querySelector('#board-select');
    const boardText = boardSelect.options[boardSelect.selectedIndex].text;

    // Loading transition simulation
    loginBtn.disabled = true;
    loginBtn.innerHTML = `
      <div class="loader-spinner"></div>
      <span>Authenticating Roll No...</span>
    `;

    setTimeout(() => {
      onLoginSuccess({
        rollNumber: rollNo,
        board: boardText,
        isGuest: false
      });
    }, 1200);
  });

  guestLink.addEventListener('click', () => {
    // Immediate login as guest
    onLoginSuccess({
      rollNumber: 'Guest Student',
      board: 'Federal Board (FBISE)',
      isGuest: true
    });
  });
}
