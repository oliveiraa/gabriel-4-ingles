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
1. Evaluate if the answer is correct, partially correct, or incorrect. Pay attention to basic spelling, but be gentle.
2. Provide a short, encouraging feedback message (1-2 sentences). 
3. If they made a mistake, gently explain the correct answer simply.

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
