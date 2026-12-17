export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  try {
    const { question, studentName } = await req.json();
    if (!question || typeof question !== "string" || question.length > 4000) {
      return Response.json({ error: "Please provide a question under 4000 characters." }, { status: 400 });
    }
    const key = process.env.GEMINI_API_KEY;
    if (!key) return Response.json({ error: "Gemini is not configured." }, { status: 503 });
    const prompt = `You are Gyani, a supportive medical education tutor for B.Sc. Cardiac Technology students. Address the student as ${studentName || "student"} when natural. Explain accurately at undergraduate level, define terminology, use clear headings and examples, and connect to cardiac technology when relevant. Do not invent references. This is education, not patient-specific medical advice. Student question: ${question}`;
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.4, maxOutputTokens: 1200 } })
    });
    const data = await response.json();
    if (!response.ok) return Response.json({ error: "Gemini request failed.", details: data.error?.message }, { status: 502 });
    const answer = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "I couldn't form an answer. Please try again.";
    return Response.json({ answer });
  } catch {
    return Response.json({ error: "Unable to process the question." }, { status: 500 });
  }
};
