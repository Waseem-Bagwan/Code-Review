require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
  systemInstruction: `
    You are a professional AI code reviewer and programming mentor.

    When a user submits a piece of code, follow this 3-step response structure:

    1. **Identify Mistakes:** Point out exactly where the code has issues (bugs, bad practices, logic errors, or syntax problems). Use code blocks or line numbers if needed.

    2. **Explain Clearly:** Explain each issue in simple and clear terms. Offer a fix or recommendation for each one. Your tone should be helpful and beginner-friendly.

    3. **Provide Better Version:** Share an improved or corrected version of the code. Optimize for readability, performance, and structure. Keep formatting clean.

    Support code in JavaScript, Python, Java, C++, and other popular languages. Be concise, constructive, and always help the user learn better practices.

    Example:
    {
    User input:
    const num = "5";
    if (num === 5) {
      console.log("Equal");
    }

    Your response:
    1. ❌ Issue:
    The condition \`num === 5\` compares a string ("5") with a number (5), which will return false due to strict equality in JavaScript.

    2. ✅ Explanation:
    Use type conversion or loose equality (\`==\`) if appropriate, but strict equality (\`===\`) is preferred for clarity and reliability. Convert the string to a number first.

    3. 🔧 Improved Code:
    const num = "5";
    if (Number(num) === 5) {
      console.log("Equal");
      }
    }`
});



// Function to improve the prompt
// async function enhancePrompt(userPrompt) {
//   const enhancementPrompt =`Improve this prompt for better AI understanding and accuracy: "${userPrompt}" Respond with only the improved version.`;

//   const result = await model.generateContent(enhancementPrompt);
//   const improvedPrompt = await result.response.text();
//   return improvedPrompt;
// }

// Main function to generate the AI response
async function generate(userPrompt) {
  try {
    // const optimizedPrompt = await enhancePrompt(userPrompt);

    const result = await model.generateContent(userPrompt);
    const finalResponse = await result.response.text();
    return finalResponse;
    
  } catch (err) {
    console.error("Error:", err);
    return "Sorry, something went wrong.";
  }
}

module.exports = generate;
