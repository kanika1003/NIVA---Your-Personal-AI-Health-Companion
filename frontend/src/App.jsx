
import { useState } from "react";

import {
  HeartPulse,
  MessageCircle,
  Stethoscope,
  Droplet,
  Hospital,
  ShieldCheck,
  ArrowRight,
  MapPin,
  Activity,
  Clock,
  Phone,
  Sparkles,
  Search,
  Menu,
  X,
  FileText,
  ChevronRight,
  Heart,
  LockKeyhole
} from "lucide-react";

import Chatbot from "./pages/Chatbot";
import Doctors from "./pages/Doctors";
import "./style.css";

function App() {
  const [page, setPage] = useState("home");
  const [symptom, setSymptom] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");

  if (page === "chat") {
    return <Chatbot />;
  }

  if (page === "doctors") {
    return (
      <div>
        <button
          className="back-home"
          onClick={() => setPage("home")}
        >
          ← Back to Home
        </button>
        <Doctors />
      </div>
    );
  }

  const services = [
    {
      icon: MessageCircle,
      title: "AI Health Assistant",
      description:
        "Understand your symptoms through a friendly AI conversation.",
      color: "#E2F5EF",
      iconColor: "#078879",
      action: () => setPage("chat"),
      status: "Available",
      active: true
    },
    {
      icon: Stethoscope,
      title: "Find Doctors",
      description:
        "Explore doctors, specialties, hospitals and clinic information.",
      color: "#E8F0FF",
      iconColor: "#426DC1",
      action: () => setPage("doctors"),
      status: "Available",
      active: true
    },
    {
      icon: Droplet,
      title: "Blood Bank Finder",
      description:
        "Search blood banks and find blood groups by location.",
      color: "#FCE9EA",
      iconColor: "#D34E59",
      action: () => setNotice("Blood Bank Finder is coming soon!"),
      status: "Coming Soon",
      active: false
    },
    {
      icon: Hospital,
      title: "Hospital Bed Finder",
      description:
        "Explore hospital bed categories and availability information.",
      color: "#F0EAFE",
      iconColor: "#8057B5",
      action: () => setNotice("Hospital Bed Finder is coming soon!"),
      status: "Coming Soon",
      active: false
    }
  ];

  const closeMenu = () => setMenuOpen(false);

  const startChat = () => {
    setPage("chat");
  };

  return (
    <div className="niva-home">

      <style>{`
        * {
          box-sizing: border-box;
        }

        .niva-home {
          background: #f7faf9;
          color: #183b38;
          min-height: 100vh;
          font-family: Arial, sans-serif;
          overflow: hidden;
        }

        .niva-home button {
          font-family: inherit;
          cursor: pointer;
        }

        .niva-nav {
          height: 76px;
          background: rgba(255,255,255,.96);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 7%;
          position: sticky;
          top: 0;
          z-index: 20;
          border-bottom: 1px solid #e9f0ed;
        }

        .niva-logo {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 25px;
          font-weight: 800;
          color: #078879;
          cursor: pointer;
        }

        .niva-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .niva-links a {
          color: #526b67;
          text-decoration: none;
          font-size: 14px;
          font-weight: 600;
        }

        .niva-links a:hover {
          color: #078879;
        }

        .niva-primary {
          border: 0;
          border-radius: 10px;
          background: #078879;
          color: white;
          padding: 13px 21px;
          font-weight: 700;
          transition: .2s;
        }

        .niva-primary:hover {
          background: #056e63;
          transform: translateY(-2px);
        }

        .niva-menu-button {
          display: none;
          border: 0;
          background: transparent;
          color: #087f72;
        }

        .niva-hero {
          padding: 75px 8% 85px;
          display: grid;
          grid-template-columns: 1.15fr .85fr;
          align-items: center;
          gap: 50px;
          background:
            radial-gradient(circle at 85% 15%, #d4eee7 0, transparent 34%),
            linear-gradient(120deg, #eaf7f3, #f7faf9 65%);
        }

        .niva-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #d9f0e9;
          color: #087f72;
          padding: 9px 14px;
          border-radius: 30px;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1.2px;
        }

        .niva-hero h1 {
          font-size: clamp(40px, 5vw, 64px);
          line-height: 1.1;
          letter-spacing: -2px;
          margin: 25px 0 20px;
          color: #183b38;
        }

        .niva-hero h1 span {
          color: #079987;
        }

        .niva-hero-copy {
          max-width: 560px;
          color: #657b76;
          line-height: 1.8;
          font-size: 16px;
        }

        .niva-search {
          display: flex;
          background: white;
          padding: 7px;
          border-radius: 13px;
          box-shadow: 0 12px 35px #174c4015;
          max-width: 550px;
          margin-top: 28px;
        }

        .niva-search input {
          flex: 1;
          min-width: 0;
          border: 0;
          outline: none;
          padding: 13px;
          color: #183b38;
          font-size: 14px;
        }

        .niva-trust {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #70847e;
          font-size: 12px;
          margin-top: 20px;
        }

        .niva-hero-art {
          min-height: 360px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .niva-art-circle {
          width: 290px;
          height: 290px;
          border-radius: 50%;
          background: linear-gradient(140deg,#d6f0e8,#a9ded0);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #078879;
          box-shadow: 0 25px 70px #087f7220;
        }

        .niva-art-circle svg {
          width: 120px;
          height: 120px;
        }

        .niva-float {
          position: absolute;
          background: white;
          padding: 15px 18px;
          border-radius: 14px;
          box-shadow: 0 12px 35px #183b3815;
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 13px;
          font-weight: 700;
        }

        .niva-float-one {
          top: 38px;
          right: 0;
        }

        .niva-float-two {
          bottom: 35px;
          left: 0;
        }

        .niva-section {
          padding: 75px 8%;
        }

        .niva-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 20px;
          margin-bottom: 32px;
        }

        .niva-section-heading h2 {
          font-size: 30px;
          color: #183b38;
          margin: 0 0 10px;
        }

        .niva-section-heading p {
          color: #73847f;
          line-height: 1.6;
          margin: 0;
        }

        .niva-service-grid {
          display: grid;
          grid-template-columns: repeat(4,1fr);
          gap: 20px;
        }

        .niva-service {
          background: white;
          border: 1px solid #edf2ef;
          border-radius: 19px;
          padding: 25px;
          text-align: left;
          min-height: 245px;
          box-shadow: 0 8px 28px #174c4009;
          transition: .25s;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .niva-service:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 38px #174c4016;
        }

        .niva-service-icon {
          width: 53px;
          height: 53px;
          display: grid;
          place-items: center;
          border-radius: 15px;
          margin-bottom: 22px;
        }

        .niva-service h3 {
          font-size: 17px;
          margin: 0 0 10px;
          color: #183b38;
        }

        .niva-service p {
          font-size: 13px;
          line-height: 1.7;
          color: #74847f;
          margin: 0 0 18px;
        }

        .niva-service-bottom {
          margin-top: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 100%;
          color: #078879;
          font-size: 12px;
          font-weight: 700;
        }

        .niva-status {
          font-size: 10px;
          padding: 6px 8px;
          border-radius: 20px;
          background: #e3f5ed;
          color: #087f72;
        }

        .niva-status-soon {
          background: #f1f1f1;
          color: #747b79;
        }

        .niva-location {
          background: white;
          border: 1px solid #edf2ef;
          border-radius: 20px;
          padding: 32px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .niva-location-icon {
          width: 60px;
          height: 60px;
          display: grid;
          place-items: center;
          border-radius: 17px;
          background: #e2f5ef;
          color: #078879;
          flex-shrink: 0;
        }

        .niva-location p {
          color: #74847f;
          line-height: 1.6;
          font-size: 14px;
          margin-top: 8px;
        }

        .niva-steps {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 22px;
        }

        .niva-step {
          padding: 25px;
          background: #edf7f3;
          border-radius: 17px;
        }

        .niva-step-number {
          color: #078879;
          font-size: 13px;
          font-weight: 800;
        }

        .niva-step h3 {
          margin: 14px 0 10px;
        }

        .niva-step p {
          color: #70847e;
          font-size: 13px;
          line-height: 1.7;
        }

        .niva-emergency {
          margin: 0 8% 75px;
          border-radius: 22px;
          background: #173e3a;
          color: white;
          padding: 35px 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
        }

        .niva-emergency p {
          color: #c6d9d4;
          font-size: 14px;
          line-height: 1.6;
          margin-top: 9px;
        }

        .niva-emergency button {
          border: 1px solid #ffffff55;
          background: transparent;
          color: white;
          padding: 13px 18px;
          border-radius: 10px;
          font-weight: 700;
          white-space: nowrap;
        }

        .niva-footer {
          background: #123b36;
          color: white;
          padding: 40px 8%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
        }

        .niva-footer p {
          color: #c0d5cf;
          font-size: 12px;
          margin-top: 10px;
          line-height: 1.6;
        }

        .niva-notice {
          position: fixed;
          bottom: 25px;
          left: 50%;
          transform: translateX(-50%);
          background: #183b38;
          color: white;
          padding: 15px 22px;
          border-radius: 12px;
          box-shadow: 0 8px 30px #0002;
          z-index: 50;
          display: flex;
          gap: 14px;
          align-items: center;
          max-width: 90%;
        }

        .niva-notice button {
          border: 0;
          background: transparent;
          color: white;
          display: flex;
        }

        .back-home {
          margin: 18px;
          padding: 11px 17px;
          border: 0;
          border-radius: 9px;
          background: #078879;
          color: white;
          font-weight: 700;
        }

        @media(max-width: 950px) {
          .niva-service-grid {
            grid-template-columns: repeat(2,1fr);
          }

          .niva-hero {
            padding-left: 6%;
            padding-right: 6%;
          }
        }

        @media(max-width: 700px) {
          .niva-nav {
            padding: 0 5%;
            height: 68px;
          }

          .niva-menu-button {
            display: block;
          }

          .niva-links {
            display: ${menuOpen ? "flex" : "none"};
            position: absolute;
            top: 68px;
            left: 0;
            right: 0;
            padding: 22px;
            background: white;
            flex-direction: column;
            align-items: stretch;
            gap: 20px;
            box-shadow: 0 12px 20px #0001;
          }

          .niva-nav > .niva-primary {
            display: none;
          }

          .niva-hero {
            grid-template-columns: 1fr;
            padding: 55px 6%;
            gap: 15px;
          }

          .niva-hero h1 {
            font-size: 43px;
          }

          .niva-hero-art {
            min-height: 300px;
          }

          .niva-art-circle {
            width: 220px;
            height: 220px;
          }

          .niva-float-one {
            right: 0;
          }

          .niva-float-two {
            left: 0;
          }

          .niva-section {
            padding: 55px 6%;
          }

          .niva-section-heading {
            align-items: flex-start;
            flex-direction: column;
          }

          .niva-service-grid,
          .niva-steps {
            grid-template-columns: 1fr;
          }

          .niva-location,
          .niva-emergency,
          .niva-footer {
            flex-direction: column;
            align-items: flex-start;
          }

          .niva-emergency {
            margin: 0 6% 55px;
            padding: 28px;
          }
        }
      `}</style>

      {/* NAVBAR */}

      <nav className="niva-nav">

        <div
          className="niva-logo"
          onClick={() => setPage("home")}
        >
          <HeartPulse size={29} />
          NIVA
        </div>

        <div className="niva-links">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
          <a href="#about" onClick={closeMenu}>About</a>

          <button
            className="niva-primary"
            onClick={() => {
              setPage("doctors");
              closeMenu();
            }}
          >
            Find Doctors
          </button>
        </div>

        <button
          className="niva-primary"
          onClick={startChat}
        >
          Get Started
        </button>

        <button
          className="niva-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </nav>

      {/* HERO */}

      <section className="niva-hero" id="home">

        <div>

          <span className="niva-eyebrow">
            <Sparkles size={14} />
            YOUR PERSONAL AI HEALTH COMPANION
          </span>

          <h1>
            Healthcare That
            <br />
            <span>Understands You.</span>
          </h1>

          <p className="niva-hero-copy">
            Your health journey deserves more than guesswork.
            Talk to NIVA, explore healthcare services and take
            your next step with confidence.
          </p>

          <div className="niva-search">
            <Search color="#078879" size={20} />

            <input
              value={symptom}
              onChange={(event) => setSymptom(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") startChat();
              }}
              placeholder="Describe your symptoms or ask NIVA..."
            />

            <button
              className="niva-primary"
              onClick={startChat}
            >
              Ask NIVA <ArrowRight size={17} />
            </button>
          </div>

          <div className="niva-trust">
            <ShieldCheck size={17} />
            Privacy matters. Your health deserves care.
          </div>

        </div>

        <div className="niva-hero-art">

          <div className="niva-art-circle">
            <HeartPulse />
          </div>

          <div className="niva-float niva-float-one">
            <Activity color="#078879" />
            <span>Care that listens</span>
          </div>

          <div className="niva-float niva-float-two">
            <ShieldCheck color="#078879" />
            <span>Guidance you can trust</span>
          </div>

        </div>

      </section>

      {/* SERVICES */}

      <section className="niva-section" id="services">

        <div className="niva-section-heading">
          <div>
            <span className="niva-eyebrow">EXPLORE NIVA</span>
            <h2 style={{ marginTop: 15 }}>
              Healthcare, all in one place.
            </h2>
            <p>
              Discover tools designed to make healthcare easier to access.
            </p>
          </div>
        </div>

        <div className="niva-service-grid">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <button
                className="niva-service"
                key={service.title}
                onClick={service.action}
              >

                <div
                  className="niva-service-icon"
                  style={{
                    background: service.color,
                    color: service.iconColor
                  }}
                >
                  <Icon size={27} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <div className="niva-service-bottom">

                  <span
                    className={
                      service.active
                        ? "niva-status"
                        : "niva-status niva-status-soon"
                    }
                  >
                    {service.status}
                  </span>

                  {service.active
                    ? <ArrowRight size={18} />
                    : <Clock size={17} />
                  }

                </div>

              </button>
            );
          })}

        </div>

      </section>

      {/* LOCATION */}

      <section className="niva-section" style={{ paddingTop: 0 }}>

        <div className="niva-location">

          <div
            className="niva-location-icon"
          >
            <MapPin size={29} />
          </div>

          <div style={{ flex: 1 }}>
            <h2>Healthcare in your city</h2>
            <p>
              Explore doctor and hospital information in Jabalpur.
              More locations will be added as NIVA expands.
            </p>
          </div>

          <button
            className="niva-primary"
            onClick={() => setPage("doctors")}
          >
            Explore Doctors <ChevronRight size={17} />
          </button>

        </div>

      </section>

      {/* HOW IT WORKS */}

      <section className="niva-section" id="how-it-works">

        <div className="niva-section-heading">
          <div>
            <span className="niva-eyebrow">SIMPLE STEPS</span>
            <h2 style={{ marginTop: 15 }}>
              How NIVA works
            </h2>
            <p>
              Start with a question. Find the right next step.
            </p>
          </div>
        </div>

        <div className="niva-steps">

          <div className="niva-step">
            <span className="niva-step-number">01 / SHARE</span>
            <h3>Tell us how you feel</h3>
            <p>
              Describe your symptoms or ask a health-related question
              in your own words.
            </p>
          </div>

          <div className="niva-step">
            <span className="niva-step-number">02 / EXPLORE</span>
            <h3>Understand your options</h3>
            <p>
              Receive general guidance and explore relevant healthcare
              services.
            </p>
          </div>

          <div className="niva-step">
            <span className="niva-step-number">03 / TAKE ACTION</span>
            <h3>Find the right care</h3>
            <p>
              Explore doctor information and contact healthcare providers
              for confirmed appointments.
            </p>
          </div>

        </div>

      </section>

      {/* EMERGENCY INFORMATION */}

      <section className="niva-emergency">

        <div>
          <h2>
            <HeartPulse
              size={23}
              style={{ verticalAlign: "middle", marginRight: 9 }}
            />
            Need emergency medical help?
          </h2>

          <p>
            NIVA is not an emergency service. In India, call 112
            or visit the nearest emergency department for urgent care.
          </p>
        </div>

        <button
          onClick={() => window.open("tel:112")}
        >
          <Phone size={17} style={{ verticalAlign: "middle", marginRight: 7 }} />
          Emergency: 112
        </button>

      </section>

      {/* FOOTER */}

      <footer className="niva-footer" id="about">

        <div>
          <div className="niva-logo" style={{ color: "white" }}>
            <HeartPulse size={27} />
            NIVA
          </div>

          <p>
            Your health, your journey, your companion.
          </p>
        </div>

        <div>
          <p>
            <LockKeyhole
              size={14}
              style={{ verticalAlign: "middle", marginRight: 6 }}
            />
            Your privacy matters.
          </p>

          <p>
            NIVA provides informational guidance and is not a
            replacement for professional medical care.
          </p>
        </div>

      </footer>

      {/* NOTICE */}

      {notice && (
        <div className="niva-notice">
          <span>{notice}</span>

          <button onClick={() => setNotice("")}>
            <X size={18} />
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
