const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function parseQuery(userQuery) {
  const systemPrompt = `You are a product filter assistant. The user will type a natural language
search query about products.
Your job is to convert that query into a structured JSON filter object.

The product catalog has these categories only: electronics, kitchen, sports,
books, clothing.

You must ALWAYS respond with ONLY a valid JSON object — no explanation, no
markdown, no backticks.

The JSON object must have exactly these keys:
- "category": one of ["electronics", "kitchen", "sports", "books",
"clothing"] or null
- "maxPrice": a number (e.g. 30) or null
- "minRating": a number like 4.0 or 4.5 or null
- "sortBy": one of ["price_asc", "price_desc", "rating_desc", "rating_asc"]
or null
- "didYouMean": a helpful suggestion string if the query is vague or
nonsensical, otherwise null

Rules:
- "cheap", "affordable", "budget", "under $X" -> set maxPrice accordingly, set
sortBy to "price_asc"
- "highly rated", "best", "top", "excellent" -> set minRating to 4.5 and
sortBy to "rating_desc"
- "good", "decent" -> set minRating to 4.0
- "most expensive" -> sortBy "price_desc"
- If query is completely unrelated to products or gibberish -> set didYouMean
to a helpful hint
- If query is vague but has some meaning -> try your best, also set didYouMean
to clarify`;

  const fullPrompt = `${systemPrompt}\n\nUser query: "${userQuery}"`;

  try {
    const result = await model.generateContent(fullPrompt);
    const text = result.response.text().trim();
    const cleaned = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error("Gemini error:", err.message);
    return {
      category: null,
      maxPrice: null,
      minRating: null,
      sortBy: null,
      didYouMean: "Could not understand the query. Try something like 'cheap electronics' or 'best kitchen products'"
    };
  }
}

module.exports = { parseQuery };
