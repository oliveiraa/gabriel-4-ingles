const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenAI } = require('@google/genai');

dotenv.config();

const app = express();
const port = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/evaluate', async (req, res) => {
  try {
    const { question, answer, topic } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ error: 'Question and answer are required' });
    }

    const systemPrompt = `You are a friendly and encouraging English teacher for a 4th-grade student (9-10 years old) in Brazil learning ESL. 
The student is being tested on: ${topic || 'English grammar and vocabulary'}.
Their current textbook (Look 3, Units 1 & 4) covers:
- Countries and nationalities (e.g., Japan/Japanese, Brazil/Brazilian, Australia/Australian)
- Family members (mother, father, parents, brother, sister, son, daughter, grandma, grandpa, grandparents, aunt, uncle, cousin)
- Possessive adjectives (my, your, his, her, its, our, their)
- Hobbies with verb-ing: baking, making things, dressing up, roller-skating, doing puzzles, reading comic books, collecting stickers, playing hide-and-seek, playing video games, watching movies, taking photos, riding horses, cooking, playing soccer
- Likes/dislikes (I like / I don't like + verb-ing; Do you like...? Does she like...?)
- Using "and" to connect similar ideas, "but" to connect different ideas

Question asked to the student: "${question}"
Student's answer: "${answer}"

Your task:
1. The student MUST answer in a complete sentence or phrase, not just a single word. For example:
   - "Where are you from?" -> "Brazil" is INCORRECT. The correct answer is "I'm from Brazil." or "I am from Brazil."
   - "Are you from Japan?" -> "No" is INCORRECT. The correct answer is "No, I'm not." or "No, I am not."
   - "Does Carlos like reading comic books?" -> "No" is INCORRECT. The correct answer is "No, he doesn't."
   - "Write a sentence about a hobby you like" -> "cooking" is INCORRECT. The correct answer is "I like cooking."
   - For fill-in-the-blank questions (possessive adjectives), a single word like "his" or "our" IS acceptable since the question asks for the missing word.
   - For family member questions, a single word like "aunt" or "grandma" IS acceptable since the question asks for the family word.
   - For and/but questions, a single word like "but" IS acceptable since the question asks to choose between two words.
2. If the student gives only a single word where a full sentence is required, mark it as INCORRECT and gently tell them to answer in a complete sentence, showing them an example of a correct answer.
3. Be gentle on spelling mistakes but firm on requiring complete sentences where expected.
4. Provide a short, encouraging feedback message (1-2 sentences).

Return your response in JSON format exactly like this:
{
  "isCorrect": boolean (true if completely or mostly correct, false otherwise),
  "feedback": "Your encouraging feedback message here."
}
Do not include any markdown formatting like \`\`\`json, just the JSON object.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: systemPrompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const resultText = response.text;
    const resultJson = JSON.parse(resultText);

    res.json(resultJson);
  } catch (error) {
    console.error('Error evaluating answer:', error);
    res.status(500).json({ error: 'Failed to evaluate answer.' });
  }
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
