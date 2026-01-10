import { useState } from 'preact/hooks';
import { login } from '../auth';

export function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const result = login(email, password);

        if (result.success) {
            onLogin();
        } else {
            setError(result.error);
            setLoading(false);
        }
    };

    return (
        <div class="login-page">
            <div class="login-card">
                <h1>ML Analytics</h1>
                <p>Admin Dashboard</p>

                {error && <div class="error-message">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div class="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onInput={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div class="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onInput={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <button type="submit" class="btn btn-primary" disabled={loading}>
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
}
