/**
 * Game 2 — Guess the Memory (5-question photo-based MCQ).
 *
 * HOW TO ADD YOUR PHOTOS:
 * Place your 5 photos in `public/images/` with these filenames:
 *   1. game2-rooftop.jpg
 *   2. game2-market.jpg
 *   3. game2-station.jpg
 *   4. game2-humayuns-tomb.jpg
 *   5. game2-hackathon.jpg
 * (Or update the `photo` paths below.)
 */
export const GAME2_MEMORIES = [
  {
    id: 1,
    photo: '/images/game2-rooftop.jpg',
    photoPlaceholderTitle: 'Rooftop Photo',
    photoPlaceholderHint: 'Place public/images/game2-rooftop.jpg here',
    photoCaption: 'Memory 01 ♡',
    question: 'What made this day memorable for us?',
    options: [
      { key: 'A', label: 'We spent some quiet time together away from everyone.' },
      { key: 'B', label: 'We went on an unexpected little adventure together.' },
      { key: 'C', label: 'It marked a new and special first in our journey together.' },
      { key: 'D', label: 'We had one of our longest conversations that day.' },
    ],
    correctKey: 'C',
    explanation:
      "Little did this rooftop photo reveal about what happened that day! It marked a very special first moment in our journey together. A memory we'll always remember. ♡",
  },
  {
    id: 2,
    photo: '/images/game2-market.jpg',
    photoPlaceholderTitle: 'First Market Visit Photo',
    photoPlaceholderHint: 'Place public/images/game2-market.jpg here',
    photoCaption: 'Memory 02 ♡',
    question: 'Where did we go together for the first time?',
    options: [
      { key: 'A', label: 'A busy shopping area known for its budget-friendly finds.' },
      { key: 'B', label: 'A popular street market for a little shopping spree.' },
      { key: 'C', label: 'A local market we had been wanting to explore together.' },
      { key: 'D', label: 'A new place where we spent time exploring shops and streets.' },
    ],
    correctKey: 'A',
    correctDisplayOverride: 'A. Sarojini Nagar',
    explanation:
      'Our very first visit to Sarojini Nagar together! A little exploring, a little shopping, and another lovely memory added to our story. ♡',
  },
  {
    id: 3,
    photo: '/images/game2-station.jpg',
    photoPlaceholderTitle: 'Railway Station Photo',
    photoPlaceholderHint: 'Place public/images/game2-station.jpg here',
    photoCaption: 'Memory 03 ♡',
    question: 'What was special about this day?',
    options: [
      { key: 'A', label: 'We met briefly before I left for a trip.' },
      { key: 'B', label: 'He came to spend some time with me before my journey.' },
      { key: 'C', label: 'We planned a little outing before I went away.' },
      { key: 'D', label: 'We had a special goodbye moment before a long day.' },
    ],
    correctKey: 'B',
    explanation:
      'It was the first time he came to see me off. A small gesture, but a memory that means a lot. ♡',
  },
  {
    id: 4,
    photo: '/images/game2-humayuns-tomb.jpg?v=2',
    photoPlaceholderTitle: "Humayun's Tomb Photo",
    photoPlaceholderHint: 'Place public/images/game2-humayuns-tomb.jpg here',
    photoCaption: 'Memory 04 ♡',
    question: 'Where did we go for our first Delhi outing together?',
    options: [
      { key: 'A', label: 'Sarojini Nagar' },
      { key: 'B', label: 'Ellebee Café' },
      { key: 'C', label: 'India Gate' },
      { key: 'D', label: "Humayun's Tomb" },
    ],
    correctKey: 'D',
    explanation:
      'Our first little outing in Delhi! A new place, a new experience, and another memory to keep forever. ♡',
  },
  {
    id: 5,
    photo: '/images/game2-hackathon.jpg',
    photoPlaceholderTitle: 'Hackathon Visit Photo',
    photoPlaceholderHint: 'Place public/images/game2-hackathon.jpg here',
    photoCaption: 'Memory 05 ♡',
    question: 'Which hackathon did we visit together?',
    options: [
      { key: 'A', label: 'Paytm Hackathon' },
      { key: 'B', label: 'Microsoft Hackathon' },
      { key: 'C', label: 'IIT Delhi Hackathon' },
      { key: 'D', label: 'IIT Hackathon' },
    ],
    correctKey: 'C',
    correctDisplayOverride: 'C. IIT Delhi Hackathon (IITD)',
    explanation:
      'Our IIT Delhi Hackathon visit! Another experience, another little adventure, and one more memory added to our journey. ♡',
  },
];
