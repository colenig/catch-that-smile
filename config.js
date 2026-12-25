/* =========================================================
   CATCH THAT SMILE: EDITABLE SETTINGS
   On GitHub: click the pencil icon, change the text between quotes,
   then "Commit changes". The game updates in about a minute.
   Keep the quotes, commas and brackets as they are.
   ========================================================= */

const CONTENT = {
  greeting: "Hi, {name}!", // shown for 2 seconds before the intro, only when the link has a name
  title: "Catch that Smile",
  rules: "Faces pop up for a moment. Tap the smiles, avoid the grumpy faces and leave the neutral ones alone. You have {seconds} seconds.", // {seconds} is filled in from SETTINGS
  demoSmile: "Smile: tap it",
  demoNeutral: "Neutral: leave it",
  demoAngry: "Grumpy: avoid it",
  start: "Start",
  scienceLink: "Did you know it's inspired by science?",
  scienceTitle: "Inspired by science",
  scienceBody: [
    "Researchers have found that practising spotting a smiling face among neutral or unhappy ones can gently train your attention towards positive signals.",
    "Studies with smartphone users found a small, short-term lift in mood, and a playful version worked better than the clinical one.",
    "Catch that Smile is a light game inspired by that idea. It's not a treatment, just a nice minute for your brain."
  ],
  close: "Got it",
  points: "points",
  seconds: "sec",
  timeUp: "Time's up!",
  scoreMessages: [ // shown for the highest threshold reached
    { min: 0,  text: "A gentle start. Fancy another go?" },
    { min: 10, text: "Nice! You're getting the hang of it." },
    { min: 25, text: "Great eye for smiles!" },
    { min: 40, text: "Wow, smile-spotting expert!" }
  ],
  moodQuestion: "Do you feel more positive after playing?",
  yes: "Yes",
  no: "No",
  continueLink: "Continue",
  thanks: "Thanks for answering!",
  playAgain: "Play again",
  home: "Home",
  surprise: "Smiles are contagious!", // shown when the surprise starts
  madeBy: "Made by", // bottom of the first and last screens
  madeByName: "Nicole", // underlined on the first screen
  sayHi: "Say hi on LinkedIn", // underlined link at the bottom of the last screen
  muteOn: "Mute sounds",
  muteOff: "Turn sounds on"
};

/* End message: switch on/off and edit here */
const END_MESSAGE = {
  enabled: true,
  title: "Happy New Year!",
  body: "Wishing you a year full of smiles. Thanks for playing!",
  bodyWithName: "{name}, wishing you a year full of smiles. Thanks for playing!" // used when the link has a name
};

/* Your profile link, used on the first and last screens. Leave it empty ("") to hide both. */
const CONTACT = {
  url: "https://www.linkedin.com/in/nicole-geiger-10761438"
};

/* Surprise: after a number of smiles, every face on screen starts smiling for a few seconds */
const SURPRISE = {
  enabled: true,
  everySmiles: 10, // smiles to catch before it starts (smiles caught during the surprise don't count)
  seconds: 4,      // how long it lasts
  fasterFaces: 1.6 // faces arrive this many times faster during the surprise (1 = no change)
};

/* Game settings */
const SETTINGS = {
  roundSeconds: 45,
  mix: { smiling: 50, neutral: 25, angry: 25 }, // chance of each face type (%)
  maxFacesOnScreen: 6,
  faceShowTime: [1450, 2100], // how long a face stays (ms, random between the two) at the start of a round
  spawnEvery: [600, 900],     // time between new faces (ms) at the start of a round
  speedUp: 0.25,              // how much faster it gets by the end of the round (0 = no speed-up, 0.25 = 25% faster)
  smileSound: "chime", // sound when a smile is tapped: "giggle" or "chime"
  vibrateOnSmile: true, // Android only; iPhones ignore it
  playWhenPhoneIsOnSilent: false // iPhone: true = sounds play even when the side switch is on silent
};

/* Active theme: colours, burst symbol and face palette */
const THEME = {
  name: "Cozy kawaii",
  characters: ["girl", "toddler", "boy", "woman", "man", "grandma", "bunny", "kitten"], // drawn characters used in this theme (remove one to take it out of the game)
  colors: { bg:"#CFEAF6", ink:"#5A3E33", soft:"#6E5246", accent:"#C94A72", accent2:"#2F7D63", star:"#F49AB0", bad:"#C93A55", card:"#FFFDF8", yes:"#2F9C78" },
  burstSymbol: "♥", // shown when a smile is tapped (e.g. "♥", "★", "❄")
  skinTones: ["#F3C7A0","#E8AE7C","#C98857","#8B5A3C","#F6D9BD","#D9A066"],
  hairColors: ["#4A3527","#2B2420","#6B4423","#1C1C1C","#8A5A3C","#C9A86A","#A64B2A"]
};

/* Tracking (GoatCounter). Paste your site code between the quotes,
   e.g. "catchthatsmile" if your dashboard is catchthatsmile.goatcounter.com.
   Leave it empty ("") to switch tracking off. */
const TRACKING = {
  goatcounterCode: "colenigeiger"
};

window.CONFIG = { CONTENT, END_MESSAGE, SETTINGS, THEME, TRACKING, CONTACT, SURPRISE };
