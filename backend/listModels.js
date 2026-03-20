const fs = require("fs");
require("dotenv").config();

async function list() {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();
    fs.writeFileSync("models.json", JSON.stringify(data, null, 2));
    console.log("Models written to models.json");
  } catch (err) {
    console.error(err);
  }
}
list();
