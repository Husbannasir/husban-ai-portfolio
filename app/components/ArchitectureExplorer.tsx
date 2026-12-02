"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Workflow } from "lucide-react";

type ArchitectureNode = {
  title: string;
  role: string;
  detail: string;
};

const architectures: Record<string, ArchitectureNode[]> = {
  "KaamWala AI": [
    { title: "React UI", role: "Presentation layer", detail: "The user-facing marketplace experience: service discovery, provider views and booking flows." },
    { title: "FastAPI", role: "Application layer", detail: "REST endpoints connect the frontend to backend workflows and validate application requests." },
    { title: "Gemini API", role: "AI integration", detail: "Gemini is integrated for AI-assisted functionality in the marketplace experience." },
    { title: "Marketplace logic", role: "Business workflows", detail: "Service discovery, provider information and booking-related workflow concepts are coordinated here." },
  ],
  SmartBin: [
    { title: "ESP32 + HC-SR04", role: "IoT sensing layer", detail: "The ultrasonic sensor measures the distance to waste inside the bin; the ESP32 handles device-side logic." },
    { title: "Firebase", role: "Cloud data layer", detail: "Firebase services support authentication and storage of application and bin-related data." },
    { title: "Flutter app", role: "Mobile application", detail: "The mobile application provides the user-facing bin monitoring and management experience." },
    { title: "Admin dashboard", role: "Operations view", detail: "Dashboard screens organise bins, sweepers, companies and reports for administration." },
  ],
  "Customer Sentiment Analysis": [
    { title: "Web data", role: "Collection", detail: "BeautifulSoup is used to collect customer feedback from web sources for analysis." },
    { title: "Text cleaning", role: "Preprocessing", detail: "Python and NLTK support text preparation before sentiment exploration." },
    { title: "Analysis", role: "NLP workflow", detail: "Pandas is used to organise the collected text and prepare it for analysis." },
    { title: "Insights", role: "Output", detail: "Sentiment exploration and text visualisation help inspect recurring themes in feedback." },
  ],
  "Phishing Website Detection": [
    { title: "Website dataset", role: "Input data", detail: "Website examples and their available attributes provide the input for model development." },
    { title: "Feature preparation", role: "Preprocessing", detail: "Python is used to prepare the data and features for supervised classification." },
    { title: "Random Forest", role: "ML model", detail: "A Scikit-learn Random Forest classifier is used to distinguish potentially phishing websites." },
    { title: "SHAP", role: "Explainability", detail: "SHAP is used to inspect feature contributions and make model behaviour more interpretable." },
  ],
};

export default function ArchitectureExplorer({ projectName }: { projectName: string }) {
  const nodes = architectures[projectName] ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = nodes[activeIndex];

  if (!nodes.length) return null;

  return (
    <section className="architecture-explorer" aria-label={`${projectName} high-level architecture`}>
      <div className="architecture-heading">
        <span><Workflow size={15} /> SYSTEM OVERVIEW</span>
        <small>High-level architecture</small>
      </div>
      <div className="architecture-flow">
        {nodes.map((node, index) => (
          <div className="architecture-step-wrap" key={node.title}>
            <button
              type="button"
              className={`architecture-node ${activeIndex === index ? "is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
            >
              <span className="architecture-node-index">0{index + 1}</span>
              <strong>{node.title}</strong>
              <small>{node.role}</small>
            </button>
            {index < nodes.length - 1 && <ArrowRight className="architecture-arrow" size={17} aria-hidden="true" />}
          </div>
        ))}
      </div>
      <div className="architecture-detail" aria-live="polite">
        <CheckCircle2 size={17} />
        <div>
          <strong>{active.title} — {active.role}</strong>
          <p>{active.detail}</p>
        </div>
      </div>
      <p className="architecture-note">Conceptual system view based on the project implementation and documented stack.</p>
    </section>
  );
}
