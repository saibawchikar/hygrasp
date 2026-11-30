export const LESSON = {
  className: "11-A",
  subject: "Physics",
  title: "Ohm's Law",
  students: 40,
  role: "Class Recorder",
} as const;

export const CAPTURE_LINES = [
  "Today we are learning Ohm's Law.",
  "It explains the relationship between voltage, current and resistance.",
  "The relationship is represented by V = IR.",
  "If voltage remains constant and resistance increases, the current decreases.",
] as const;

// Demo-safe pacing: the capture keeps moving whether or not anyone speaks.
const START_DELAY_MS = 1200;
const CHARS_PER_SECOND = 22;
const PAUSE_BETWEEN_LINES_MS = 2200;

/** How much of each capture line is visible after `elapsedMs` of recording. */
export function revealedLines(elapsedMs: number): string[] {
  let t = elapsedMs - START_DELAY_MS;
  const out: string[] = [];
  for (const line of CAPTURE_LINES) {
    if (t <= 0) break;
    const typingMs = (line.length / CHARS_PER_SECOND) * 1000;
    const chars = Math.min(line.length, Math.floor((t / 1000) * CHARS_PER_SECOND));
    out.push(line.slice(0, chars));
    t -= typingMs + PAUSE_BETWEEN_LINES_MS;
  }
  return out;
}

export function formatElapsed(ms: number): string {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export const STUDY_PACK = {
  examFocus:
    "Ohm's Law describes the relationship between potential difference, current, and resistance.",
  emphasized: "V = IR",
  quickNotes: [
    "Voltage is potential difference.",
    "Current is the flow of electric charge.",
    "Resistance opposes current.",
    "At constant resistance, current increases with voltage.",
  ],
  formula: {
    expression: "V = IR",
    parts: [
      { symbol: "V", name: "Voltage", unit: "volts (V)" },
      { symbol: "I", name: "Current", unit: "amperes (A)" },
      { symbol: "R", name: "Resistance", unit: "ohms (Ω)" },
    ],
  },
  example: {
    given: ["V = 12 V", "R = 4 Ω"],
    working: "I = V ÷ R = 12 ÷ 4",
    answer: "I = 3 A",
  },
  practice: [
    {
      q: "A 9 V battery is connected across a 3 Ω resistor. What current flows through the resistor?",
      a: "I = V ÷ R = 9 ÷ 3 = 3 A",
    },
    {
      q: "A current of 0.5 A flows through a 20 Ω resistor. Find the potential difference across it.",
      a: "V = IR = 0.5 × 20 = 10 V",
    },
    {
      q: "A bulb draws 2 A from a 230 V supply. Calculate its resistance.",
      a: "R = V ÷ I = 230 ÷ 2 = 115 Ω",
    },
    {
      q: "The voltage across a fixed resistor is doubled. What happens to the current? Explain.",
      a: "The current doubles, because at constant resistance current is directly proportional to voltage (I = V ÷ R).",
    },
  ],
  mcqs: [
    {
      q: "Which equation correctly states Ohm's Law?",
      options: ["V = I ÷ R", "V = IR", "I = VR", "R = VI"],
      correct: 1,
      why: "Potential difference equals current multiplied by resistance.",
    },
    {
      q: "The SI unit of resistance is the:",
      options: ["Ampere", "Volt", "Ohm", "Coulomb"],
      correct: 2,
      why: "Resistance is measured in ohms (Ω).",
    },
    {
      q: "If voltage stays constant and resistance increases, the current:",
      options: ["Increases", "Stays the same", "Decreases", "Becomes zero"],
      correct: 2,
      why: "I = V ÷ R, so a larger R gives a smaller I.",
    },
    {
      q: "A 6 Ω resistor carries 2 A. The potential difference across it is:",
      options: ["3 V", "8 V", "12 V", "4 V"],
      correct: 2,
      why: "V = IR = 2 × 6 = 12 V.",
    },
  ],
  flashcards: [
    { front: "State Ohm's Law", back: "At constant temperature, the current through a conductor is directly proportional to the potential difference across it." },
    { front: "What is voltage?", back: "The potential difference between two points — the push that drives charge around a circuit." },
    { front: "What is current?", back: "The rate of flow of electric charge, measured in amperes (A)." },
    { front: "What does resistance do?", back: "It opposes the flow of current. Measured in ohms (Ω)." },
    { front: "Rearrange V = IR for R", back: "R = V ÷ I" },
  ],
} as const;
