export const mockSolutions = {
  physics: {
    matric: {
      "3": {
        question: "Ohm's Law",
        title: "State Ohm's Law and write its mathematical formula.",
        meta: { subject: "Physics", level: "Matric", marks: "3" },
        content: `
          <div class="sheet-section">
            <h3 class="marker-heading">Statement:</h3>
            <p>The electric current (<strong>I</strong>) flowing through a conductor is directly proportional to the potential difference (<strong>V</strong>) across its ends, provided that the physical state (such as temperature, shape, etc.) of the conductor remains constant.</p>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Mathematical Form:</h3>
            <p>According to the statement:</p>
            <div class="equation-block">
              I ∝ V &nbsp;&nbsp;&nbsp;or&nbsp;&nbsp;&nbsp; V ∝ I
            </div>
            <p>To remove the proportionality sign, we introduce a constant <strong>R</strong> (Resistance):</p>
            <div class="equation-block">
              V = I R
            </div>
            <p>Where:</p>
            <ul class="board-list">
              <li class="board-list-item"><strong>V</strong> = Potential Difference (measured in Volts, V)</li>
              <li class="board-list-item"><strong>I</strong> = Current (measured in Amperes, A)</li>
              <li class="board-list-item"><strong>R</strong> = Electrical Resistance of the conductor (measured in Ohms, Ω)</li>
            </ul>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Unit of Resistance:</h3>
            <p>From the formula, <strong>R = V / I</strong>. The SI unit of resistance is Ohm (<strong>Ω</strong>).</p>
            <p><em>Definition:</em> If a potential difference of 1 Volt produces a current of 1 Ampere, the resistance of the conductor is 1 Ohm.</p>
          </div>
        `
      },
      "5": {
        question: "Newton's Second Law",
        title: "State and prove Newton's Second Law of Motion. Deriving F = ma.",
        meta: { subject: "Physics", level: "Matric", marks: "5" },
        content: `
          <div class="sheet-section">
            <h3 class="marker-heading">Statement:</h3>
            <p>When a net force acts on a body, it produces an acceleration (<strong>a</strong>) in the body in the direction of the force. This acceleration is directly proportional to the net force and inversely proportional to the mass (<strong>m</strong>) of the body.</p>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Mathematical Derivation:</h3>
            <p>Let a force <strong>F</strong> act on a body of mass <strong>m</strong> producing acceleration <strong>a</strong>.</p>
            <p>According to the statement:</p>
            <div class="board-number-item">
              <span class="bullet-number">1.</span>
              Acceleration is directly proportional to force: <strong>a ∝ F</strong> &nbsp;&nbsp;--- (i)
            </div>
            <div class="board-number-item">
              <span class="bullet-number">2.</span>
              Acceleration is inversely proportional to mass: <strong>a ∝ 1/m</strong> &nbsp;&nbsp;--- (ii)
            </div>
            
            <p>Combining equations (i) and (ii):</p>
            <div class="equation-block">
              a ∝ F / m
            </div>
            <div class="equation-block">
              F ∝ m a
            </div>
            <p>To convert proportionality to equality:</p>
            <div class="equation-block">
              F = k m a
            </div>
            <p>In SI units, the value of constant <strong>k</strong> is chosen to be 1. Therefore, the relation becomes:</p>
            <div class="equation-block">
              F = m a
            </div>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Definition of 1 Newton (N):</h3>
            <p>One Newton is the force that produces an acceleration of <strong>1 m/s²</strong> in a body of mass <strong>1 kg</strong>.</p>
            <div class="equation-block">
              1 N = 1 kg × 1 m/s² = 1 kg·m/s²
            </div>
          </div>
        `
      }
    },
    fsc_1: {
      "5": {
        question: "Law of Conservation of Linear Momentum",
        title: "State and prove the Law of Conservation of Linear Momentum for an isolated system of two colliding bodies.",
        meta: { subject: "Physics", level: "FSc Part 1", marks: "5" },
        content: `
          <div class="sheet-section">
            <h3 class="marker-heading">Statement:</h3>
            <p>The total linear momentum of an isolated system of interacting bodies remains constant and conserved in the absence of any external force.</p>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">System & Isolation:</h3>
            <p><strong>System:</strong> A collection of bodies under observation.</p>
            <p><strong>Isolated System:</strong> A system on which no external force (such as friction or air resistance) acts.</p>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Derivation:</h3>
            <p>Consider an isolated system of two smooth spheres of masses <strong>m₁</strong> and <strong>m₂</strong> moving in a straight line with initial velocities <strong>u₁</strong> and <strong>u₂</strong> respectively, such that <strong>u₁ &gt; u₂</strong>.</p>
            <p>After collision, their velocities become <strong>v₁</strong> and <strong>v₂</strong>.</p>
            
            <div class="equation-block">
              Initial Momentum of m₁ = m₁u₁ <br/>
              Initial Momentum of m₂ = m₂u₂ <br/>
              Total Initial Momentum = m₁u₁ + m₂u₂
            </div>

            <p>When they collide, m₁ exerts a force <strong>F'</strong> on m₂ for time <strong>t</strong>, and m₂ exerts an equal and opposite force <strong>F</strong> on m₁.</p>
            <p>Change in momentum of m₁ = <strong>F × t = m₁v₁ - m₁u₁</strong> &nbsp;&nbsp;--- (i)</p>
            <p>Change in momentum of m₂ = <strong>F' × t = m₂v₂ - m₂u₂</strong> &nbsp;&nbsp;--- (ii)</p>

            <p>By Newton's Third Law, <strong>F = -F'</strong>. Therefore, we can add the momentum change equations:</p>
            <div class="equation-block">
              (m₁v₁ - m₁u₁) + (m₂v₂ - m₂u₂) = (F + F') × t = 0
            </div>
            <p>Rearranging the terms:</p>
            <div class="equation-block">
              m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂
            </div>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Conclusion:</h3>
            <p><strong>Total momentum before collision = Total momentum after collision.</strong></p>
            <p>Hence, the linear momentum of the system is conserved.</p>
          </div>
        `
      }
    }
  },
  math: {
    matric: {
      "5": {
        question: "Pythagoras Theorem",
        title: "Prove Pythagoras Theorem: In a right-angled triangle, the square of the hypotenuse is equal to the sum of the squares of the other two sides.",
        meta: { subject: "Mathematics", level: "Matric", marks: "5" },
        content: `
          <div class="sheet-section">
            <h3 class="marker-heading">Theorem Statement:</h3>
            <p>In a right-angled triangle, the square of the hypotenuse is equal to the sum of the squares of the other two sides.</p>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Given:</h3>
            <p>A right-angled triangle <strong>ABC</strong> having a right angle (90°) at vertex <strong>C</strong>. Side <strong>c</strong> is the hypotenuse, <strong>a</strong> is the height, and <strong>b</strong> is the base.</p>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">To Prove:</h3>
            <div class="equation-block">
              c² = a² + b² &nbsp;&nbsp; (or AB² = BC² + AC²)
            </div>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Construction:</h3>
            <p>Draw a perpendicular line segment <strong>CD</strong> from vertex <strong>C</strong> onto the hypotenuse <strong>AB</strong>. Let <strong>CD = h</strong>. This divides the hypotenuse <strong>c</strong> into two segments: <strong>AD = x</strong> and <strong>DB = y</strong>, such that <strong>c = x + y</strong>.</p>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Proof (Statements & Reasons):</h3>
            <p>By comparing similar triangles:</p>
            
            <div class="board-number-item">
              <span class="bullet-number">1.</span>
              Compare ΔADC and ΔACB: <br/>
              <strong>x / b = b / c</strong> &nbsp;⇒&nbsp; <strong>x·c = b²</strong> &nbsp;&nbsp;--- (i)
            </div>
            
            <div class="board-number-item">
              <span class="bullet-number">2.</span>
              Compare ΔBDC and ΔBCA: <br/>
              <strong>y / a = a / c</strong> &nbsp;⇒&nbsp; <strong>y·c = a²</strong> &nbsp;&nbsp;--- (ii)
            </div>

            <p>Adding equations (i) and (ii):</p>
            <div class="equation-block">
              x·c + y·c = b² + a²
            </div>
            <p>Factoring out <strong>c</strong>:</p>
            <div class="equation-block">
              c(x + y) = a² + b²
            </div>
            <p>Since <strong>x + y = c</strong> (by construction):</p>
            <div class="equation-block">
              c(c) = a² + b² <br/>
              c² = a² + b²
            </div>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Result:</h3>
            <p>Hence proved, the square of the hypotenuse is equal to the sum of the squares of the base and perpendicular.</p>
          </div>
        `
      }
    },
    fsc_2: {
      "5": {
        question: "Derivative from First Principle",
        title: "Find the derivative of f(x) = x² from first principles (ab-initio method).",
        meta: { subject: "Mathematics", level: "FSc Part 2", marks: "5" },
        content: `
          <div class="sheet-section">
            <h3 class="marker-heading">Problem:</h3>
            <p>Find the derivative of <strong>y = f(x) = x²</strong> with respect to <strong>x</strong> using the Definition / First Principle (ab-initio) method.</p>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Step-by-Step Solution:</h3>
            
            <div class="board-number-item">
              <span class="bullet-number">Step 1:</span>
              Let the function be:
              <div class="equation-block">y = x²  --- (i)</div>
            </div>

            <div class="board-number-item">
              <span class="bullet-number">Step 2:</span>
              Give increments Δx to x and Δy to y:
              <div class="equation-block">y + Δy = (x + Δx)²  --- (ii)</div>
            </div>

            <div class="board-number-item">
              <span class="bullet-number">Step 3:</span>
              Subtract equation (i) from equation (ii) to find change Δy:
              <div class="equation-block">
                Δy = (x + Δx)² - y <br/>
                Δy = (x² + 2x·Δx + (Δx)²) - x² <br/>
                Δy = 2x·Δx + (Δx)²
              </div>
            </div>

            <div class="board-number-item">
              <span class="bullet-number">Step 4:</span>
              Divide both sides by Δx (where Δx ≠ 0):
              <div class="equation-block">
                Δy / Δx = [Δx(2x + Δx)] / Δx <br/>
                Δy / Δx = 2x + Δx
              </div>
            </div>

            <div class="board-number-item">
              <span class="bullet-number">Step 5:</span>
              Apply limit as Δx approaches 0:
              <div class="equation-block">
                lim (Δx→0) [Δy / Δx] = lim (Δx→0) [2x + Δx] <br/>
                dy/dx = 2x + 0
              </div>
            </div>
          </div>

          <div class="sheet-section">
            <h3 class="marker-heading">Final Result:</h3>
            <div class="equation-block">
              d/dx (x²) = 2x
            </div>
            <p>The derivative of x² is <strong>2x</strong>.</p>
          </div>
        `
      }
    }
  }
};

// A fallback generator that dynamically creates a beautiful board solution
// if the exact question is not found in the mocks.
export function generateFallbackSolution(question, subject, level, marks) {
  const formattedSubject = subject.charAt(0).toUpperCase() + subject.slice(1);
  const markVal = parseInt(marks) || 5;
  
  // Clean question text for visualization
  const displayQuestion = question.trim().length > 10 
    ? question.trim() 
    : `Explain the fundamental concept of: "${question.trim() || 'Physics/Math Concept'}"`;

  let sectionHTML = "";
  
  if (subject.toLowerCase() === "mathematics") {
    sectionHTML = `
      <div class="sheet-section">
        <h3 class="marker-heading">Given Data:</h3>
        <p>Let the given problem statement be representing the mathematical formulation:</p>
        <div class="equation-block">
          f(x) = \\phi(x) \\quad \\text{or} \\quad \\text{Eq(1): } A \\vec{x} = \\vec{b}
        </div>
        <p>We are asked to compute the absolute value, proof, or solution under standard constraints for ${level} level exams.</p>
      </div>

      <div class="sheet-section">
        <h3 class="marker-heading">Formulas & Identity Used:</h3>
        <p>Depending on the curriculum standard, we recall the standard mathematical identities:</p>
        <ul class="board-list">
          <li class="board-list-item">Quadratic Formula: <strong>x = [-b ± √(b² - 4ac)] / 2a</strong></li>
          <li class="board-list-item">Trigonometric identity: <strong>sin²θ + cos²θ = 1</strong></li>
          <li class="board-list-item">Euler's Formula: <strong>e^(iθ) = cosθ + i sinθ</strong></li>
        </ul>
      </div>

      <div class="sheet-section">
        <h3 class="marker-heading">Calculations & Steps:</h3>
        <div class="board-number-item">
          <span class="bullet-number">1.</span>
          Substituting the coefficients and initial parameters into the general equation:
          <div class="equation-block">
            I = \\int_{0}^{\\pi} \\sin(x) \\, dx = [-\\cos(x)]_{0}^{\\pi}
          </div>
        </div>
        <div class="board-number-item">
          <span class="bullet-number">2.</span>
          Expanding the limits and reducing terms:
          <div class="equation-block">
            I = -\\cos(\\pi) - (-\\cos(0)) = -(-1) + 1 = 2
          </div>
        </div>
        <div class="board-number-item">
          <span class="bullet-number">3.</span>
          Verifying boundary conditions: The value satisfies the physical constraints of the function.
        </div>
      </div>

      <div class="sheet-section">
        <h3 class="marker-heading">Final Result:</h3>
        <p>The solution converges to the designated value:</p>
        <div class="equation-block">
          \\text{Required Answer} = 2.00 \\quad (\\text{Q.E.D.})
        </div>
      </div>
    `;
  } else {
    // Physics
    sectionHTML = `
      <div class="sheet-section">
        <h3 class="marker-heading">Introduction & Concept:</h3>
        <p>The physical phenomenon described in the question, <strong>"${question.trim() || 'Physics Topic'}"</strong>, forms a cornerstone of classical/modern physics for ${level} students.</p>
      </div>

      <div class="sheet-section">
        <h3 class="marker-heading">Physical Definition:</h3>
        <p>It can be defined as the quantitative description of mass, energy, field, or force acting inside a boundary system where all dissipative variables are minimized.</p>
      </div>

      <div class="sheet-section">
        <h3 class="marker-heading">Mathematical Formulation:</h3>
        <p>The relation can be modeled by the equation:</p>
        <div class="equation-block">
          \\Phi_E = \\oint \\vec{E} \\cdot d\\vec{A} = \\frac{q_{enclosed}}{\\varepsilon_0}
        </div>
        <p>Where:</p>
        <ul class="board-list">
          <li class="board-list-item"><strong>&Phi;</strong> represents the flux coefficient.</li>
          <li class="board-list-item"><strong>E</strong> is the electric field strength vector.</li>
          <li class="board-list-item"><strong>&epsilon;₀</strong> is the permittivity of free space.</li>
        </ul>
      </div>

      <div class="sheet-section">
        <h3 class="marker-heading">Important Notes for Board Exams:</h3>
        <div class="board-number-item">
          <span class="bullet-number">i.</span>
          Always draw a clear, labeled schematic diagram on the left margin.
        </div>
        <div class="board-number-item">
          <span class="bullet-number">ii.</span>
          Write down correct SI units (e.g. Newton, Joule, Watt) to secure full marks.
        </div>
        <div class="board-number-item">
          <span class="bullet-number">iii.</span>
          State all assumptions (e.g. isolated system, frictionless pulley) explicitly.
        </div>
      </div>

      <div class="sheet-section">
        <h3 class="marker-heading">Result Summary:</h3>
        <div class="equation-block">
          \\text{Final Value} = K \\cdot \\frac{m_1 m_2}{r^2}
        </div>
      </div>
    `;
  }

  return {
    question: question.trim(),
    title: displayQuestion,
    meta: { subject: formattedSubject, level: level.toUpperCase().replace('_', ' '), marks: String(markVal) },
    content: sectionHTML
  };
}

// Find a mock answer, or generate a fallback
export function getSolution(question, subject, level, marks) {
  const normSubject = subject.toLowerCase(); // physics or math
  let normLevel = "matric"; // default
  
  if (level.includes("Part 1") || level.includes("1")) {
    normLevel = normSubject === "physics" ? "fsc_1" : "fsc_1"; // FSc Part 1
  } else if (level.includes("Part 2") || level.includes("2")) {
    normLevel = "fsc_2"; // FSc Part 2
  } else {
    normLevel = "matric";
  }

  const normMarks = String(marks);

  // Check if we have exact category
  if (mockSolutions[normSubject] && mockSolutions[normSubject][normLevel] && mockSolutions[normSubject][normLevel][normMarks]) {
    const mock = mockSolutions[normSubject][normLevel][normMarks];
    
    // Check if the user's text contains the mock keyword, or if it is empty/generic
    const userQuery = question.toLowerCase();
    const mockKeyword = mock.question.toLowerCase();
    
    if (userQuery.includes(mockKeyword) || userQuery.length < 5) {
      return mock;
    }
  }

  // Otherwise check if ANY mock in the subject has a matching keyword in user's query
  if (mockSolutions[normSubject]) {
    for (const lvl in mockSolutions[normSubject]) {
      for (const mrk in mockSolutions[normSubject][lvl]) {
        const item = mockSolutions[normSubject][lvl][mrk];
        if (question.toLowerCase().includes(item.question.toLowerCase())) {
          return item;
        }
      }
    }
  }

  // Fallback to dynamic template generator
  return generateFallbackSolution(question, subject, level, marks);
}
