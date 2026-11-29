export const MUSCLES = [
  'Klatka', 'Plecy', 'Barki', 'Biceps', 'Triceps', 'Przedramiona',
  'Brzuch', 'Czworogłowe', 'Dwugłowe uda', 'Pośladki', 'Łydki',
];

// Trzy główne boje do rankingu siły (nazwy jak w schema.sql)
export const MAIN_LIFTS = ['Wyciskanie sztangi leżąc', 'Przysiad ze sztangą', 'Martwy ciąg'];
export const LIFT_SHORT = {
  'Wyciskanie sztangi leżąc': 'Wyciskanie',
  'Przysiad ze sztangą': 'Przysiad',
  'Martwy ciąg': 'Martwy',
};

// RPE 1-10 (co 0,5). Puste = brak RPE.
export const RPE_OPTIONS = ['6', '6,5', '7', '7,5', '8', '8,5', '9', '9,5', '10'];

// Powtórzenia "do upadku": zrobione + zapas (RIR = 10 - RPE).
// Seria bez RPE liczy się jak RPE 10, więc stare wyniki się nie zmieniają.
// Żeby liczyć dokładnie "powtórzenia + RPE", zamień ostatnią linię na: return reps + rpe;
export const effectiveReps = (r, rpe) => {
  const reps = Number(r) || 0;
  const v = Number(rpe);
  if (!reps || !v || v < 1 || v > 10) return reps;
  return reps + (10 - v);
};

// Szacowany ciężar na jedno powtórzenie (wzór Epleya, z uwzględnieniem RPE)
export const e1rm = (w, r, rpe) => {
  const weight = Number(w) || 0;
  const reps = effectiveReps(r, rpe);
  if (!weight || !reps) return 0;
  return reps === 1 ? weight : weight * (1 + reps / 30);
};

// "100 kg × 5" albo "100 kg × 5 @8"
export const rpeLabel = (rpe) =>
  rpe === null || rpe === undefined || rpe === '' ? '' : ` @${String(rpe).replace('.', ',')}`;

export const parseNum = (v) => Number(String(v ?? '').replace(',', '.')) || 0;

export const fmt = (n, digits = 1) => {
  const m = 10 ** digits;
  return String(Math.round(Number(n) * m) / m).replace('.', ',');
};

export const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString('pl-PL', { day: 'numeric', month: 'short' });

export const fmtDateLong = (iso) =>
  new Date(iso).toLocaleDateString('pl-PL', { weekday: 'short', day: 'numeric', month: 'short' });
