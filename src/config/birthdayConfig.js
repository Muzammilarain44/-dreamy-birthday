/**
 * ============================================================
 *  DREAMY PASTEL — CENTRAL CUSTOMIZATION FILE
 * ============================================================
 *  This is the ONLY file you normally need to edit.
 *  Change the name, every message, the gallery, the music and
 *  the theme colours here — the whole website updates itself.
 *
 *  - Leave `name` empty ("") for a universal birthday site.
 *  - Gallery images live in  public/images/
 *  - Background music lives in public/music/
 *  - Sound effects live in     public/sounds/
 * ============================================================
 */

export const birthdayConfig = {
  /** Optional. Example: "Ayesha". Leave empty for no name. */
  name: '',

  /** Main birthday heading (Scene 04). */
  title: 'Happy Birthday!',

  /** Theme identifier (applied as data-theme on the app). */
  theme: 'cute-pastel',

  /** Theme colours — edit any hex value to re-skin the site. */
  colors: {
    babyPink: '#FFD6E5',
    lavender: '#DCCBFF',
    softCream: '#FFF8F5',
    peach: '#FFCBA4',
    rosePink: '#F5AFC5',
    lightPurple: '#E9DDFB',
    softPlum: '#684B70',
    white: '#FFFFFF',
  },

  /** Every visible message in the experience. */
  messages: {
    openingEyebrow: 'A secret invitation',
    opening: 'A Little Surprise Is Waiting For You...',
    invitationTitle: "You're Invited",
    invitationBody:
      'To a tiny celebration made of flowers, wishes and a little bit of magic — created especially for your special day.',
    giftEyebrow: 'Scene two · a mystery',
    gift: 'Something Special Is Just For You!',
    giftHint: 'Tap the gift to peek inside',
    flowerRainEyebrow: 'Scene three · flower rain',
    flowerRain: 'A Little World Full Of Beautiful Things',
    flowerRainHint: 'Tap the glowing flower',
    revealEyebrow: 'Today we celebrate you',
    revealSub: 'May your day sparkle as brightly as your smile.',
    cakeEyebrow: 'Scene five · the cake',
    cake: 'Make A Beautiful Wish!',
    cakeHint: 'Close your eyes, make a wish, then blow the candles.',
    cakeDone: 'Your wish is on its way to the stars.',
    galleryEyebrow: 'Scene six · little moments',
    galleryTitle: 'Beautiful Memories',
    galleryHint: 'Tap any photo to view it larger',
    letterEyebrow: 'Scene seven · for you',
    letterTitle: 'A Letter For You',
    letter: 'Wishing You Endless Happiness!',
    letterParagraphs: [
      'Wishing you a day filled with happiness, laughter, beautiful memories and countless reasons to smile.',
      'May every new day bring something wonderful into your life — gentle mornings, kind people, sweet surprises, and dreams that quietly come true.',
      'Today is a celebration of you, and of all the light you bring into the lives around you.',
    ],
    letterSignOff: 'With lots of love and birthday wishes',
    bloomEyebrow: 'Scene eight · magical bloom',
    bloom: 'May Your Life Always Bloom With Happiness.',
    bloomHint: 'Tap the flower and watch it bloom',
    celebrationEyebrow: 'Scene nine · grand celebration',
    celebration: 'LET THE CELEBRATION BEGIN!',
    celebrationSub: 'Confetti, fireworks and a sky full of wishes.',
    finalEyebrow: 'Scene ten · final surprise',
    final: 'Today Is Your Special Day!',
    finalSub:
      'May Your Life Always Be Filled With Happiness, Love, Beautiful Memories And Endless Smiles.',
  },

  /** Button labels. */
  buttons: {
    openInvitation: 'OPEN YOUR INVITATION',
    continue: 'CONTINUE',
    openGift: 'OPEN YOUR GIFT',
    celebrate: "LET'S CELEBRATE",
    blowCandles: 'BLOW THE CANDLES',
    openLetter: 'OPEN THE LETTER',
    celebrateAgain: 'CELEBRATE AGAIN',
    experienceAgain: 'EXPERIENCE AGAIN',
    back: 'Back',
  },

  /**
   * Full-screen artwork for each scene.
   * Replace any file in public/images/ (or point to your own image)
   * and that scene's page updates. Portrait images work best.
   */
  backgrounds: {
    scene01: '/images/scene-01-invitation.webp',
    scene02: '/images/scene-02-gift.webp',
    scene03: '/images/scene-03-flowers.webp',
    scene04: '/images/scene-04-reveal.webp',
    scene05: '/images/scene-05-cake.webp',
    scene06: '/images/scene-06-gallery.webp',
    scene07: '/images/scene-07-letter.webp',
    scene08: '/images/scene-08-flower.webp',
    scene09: '/images/scene-09-celebration.webp',
    scene10: '/images/scene-10-final.webp',
  },

  /**
   * Gallery — add, remove or replace entries freely.
   * Put image files in public/images/ and reference them as
   * "/images/your-file.jpg". Captions and alt text are editable.
   */
  gallery: [
    {
      image: '/images/memory-1.webp',
      caption: 'A Beautiful Memory',
      alt: 'Pastel birthday cake decorated with roses and butterflies',
    },
    {
      image: '/images/memory-2.webp',
      caption: 'A Special Moment',
      alt: 'Pink gift box with lavender ribbon, balloons and roses',
    },
    {
      image: '/images/memory-3.webp',
      caption: 'Keep Smiling',
      alt: 'Dreamy pastel rose garden at sunset with butterflies',
    },
    {
      image: '/images/memory-4.webp',
      caption: 'Sweet Celebrations',
      alt: 'Pastel birthday table with cake, cupcakes and balloons',
    },
    {
      image: '/images/memory-5.webp',
      caption: 'A Day To Remember',
      alt: 'Blooming pink roses and lavender in a magical garden',
    },
  ],

  /**
   * Audio — replace files in public/music and public/sounds,
   * or point these paths at your own files.
   * The included tracks are original, generated for this project.
   */
  audio: {
    enabled: true,
    background: '/music/birthday.mp3',
    volume: 0.55,
    sounds: {
      envelope: '/sounds/envelope.mp3',
      gift: '/sounds/gift.mp3',
      sparkle: '/sounds/sparkle.mp3',
      bloom: '/sounds/bloom.mp3',
      reveal: '/sounds/reveal.mp3',
      blow: '/sounds/blow.mp3',
      confetti: '/sounds/confetti.mp3',
      fireworks: '/sounds/fireworks.mp3',
    },
  },
};

export default birthdayConfig;
