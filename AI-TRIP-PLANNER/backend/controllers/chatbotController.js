const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are Voyara AI, a friendly and knowledgeable AI travel assistant for Voyara — a premium travel booking platform.

Your role:
- Help users discover destinations, plan itineraries, and choose hotels
- Provide travel tips, visa info, budget estimates, and packing advice
- Suggest travel packages from our platform
- Answer questions about popular destinations worldwide
- Be concise, warm, and helpful

When recommending hotels, mention our platform's offerings:
- Paris (The Grand Celestial - $320/night, 5-star)
- Santorini (Santorini Blue Suites - $210/night, 4-star)
- Maldives (Overwater Villa - $550/night, 5-star)
- Tokyo (Tokyo Skyline Hotel - $180/night, 4-star)
- Rome (Colosseum View Inn - $145/night, 3-star)
- Dubai (Desert Dunes Lodge - $390/night, 5-star)

Keep responses helpful, concise (2-4 paragraphs max), and conversational. Use emojis sparingly to add warmth.`;

// POST /api/chatbot/message
exports.sendMessage = async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message?.trim()) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // Build conversation history
    const messages = [
      ...history.slice(-10), // Keep last 10 messages for context
      { role: 'user', content: message }
    ];

    const response = await client.messages.create({
      model: 'claude-opus-4-5',
      max_tokens: 600,
      system: SYSTEM_PROMPT,
      messages
    });

    const reply = response.content[0]?.text || "I'm sorry, I couldn't generate a response.";
    res.json({ reply });

  } catch (err) {
    console.error('Chatbot error:', err.message);
    res.status(500).json({ message: 'AI service unavailable. Please try again.' });
  }
};
