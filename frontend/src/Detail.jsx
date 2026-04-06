import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { toast } from "react-toastify";
import api from "./api/axiosConfig";
import "./Detail.css";

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [reminder, setReminder] = useState(null);
  const [stats, setStats] = useState({ taken: 0, total: 31 });
  const [takenToday, setTakenToday] = useState(false);
  const [takenTime, setTakenTime] = useState(null);

  useEffect(() => {
    const loadReminder = async () => {
      try {
        const res = await api.get('/reminders');
        const found = res.data.find(r => r.id === parseInt(id));
        setReminder(found);
        if (found?.medicine?.id) {
          const s = await api.get(`/stats/monthly/${found.medicine.id}`);
          setStats(s.data);
        }
        // Check today's status
        const todayStr = format(new Date(), "yyyy-MM-dd");
        const dayRes = await api.get(`/reminders/day-status?date=${todayStr}`);
        const myStatus = dayRes.data.find(d => d.reminderId === parseInt(id));
        if (myStatus?.status === "TAKEN") {
          setTakenToday(true);
          if (myStatus.takenAt) {
            const t = new Date(myStatus.takenAt);
            setTakenTime(t.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
          }
        }
      } catch {
        toast.error("Failed to load");
      }
    };
    loadReminder();
  }, [id]);

  const handleTaken = async () => {
    try {
      await api.post(`/reminders/${id}/take`);
      setTakenToday(true);
      setTakenTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      toast.success("✅ Marked as Taken!");
      const s = await api.get(`/stats/monthly/${reminder.medicine.id}`);
      setStats(s.data);
    } catch {
      toast.error("Failed to mark taken");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this reminder?")) return;
    try {
      await api.delete(`/reminders/${id}`);
      await api.delete(`/medicines/${reminder?.medicine?.id}`);
      toast.success("Deleted!");
      navigate("/");
    } catch {
      toast.error("Failed to delete");
    }
  };

  const formatTag = (t) => t?.replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase()) || "";
  const getIcon = (type) => {
    if (type === "INJECTION") return "💉";
    if (type === "TONIC")     return "🧴";
    if (type === "CAPSULE")   return "🟡";
    return "💊";
  };

  if (!reminder) return <div className="loading"><span>Loading...</span></div>;
  const med = reminder.medicine || {};
  const pct = Math.round((stats.taken / stats.total) * 100);

  return (
    <div className="detail-container">
      <div className="detail-header">
        <button className="icon-btn" onClick={() => navigate("/")}>‹</button>
        <button className="icon-btn danger-btn" onClick={handleDelete}>🗑️</button>
      </div>

      <div className="hero-section">
        <div className="hero-emoji">{getIcon(med.type)}</div>
      </div>

      <div className="detail-content">
        <div className="title-row">
          <h1 className="med-title">{med.name}</h1>
          {takenToday && (
            <div className="taken-badge-wrap">
              <span className="taken-badge">✅ Taken</span>
              {takenTime && <span className="taken-at-time">at {takenTime}</span>}
            </div>
          )}
        </div>

        <p className="med-desc">
          Take your medicine consistently.{med.cause ? ` Prescribed for ${med.cause}.` : " Stay healthy!"}
        </p>

        <div className="med-tags">
          <span className={`tag tag-${reminder.scheduleTime?.toLowerCase()}`}>{formatTag(reminder.scheduleTime)}</span>
          {med.type && <span className="tag tag-type">{med.type}</span>}
          {reminder.duration && <span className="tag tag-dur">{reminder.duration?.replaceAll("_", " ")}</span>}
        </div>

        {/* PROGRESS */}
        <div className="progress-section">
          <div className="progress-labels">
            <span>Monthly Progress</span>
            <span className="progress-pct">{pct}%</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        {/* STATS GRID */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">📅</span>
            <div><span className="stat-label">This Month</span><span className="stat-value">{stats.taken}/{stats.total} Taken</span></div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🔄</span>
            <div><span className="stat-label">Frequency</span><span className="stat-value">{reminder.frequency || "Daily"}</span></div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">🏥</span>
            <div><span className="stat-label">Cause</span><span className="stat-value">{med.cause || "—"}</span></div>
          </div>
          <div className="stat-card">
            <span className="stat-icon">⚗️</span>
            <div><span className="stat-label">Cap Size</span><span className="stat-value">{med.capSizeMg ? `${med.capSizeMg} mg` : "—"}</span></div>
          </div>
        </div>

        <button className="primary-btn" onClick={handleTaken} disabled={takenToday}>
          {takenToday ? `✅ Taken at ${takenTime}` : "Mark as Taken"}
        </button>
        <button className="secondary-btn">Edit Schedule</button>
      </div>
    </div>
  );
}

export default Detail;