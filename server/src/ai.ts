import express from 'express';
import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-mock-key',
});

// Semantic Search / Recommendation Engine
router.post('/recommend', async (req, res) => {
  try {
    const { query } = req.body;

    if (!query) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    if (process.env.OPENAI_API_KEY === undefined) {
       console.log(`[MOCK AI] Recommending sarees for query: ${query}`);
       return res.json({ 
           success: true, 
           recommendations: [1, 5, 8], // Mock IDs
           message: "Mock recommendations generated" 
       });
    }

    // In a production app, you would use OpenAI Embeddings to search a Vector DB (like Pinecone)
    // Here we use Chat Completions to parse intent as a starting point
    const completion = await openai.chat.completions.create({
      messages: [{ role: 'system', content: `You are an expert Indian saree stylist. Based on the user query: "${query}", extract the main color, occasion, and fabric they are looking for in JSON format.` }],
      model: 'gpt-4o-mini',
      response_format: { type: "json_object" }
    });

    const parsedIntent = JSON.parse(completion.choices[0].message.content || '{}');

    res.json({ success: true, intent: parsedIntent });
  } catch (error: any) {
    console.error('OpenAI error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Mock endpoint for Virtual Try-On bridging
// In production, this would call a Stable Diffusion or Python backend model
router.post('/virtual-try-on', async (req, res) => {
    try {
        const { userImageUrl, sareeId } = req.body;
        
        if (!userImageUrl || !sareeId) {
            return res.status(400).json({ error: 'User image and Saree ID required' });
        }

        // Simulating processing delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        res.json({ 
            success: true, 
            status: 'processed',
            // Mock output image URL
            resultImageUrl: "https://images.unsplash.com/photo-1594736797933-d0f8b6a7a8f6?w=800" 
        });

    } catch(error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
