import { logout, currentUser } from '../auth';

export function Layout({ children, currentPage, onNavigate, onLogout }) {
    const handleLogout = () => {
        logout();
        onLogout();
    };

    return (
        <div class="layout">
            <aside class="sidebar">
                <div class="sidebar-logo">ML Analytics</div>

                <nav class="sidebar-nav">
                    <a
                        href="#"
                        class={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); onNavigate('dashboard'); }}
                    >
                        📊 Dashboard
                    </a>
                    <a
                        href="#"
                        class={`nav-link ${currentPage === 'comparisons' ? 'active' : ''}`}
                        onClick={(e) => { e.preventDefault(); onNavigate('comparisons'); }}
                    >
                        🔍 Comparisons
                    </a>
                </nav>

                <div style="position: absolute; bottom: 24px; left: 24px; right: 24px;">
                    <div style="color: var(--text-secondary); font-size: 12px; margin-bottom: 12px;">
                        Signed in as<br />
                        <span style="color: var(--text-primary);">{currentUser.value}</span>
                    </div>
                    <button
                        class="btn"
                        style="background: var(--bg-card); border: 1px solid var(--border);"
                        onClick={handleLogout}
                    >
                        Sign Out
                    </button>
                </div>
            </aside>

            <main class="main-content">
                {children}
            </main>
        </div>
    );
}
