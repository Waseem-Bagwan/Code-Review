
const aiService = require('../services/ai.service');

export async function getResponse(req, res) {
  const prompt = req.body.code;
  if (!prompt) {
    return res.status(400).send('prompt is required...');
  }

  try {
    const response = await aiService(prompt);
    res.send(response);
  } catch (error) {
    console.error('AI service error:', error);
    res.status(500).send('Something went wrong while generating the response.');
  }
};