import { NavLink, useLocation } from 'react-router-dom';
import { Home, Search, Calendar, Download, UserCircle } from 'lucide-react';

const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/discover', icon: Search, label: 'Discover' },
    { path: '/calendar', icon: Calendar, label: 'Calendar' },
    { path: '/downloads', icon: Download, label: 'Vault' },
    { path: '/profile', icon: UserCircle, label: 'Profile' },
];

export default function BottomNav() {
    const location = useLocation();

    return (
        <nav className="bottom-nav">
            {navItems.map(item => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive ? 'active' : ''}`}
                    >
                        <Icon />
                        <span>{item.label}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
}
