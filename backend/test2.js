const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function checkModel(modelName) {
  try {
    const model = genAI.getGenerativeModel({ model: modelName });
    await model.generateContent("hello");
    console.log(modelName, "WORKS");
  } catch (e) {
    console.log(modelName, "FAILED:", e.message);
  }
}

async function run() {
  await checkModel("gemini-1.5-flash");
  await checkModel("gemini-1.5-flash-latest");
  await checkModel("gemini-1.5-flash-8b");
  await checkModel("gemini-1.5-pro");
  await checkModel("gemini-pro");
}
run();
