const API_BASE_URL = 'https://mlserver.mercle.ai';
const API_KEY = '1cp1jvGJk7zzJSnAZctI5X3eGH5zf4AD-tiX1l5ZVQk';

const headers = {
    'X-API-Key': API_KEY,
    'Content-Type': 'application/json'
};

export async function fetchStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/stats`, { headers });
        if (!response.ok) throw new Error('Failed to fetch stats');
        return await response.json();
    } catch (error) {
        console.error('Error fetching stats:', error);
        // Return mock data for development
        return {
            total_comparisons: 0,
            matches: 0,
            mismatches: 0,
            aws_only: 0,
            ml_only: 0,
            today: { total: 0, matches: 0, mismatches: 0 }
        };
    }
}

export async function fetchComparisons({ status = 'all', limit = 50, offset = 0, platform_id = '' } = {}) {
    try {
        const params = new URLSearchParams({ status, limit, offset });
        if (platform_id) params.append('platform_id', platform_id);

        const response = await fetch(`${API_BASE_URL}/comparisons?${params}`, { headers });
        if (!response.ok) throw new Error('Failed to fetch comparisons');
        return await response.json();
    } catch (error) {
        console.error('Error fetching comparisons:', error);
        // Return mock data for development
        return {
            total: 0,
            items: []
        };
    }
}

export async function fetchComparison(comparisonId) {
    try {
        const response = await fetch(`${API_BASE_URL}/comparisons/${comparisonId}`, { headers });
        if (!response.ok) throw new Error('Failed to fetch comparison');
        return await response.json();
    } catch (error) {
        console.error('Error fetching comparison:', error);
        return null;
    }
}

export function getImageUrl(comparisonId) {
    return `${API_BASE_URL}/images/${comparisonId}?api_key=${API_KEY}`;
}
