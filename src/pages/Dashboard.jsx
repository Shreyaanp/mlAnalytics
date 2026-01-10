import { useState, useEffect } from 'preact/hooks';
import { fetchStats } from '../api';

export function Dashboard() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        setLoading(true);
        const data = await fetchStats();
        setStats(data);
        setLoading(false);
    };

    if (loading) {
        return (
            <div class="loading">
                <div class="spinner"></div>
            </div>
        );
    }

    const matchRate = stats.total_comparisons > 0
        ? ((stats.matches / stats.total_comparisons) * 100).toFixed(1)
        : 0;

    return (
        <div>
            <div class="page-header">
                <h1>Dashboard</h1>
                <p>ML Shadow Recognition System Analytics</p>
            </div>

            <div class="stats-grid">
                <div class="stat-card">
                    <div class="label">Total Comparisons</div>
                    <div class="value">{stats.total_comparisons.toLocaleString()}</div>
                </div>

                <div class="stat-card success">
                    <div class="label">Matches</div>
                    <div class="value">{stats.matches.toLocaleString()}</div>
                </div>

                <div class="stat-card error">
                    <div class="label">Mismatches</div>
                    <div class="value">{stats.mismatches.toLocaleString()}</div>
                </div>

                <div class="stat-card warning">
                    <div class="label">AWS Only</div>
                    <div class="value">{stats.aws_only.toLocaleString()}</div>
                </div>

                <div class="stat-card">
                    <div class="label">ML Only</div>
                    <div class="value">{stats.ml_only.toLocaleString()}</div>
                </div>

                <div class="stat-card success">
                    <div class="label">Match Rate</div>
                    <div class="value">{matchRate}%</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>Today's Activity</h2>
                </div>
                <div style="padding: 24px;">
                    <div class="stats-grid" style="margin-bottom: 0;">
                        <div class="stat-card">
                            <div class="label">Total Today</div>
                            <div class="value">{stats.today?.total || 0}</div>
                        </div>
                        <div class="stat-card success">
                            <div class="label">Matches Today</div>
                            <div class="value">{stats.today?.matches || 0}</div>
                        </div>
                        <div class="stat-card error">
                            <div class="label">Mismatches Today</div>
                            <div class="value">{stats.today?.mismatches || 0}</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
