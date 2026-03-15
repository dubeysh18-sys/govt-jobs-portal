import { Check } from 'lucide-react';

export default function LifecycleTimeline({ stages }) {
    return (
        <div className="timeline">
            <div className="timeline-line" />
            {stages.map((stage, i) => (
                <div key={i} className="timeline-item animate-in" style={{ animationDelay: `${i * 0.06}s` }}>
                    <div className={`timeline-dot ${stage.status}`}>
                        {stage.status === 'completed' && <Check size={13} strokeWidth={3} />}
                        {stage.status === 'active' && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'white' }} />}
                    </div>
                    <div className="timeline-content">
                        <div className={`timeline-title ${stage.status === 'upcoming' ? 'muted' : ''}`}>
                            {stage.name}
                            {stage.closesIn && <span className="closes-badge">Closes in {stage.closesIn}</span>}
                        </div>
                        <div className="timeline-date">{stage.date}</div>
                        {stage.status === 'active' && stage.description && (
                            <div className="timeline-active-card">
                                <div className="timeline-active-text">{stage.description}</div>
                                <button className="btn btn-primary btn-block" style={{ marginBottom: 8 }}>
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15,3 21,3 21,9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                                    Link to Apply
                                </button>
                                <button className="btn btn-outline btn-block">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7,10 12,15 17,10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                                    Download Syllabus
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
