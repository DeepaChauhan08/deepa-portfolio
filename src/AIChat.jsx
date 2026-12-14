
import { useState } from "react";

export default function AIChat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "AI Assistant",
      text: "Hi! I'm Deepa's Portfolio Assistant. Ask me about her skills, projects, education or internship interests."
    }
  ]);

  const answers = [
    {
      keywords: ["who", "about", "deepa"],
      answer: "Deepa Chauhan is a B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Brainware University. She is passionate about AI, ML and Data Analytics."
    },
    {
      keywords: ["skill", "technical", "programming", "language"],
      answer: "Deepa's skills include Python, C, JavaScript, React, SQL, MySQL, PostgreSQL, NumPy, Pandas, Matplotlib, Machine Learning and Data Analytics."
    },
    {
      keywords: ["project", "work", "built"],
      answer: "Deepa has worked on three projects: Password Strength Checker using Python and Flask, SmartNotes for handwriting-to-digital conversion, and an AI Chatbot using Python and LLM technology."
    },
    {
      keywords: ["education", "college", "university", "degree"],
      answer: "Deepa is pursuing B.Tech in Computer Science and Engineering (AI & ML) at Brainware University, with expected graduation in 2028. Her current SGPA is 8.93/10."
    },
    {
      keywords: ["internship", "job", "career", "hire", "opportunity"],
      answer: "Deepa is interested in AI & ML Engineering and Data Analytics internship opportunities. She is eager to gain practical experience, collaborate with teams and solve real-world problems."
    },
    {
      keywords: ["contact", "github"],
      answer: "You can explore Deepa's GitHub profile at github.com/DeepaChauhan08. For professional enquiries, please use the Contact section of this portfolio."
    },
    {
      keywords: ["certificate", "certification"],
      answer: "Deepa has completed learning experiences including Google's Introduction to Generative AI Studio and Deloitte Australia's Technology Job Simulation."
    }
  ];

  function sendMessage() {
    if (!message.trim()) return;

    const question = message.toLowerCase();

    const result = answers.find(item =>
      item.keywords.some(word => question.includes(word))
    );

    const reply = result
      ? result.answer
      : "I'm still learning! Try asking about Deepa's skills, projects, education, certifications or internship interests.";

    setMessages(prev => [
      ...prev,
      { role: "You", text: message },
      { role: "AI Assistant", text: reply }
    ]);

    setMessage("");
  }

  return (
    <section className="section" id="ai-assistant">
      <p className="section-label">06 / AI EXPERIENCE</p>
      <h2>Meet My <span className="gradient-text">AI Assistant.</span></h2>

      <div style={{
        maxWidth: "750px",
        margin: "30px auto",
        padding: "25px",
        background: "#11111c",
        border: "1px solid #33334a",
        borderRadius: "18px",
        color: "white"
      }}>
        <h3>✦ Deepa's Portfolio Assistant</h3>
        <p>Ask me anything about Deepa!</p>

        <div style={{
          minHeight: "180px",
          maxHeight: "350px",
          overflowY: "auto",
          margin: "20px 0"
        }}>
          {messages.map((item, index) => (
            <div key={index} style={{
              padding: "12px",
              marginBottom: "12px",
              borderRadius: "10px",
              background: item.role === "You" ? "#28213d" : "#1b1b2b"
            }}>
              <strong>{item.role}</strong>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <input
            value={message}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Ask about Deepa..."
            style={{
              flex: 1,
              minWidth: 0,
              padding: "13px",
              borderRadius: "9px",
              background: "#202033",
              color: "white",
              border: "1px solid #444"
            }}
          />

          <button
            onClick={sendMessage}
            style={{
              padding: "12px 20px",
              borderRadius: "9px",
              background: "#a855f7",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}
          >
            Send
          </button>
        </div>
      </div>
    </section>
  );
}
