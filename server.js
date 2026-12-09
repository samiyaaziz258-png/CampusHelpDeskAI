
import express from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Get current project directory
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Initialize Gemini if an API key exists
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;


// --------------------------------------------------
// OFFLINE FALLBACK RESPONSES
// --------------------------------------------------

function getOfflineAnswer(question) {
  const q = question.toLowerCase();

  if (
    q.includes("internship") ||
    q.includes("intern")
  ) {
    return `Here are some tips to find an internship:

1. Prepare a professional CV highlighting your education and projects.
2. Create or improve your LinkedIn profile.
3. Search for internships on LinkedIn and trusted job platforms.
4. Apply regularly, even if you are a beginner.
5. Build small projects to demonstrate your skills.

Tip: Be careful of internship offers asking for suspicious payments.`;
  }

  if (
    q.includes("exam") ||
    q.includes("study") ||
    q.includes("preparation")
  ) {
    return `Here are some practical study tips:

1. Create a realistic daily study schedule.
2. Divide large topics into smaller sections.
3. Practice past papers and important questions.
4. Revise regularly instead of studying everything at once.
5. Take short breaks and get enough sleep.

Consistency is more important than studying for long hours in one day.`;
  }

  if (
    q.includes("assignment") ||
    q.includes("deadline") ||
    q.includes("time management")
  ) {
    return `Here is how you can manage your assignments:

1. Write down all your assignments and deadlines.
2. Divide each assignment into smaller tasks.
3. Start with the nearest deadline.
4. Set a daily target and avoid distractions.
5. Review your work before submission.

Tip: Try completing assignments before their actual deadlines.`;
  }

  if (
    q.includes("cv") ||
    q.includes("resume")
  ) {
    return `Here are some important CV tips for students:

1. Add your name and contact information.
2. Include your university and degree.
3. List your technical and soft skills.
4. Add academic and personal projects.
5. Mention relevant certifications and experience.

Keep your CV simple, professional and preferably one page if you are a beginner.`;
  }

  if (
    q.includes("programming") ||
    q.includes("coding") ||
    q.includes("software engineering")
  ) {
    return `Here are some tips to improve your programming skills:

1. Understand programming fundamentals.
2. Practice writing code regularly.
3. Solve beginner-friendly coding problems.
4. Build small projects to apply your knowledge.
5. Learn to debug errors instead of simply copying solutions.

Start small and gradually increase the difficulty.`;
  }

  return `Thank you for your question!

Our AI assistant is temporarily unavailable, and I could not find a matching answer in offline mode.

Please try again when the internet connection is restored.

Meanwhile, you can:
- Review your university notes and resources.
- Contact your relevant university department.
- Check official university announcements.

Thank you for using Campus HelpDesk AI!`;
}


// --------------------------------------------------
// HEALTH CHECK ROUTE
// --------------------------------------------------

app.get("/api/health", (req, res) => {
  res.json({
    status: "running",
    aiConfigured: Boolean(ai)
  });
});


// --------------------------------------------------
// GEMINI AI + AUTOMATIC OFFLINE FALLBACK
// --------------------------------------------------

app.post("/api/ask", async (req, res) => {
  try {
    const question = String(req.body.question || "").trim();

    if (!question) {
      return res.status(400).json({
        error: "Please enter a question."
      });
    }

    if (question.length > 1000) {
      return res.status(400).json({
        error: "Question must be under 1000 characters."
      });
    }

    // If no Gemini API key is configured
    if (!ai) {
      return res.json({
        answer:
          "Gemini is not configured. Offline Assistant is responding:\n\n" +
          getOfflineAnswer(question),
        mode: "offline"
      });
    }

    // Try Gemini first
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: `You are Campus HelpDesk AI, a helpful university support assistant.

Answer students in simple, clear English.
Give practical next steps where appropriate.
Use short paragraphs and bullet points.
Never invent university policies, deadlines, fees or contacts.
If you do not know a university-specific answer, tell the student to confirm it with the relevant university office.

Student question:
${question}`
      });

      if (!response.text) {
        throw new Error("Gemini returned an empty response.");
      }

      return res.json({
        answer: response.text,
        mode: "online"
      });

    } catch (geminiError) {
      console.error(
        "Gemini unavailable. Switching to offline mode:",
        geminiError.message
      );

      return res.json({
        answer:
          "Gemini is temporarily unavailable. Offline Assistant is responding:\n\n" +
          getOfflineAnswer(question),
        mode: "offline"
      });
    }

  } catch (error) {
    console.error("Server error:", error.message);

    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
});


// --------------------------------------------------
// START SERVER
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(`Campus HelpDesk AI running at http://localhost:${PORT}`);
});
