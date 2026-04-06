import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "./api/axiosConfig";
import "./AddMedicine.css";

const SCHEDULES = ["AFTER_BREAKFAST", "AFTER_LUNCH", "AFTER_DINNER"];
const TYPES = [
  { label: "Tablet",   value: "TABLET",    icon: "💊" },
  { label: "Capsule",  value: "CAPSULE",   icon: "🟡" },
  { label: "Injection",value: "INJECTION", icon: "💉" },
  { label: "Tonic",    value: "TONIC",     icon: "🧴" },
];
const DURATIONS = [
  { label: "2 Days",   value: "2_DAYS" },
  { label: "3 Days",   value: "3_DAYS" },
  { label: "1 Week",   value: "1_WEEK" },
  { label: "2 Weeks",  value: "2_WEEKS" },
  { label: "1 Month",  value: "1_MONTH" },
  { label: "3 Months", value: "3_MONTHS" },
];
const FREQUENCIES = ["DAILY", "WEEKLY"];

function AddMedicine() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [type, setType] = useState("TABLET");
  const [cause, setCause] = useState("");
  const [capSizeMg, setCapSizeMg] = useState("");
  const [scheduleTime, setScheduleTime] = useState("AFTER_BREAKFAST");
  const [duration, setDuration] = useState("1_WEEK");
  const [frequency, setFrequency] = useState("DAILY");
  const [loading, setLoading] = useState(false);

  const formatTag = (t) => t.replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase());

  // Compute endDate based on duration
  const computeEndDate = (dur) => {
    const today = new Date();
    const map = {
      "2_DAYS":   2,
      "3_DAYS":   3,
      "1_WEEK":   7,
      "2_WEEKS":  14,
      "1_MONTH":  30,
      "3_MONTHS": 90,
    };
    const days = map[dur] || 7;
    const end = new Date(today);
    end.setDate(today.getDate() + days);
    return end.toISOString().split("T")[0];
  };

  const handleSubmit = async () => {
    if (!name.trim()) { toast.error("Medicine name is required"); return; }
    setLoading(true);
    try {
      const medRes = await api.post('/medicines', { name, type, cause, capSizeMg });
      await api.post('/reminders', {
        medicine: { id: medRes.data.id },
        scheduleTime,
        duration,
        frequency,
        startDate: new Date().toISOString().split("T")[0],
        endDate: computeEndDate(duration),
      });
      toast.success("🎉 Reminder added!");
      navigate("/");
    } catch {
      toast.error("Failed to add reminder");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-container">
      <div className="add-header">
        <button className="icon-btn-sm" onClick={() => navigate("/")}>‹</button>
        <h2 className="add-title">New Reminder</h2>
        <span style={{ fontSize: "22px" }}>🔔</span>
      </div>

      <div className="hero-sm">🩺</div>

      <div className="add-content">
        <label className="input-label">Medicine Name</label>
        <input className="styled-input" placeholder="e.g. Paracetamol XL2" value={name} onChange={e => setName(e.target.value)} />

        <div className="row-fields">
          <div className="field">
            <label className="input-label">Cause</label>
            <input className="styled-input" placeholder="e.g. High Fever" value={cause} onChange={e => setCause(e.target.value)} />
          </div>
          <div className="field">
            <label className="input-label">Cap Size (mg)</label>
            <input className="styled-input" placeholder="e.g. 120" value={capSizeMg} onChange={e => setCapSizeMg(e.target.value)} />
          </div>
        </div>

        <label className="input-label">Type</label>
        <div className="type-selector">
          {TYPES.map(t => (
            <button key={t.value} className={`type-btn ${type === t.value ? "type-active" : ""}`} onClick={() => setType(t.value)}>
              <span className="type-icon">{t.icon}</span>
              <span className="type-label">{t.label}</span>
            </button>
          ))}
        </div>

        <label className="input-label">Time &amp; Schedule</label>
        <div className="chip-row">
          {SCHEDULES.map(s => (
            <button key={s} className={`chip ${scheduleTime === s ? "chip-active" : ""}`} onClick={() => setScheduleTime(s)}>
              {formatTag(s)}
            </button>
          ))}
        </div>

        <label className="input-label">Duration</label>
        <div className="chip-row">
          {DURATIONS.map(d => (
            <button key={d.value} className={`chip ${duration === d.value ? "chip-active" : ""}`} onClick={() => setDuration(d.value)}>
              {d.label}
            </button>
          ))}
        </div>

        <label className="input-label">Frequency</label>
        <div className="chip-row">
          {FREQUENCIES.map(f => (
            <button key={f} className={`chip ${frequency === f ? "chip-active" : ""}`} onClick={() => setFrequency(f)}>
              🔄 {f}
            </button>
          ))}
        </div>

        <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? "Adding..." : "Add Reminder"}
        </button>
      </div>
    </div>
  );
}

export default AddMedicine;