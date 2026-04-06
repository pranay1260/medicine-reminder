import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { format, addDays, startOfWeek } from "date-fns";
import { toast } from "react-toastify";
import api from "./api/axiosConfig";
import "./App.css";

function Home() {
  const [reminders, setReminders] = useState([]);
  const [activeTab, setActiveTab] = useState("Today");
  const [search, setSearch] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [dayStatus, setDayStatus] = useState([]);
  const [summary, setSummary] = useState({ totalReminders: 0, taken: 0, missed: 0 });
  const navigate = useNavigate();
  const notifiedRef = useRef(new Set());

  const loadData = async () => {
    try {
      const [remRes, sumRes] = await Promise.all([
        api.get('/reminders'),
        api.get('/reminders/tracking-summary')
      ]);
      setReminders(remRes.data);
      setSummary(sumRes.data);
    } catch {
      toast.error("Failed to load data");
    }
  };

  const loadDayStatus = async (date) => {
    try {
      const res = await api.get(`/reminders/day-status?date=${date}`);
      setDayStatus(res.data);
    } catch {
      setDayStatus([]);
    }
  };

  useEffect(() => {
    loadData();
    loadDayStatus(selectedDate);
  }, []);

  const handleDayClick = (dateStr) => {
    setSelectedDate(dateStr);
    loadDayStatus(dateStr);
  };

  // Browser notifications
  useEffect(() => {
    if (Notification.permission !== "granted") Notification.requestPermission();
    const check = () => {
      const hour = new Date().getHours();
      reminders.forEach(r => {
        const key = `${r.id}-${format(new Date(), 'yyyy-MM-dd')}`;
        if (notifiedRef.current.has(key)) return;
        const s = r.scheduleTime;
        let shouldNotify = false;
        if (s === "AFTER_BREAKFAST" && hour >= 8  && hour < 10) shouldNotify = true;
        if (s === "AFTER_LUNCH"     && hour >= 13 && hour < 15) shouldNotify = true;
        if (s === "AFTER_DINNER"    && hour >= 20 && hour < 22) shouldNotify = true;
        if (shouldNotify && Notification.permission === "granted") {
          new Notification("💊 Medicine Reminder", { body: `Time to take ${r.medicine?.name}!` });
          toast.info(`💊 Time for ${r.medicine?.name}!`);
          notifiedRef.current.add(key);
        }
      });
    };
    check();
    const interval = setInterval(check, 60000);
    return () => clearInterval(interval);
  }, [reminders]);

  const handleDelete = async (e, reminderId, medId) => {
    e.stopPropagation();
    setOpenMenu(null);
    if (!window.confirm("Delete this medicine?")) return;
    try {
      await api.delete(`/reminders/${reminderId}`);
      await api.delete(`/medicines/${medId}`);
      toast.success("Medicine deleted!");
      loadData();
      loadDayStatus(selectedDate);
    } catch {
      toast.error("Failed to delete");
    }
  };

  const formatTag = (tag) => tag?.replaceAll("_", " ").replace(/\b\w/g, c => c.toUpperCase()) || "";
  const getIcon = (type) => {
    if (type === "INJECTION") return "💉";
    if (type === "TONIC")     return "🧴";
    if (type === "CAPSULE")   return "🟡";
    return "💊";
  };
  const getTagClass = (t) => {
    if (t === "AFTER_BREAKFAST") return "tag tag-after_breakfast";
    if (t === "AFTER_LUNCH")     return "tag tag-after_lunch";
    if (t === "AFTER_DINNER")    return "tag tag-after_dinner";
    return "tag";
  };

  // Calendar
  const today = format(new Date(), "yyyy-MM-dd");
  const start = startOfWeek(new Date());
  const weekDays = Array.from({ length: 7 }).map((_, i) => ({
    day:    format(addDays(start, i), "EEE"),
    dayNum: format(addDays(start, i), "d"),
    full:   format(addDays(start, i), "yyyy-MM-dd"),
  }));

  const isSelectedToday = selectedDate === today;
  const filtered = reminders.filter(r =>
    r.medicine?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container" onClick={() => setOpenMenu(null)}>
      {/* HEADER */}
      <header className="header">
        <div>
          <p className="header-sub">Good Morning 👋</p>
          <h1 className="main-title">Medicines<br /><span>Reminder</span></h1>
        </div>
        <div className="bell-icon">🔔</div>
      </header>

      {/* TRACKING SUMMARY CARDS */}
      <div className="summary-row">
        <div className="summary-card summary-pink">
          <span className="summary-icon">✅</span>
          <span className="summary-num">{summary.taken}</span>
          <span className="summary-label">Taken</span>
        </div>
        <div className="summary-card summary-red">
          <span className="summary-icon">❌</span>
          <span className="summary-num">{summary.missed}</span>
          <span className="summary-label">Missed</span>
        </div>
        <div className="summary-card summary-purple">
          <span className="summary-icon">💊</span>
          <span className="summary-num">{summary.totalReminders}</span>
          <span className="summary-label">Total</span>
        </div>
      </div>

      {/* CALENDAR STRIP */}
      <div className="calendar-strip">
        <div className="calendar-row">
          {weekDays.map((d, i) => (
            <div
              key={i}
              className={`day-item ${d.full === selectedDate ? "day-active" : ""}`}
              onClick={() => handleDayClick(d.full)}
            >
              <span className="day-label">{d.day}</span>
              <span className="day-num">{d.dayNum}</span>
            </div>
          ))}
        </div>
      </div>

      {/* DAY STATUS PANEL (shown when non-today selected) */}
      {dayStatus.length > 0 && (
        <div className="day-status-panel">
          <h3 className="day-status-title">
            {isSelectedToday ? "📅 Today's Status" : `📅 Status: ${selectedDate}`}
          </h3>
          <div className="day-status-list">
            {dayStatus.map((item, i) => (
              <div key={i} className="day-status-item">
                <div className="day-status-left">
                  <span className="day-status-name">{item.medicineName}</span>
                  <span className={`tag tag-${item.scheduleTime?.toLowerCase()}`}>{formatTag(item.scheduleTime)}</span>
                </div>
                <div className="day-status-right">
                  {item.status === "TAKEN" ? (
                    <span className="status-taken">
                      ✅ Taken
                      {item.takenAt && <span className="taken-time"> at {new Date(item.takenAt).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>}
                    </span>
                  ) : item.status === "MISSED" ? (
                    <span className="status-missed">❌ Missed</span>
                  ) : (
                    <span className="status-pending">⏳ Pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TABS */}
      <div className="tabs">
        {["Today", "Week", "Month"].map(t => (
          <button key={t} className={`tab ${activeTab === t ? "tab-active" : ""}`} onClick={() => setActiveTab(t)}>{t}</button>
        ))}
      </div>

      {/* SEARCH */}
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search medicines..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* MEDICINE LIST */}
      <div className="medicine-list">
        {filtered.length === 0 && (
          <div className="empty-state">
            <p>💊</p>
            <p>No medicines found</p>
            <button className="primary-btn-sm" onClick={() => navigate("/add")}>Add First Medicine</button>
          </div>
        )}
        {filtered.map(r => (
          <div className="med-card" key={r.id} onClick={() => navigate(`/detail/${r.id}`)}>
            <div className={`med-icon-wrap type-${r.medicine?.type?.toLowerCase()}`}>
              <span>{getIcon(r.medicine?.type)}</span>
            </div>
            <div className="med-content">
              <div className="med-header-row">
                <h3 className="med-name">{r.medicine?.name}</h3>
                <div className="menu-wrap" onClick={e => e.stopPropagation()}>
                  <button className="menu-btn" onClick={() => setOpenMenu(openMenu === r.id ? null : r.id)}>⋮</button>
                  {openMenu === r.id && (
                    <div className="dropdown">
                      <button className="dropdown-item" onClick={() => navigate(`/detail/${r.id}`)}>📋 View</button>
                      <button className="dropdown-item delete" onClick={(e) => handleDelete(e, r.id, r.medicine?.id)}>🗑️ Delete</button>
                    </div>
                  )}
                </div>
              </div>
              <div className="med-tags">
                <span className={getTagClass(r.scheduleTime)}>{formatTag(r.scheduleTime)}</span>
                {r.frequency && <span className="tag tag-freq">{r.frequency}</span>}
                {r.duration && <span className="tag tag-dur">{r.duration?.replaceAll("_", " ")}</span>}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM NAV */}
      <nav className="bottom-nav">
        <button className="nav-item active-nav">🏠<span>Home</span></button>
        <button className="nav-item">📅<span>Calendar</span></button>
        <button className="nav-item">📋<span>Notes</span></button>
        <button className="nav-item">👤<span>Profile</span></button>
      </nav>

      <button className="fab-add" onClick={() => navigate("/add")}>+</button>
    </div>
  );
}

export default Home;