import { useState } from 'react';
import { FileText, MoreVertical } from 'lucide-react';
import { downloads } from '../data/mockData';

const tabConfig = [
    { key: 'officialDocs', label: 'Official Docs' },
    { key: 'admitCards', label: 'My Admit Cards' },
    { key: 'results', label: 'Results' },
];

export default function DownloadsPage() {
    const [activeTab, setActiveTab] = useState('officialDocs');
    const files = downloads[activeTab] || [];

    return (
        <div className="page">
            <div className="page-header animate-in" style={{ textAlign: 'center' }}>
                <h1 className="page-title">Downloads</h1>
            </div>

            <div className="tabs animate-in animate-in-delay-1">
                {tabConfig.map(tab => (
                    <button
                        key={tab.key}
                        className={`tab ${activeTab === tab.key ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.key)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="animate-in animate-in-delay-2">
                {files.length === 0 && (
                    <div style={{ textAlign: 'center', padding: 60, color: 'var(--text-muted)' }}>
                        <FileText size={40} style={{ marginBottom: 12, opacity: 0.4 }} />
                        <div style={{ fontSize: '0.9rem' }}>No files yet</div>
                    </div>
                )}
                {files.map(file => (
                    <div key={file.id} className="file-item">
                        <div className="file-icon">
                            <FileText size={22} />
                        </div>
                        <div className="file-info">
                            <div className="file-name">{file.name}</div>
                            <div className="file-size">{file.size}</div>
                        </div>
                        <button className="file-menu">
                            <MoreVertical size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
