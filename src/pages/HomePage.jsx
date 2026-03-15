import { useNavigate } from 'react-router-dom';
import { ChevronRight, Shield, Clock, Trophy, TrendingDown } from 'lucide-react';
import { currentUser, actionAlerts, activeTrackers } from '../data/mockData';
import SearchBar from '../components/SearchBar';

export default function HomePage() {
    const navigate = useNavigate();

    const getAlertIcon = (type) => {
        switch (type) {
            case 'admit_card': return <Shield size={22} />;
            case 'deadline': return <Clock size={22} />;
            case 'result': return <Trophy size={22} />;
            default: return <Shield size={22} />;
        }
    };

    const today = new Date();
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dateStr = `${dayNames[today.getDay()]}, ${monthNames[today.getMonth()]} ${today.getDate()}`;

    const hour = today.getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    return (
        <div className="page">
            {/* Greeting */}
            <div className="greeting-section animate-in">
                <div>
                    <div className="greeting-date">{dateStr}</div>
                    <div className="greeting-name">{greeting}, {currentUser.name}</div>
                </div>
                <div className="greeting-avatar" onClick={() => navigate('/profile')}>
                    <span style={{ fontSize: '1.4rem' }}>👤</span>
                    <div className="greeting-avatar-online" />
                </div>
            </div>

            {/* Search */}
            <div className="animate-in animate-in-delay-1">
                <SearchBar />
            </div>

            {/* Action Alerts */}
            <div className="animate-in animate-in-delay-2" style={{ marginBottom: 28 }}>
                <div className="section-header">
                    <span className="section-title" style={{ color: 'var(--primary)', fontWeight: 800 }}>Action Alerts</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--danger-text)' }}>
                        {actionAlerts.length} Urgent
                    </span>
                </div>
                <div className="h-scroll">
                    {actionAlerts.map(alert => (
                        <div key={alert.id} className="alert-card">
                            <div className="alert-card-icon">{getAlertIcon(alert.type)}</div>
                            <span className={`alert-card-badge badge-${alert.badgeType}`}>
                                {alert.badge}
                            </span>
                            <div className="alert-card-title">{alert.title}</div>
                            <div className="alert-card-footer">
                                <span className="alert-card-date">{alert.date}</span>
                                <button className="alert-card-btn">{alert.cta}</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Active Trackers */}
            <div className="animate-in animate-in-delay-3">
                <div className="section-header">
                    <span className="section-title">Active Trackers</span>
                    <button className="section-link" onClick={() => navigate('/discover')}>
                        View All <ChevronRight size={14} />
                    </button>
                </div>
                {activeTrackers.map(tracker => (
                    <div
                        key={tracker.id}
                        className="tracker-card"
                        onClick={() => navigate(`/exam/${tracker.id}`)}
                    >
                        <div className="tracker-card-header">
                            <div>
                                <div className="tracker-card-title">{tracker.title}</div>
                                <div className="tracker-card-org">{tracker.org}</div>
                            </div>
                            {tracker.daysLeft > 0 && (
                                <div className="days-left-badge">
                                    <div className="days-left-num">{tracker.daysLeft}</div>
                                    <div className="days-left-label">Days Left</div>
                                </div>
                            )}
                            {tracker.daysLeft === 0 && (
                                <div style={{ color: 'var(--primary)', padding: 8 }}>
                                    <TrendingDown size={24} />
                                </div>
                            )}
                        </div>
                        <div className="tracker-card-phase">{tracker.phase}</div>
                        <div className="tracker-card-progress">
                            <div className="progress-bar-container" style={{ flex: 1 }}>
                                <div className="progress-bar-fill" style={{ width: `${tracker.progress}%` }} />
                            </div>
                            <span className="tracker-card-pct">{tracker.progress}%</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
