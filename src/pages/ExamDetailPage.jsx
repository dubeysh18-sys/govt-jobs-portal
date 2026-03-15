import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Bookmark, BookmarkCheck } from 'lucide-react';
import { exams } from '../data/mockData';
import { useApp } from '../context/AppContext';
import LifecycleTimeline from '../components/LifecycleTimeline';

export default function ExamDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toggleFavorite, isFavorite } = useApp();
    const exam = exams.find(e => e.id === id);

    if (!exam) {
        return (
            <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                    <div style={{ fontSize: '2rem', marginBottom: 8 }}>🔍</div>
                    <div>Exam not found</div>
                    <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => navigate('/')}>Go Home</button>
                </div>
            </div>
        );
    }

    return (
        <div className="page" style={{ paddingBottom: 40 }}>
            <div className="back-header animate-in">
                <button className="back-btn" onClick={() => navigate(-1)}>
                    <ArrowLeft size={22} />
                </button>
                <span className="back-header-title">Exam Tracker</span>
                <div style={{ display: 'flex', gap: 4 }}>
                    <button className="back-btn" onClick={() => { }}>
                        <Share2 size={18} />
                    </button>
                    <button
                        className={`back-btn ${isFavorite(exam.id) ? '' : ''}`}
                        onClick={() => toggleFavorite(exam.id)}
                        style={{ color: isFavorite(exam.id) ? 'var(--primary)' : 'var(--navy)' }}
                    >
                        {isFavorite(exam.id) ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}
                    </button>
                </div>
            </div>

            <div className="exam-detail-header animate-in animate-in-delay-1">
                <div className="exam-detail-dept">DEPT: {exam.dept}</div>
                <h1 className="exam-detail-title">{exam.title}</h1>
                <div className="exam-detail-stats">
                    <div className="exam-stat-card">
                        <div className="exam-stat-label">Total Vacancies</div>
                        <div className="exam-stat-value">{exam.totalVacancies.toLocaleString()}</div>
                    </div>
                    <div className="exam-stat-card">
                        <div className="exam-stat-label">Current Phase</div>
                        <div className="exam-stat-value phase">{exam.currentPhase}</div>
                    </div>
                </div>
            </div>

            <div className="animate-in animate-in-delay-2">
                <div className="lifecycle-title">Lifecycle Timeline</div>
                <LifecycleTimeline stages={exam.stages} />
            </div>
        </div>
    );
}
