const headersFor = (origin) => ({
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8',
  'Vary': 'Origin'
});

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (origin !== env.ALLOWED_ORIGIN) return new Response('Origin not allowed', { status: 403 });
    const headers = headersFor(origin);
    if (request.method === 'OPTIONS') return new Response(null, { headers });
    if (request.method !== 'POST') return new Response(JSON.stringify({ error: 'Use POST.' }), { status: 405, headers });
    try {
      const { question } = await request.json();
      if (typeof question !== 'string' || !question.trim() || question.length > 500) return new Response(JSON.stringify({ error: 'Ask a question under 500 characters.' }), { status: 400, headers });
      const result = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
        messages: [
          { role: 'system', content: 'You are Eiki, a kind learning buddy for a seventh-grade student. Explain accurately in simple language, in 3 to 6 short sentences. Use an example or analogy, then end with one small question or activity to help the student think. Never ask for personal information. If unsure, say so and suggest checking with a teacher or trusted adult.' },
          { role: 'user', content: question.trim() }
        ], max_tokens: 350
      });
      return new Response(JSON.stringify({ answer: result.response || 'I could not make an answer just now. Try asking in a different way.' }), { headers });
    } catch {
      return new Response(JSON.stringify({ error: 'The learning helper is having a moment. Please try again.' }), { status: 502, headers });
    }
  }
};
