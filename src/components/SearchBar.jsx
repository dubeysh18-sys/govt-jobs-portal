import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { exams, jobs } from '../data/mockData';

export default function SearchBar() {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [results, setResults] = useState([]);
    const inputRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (query.trim().length < 2) { setResults([]); return; }
        const q = query.toLowerCase();
        const examResults = exams
            .filter(e => e.title.toLowerCase().includes(q) || e.org.toLowerCase().includes(q) || e.dept.toLowerCase().includes(q))
            .map(e => ({ id: e.id, title: e.title, sub: e.org, type: 'exam' }));
        const jobResults = jobs
            .filter(j => j.title.toLowerCase().includes(q) || j.org.toLowerCase().includes(q) || j.category.toLowerCase().includes(q) || j.qualification.toLowerCase().includes(q))
            .map(j => ({ id: j.id, title: j.title, sub: j.org, type: 'job' }));
        setResults([...examResults, ...jobResults].slice(0, 6));
    }, [query]);

    const handleSelect = (item) => {
        setQuery('');
        setIsOpen(false);
        if (item.type === 'exam') navigate(`/exam/${item.id}`);
        else navigate(`/job/${item.id}`);
    };

    return (
        <div className="search-container">
            <Search className="search-icon" size={20} />
            <input
                ref={inputRef}
                type="text"
                className="search-input"
                placeholder="Search exams, jobs, organizations..."
                value={query}
                onChange={e => { setQuery(e.target.value); setIsOpen(true); }}
                onFocus={() => setIsOpen(true)}
                onBlur={() => setTimeout(() => setIsOpen(false), 200)}
            />
            {query && (
                <button
                    style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', padding: 4 }}
                    onClick={() => { setQuery(''); inputRef.current?.focus(); }}
                >
                    <X size={16} />
                </button>
            )}
            {isOpen && results.length > 0 && (
                <div className="search-dropdown">
                    {results.map(item => (
                        <div key={item.id} className="search-item" onMouseDown={() => handleSelect(item)}>
                            <div className="search-item-icon">
                                {item.type === 'exam' ? '📝' : '💼'}
                            </div>
                            <div className="search-item-text">
                                <div className="search-item-title">{item.title}</div>
                                <div className="search-item-sub">{item.sub}</div>
                            </div>
                            <span className="badge badge-primary" style={{ fontSize: '0.6rem' }}>
                                {item.type === 'exam' ? 'EXAM' : 'JOB'}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
