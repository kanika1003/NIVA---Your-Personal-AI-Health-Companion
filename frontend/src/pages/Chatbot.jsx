import { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  HeartPulse, Send, ArrowLeft, Bot, User, ShieldCheck,
  Stethoscope, MapPin, Phone, ExternalLink, Clock
} from "lucide-react";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000"
).replace(/\/$/, "");

function DoctorCard({ doctor }) {
  return (
    <div className="doctor-result-card">
      <div className="doctor-card-heading">
        <div className="doctor-icon"><Stethoscope size={23} /></div>
        <div>
          <h3>{doctor.name}</h3>
          <p>{doctor.designation || doctor.specialty}</p>
        </div>
      </div>

      <div className="doctor-detail">
        <Stethoscope size={17} />
        <span>{doctor.specialty}</span>
      </div>

      <div className="doctor-detail">
        <MapPin size={17} />
        <span>{doctor.hospital}<br />{doctor.address}</span>
      </div>

      {doctor.hospital_phone && (
        <div className="doctor-detail">
          <Phone size={17} />
          <a href={`tel:${doctor.hospital_phone}`}>
            {doctor.hospital_phone}
          </a>
        </div>
      )}

      {doctor.timings && (
        <div className="doctor-detail">
          <Clock size={17} />
          <span>{doctor.timings}</span>
        </div>
      )}

      {doctor.profile && (
        <a
          className="doctor-profile-link"
          href={doctor.profile}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Doctor Profile <ExternalLink size={15} />
        </a>
      )}

      <p className="doctor-source">
        Source: {doctor.source || "Directory listing"}
      </p>
    </div>
  );
}

export default function Chatbot() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! 👋 I'm NIVA, your personal health companion. Tell me how you're feeling today."
    }
  ]);

  const sendMessage = async () => {
    const text = message.trim();

    if (!text || loading) return;

    const history = messages;

    setMessages(prev => [...prev, { sender: "user", text }]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Server error");
      }

      setMessages(prev => [
        ...prev,
        {
          sender: "bot",
          text: data.reply || "I couldn't generate a response. Please try again.",
          doctors: data.doctors || []
        }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          sender: "bot",
          text: `Sorry! I couldn't connect to NIVA. ${error.message}`
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-page">
      <header className="chat-header">
        <button className="back-btn" onClick={() => window.location.reload()}>
          <ArrowLeft size={19} /> Home
        </button>

        <div className="chat-brand">
          <HeartPulse size={29} />
          <div>
            <h2>NIVA</h2>
            <p>Your AI Health Companion</p>
          </div>
        </div>

        <div className="chat-secure">
          <ShieldCheck size={23} />
          <span>Health Assistant</span>
        </div>
      </header>

      <main className="chat-area">
        <div className="chat-welcome">
          <div className="bot-avatar"><Bot size={29} /></div>
          <h2>How can I help you today?</h2>
          <p>Share your symptoms or search for doctors.</p>
        </div>

        {messages.map((item, index) => (
          <div key={index} className={`message-row ${item.sender}`}>
            <div className="message-avatar">
              {item.sender === "bot" ? <Bot size={19} /> : <User size={19} />}
            </div>

            <div className="message-content">
              <div className="message-bubble">
                {item.sender === "bot"
                  ? <ReactMarkdown>{item.text}</ReactMarkdown>
                  : item.text}
              </div>

              {item.doctors?.length > 0 && (
                <div className="doctor-results">
                  <h3><Stethoscope size={20} /> Doctor Search Results</h3>

                  {item.doctors.map((doctor, doctorIndex) => (
                    <DoctorCard key={doctor.id || doctorIndex} doctor={doctor} />
                  ))}

                  <p className="availability-note">
                    Please call the hospital to confirm current availability,
                    appointment timings and fees. Listed timings are not live availability.
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="message-row bot">
            <div className="message-avatar"><Bot size={19} /></div>
            <div className="message-bubble typing">NIVA is thinking...</div>
          </div>
        )}

        <div id="chat-end" />
      </main>

      <div className="chat-bottom">
        <div className="chat-input">
          <input
            value={message}
            disabled={loading}
            onChange={e => setMessage(e.target.value)}
            onKeyDown={e => {
              if (e.key === "Enter") sendMessage();
            }}
            placeholder="Describe symptoms or search doctors..."
          />

          <button onClick={sendMessage} disabled={loading || !message.trim()}>
            <Send size={19} />
          </button>
        </div>

        <p>
          NIVA provides informational guidance, not a medical diagnosis.
          Seek urgent medical care for emergencies.
        </p>
      </div>
    </div>
  );
}