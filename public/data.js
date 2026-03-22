const studyContent = {
  vocabulary: {
    countries: [
      { country: "Brazil", nationality: "Brazilian", icon: "\u{1F1E7}\u{1F1F7}" },
      { country: "China", nationality: "Chinese", icon: "\u{1F1E8}\u{1F1F3}" },
      { country: "India", nationality: "Indian", icon: "\u{1F1EE}\u{1F1F3}" },
      { country: "Japan", nationality: "Japanese", icon: "\u{1F1EF}\u{1F1F5}" },
      { country: "South Africa", nationality: "South African", icon: "\u{1F1FF}\u{1F1E6}" },
      { country: "Spain", nationality: "Spanish", icon: "\u{1F1EA}\u{1F1F8}" },
      { country: "the UK", nationality: "British", icon: "\u{1F1EC}\u{1F1E7}" },
      { country: "the USA", nationality: "American", icon: "\u{1F1FA}\u{1F1F8}" },
      { country: "Australia", nationality: "Australian", icon: "\u{1F1E6}\u{1F1FA}" },
      { country: "Poland", nationality: "Polish", icon: "\u{1F1F5}\u{1F1F1}" },
      { country: "Italy", nationality: "Italian", icon: "\u{1F1EE}\u{1F1F9}" },
      { country: "Argentina", nationality: "Argentinian", icon: "\u{1F1E6}\u{1F1F7}" }
    ],
    family: [
      "mother", "father", "parents",
      "brother", "sister",
      "son", "daughter",
      "grandma", "grandpa", "grandparents",
      "aunt", "uncle", "cousin"
    ],
    hobbies: [
      { name: "baking", icon: "\u{1F9C1}" },
      { name: "making things", icon: "\u{2702}\u{FE0F}" },
      { name: "dressing up", icon: "\u{1F3AD}" },
      { name: "roller-skating", icon: "\u{26F8}\u{FE0F}" },
      { name: "doing puzzles", icon: "\u{1F9E9}" },
      { name: "reading comic books", icon: "\u{1F4DA}" },
      { name: "collecting stickers", icon: "\u{2B50}" },
      { name: "playing hide-and-seek", icon: "\u{1F441}\u{FE0F}" },
      { name: "playing video games", icon: "\u{1F3AE}" },
      { name: "watching movies", icon: "\u{1F3AC}" },
      { name: "taking photos", icon: "\u{1F4F8}" },
      { name: "riding horses", icon: "\u{1F40E}" },
      { name: "cooking", icon: "\u{1F373}" },
      { name: "playing soccer", icon: "\u{26BD}" },
      { name: "flying kites", icon: "\u{1FA81}" },
      { name: "drawing", icon: "\u{1F3A8}" }
    ]
  },
  grammar: {
    possessiveAdjectives: [
      { pronoun: "I", adjective: "my", example: "Luca is my brother." },
      { pronoun: "You", adjective: "your", example: "What is your name?" },
      { pronoun: "He", adjective: "his", example: "His favorite giraffe is Alfred." },
      { pronoun: "She", adjective: "her", example: "Her name is Molly." },
      { pronoun: "It", adjective: "its", example: "The dog wags its tail." },
      { pronoun: "We", adjective: "our", example: "Our grandparents are in Germany." },
      { pronoun: "They", adjective: "their", example: "Their parents are teachers." }
    ],
    verbToBeOrigin: [
      "I am from Brazil. (I'm from Brazil.)",
      "He is from Japan. (He's from Japan.)",
      "She is from Spain. (She's from Spain.)",
      "They are from the USA. (They're from the USA.)",
      "Are you from Japan? Yes, I am. / No, I'm not.",
      "Is she from Brazil? Yes, she is. / No, she isn't.",
      "Where are you from? I'm from Brazil.",
      "Where are koalas from? They're from Australia."
    ],
    likesDislikes: [
      "I like doing puzzles.",
      "I don't like baking.",
      "He likes roller-skating.",
      "She doesn't like reading comic books.",
      "Do you like cooking? Yes, I do. / No, I don't.",
      "Does Carlos like reading comic books? No, he doesn't.",
      "Does she like riding horses? Yes, she does."
    ],
    andBut: [
      "We use 'and' to connect similar ideas.",
      "My brother likes doing puzzles, and I like helping him.",
      "We use 'but' to connect different ideas.",
      "I like watching movies, but I don't like watching horror movies."
    ]
  }
};

const examQuestions = [
  { id: 1, topic: "Origin", question: "Where are you from? (Answer with your country)", hint: "I'm from..." },
  { id: 2, topic: "Nationalities", question: "If someone is from Brazil, what is their nationality?", hint: "They are..." },
  { id: 3, topic: "Origin Questions", question: "Are you from Japan? (Answer with a short 'No' answer)", hint: "No, I'm not. ..." },
  { id: 4, topic: "Origin Questions", question: "Where are koalas from?", hint: "They're from..." },
  { id: 5, topic: "Hobbies - Likes", question: "Write a sentence about a hobby you like doing.", hint: "I like..." },
  { id: 6, topic: "Hobbies - Dislikes", question: "Write a sentence about a hobby you don't like doing.", hint: "I don't like..." },
  { id: 7, topic: "Hobbies - Questions", question: "Does Carlos like reading comic books? (Answer: No)", hint: "No, he..." },
  { id: 8, topic: "Hobbies - Questions", question: "Do your friends like playing video games? (Answer: Yes)", hint: "Yes, they..." },
  { id: 9, topic: "Hobbies - Questions", question: "Does Alisa like riding horses? (Answer: Yes)", hint: "Yes, she..." },
  { id: 10, topic: "Possessive Adjectives", question: "Fill in the blank: '____ name is Luca. He is my brother.' (Write the full sentence)", hint: "Use my, your, his, her, our, or their" },
  { id: 11, topic: "Possessive Adjectives", question: "Fill in the blank: 'Maria and I live here. This is ____ house.' (Write the full sentence)", hint: "Think: Maria and I = we" },
  { id: 12, topic: "Possessive Adjectives", question: "Fill in the blank: 'Look at the dog! ____ tail is wagging.' (Write the full sentence)", hint: "The dog = it" },
  { id: 13, topic: "Family Members", question: "My mother's sister is my...", hint: "She is my..." },
  { id: 14, topic: "Family Members", question: "My father's mother is my...", hint: "She is my..." },
  { id: 15, topic: "And / But", question: "Complete: 'I like watching movies, ____ I don't like watching horror movies.' (Write 'and' or 'but')", hint: "Are the ideas similar or different?" }
];
