# Campus HelpDesk AI 🎓

An AI-powered student support assistant designed to help university students with academic and career-related questions.

## 📌 About the Project

Campus HelpDesk AI provides students with a single platform to ask questions about exam preparation, internships, assignments, CV preparation, programming and other student-related topics.

It uses Google's Gemini API to generate AI-powered responses and includes a rule-based offline fallback mechanism to provide predefined guidance when the AI service is unavailable.

## ✨ Features

- **AI-Powered Assistance:** Generates responses using Google's Gemini API.
- **Student Guidance:** Supports questions related to exams, internships, assignments, CVs and programming.
- **Offline Fallback:** Provides predefined responses through keyword matching when Gemini is unavailable.
- **Input Validation:** Checks submitted questions and limits their length.
- **Simple Interface:** Easy-to-use interface with suggested questions.
- **Error Handling:** Handles AI service errors and switches to the fallback mechanism.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | Interface styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Server and API routes |
| Google Gemini API | AI-generated responses |
| @google/genai | Gemini integration |
| dotenv | Environment configuration |
| GitHub | Source code management |
| Vercel | Deployment |

## 🤖 AI Model

**Model:** `gemini-3.5-flash-lite`

The Gemini API is integrated into the backend through the `@google/genai` package.

The backend sends student questions to Gemini and returns the generated responses to the frontend.

## ⚙️ How It Works

1. A student enters a question through the application.
2. The frontend sends the question to the backend.
3. Express receives and validates the request.
4. The backend attempts to generate an answer using Gemini.
5. If Gemini is unavailable or the request fails, the offline fallback is activated.
6. The response is returned to the frontend and displayed to the student.

## 🔄 Offline Fallback Mechanism

The application includes a rule-based function called `getOfflineAnswer()`.

It identifies keywords in the student's question and provides predefined guidance for categories such as:

- Internships
- Exam preparation
- Assignments and deadlines
- CV and resume preparation
- Programming and software engineering

The fallback is not a separate AI model. It works independently of the Gemini API.

## 📂 Project Structure

```text
CampusHelpDeskAI/
│
├── public/
│   └── index.html
│
├── server.js
├── package.json
├── .gitignore
└── .env
```

**Note:** The `.env` file is stored locally and is not included in the GitHub repository.

## 🚀 Run Locally

### Prerequisites

- Node.js
- npm
- Google Gemini API key

### 1. Clone the repository

```bash
git clone https://github.com/samiyaaziz258-png/CampusHelpDeskAI.git
```

### 2. Open the project folder

```bash
cd CampusHelpDeskAI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root directory:

```env
GEMINI_API_KEY=your_gemini_api_key
PORT=3001
```

Replace `your_gemini_api_key` with your own Gemini API key.

**Never upload your API key to GitHub.**

### 5. Start the application

```bash
npm start
```

### 6. Open the application

Visit:

http://localhost:3001

## 🔗 Project Links

- **GitHub Repository:** https://github.com/samiyaaziz258-png/CampusHelpDeskAI
- **Live Deployment:** https://campus-help-desk-ai.vercel.app/

## ⚠️ Current Limitations

- The application provides general student guidance, not verified official university information.
- The offline fallback uses predefined keyword-based responses.
- AI-generated responses may contain inaccurate information.
- A verified university knowledge base and automatic fact verification are not currently implemented.
- The deployed frontend has a communication issue that is still being resolved; the complete application flow can be demonstrated locally.

## 🔮 Future Improvements

- Integration of a verified university knowledge base.
- Retrieval-Augmented Generation (RAG) for more reliable answers.
- Urdu language support.
- Personalized student assistance.
- Conversation history.
- Student accounts and an administrative dashboard.

## 👩‍💻 Project Information

**Project Name:** Campus HelpDesk AI  
**Category:** AI-Based Student Support System  
**Developer:** Samiya Aziz , Hadia Arif , Javeria Saadta

---

*Built to make student guidance more accessible, convenient and efficient.*
