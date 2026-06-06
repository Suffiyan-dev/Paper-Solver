export function renderBoardSheet(container, solutionData) {
  const { title, meta, content } = solutionData;

  // We set up the lined paper layout
  container.innerHTML = `
    <div class="board-paper">
      
      <!-- Top Action Controls for Students -->
      <div class="paper-controls">
        <button id="copy-sheet-btn" class="paper-btn" title="Copy Text to Clipboard">
          <!-- Copy Clipboard Icon -->
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0A2.25 2.25 0 0113.5 5.25h-3a2.25 2.25 0 01-2.166-1.362m7.332 0c.055.194.084.4.084.612v16.378c0 1.242-1.008 2.25-2.25 2.25H5.25A2.25 2.25 0 013 20.878V4.5A2.25 2.25 0 015.25 2.25h1.378m3.3 0c-.056.194-.084.4-.084.612v.008c0 .324-.263.58-.584.58H4.82c-.321 0-.58-.256-.58-.578v-.01c0-.322.259-.578.58-.578h1.497c.322 0 .58.256.58.578v.01c0 .322-.258.578-.58.578H5.25M15 7.5h.008v.008H15V7.5zm0 3h.008v.008H15v-.008zm0 3h.008v.008H15v-.008zm0 3h.008v.008H15v-.008z" />
          </svg>
        </button>
        <button id="print-sheet-btn" class="paper-btn" title="Print Lined Answer Key">
          <!-- Printer Icon -->
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0a2.25 2.25 0 01-2.25 2.25H8.59a2.25 2.25 0 01-2.25-2.25M17.66 18.144c.471-.072.935-.162 1.391-.27m-1.391.27a42.923 42.923 0 00-11.32 0M6.34 18.144a41.87 41.87 0 01-1.391-.27m0 0A2.25 2.25 0 013 15.657V12a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 12v3.657a2.25 2.25 0 01-1.949 2.217m-1.391-.27a43.917 43.917 0 01-11.32 0M18 10V7a4 4 0 00-4-4h-4a4 4 0 00-4 4v3h12z" />
          </svg>
        </button>
      </div>

      <!-- Paper Lined Content -->
      <div id="printable-area" class="paper-content">
        <!-- Official BISE Exam Style Header -->
        <div class="board-sheet-header">
          <h4 class="bise-title">Board of Intermediate & Secondary Education</h4>
          <p class="bise-sub">Annual Examination — Model Solved Answer Sheet</p>
        </div>

        <!-- Student Meta Fields Grid -->
        <div class="sheet-meta-grid">
          <div class="meta-field">SUBJECT: <span>${meta.subject}</span></div>
          <div class="meta-field">CLASS/LEVEL: <span>${meta.level}</span></div>
          <div class="meta-field">MARKS: <span>${meta.marks} / ${meta.marks}</span></div>
        </div>

        <!-- Question Label -->
        <div class="sheet-question-title">
          Q. ${title}
        </div>

        <!-- Generated Markdown / Solution body -->
        <div id="solution-body">
          ${content}
        </div>

        <!-- Teacher's grading markings (Red ink style) -->
        <div class="teacher-remarks">
          <span class="marks-circle">⚡ Excellent!</span>
          <br/>
          <span>Marks: ${meta.marks}/${meta.marks}</span>
        </div>
      </div>

    </div>

    <!-- Toast Notification for Copying -->
    <div id="clipboard-toast" class="toast-msg">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" style="width: 16px; height: 16px;">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
      </svg>
      <span>Copied board solution to clipboard!</span>
    </div>
  `;

  // Attach button triggers
  const copyBtn = container.querySelector('#copy-sheet-btn');
  const printBtn = container.querySelector('#print-sheet-btn');
  const toast = container.querySelector('#clipboard-toast');
  const sheetContent = container.querySelector('#printable-area');

  // Copy plain text handler
  copyBtn.addEventListener('click', () => {
    // We fetch innerText of the solution body for cleanest formatting
    const textToCopy = sheetContent.innerText;
    
    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        // Show Toast
        toast.classList.add('show');
        setTimeout(() => {
          toast.classList.remove('show');
        }, 2500);
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
      });
  });

  // Print handler
  printBtn.addEventListener('click', () => {
    window.print();
  });
}
