import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SlidersHorizontal, Bookmark, BookmarkCheck, MapPin, GraduationCap, Users, Clock, X } from 'lucide-react';
import { jobs, exams, categories, qualifications, subjects, regions } from '../data/mockData';
import { useApp } from '../context/AppContext';
import SearchBar from '../components/SearchBar';

export default function DiscoverPage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [showFilters, setShowFilters] = useState(false);
    const [view, setView] = useState('jobs'); // 'jobs' | 'exams'
    const [filterQual, setFilterQual] = useState('');
    const [filterSubject, setFilterSubject] = useState('');
    const { toggleFavorite, isFavorite } = useApp();
    const navigate = useNavigate();

    const filteredJobs = jobs.filter(job => {
        if (activeCategory !== 'All' && !job.category.toLowerCase().includes(activeCategory.toLowerCase().replace(' govt', ''))) return false;
        if (filterQual && job.qualification !== filterQual) return false;
        if (filterSubject && filterSubject !== 'Any' && job.subject !== filterSubject) return false;
        return true;
    });

    const filteredExams = exams.filter(exam => {
        if (activeCategory !== 'All') {
            const cat = activeCategory.toLowerCase().replace(' govt', '');
            if (!exam.category.toLowerCase().includes(cat) && !exam.dept.toLowerCase().includes(cat)) return false;
        }
        if (filterQual && exam.qualification !== filterQual) return false;
        return true;
    });

    return (
        <div className="page">
            <div className="page-header animate-in">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 className="page-title">Discover</h1>
                    <button
                        onClick={() => setShowFilters(true)}
                        style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 'var(--radius-full)', background: 'var(--bg-input)', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600 }}
                    >
                        <SlidersHorizontal size={16} /> Filters
                    </button>
                </div>
            </div>

            <div className="animate-in animate-in-delay-1">
                <SearchBar />
            </div>

            {/* Toggle */}
            <div className="tabs animate-in animate-in-delay-1" style={{ marginBottom: 16 }}>
                <button className={`tab ${view === 'jobs' ? 'active' : ''}`} onClick={() => setView('jobs')}>Jobs</button>
                <button className={`tab ${view === 'exams' ? 'active' : ''}`} onClick={() => setView('exams')}>Exams</button>
            </div>

            {/* Category Pills */}
            <div className="pills animate-in animate-in-delay-2">
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={`pill ${activeCategory === cat ? 'active' : ''}`}
                        onClick={() => setActiveCategory(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Results */}
            {view === 'jobs' && (
                <div className="animate-in animate-in-delay-3">
                    {filteredJobs.length === 0 && (
                        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                            No jobs match your filters
                        </div>
                    )}
                    {filteredJobs.map(job => (
                        <div key={job.id} className="job-card" onClick={() => navigate(`/job/${job.id}`)}>
                            <div className="job-card-header">
                                <div className="job-card-title">{job.title}</div>
                                <button
                                    className={`bookmark-btn ${isFavorite(job.id) ? 'active' : ''}`}
                                    onClick={(e) => { e.stopPropagation(); toggleFavorite(job.id); }}
                                >
                                    {isFavorite(job.id) ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                                </button>
                            </div>
                            <div className="job-card-org">{job.org}</div>
                            <div className="job-card-meta">
                                <span className="job-card-tag"><Users size={12} /> {job.vacancies} vacancies</span>
                                <span className="job-card-tag"><GraduationCap size={12} /> {job.qualification}</span>
                                <span className="job-card-tag"><MapPin size={12} /> {job.region}</span>
                            </div>
                            <div className="job-card-footer">
                                <span className="job-card-deadline">
                                    <Clock size={13} />
                                    {job.status === 'open' ? `Apply by ${job.applicationDeadline}` :
                                        job.status === 'closing' ? 'Closing soon!' : 'Deadline passed'}
                                </span>
                                <span className={`badge ${job.status === 'open' ? 'badge-primary' : job.status === 'closing' ? 'badge-warning' : 'badge-navy'}`}>
                                    {job.status === 'open' ? 'OPEN' : job.status === 'closing' ? 'CLOSING' : 'CLOSED'}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {view === 'exams' && (
                <div className="animate-in animate-in-delay-3">
                    {filteredExams.length === 0 && (
                        <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)' }}>
                            No exams match your filters
                        </div>
                    )}
                    {filteredExams.map(exam => (
                        <div key={exam.id} className="job-card" onClick={() => navigate(`/exam/${exam.id}`)}>
                            <div className="job-card-header">
                                <div className="job-card-title">{exam.title}</div>
                                <button
                                    className={`bookmark-btn ${isFavorite(exam.id) ? 'active' : ''}`}
                                    onClick={(e) => { e.stopPropagation(); toggleFavorite(exam.id); }}
                                >
                                    {isFavorite(exam.id) ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                                </button>
                            </div>
                            <div className="job-card-org">{exam.org}</div>
                            <div className="job-card-meta">
                                <span className="job-card-tag"><Users size={12} /> {exam.totalVacancies} vacancies</span>
                                <span className="job-card-tag"><GraduationCap size={12} /> {exam.qualification}</span>
                                <span className="job-card-tag">{exam.dept}</span>
                            </div>
                            <div className="job-card-footer">
                                <span className="tracker-card-phase" style={{ fontSize: '0.78rem' }}>{exam.currentPhase}</span>
                                <span className="badge badge-primary">{exam.currentPhase.toUpperCase()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Filter Panel */}
            <div className={`filter-overlay ${showFilters ? 'open' : ''}`} onClick={() => setShowFilters(false)}>
                <div className="filter-panel" onClick={e => e.stopPropagation()}>
                    <div className="filter-panel-header">
                        <span className="filter-panel-title">Filters</span>
                        <button onClick={() => setShowFilters(false)} style={{ padding: 4 }}>
                            <X size={20} color="var(--text-secondary)" />
                        </button>
                    </div>

                    <div className="filter-group">
                        <div className="filter-group-title">Qualification</div>
                        <div className="filter-options">
                            {qualifications.map(q => (
                                <button key={q} className={`filter-chip ${filterQual === q ? 'selected' : ''}`}
                                    onClick={() => setFilterQual(filterQual === q ? '' : q)}>{q}</button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <div className="filter-group-title">Subject / Stream</div>
                        <div className="filter-options">
                            {subjects.map(s => (
                                <button key={s} className={`filter-chip ${filterSubject === s ? 'selected' : ''}`}
                                    onClick={() => setFilterSubject(filterSubject === s ? '' : s)}>{s}</button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-group">
                        <div className="filter-group-title">Region</div>
                        <div className="filter-options">
                            {regions.map(r => (
                                <button key={r} className={`filter-chip ${filterSubject === r ? 'selected' : ''}`}
                                    onClick={() => { }}>{r}</button>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                        <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => { setFilterQual(''); setFilterSubject(''); }}>Reset</button>
                        <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => setShowFilters(false)}>Apply Filters</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
