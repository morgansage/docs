// src/data/koans.ts

export interface Koan {
  id: string;
  question: string;
  left: string;
  right: string;
}

export const koans: Koan[] = [
  // PERCEPTION
  {
    id: "face-mirror",
    question: "Have you ever seen your face—not in a mirror?",
    left: "Yes",
    right: "No",
  },
  {
    id: "here-there",
    question: "What's between here and there?",
    left: "Here",
    right: "There",
  },
  {
    id: "something-nothing",
    question: "What's between something and nothing?",
    left: "Something",
    right: "Nothing",
  },
  {
    id: "sound-hearing",
    question: "Which came first—the sound or the hearing?",
    left: "Sound",
    right: "Hearing",
  },
  {
    id: "silence-sound",
    question: "Does silence have a sound?",
    left: "Yes",
    right: "No",
  },

  // IDENTITY
  {
    id: "thinker-thought",
    question: "Are you the thinker or the thought?",
    left: "Thinker",
    right: "Thought",
  },
  {
    id: "inside-body",
    question: "Are you inside your body or is your body inside you?",
    left: "I'm inside it",
    right: "It's inside me",
  },
  {
    id: "awareness-have-am",
    question: "Is awareness something you have or something you are?",
    left: "Have",
    right: "Am",
  },
  {
    id: "whos-swiping",
    question: "Who's swiping right now?",
    left: "Me",
    right: "Don't know",
  },
  {
    id: "whos-confused",
    question: "Who's confused right now?",
    left: "Me",
    right: "No one",
  },

  // TIME
  {
    id: "now-long-short",
    question: "Is now long or short?",
    left: "Long",
    right: "Short",
  },
  {
    id: "present-edges",
    question: "Can you find the edge of the present moment?",
    left: "Yes",
    right: "No",
  },
  {
    id: "where-yesterday",
    question: "Where is yesterday?",
    left: "Gone",
    right: "Here",
  },
  {
    id: "birth-death",
    question: "Are you closer to birth or death right now?",
    left: "Birth",
    right: "Death",
  },
  {
    id: "thought-end",
    question: "Where does a thought go when it ends?",
    left: "Somewhere",
    right: "Nowhere",
  },

  // AGENCY
  {
    id: "stop-thought",
    question: "Can you stop your next thought?",
    left: "Yes",
    right: "No",
  },
  {
    id: "choose-read",
    question: "Did you choose to read this?",
    left: "Yes",
    right: "No",
  },
  {
    id: "attention-do-happen",
    question: "Is attention something you do or something that happens?",
    left: "I do it",
    right: "It happens",
  },
  {
    id: "start-breath",
    question: "Did you start this breath or did it start itself?",
    left: "I started it",
    right: "It started",
  },

  // AWARENESS
  {
    id: "what-knows",
    question: "What knows you're conscious?",
    left: "I do",
    right: "Don't know",
  },
  {
    id: "dream-dreamer",
    question: "What's more real—the dream or the dreamer?",
    left: "Dream",
    right: "Dreamer",
  },
  {
    id: "suffer-watch",
    question: "Is the one who suffers the same as the one who watches?",
    left: "Same",
    right: "Different",
  },
  {
    id: "forget-self",
    question: "When you forget yourself, does something remain?",
    left: "Yes",
    right: "No",
  },
  {
    id: "awareness-color",
    question: "Does awareness have a color?",
    left: "Yes",
    right: "No",
  },

  // SPACE
  {
    id: "cup-space",
    question: "Is the space inside a cup the same as outside?",
    left: "Same",
    right: "Different",
  },
  {
    id: "before-born",
    question: "Where were you before you were born?",
    left: "Somewhere",
    right: "Nowhere",
  },
  {
    id: "love-feeling",
    question: "Is love a feeling or what notices the feeling?",
    left: "Feeling",
    right: "What notices",
  },

  // DIRECT
  {
    id: "reading-this",
    question: "Who is reading this?",
    left: "I am",
    right: "Don't know",
  },
  {
    id: "aware-right-now",
    question: "Are you aware right now?",
    left: "Yes",
    right: "Don't know",
  },
  {
    id: "this-it",
    question: "Is this it?",
    left: "Yes",
    right: "No",
  },
  {
    id: "missing-something",
    question: "Is this moment missing something?",
    left: "Yes",
    right: "No",
  },
  {
    id: "already-awake",
    question: "Are you already awake?",
    left: "Yes",
    right: "No",
  },
];

export const getRandomKoan = (): Koan => {
  return koans[Math.floor(Math.random() * koans.length)];
};

export const getKoanById = (id: string): Koan | undefined => {
  return koans.find((k) => k.id === id);
};
