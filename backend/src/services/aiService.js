/**
 * AI Service Abstraction Layer for Roxiler Store Rating System
 * Handles LLM API requests and fallback responses
 */

const generateAIResponse = async (userPrompt, contextData, role) => {
  const apiKey = process.env.AI_API_KEY || process.env.GEMINI_API_KEY;

  // If no API Key is configured in environment, return clean structured analysis based on database tools context
  if (!apiKey) {
    return {
      success: true,
      provider: 'structured-fallback',
      message: null // Handled by controller using tool output
    };
  }

  try {
    // Optional integration with external LLM API if key is present
    const provider = process.env.AI_PROVIDER || 'gemini';
    const model = process.env.AI_MODEL || 'gemini-1.5-flash';

    if (provider === 'gemini') {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: `You are the official Roxiler AI Assistant for the Roxiler Store Rating System.
User Role: ${role}
Database Context: ${JSON.stringify(contextData)}

User Query: "${userPrompt}"

Instructions:
1. Provide a concise, friendly, and structured response.
2. Use bullet points and clean markdown formatting.
3. Do NOT reveal raw database credentials or passwords.
4. Keep the answer strictly relevant to the user's role.`
                  }
                ]
              }
            ]
          })
        }
      );

      const data = await response.json();
      if (data.candidates && data.candidates[0]?.content?.parts[0]?.text) {
        return {
          success: true,
          provider: 'gemini',
          message: data.candidates[0].content.parts[0].text
        };
      }
    }
  } catch (error) {
    console.warn('AI API Call failed, switching to structured mode:', error.message);
  }

  return {
    success: true,
    provider: 'structured-fallback',
    message: null
  };
};

module.exports = {
  generateAIResponse
};
