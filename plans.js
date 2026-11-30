// One block per week. "week" is that week's Monday (YYYY-MM-DD).
// The board opens to the newest week that has started. Old weeks stay here as a record
// and can be picked from the week menu. Anything ever used shows under "All pages".
//
// Inside each week there is one part per grade: "1", "2", "3", "4", and "sp" for the Specials tab.
// A week with no "sp" part shows an empty list on the Specials tab.
// Each grade has:
//   clarity = the Teacher Clarity words for that grade
//       will: "Today I will ..."     so: "So I can ..."     know: "I know I have it when ..."
//     Type only the ending, inside the quotes. Example:  will: "log in to Typing Club",
//     Leave "" to fill it in on the board with the Edit button.
//   items = the buttons under "This week" for that grade
//
// Item types:
//   "guide" = a step guide from guides.js (opens full screen)
//   "steps" = a page in this repo (opens full screen)
//   "link"  = opens in a new tab
// Optional icon: "icons/name.png" shows a real app icon in place of the number.
//
// Commas: every line in a list ends with a comma, except the last one.
// Public repo: no student names, class lists, or class codes in this file.

const PLANS = [
  {
    week: "2026-11-09",
    grades: {
      // ---------- 1st grade ----------
      "1": {
        clarity: {
          will: "",
          so:   "",
          know: ""
        },
        items: [
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 2nd grade ----------
      "2": {
        clarity: {
          will: "",
          so:   "",
          know: ""
        },
        items: [
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 3rd grade ----------
      "3": {
        clarity: {
          will: "",
          so:   "",
          know: ""
        },
        items: [
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 4th grade ----------
      "4": {
        clarity: {
          will: "",
          so:   "",
          know: ""
        },
        items: [
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      }
    }
  },
  {
    week: "2026-11-16",
    grades: {
      // ---------- 1st grade ----------
      "1": {
        clarity: {
          will: "review what I learned this quarter with a Thanksgiving pixel picture",
          so:   "show what I remember",
          know: "my answers are right and my picture shows up"
        },
        items: [
          { label: "Thanksgiving Review", type: "link",  url: "https://sites.google.com/plsd.us/dynamicpixelmaththanksgivingvo/home" },
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 2nd grade ----------
      "2": {
        clarity: {
          will: "review what I learned this quarter with Thanksgiving pixel art",
          so:   "show what I remember and practice my computer skills",
          know: "my answers are right and my hidden picture appears"
        },
        items: [
          { label: "Thanksgiving Review", type: "link",  url: "https://sites.google.com/plsd.us/dynamicpixelmaththanksgivingvo/home" },
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 3rd grade ----------
      "3": {
        clarity: {
          will: "review this quarter's skills by solving Thanksgiving pixel art puzzles",
          so:   "show what I know and fix my own mistakes",
          know: "every answer is correct and the whole picture is revealed"
        },
        items: [
          { label: "Thanksgiving Review", type: "link",  url: "https://sites.google.com/plsd.us/dynamicpixelmaththanksgivingvo/home" },
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 4th grade ----------
      "4": {
        clarity: {
          will: "review this quarter's concepts by solving Thanksgiving pixel art puzzles",
          so:   "show what I have mastered and find what I still need to practice",
          know: "every answer is correct, the picture is complete, and I can explain how I got my answers"
        },
        items: [
          { label: "Thanksgiving Review", type: "link",  url: "https://sites.google.com/plsd.us/dynamicpixelmaththanksgivingvo/home" },
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- Specials ----------
      "sp": {
        clarity: {
          will: "",
          so:   "",
          know: ""
        },
        items: [
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      }
    }
  },
  {
    week: "2026-11-30",
    grades: {
      // ---------- 1st grade ----------
      "1": {
        clarity: {
          will: "give a robot step-by-step commands to move it through a maze on BotLogic",
          so:   "practice putting directions in the right order, like a real coder",
          know: "my robot reaches the goal and I can explain the commands I used"
        },
        items: [
          { label: "Thanksgiving Review", type: "link",  url: "https://sites.google.com/plsd.us/dynamicpixelmaththanksgivingvo/home" },
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 2nd grade ----------
      "2": {
        clarity: {
          will: "use an AI helper safely and make smart pioneer choices on the Oregon Trail",
          so:   "stay safe online, think for myself, and learn what pioneer life was like in 1848",
          know: "I keep my info private, use kind words, and make 3 smart pioneer choices"
        },
        items: [
          { label: "Thanksgiving Review", type: "link",  url: "https://sites.google.com/plsd.us/dynamicpixelmaththanksgivingvo/home" },
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 3rd grade ----------
      "3": {
        clarity: {
          will: "define AI and decide if everyday devices and apps use it",
          so:   "spot smart technology around me and its good and bad sides",
          know: "I can explain \"artificial intelligence\" and name one AI help and one problem."
        },
        items: [
          { label: "What is AI game",    type: "link",  url: "https://sites.google.com/plsd.us/what-is-ai/what-is-ai" },
          { label: "Thanksgiving Review", type: "link",  url: "https://sites.google.com/plsd.us/dynamicpixelmaththanksgivingvo/home" },
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- 4th grade ----------
      "4": {
        clarity: {
          will: "use MagicSchool safely to test survival choices from Hatchet with clues from the book",
          so:   "explain how Brian's choices help him survive and use AI responsibly",
          know: "I keep my info private and explain my choices in full sentences with Hatchet clues"
        },
        items: [
          { label: "Thanksgiving Review", type: "link",  url: "https://sites.google.com/plsd.us/dynamicpixelmaththanksgivingvo/home" },
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      },
      // ---------- Specials ----------
      "sp": {
        clarity: {
          will: "",
          so:   "",
          know: ""
        },
        items: [
          { label: "Typing Club",        type: "link",  url: "https://www.typingclub.com", icon: "icons/typingclub.png" },
          { label: "Teach Your Monster", type: "guide", guide: "2026-11-11-teach-your-monster", icon: "icons/tym.png" },
          { label: "Login Practice",     type: "steps", url: "login-practice.html", icon: "icons/practice.png" },
          { label: "Classroom",          type: "link",  url: "https://classroom.google.com", icon: "icons/classroom.png" },
          { label: "TapLights",          type: "link",  url: "https://sites.google.com/plsd.us/taplights-pkc/home", icon: "icons/taplights.png" },
          { label: "Wiggle Pals",        type: "link",  url: "https://sites.google.com/plsd.us/wigglepals/home", icon: "icons/wigglepals.png" }
        ]
      }
    }
  }
];
