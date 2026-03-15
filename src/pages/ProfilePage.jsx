import { useNavigate } from 'react-router-dom';
import { ChevronRight, Heart, Bell, Shield, HelpCircle, LogOut, Settings, User, BookOpen } from 'lucide-react';
import { currentUser } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function ProfilePage() {
    const navigate = useNavigate();
    const { setIsLoggedIn } = useApp();

    const menuItems = [
        { icon: Heart, label: 'My Favorites', sub: 'Saved exams & jobs', action: () => navigate('/discover') },
        { icon: Bell, label: 'Notification Settings', sub: 'Manage your alerts', action: () => { } },
        { icon: BookOpen, label: 'My Exam Trackers', sub: 'Track your exam progress', action: () => navigate('/') },
        { icon: Settings, label: 'Alert Preferences', sub: 'Custom job alert filters', action: () => { } },
        { icon: Shield, label: 'Privacy & Security', sub: 'Account protection', action: () => { } },
        { icon: HelpCircle, label: 'Help & Support', sub: 'FAQs and contact', action: () => { } },
    ];

    return (
        <div className="page">
            <div className="page-header animate-in" style={{ paddingTop: 24 }}>
                <div className="profile-avatar">
                    {currentUser.name.charAt(0)}
                </div>
                <div className="profile-name">{currentUser.name}</div>
                <div className="profile-email">{currentUser.email}</div>

                {/* Info Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 8 }}>
                    <span className="badge badge-primary">{currentUser.qualification}</span>
                    <span className="badge badge-navy">{currentUser.subject}</span>
                    <span className="badge badge-navy">{currentUser.state}</span>
                </div>
            </div>

            <div className="animate-in animate-in-delay-1">
                {menuItems.map((item, i) => {
                    const Icon = item.icon;
                    return (
                        <div key={i} className="profile-menu-item" onClick={item.action}>
                            <div className="profile-menu-icon"><Icon size={20} /></div>
                            <div className="profile-menu-text">
                                <div className="profile-menu-label">{item.label}</div>
                                <div className="profile-menu-sub">{item.sub}</div>
                            </div>
                            <ChevronRight size={18} color="var(--text-muted)" />
                        </div>
                    );
                })}
            </div>

            <div className="animate-in animate-in-delay-3" style={{ marginTop: 16 }}>
                <button
                    className="profile-menu-item"
                    style={{ width: '100%', color: 'var(--danger-text)', justifyContent: 'center' }}
                    onClick={() => { setIsLoggedIn(false); navigate('/login'); }}
                >
                    <div className="profile-menu-icon" style={{ background: 'var(--danger-bg)', color: 'var(--danger-text)' }}>
                        <LogOut size={20} />
                    </div>
                    <div className="profile-menu-text">
                        <div className="profile-menu-label" style={{ color: 'var(--danger-text)' }}>Logout</div>
                        <div className="profile-menu-sub">Sign out of your account</div>
                    </div>
                    <ChevronRight size={18} color="var(--text-muted)" />
                </button>
            </div>
        </div>
    );
}
