import { useState } from 'react';
import Logo from './Logo';

const Navbar = ({ onSearch, toggleTheme, isDarkMode, currentView, onViewChange }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            onSearch(searchQuery.trim());
        }
    };

    return (
        <nav className={`navbar navbar-expand-lg ${isDarkMode ? 'navbar-dark bg-dark' : 'navbar-light bg-white'} fixed-top shadow-sm`}>
            <div className="container">
                <a className="navbar-brand" href="/">
                    <Logo size={36} />
                </a>

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <div className="navbar-nav me-auto">
                        <button 
                            className={`nav-link btn btn-link ${currentView === 'dashboard' ? 'active' : ''}`}
                            onClick={() => onViewChange('dashboard')}
                            style={{ border: 'none', background: 'none' }}
                        >
                            <i className="bi bi-speedometer2 me-1"></i>
                            Dashboard
                        </button>
                        <button 
                            className={`nav-link btn btn-link ${currentView === 'favorites' ? 'active' : ''}`}
                            onClick={() => onViewChange('favorites')}
                            style={{ border: 'none', background: 'none' }}
                        >
                            <i className="bi bi-heart me-1"></i>
                            Favorites
                        </button>
                    </div>

                    <form className="d-flex me-3" onSubmit={handleSearch}>
                        <div className="input-group">
                            <input
                                className="form-control search-input"
                                type="search"
                                placeholder="Search cryptocurrencies..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="btn btn-primary" type="submit">
                                <i className="bi bi-search"></i>
                            </button>
                        </div>
                    </form>

                    <button
                        className={`btn btn-outline-secondary rounded-pill px-3`}
                        onClick={toggleTheme}
                        title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        <i className={`bi ${isDarkMode ? 'bi-sun-fill' : 'bi-moon-fill'}`}></i>
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;