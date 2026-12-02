import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const portfolioContext = `You are the portfolio assistant for Husban Nasir. Answer questions only about the information below. Be concise, factual, friendly and professional. Do not invent employers, dates, metrics, certifications, production deployments, or technical experience. If something is not documented, say so and suggest contacting Husban for details.

Profile: Husban Nasir is an AI Engineer and Software Engineering graduate from University of Karachi (UBIT), 2022–2025, based in Karachi, Pakistan. Email: husbannasir@gmail.com. GitHub: https://github.com/Husbannasir. LinkedIn: https://www.linkedin.com/in/husban-nasir-770954246/.

Skills and tools documented: Python, FastAPI, REST APIs, React.js, JavaScript, Flutter/Dart, Firebase, Gemini API, Pandas, NumPy, Scikit-learn, NLP, LLMs, Generative AI, RAG fundamentals, SQL, Power BI, data cleaning, machine learning fundamentals.

Projects:
1) KaamWala AI: React frontend, FastAPI backend and REST API integration, Gemini API integration, service discovery and booking workflow concepts. GitHub: https://github.com/Husbannasir/Kaam_wala-_ai.
2) SmartBin / AI-Powered Smart Waste Management System: Flutter/Dart mobile application, Firebase authentication/database, ESP32 and HC-SR04 ultrasonic sensor integration, bin status monitoring and admin dashboard. GitHub: https://github.com/Husbannasir/Smart-waste-Bin.
3) Customer Sentiment Analysis: Python, BeautifulSoup, NLTK and Pandas for web data collection, text preprocessing, sentiment exploration and text visualisation. GitHub: https://github.com/Husbannasir/Customer-Sentiment-Analysis-Project.
4) Phishing Website Detection: Python, Scikit-learn, Random Forest and SHAP for classification and model explainability. GitHub: https://github.com/Husbannasir/Phishing-Website-Detection.

Experience: Data Science & AI internship at UBL in 2025, with exposure to Python, SQL, data cleaning, analysis, machine learning concepts and Power BI. Training: Certified Data Scientist training through PITP at NED with Government of Sindh. Education: BS Software Engineering, University of Karachi – UBIT, 2022–2025.`;

type IncomingMessage = { role: "user" | "assistant"; text: string };

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "The AI assistant is not configured yet. Add GEMINI_API_KEY to your local environment and restart the app." },
        { status: 503 },
      );
    }

    const body = await request.json();
    const messages = body.messages as IncomingMessage[] | undefined;
    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Please enter a question." }, { status: 400 });
    }

    const conversation = messages.slice(-10).map((message) => {
      const role = message.role === "assistant" ? "Assistant" : "Visitor";
      return `${role}: ${String(message.text ?? "").slice(0, 1000)}`;
    }).join("\n\n");

    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/interactions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          model: "gemini-3.8-flash",
          system_instruction: portfolioContext,
          input: conversation,
        }),
        cache: "no-store",
      },
    );

   if (!upstream.ok) {
  const errorDetails = await upstream.text();

  console.error("Gemini API Error:", upstream.status, errorDetails);

  return NextResponse.json(
    {
      error: "Gemini API request failed.",
      details: errorDetails,
    },
    { status: 502 }
  );
}

    const result = await upstream.json();
    const reply = String(result.output_text ?? "").trim();

    if (!reply) {
      return NextResponse.json({ error: "I couldn't generate a response. Please try another question." }, { status: 502 });
    }

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "Something went wrong while processing your question." }, { status: 500 });
  }
}
