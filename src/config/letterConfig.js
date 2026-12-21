/**
 * ============================================================
 *  FROM ME TO YOU — edit everything from this one file.
 *  Change the name, passkey, texts, photos and letter here,
 *  then commit on GitHub. No other file needs to change.
 * ============================================================
 */
export const letterConfig = {
  /** Their name. Leave '' for a generic template. */
  name: '',

  /** 4-digit passkey for the lock screen. */
  passkey: '1234',
  passkeyHint: 'Hint: 1 2 3 4 — change it in the config',

  giftText: 'For you, my baby.',
  giftHint: 'Tap the gift',

  introTitle: 'From me to you.',
  introSubtitle: 'This is how much I love you.',
  quote: 'In your smile, I found my peace.\nIn your love, I found my home.',
  introButton: 'Continue',

  passkeyTitle: 'Enter Passkey',
  unlockedText: 'Unlocked',

  images: {
    gift: '/images/gift.webp',
    roses: '/images/roses.webp',
    couple: '/images/couple.webp',
    wreath: '/images/wreath.webp',
  },

  /** Polaroid photos — replace files in public/images/ or add entries. */
  photos: [
    { src: '/images/photo-1.webp', caption: 'us' },
    { src: '/images/photo-2.webp', caption: 'my favourite' },
    { src: '/images/photo-3.webp', caption: 'that day' },
    { src: '/images/photo-4.webp', caption: 'always' },
    { src: '/images/photo-5.webp', caption: 'you & me' },
    { src: '/images/photo-6.webp', caption: 'roses for you' },
    { src: '/images/photo-7.webp', caption: 'little moments' },
    { src: '/images/photo-8.webp', caption: 'a gift' },
    { src: '/images/photo-9.webp', caption: 'forever' },
  ],

  letterTitle: 'To My Dearest,',
  letter: [
    'I made this little page because some feelings are too big for an ordinary message. Every day with you feels softer, warmer, and a little more magical than the day before.',
    'Thank you for your laughter, your kindness, and the calm you bring into my life. Even the smallest moments with you — a smile, a short talk, a quiet minute together — become memories I want to keep forever.',
    'You are my favourite hello, my hardest goodbye, and the home my heart always returns to. Whatever life brings, I want to face it holding your hand.',
    'Please never forget how loved you are. On your best days and your hardest days, in every season and every lifetime, my heart will keep choosing you.',
    'This letter is only a small piece of what I feel. The rest, I will spend forever showing you.',
  ],
  letterSignOff: 'Your Love',
  finalText: 'I will always love you',
  finalSub: 'From, your forever',
  replayButton: 'Experience Again',

  audio: {
    music: '/music/romantic.mp3',
    sparkle: '/sounds/sparkle.mp3',
    envelope: '/sounds/envelope.mp3',
    volume: 0.45,
  },
};

export default letterConfig;
