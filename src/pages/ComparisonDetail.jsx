import { useState, useEffect } from 'preact/hooks';
import { fetchComparison, getImageUrl } from '../api';

export function ComparisonDetail({ comparisonId, onBack }) {
    const [comparison, setComparison] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadComparison();
    }, [comparisonId]);

    const loadComparison = async () => {
        setLoading(true);
        const data = await fetchComparison(comparisonId);
        setComparison(data);
        setLoading(false);
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return '-';
        const date = new Date(dateStr);
        return date.toLocaleString();
    };

    const getStatusClass = (found) => found ? 'success' : 'error';

    if (loading) {
        return (
            <div class="loading">
                <div class="spinner"></div>
            </div>
        );
    }

    if (!comparison) {
        return (
            <div>
                <a href="#" class="back-link" onClick={(e) => { e.preventDefault(); onBack(); }}>
                    ← Back to Comparisons
                </a>
                <div class="loading">Comparison not found</div>
            </div>
        );
    }

    const mlResults = comparison.ml_results || {};
    const awsResult = comparison.aws_result || {};

    return (
        <div>
            <a href="#" class="back-link" onClick={(e) => { e.preventDefault(); onBack(); }}>
                ← Back to Comparisons
            </a>

            <div class="comparison-header">
                <div>
                    <h1>Comparison Details</h1>
                    <p style="color: var(--text-secondary);">ID: {comparisonId}</p>
                </div>
                <span class={`status-badge ${comparison.status}`} style="font-size: 16px; padding: 8px 20px;">
                    {comparison.status}
                </span>
            </div>

            {/* Metadata */}
            <div class="card" style="margin-bottom: 32px;">
                <div class="card-header">
                    <h2>Scan Information</h2>
                </div>
                <div style="padding: 24px;">
                    <div class="stats-grid" style="margin-bottom: 0;">
                        <div class="stat-card">
                            <div class="label">Platform ID</div>
                            <div class="value" style="font-size: 16px; font-family: monospace;">
                                {comparison.platform_id || '-'}
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="label">Scan Type</div>
                            <div class="value" style="font-size: 16px;">{comparison.scan_type || '-'}</div>
                        </div>
                        <div class="stat-card">
                            <div class="label">Timestamp</div>
                            <div class="value" style="font-size: 16px;">{formatDate(comparison.timestamp)}</div>
                        </div>
                        <div class="stat-card">
                            <div class="label">Session ID</div>
                            <div class="value" style="font-size: 14px; font-family: monospace;">
                                {comparison.session_id?.slice(0, 20) || '-'}...
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image */}
            <div class="card" style="margin-bottom: 32px;">
                <div class="card-header">
                    <h2>Face Image</h2>
                </div>
                <div style="padding: 24px; text-align: center;">
                    <img
                        src={getImageUrl(comparisonId)}
                        alt="Face comparison"
                        style="max-width: 400px; border-radius: 12px; border: 1px solid var(--border);"
                        onError={(e) => { e.target.style.display = 'none'; }}
                    />
                </div>
            </div>

            {/* AWS Result */}
            <div class="results-section">
                <h2>Recognition Results</h2>
                <div class="results-grid">
                    <div class="result-card">
                        <h3>AWS Rekognition</h3>
                        <div class="result-row">
                            <span class="label">Action</span>
                            <span class="value">{awsResult.action || '-'}</span>
                        </div>
                        <div class="result-row">
                            <span class="label">Found</span>
                            <span class={`value ${getStatusClass(awsResult.found)}`}>
                                {awsResult.found ? 'Yes' : 'No'}
                            </span>
                        </div>
                        <div class="result-row">
                            <span class="label">Similarity</span>
                            <span class="value">{awsResult.similarity?.toFixed(1) || '-'}%</span>
                        </div>
                        <div class="result-row">
                            <span class="label">Face ID</span>
                            <span class="value" style="font-size: 12px; font-family: monospace;">
                                {awsResult.rekognition_face_id?.slice(0, 16) || '-'}...
                            </span>
                        </div>
                    </div>

                    {/* ML Model Results */}
                    {Object.entries(mlResults).map(([modelName, result]) => (
                        <div class="result-card" key={modelName}>
                            <h3>{modelName}</h3>
                            <div class="result-row">
                                <span class="label">Found</span>
                                <span class={`value ${getStatusClass(result.found)}`}>
                                    {result.found ? 'Yes' : 'No'}
                                </span>
                            </div>
                            <div class="result-row">
                                <span class="label">Similarity</span>
                                <span class="value">{result.similarity?.toFixed(1) || '-'}%</span>
                            </div>
                            <div class="result-row">
                                <span class="label">Matched Platform ID</span>
                                <span class="value" style="font-size: 12px; font-family: monospace;">
                                    {result.matched_platform_id?.slice(0, 16) || '-'}
                                </span>
                            </div>
                            {result.qdrant_point_id && (
                                <div class="result-row">
                                    <span class="label">Qdrant ID</span>
                                    <span class="value">{result.qdrant_point_id}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
