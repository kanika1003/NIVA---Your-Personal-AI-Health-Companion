import { useState } from "react";
import {
  Stethoscope, Search, MapPin, ArrowLeft, Phone,
  Clock, ExternalLink, RefreshCw
} from "lucide-react";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000"
).replace(/\/$/, "");

const specialties = [
  { label: "General Physician", api: "General Physician" },
  { label: "Cardiologist", api: "Cardiology" },
  { label: "Dermatologist", api: "Dermatology" },
  { label: "Neurologist", api: "Neurology" },
  { label: "Gynecologist", api: "Gynecology" },
  { label: "Orthopedic", api: "Orthopedic" }
];

function DoctorCard({ doctor }) {
  return (
    <article className="directory-doctor-card">
      <div className="directory-doctor-top">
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
        <span>{doctor.hospital || "Hospital details unavailable"}<br />
          {doctor.address || "Address not available"}
        </span>
      </div>

      {doctor.hospital_phone && (
        <div className="doctor-detail">
          <Phone size={17} />
          <a href={`tel:${doctor.hospital_phone}`}>{doctor.hospital_phone}</a>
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
          View Profile <ExternalLink size={15} />
        </a>
      )}

      <p className="doctor-source">
        Source: {doctor.source || "Directory listing"}
      </p>
    </article>
  );
}

export default function Doctors() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const filtered = specialties.filter(item =>
    item.label.toLowerCase().includes(search.toLowerCase())
  );

  const searchDoctors = async (specialty) => {
    setSelected(specialty);
    setDoctors([]);
    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE}/api/doctors?specialty=${encodeURIComponent(specialty.api)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load doctors.");
      }

      const results = Array.isArray(data)
        ? data
        : data.doctors || data.results || [];

      setDoctors(results);
    } catch (err) {
      setError(err.message || "Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="doctors-page">
      <div className="doctors-header">
        <div className="doctors-header-icon">
          <Stethoscope size={30} />
        </div>
        <p className="doctors-eyebrow">NIVA CARE DIRECTORY</p>
        <h1>Find the Right Doctor</h1>
        <p>Explore medical specialists and find care in your city.</p>
      </div>

      <div className="doctors-search">
        <Search size={20} />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search a medical specialty..."
        />
      </div>

      <div className="doctors-location">
        <MapPin size={18} />
        <span>Jabalpur, Madhya Pradesh</span>
      </div>

      <section className="specialty-section">
        <div className="section-heading">
          <div>
            <h2>Browse Specialties</h2>
            <p>Select a specialty to view available listings.</p>
          </div>
        </div>

        <div className="specialty-grid">
          {filtered.map(item => (
            <button
              className={`specialty-card ${selected?.label === item.label ? "active" : ""}`}
              key={item.label}
              onClick={() => searchDoctors(item)}
            >
              <div className="specialty-icon">
                <Stethoscope size={25} />
              </div>
              <h3>{item.label}</h3>
              <p>Explore specialists <span>→</span></p>
            </button>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="doctors-empty">No matching specialty found.</p>
        )}
      </section>

      {selected && (
        <section className="doctor-list-section">
          <div className="doctor-list-heading">
            <div>
              <p className="doctors-eyebrow">SPECIALIST DIRECTORY</p>
              <h2>{selected.label}</h2>
            </div>
            <button
              className="clear-selection"
              onClick={() => {
                setSelected(null);
                setDoctors([]);
                setError("");
              }}
            >
              <ArrowLeft size={16} /> All specialties
            </button>
          </div>

          {loading && (
            <div className="doctors-status">
              <RefreshCw size={20} className="spin-icon" />
              Finding doctors...
            </div>
          )}

          {!loading && error && (
            <div className="doctors-error">{error}</div>
          )}

          {!loading && !error && doctors.length === 0 && (
            <div className="doctors-empty">
              No doctor listings found for this specialty yet.
              Please try another specialty.
            </div>
          )}

          {!loading && doctors.length > 0 && (
            <>
              <p className="doctor-count">
                {doctors.length} doctor listing{doctors.length !== 1 ? "s" : ""} found
              </p>
              <div className="directory-doctor-grid">
                {doctors.map((doctor, index) => (
                  <DoctorCard key={doctor.id || index} doctor={doctor} />
                ))}
              </div>
              <p className="availability-note">
                Please contact the hospital to confirm doctor availability,
                timings and appointment details. Listings are not live availability.
              </p>
            </>
          )}
        </section>
      )}
    </div>
  );
}