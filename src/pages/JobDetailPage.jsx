import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Bookmark, BookmarkCheck, ExternalLink, MapPin, GraduationCap, Users, Clock, Calendar } from 'lucide-react';
import { jobs } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function JobDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toggleFavorite, isFavorite } = useApp();
    const job = jobs.find(j => j.id === id);

    if (!job) {
        return (
            <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: '2rem', marginBottom: 8 }}>🔍</div>
                    <div>Job not found</div>
                    <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/')}>Go Home</button>
                </div>
            </div>
        );
    }

    const details = [
        { label: 'Organization', value: job.org },
        { label: 'Vacancies', value: job.vacancies.toLocaleString() },
        { label: 'Qualification', value: job.qualification },
        { label: 'Subject', value: job.subject },
        { label: 'Age Limit', value: `${job.ageLimit} years` },
        { label: 'Region', value: job.region },
        { label: 'Category', value: job.category },
        { label: 'Application Start', value: job.applicationStart },
        { label: 'Application Deadline', value: job.applicationDeadline },
    ];

    return (
        <div className="page" style={{ paddingBottom: 40 }}>
            <div className="back-header animate-in">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={22} />
                </button>
                <span className="back-header-title">Job Details</span>
                <div style={{ display: 'flex', gap: 4 }}>
                    <button className="back-btn"><Share2 size={18} /></button>
                    <button
                        className="back-btn"
                        onClick={() => toggleFavorite(job.id)}
                        style={{ color: isFavorite(job.id) ? 'var(--primary)' : 'var(--navy)' }}
                    >
                        {isFavorite(job.id) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                    </button>
                </div>
            </div>

            <div className="animate-in animate-in-delay-1">
                <h1 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>{job.title}</h1>
                <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: 16 }}>{job.org}</div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                    <span className="job-card-tag"><Users size={12} /> {job.vacancies} vacancies</span>
                    <span className="job-card-tag"><GraduationCap size={12} /> {job.qualification}</span>
                    <span className="job-card-tag"><MapPin size={12} /> {job.region}</span>
                    <span className={`badge ${job.status === 'open' ? 'badge-primary' : job.status === 'closing' ? 'badge-warning' : 'badge-navy'}`}>
                        {job.status === 'open' ? 'OPEN' : job.status === 'closing' ? 'CLOSING SOON' : 'CLOSED'}
                    </span>
                </div>
            </div>

            <div className="animate-in animate-in-delay-2">
                <div className="detail-section">
                    <div className="detail-section-title">Job Information</div>
                    <div className="card">
                        {details.map((d, i) => (
                            <div key={i} className="detail-row">
                                <span className="detail-label">{d.label}</span>
                                <span className="detail-value">{d.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="animate-in animate-in-delay-3" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <button className="btn btn-primary btn-block">
                    <ExternalLink size={16} /> Apply Now
                </button>
                <button className="btn btn-outline btn-block">
                    <Calendar size={16} /> View Official Notification
                </button>
            </div>

            {/* Share */}
            <div className="animate-in animate-in-delay-4" style={{ marginTop: 24 }}>
                <div className="detail-section-title" style={{ textAlign: 'center' }}>Share this job</div>
                <div className="share-menu">
                    <button className="share-btn" style={{ background: '#25D366', color: 'white' }}>💬</button>
                    <button className="share-btn" style={{ background: '#0088cc', color: 'white' }}>✈️</button>
                    <button className="share-btn" style={{ background: '#0077B5', color: 'white' }}>in</button>
                    <button className="share-btn" style={{ background: '#1DA1F2', color: 'white' }}>🐦</button>
                    <button className="share-btn" style={{ background: '#EA4335', color: 'white' }}>📧</button>
                </div>
            </div>
        </div>
    );
}
