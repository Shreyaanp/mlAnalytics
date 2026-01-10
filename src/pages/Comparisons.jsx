import { useState, useEffect } from 'preact/hooks';
import { fetchComparisons } from '../api';

export function Comparisons({ onSelectComparison }) {
    const [comparisons, setComparisons] = useState([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        status: 'all',
        platform_id: '',
        limit: 50,
        offset: 0
    });

    useEffect(() => {
        loadComparisons();
    }, [filters]);

    const loadComparisons = async () => {
        setLoading(true);
        const data = await fetchComparisons(filters);
        setComparisons(data.items || []);
        setTotal(data.total || 0);
        setLoading(false);
    };

    const handleStatusChange = (e) => {
        setFilters({ ...filters, status: e.target.value, offset: 0 });
    };

    const handlePlatformIdChange = (e) => {
        setFilters({ ...filters, platform_id: e.target.value, offset: 0 });
    };

    const handleSearch = () => {
        loadComparisons();
    };

    const nextPage = () => {
        setFilters({ ...filters, offset: filters.offset + filters.limit });
    };

    const prevPage = () => {
        setFilters({ ...filters, offset: Math.max(0, filters.offset - filters.limit) });
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        const date = new Date(dateStr);
        return date.toLocaleString();
    };

    const getStatusBadge = (status) => {
        return <span class={`status-badge ${status}`}>{status}</span>;
    };

    return (
        <div>
            <div class="page-header">
                <h1>Comparisons</h1>
                <p>View and analyze face recognition comparison results</p>
            </div>

            <div class="filters">
                <select class="filter-select" value={filters.status} onChange={handleStatusChange}>
                    <option value="all">All Status</option>
                    <option value="match">Match</option>
                    <option value="mismatch">Mismatch</option>
                    <option value="aws_only">AWS Only</option>
                    <option value="ml_only">ML Only</option>
                </select>

                <input
                    type="text"
                    class="filter-input"
                    placeholder="Filter by Platform ID..."
                    value={filters.platform_id}
                    onInput={handlePlatformIdChange}
                />

                <button class="btn btn-primary" style="width: auto;" onClick={handleSearch}>
                    Search
                </button>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>Results</h2>
                    <span style="color: var(--text-secondary);">
                        Showing {comparisons.length} of {total} results
                    </span>
                </div>

                {loading ? (
                    <div class="loading">
                        <div class="spinner"></div>
                    </div>
                ) : comparisons.length === 0 ? (
                    <div class="loading">No comparisons found</div>
                ) : (
                    <>
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Time</th>
                                    <th>Platform ID</th>
                                    <th>Scan Type</th>
                                    <th>AWS Similarity</th>
                                    <th>ML Similarity (Avg)</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisons.map((comp) => {
                                    // Calculate average ML similarity
                                    const mlResults = comp.ml_results || {};
                                    const mlSimilarities = Object.values(mlResults)
                                        .filter(r => r.found && r.similarity)
                                        .map(r => r.similarity);
                                    const avgMlSim = mlSimilarities.length > 0
                                        ? (mlSimilarities.reduce((a, b) => a + b, 0) / mlSimilarities.length).toFixed(1)
                                        : '-';

                                    return (
                                        <tr key={comp.comparison_id}>
                                            <td>{formatDate(comp.timestamp)}</td>
                                            <td style="font-family: monospace;">{comp.platform_id?.slice(0, 12)}...</td>
                                            <td>{comp.scan_type || '-'}</td>
                                            <td>{comp.aws_result?.similarity?.toFixed(1) || '-'}%</td>
                                            <td>{avgMlSim !== '-' ? `${avgMlSim}%` : '-'}</td>
                                            <td>{getStatusBadge(comp.status)}</td>
                                            <td>
                                                <button
                                                    class="btn btn-primary"
                                                    style="width: auto; padding: 6px 12px; font-size: 12px;"
                                                    onClick={() => onSelectComparison(comp.comparison_id)}
                                                >
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>

                        <div class="pagination">
                            <button onClick={prevPage} disabled={filters.offset === 0}>
                                Previous
                            </button>
                            <span style="color: var(--text-secondary); padding: 8px 16px;">
                                Page {Math.floor(filters.offset / filters.limit) + 1}
                            </span>
                            <button onClick={nextPage} disabled={comparisons.length < filters.limit}>
                                Next
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
