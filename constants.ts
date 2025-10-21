
import type { TrainingPhase } from './types';

export const trainingPhases: TrainingPhase[] = [
  {
    title: 'Warm-up – Rhythmus & Gefühl',
    description: [
      '5 Min locker werfen (keine Zahlen, nur Gefühl)',
      '5 Min Bull-Zielübung (Mitte trifft = Fokus)',
      '10 Min Triples: T20 → T19 → T18 → T17 → T16',
    ],
    goal: 'Bewegung flüssig, Arm entspannt, kein Reißen.',
    duration: 20 * 60, // 20 minutes
  },
  {
    title: 'Scoring-Power',
    description: [
      '100+ Challenge – 30 Aufnahmen, zähl wie oft 100+',
      'T20-Korridor – 5 Darts T20, T19, T18 (3 Durchgänge)',
      'First-9 Drill – 10 x 501 Legs, nur erste 9 Darts zählen',
    ],
    goal: 'Mehr 100er, konstanter Start in jedem Leg.',
    duration: 45 * 60, // 45 minutes
    statsToTrack: [
        { key: 'hundredPlus', label: 'Anzahl 100+ Würfe', type: 'number' },
    ]
  },
  {
    title: 'Finishing Mastery',
    description: [
      'Double Ring Ladder – D1 bis D20 der Reihe nach treffen',
      'Finishing Paths – 41–130 Resttrainings (z. B. 41 = 9 D16, 72 = T16 D12)',
      '3 Darts to Win – 60, 40, 52, 68, 82, 95 → 3 Darts zum Ausmachen',
    ],
    goal: 'Ruhige Doppel, 40 % Trefferquote.',
    duration: 45 * 60, // 45 minutes
    statsToTrack: [
        { key: 'doublesHit', label: 'Getroffene Doppel', type: 'number' },
        { key: 'doublesAttempted', label: 'Versuchte Doppel', type: 'number' },
    ]
  },
  {
    title: 'Game Mode ON',
    description: [
      'Spiele 501 Best of 7 oder Best of 9 gegen dich selbst oder Scorer-App.',
      'Schreib mit: Gesamt-Average, First 9, Doppelquote, Gefühl.',
      'Kein Handy, keine Pause – echtes Match-Feeling.',
    ],
    goal: 'Konstanz unter Druck halten.',
    duration: 60 * 60, // 60 minutes
    statsToTrack: [
        { key: 'matchAvg', label: 'Gesamt-Average', type: 'number' },
        { key: 'firstNineAvg', label: 'First 9 Average', type: 'number' },
        { key: 'matchCheckoutPercentage', label: 'Doppelquote (%) im Match', type: 'number' },
    ]
  },
  {
    title: 'Cooldown & Focus',
    description: [
        '5 Min locker Bull oder Lieblings-Doppel', 
        '5 Min Stretching & Atmung'
    ],
    goal: 'Locker beenden, positiv rausgehen.',
    duration: 15 * 60, // 15 minutes
  },
];
