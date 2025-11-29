const { OpenAI } = require('openai');
require('dotenv').config();


const client = new OpenAI({
    //PLAYGORUND CONFIGS
    baseURL:"https://models.github.ai/inference",
    apiKey: process.env.OPEN_AI_API_KEY,
})

module.exports = { client }