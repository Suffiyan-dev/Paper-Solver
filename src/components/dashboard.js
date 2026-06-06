import { getSolution } from './mock-data.js';
import { renderBoardSheet } from './board-sheet.js';

export function renderDashboard(container, userSession, onLogout) {
  // Main Dashboard Shell
  container.innerHTML = `
    <!-- Header -->
    <header class="app-header">
      <div class="header-brand">
        <div class="header-logo">
          <!-- Graduation Cap SVG -->
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="white">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.57 50.57 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.904 59.904 0 0 1 10.399 5.84a50.562 50.562 0 0 0-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A57.778 57.778 0 0 1 12 12c1.927 0 3.799-.186 5.25-.536V15M12 14v3" />
          </svg>
        </div>
        <h2 class="header-title">Paper<span>Solve</span></h2>
      </div>

      <div class="header-meta">
        <div class="student-badge">
          <span class="badge-dot"></span>
          <span>Roll No: <strong>${userSession.rollNumber}</strong> (${userSession.board})</span>
        </div>
        <button id="logout-button" class="logout-btn">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 16px; height: 16px;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
          </svg>
          <span>Exit</span>
        </button>
      </div>
    </header>

    <!-- Dashboard Main -->
    <div class="dashboard-container">
      
      <!-- Left Config Form -->
      <aside class="config-panel">
        <div class="panel-title-section">
          <h3 class="panel-title">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 21l8.904-4.43m-8.904-.666L2.25 12h17.95L12 3.493l-2.187 12.411zm0 0h4.996" />
            </svg>
            <span>Question Config</span>
          </h3>
          <p class="panel-subtitle">Configure subject details and past paper marks</p>
        </div>

        <form id="solve-form" class="dropdown-grid">
          <!-- Subject Dropdown -->
          <div class="selector-box">
            <label class="selector-label" for="subject-select">Select Subject</label>
            <select id="subject-select" class="styled-select" required>
              <option value="mathematics">Mathematics</option>
              <option value="physics">Physics</option>
            </select>
          </div>

          <!-- Level Dropdown -->
          <div class="selector-box">
            <label class="selector-label" for="level-select">Select Level</label>
            <select id="level-select" class="styled-select" required>
              <option value="matric">Matric (Class 9/10)</option>
              <option value="fsc_1">FSc Part 1 (Class 11)</option>
              <option value="fsc_2">FSc Part 2 (Class 12)</option>
            </select>
          </div>

          <!-- Marks Selector (Styled buttons inside a labels section) -->
          <div class="selector-box">
            <label class="selector-label">Select Marks</label>
            <div class="marks-container">
              <button type="button" class="marks-btn selected" data-marks="2">2</button>
              <button type="button" class="marks-btn" data-marks="3">3</button>
              <button type="button" class="marks-btn" data-marks="5">5</button>
              <button type="button" class="marks-btn" data-marks="10">10</button>
            </div>
            <input type="hidden" id="marks-value" value="2">
          </div>

          <!-- Textarea Question -->
          <div class="question-container">
            <label class="selector-label" for="question-input">Paste Board Question</label>
            <div class="textarea-wrapper">
              <textarea id="question-input" class="question-textarea" placeholder="Paste your physics/math past paper question here (e.g. State Ohm's law and derive its formula...)" required></textarea>
            </div>
          </div>

          <!-- Big Solve Button -->
          <button type="submit" id="solve-button" class="solve-btn">
            <!-- Sparks Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 20px; height: 20px;">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 21l8.904-4.43m-8.904-.666L2.25 12h17.95L12 3.493l-2.187 12.411zm0 0h4.996" />
            </svg>
            <span>Solve Question</span>
          </button>
        </form>
      </aside>

      <!-- Right Panel Solution Viewport -->
      <main id="solution-viewport" class="solution-panel">
        <div class="empty-state">
          <div class="empty-icon">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <h3 class="empty-title">Waiting for Question</h3>
          <p class="empty-desc">Configure the details on the left, paste a Matric or FSc question, and click <strong>Solve Question</strong> to generate a perfect board-style answer key.</p>
        </div>
      </main>

    </div>
  `;

  // Grab active DOM nodes
  const form = container.querySelector('#solve-form');
  const solveBtn = container.querySelector('#solve-button');
  const logoutBtn = container.querySelector('#logout-button');
  const marksButtons = container.querySelectorAll('.marks-btn');
  const marksInput = container.querySelector('#marks-value');
  const viewport = container.querySelector('#solution-viewport');
  const questionInput = container.querySelector('#question-input');

  // Handle Marks selection buttons
  marksButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      marksButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      marksInput.value = btn.dataset.marks;
    });
  });

  // Handle Logout
  logoutBtn.addEventListener('click', () => {
    onLogout();
  });

  // Setup Form Solve Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const subject = container.querySelector('#subject-select').value;
    const levelSelect = container.querySelector('#level-select');
    const levelText = levelSelect.options[levelSelect.selectedIndex].text;
    const marks = marksInput.value;
    const questionText = questionInput.value.trim();

    if (!questionText) return;

    // Show simulated solving state with loader
    solveBtn.disabled = true;
    solveBtn.innerHTML = `
      <div class="loader-spinner"></div>
      <span>AI Solver Structuring...</span>
    `;

    viewport.innerHTML = `
      <div class="empty-state">
        <div class="spinner" style="width: 60px; height: 60px;"></div>
        <h3 class="empty-title" style="margin-top: 1rem;">Formatting Lined Paper...</h3>
        <p class="empty-desc">Applying board exam formatting rules, structuring statements, and generating step-by-step mathematical proofs...</p>
      </div>
    `;

    // Simulated network/model delay for the judge presentation
    setTimeout(() => {
      // Restore Solve Button
      solveBtn.disabled = false;
      solveBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 20px; height: 20px;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 21l8.904-4.43m-8.904-.666L2.25 12h17.95L12 3.493l-2.187 12.411zm0 0h4.996" />
        </svg>
        <span>Solve Question</span>
      `;

      // Get generated mock structure
      const solutionData = getSolution(questionText, subject, levelText, marks);

      // Render the high fidelity paper sheet
      renderBoardSheet(viewport, solutionData);
    }, 1800);
  });
}
