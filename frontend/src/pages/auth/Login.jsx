import { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Alert, Link as MUILink } from '@mui/material';
import { Login as LoginIcon } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const user = await login(form.username, form.password);
            const role = user.role?.toLowerCase();
            navigate(role === 'admin' ? '/admin/dashboard' : role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
        } catch (err) {
            setError(err.response?.data?.detail || 'Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box
            sx={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.08) 0%, transparent 60%)',
            }}
        >
            <Card sx={{ width: '100%', maxWidth: 440 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box textAlign="center" mb={3}>
                        <Box
                            sx={{
                                width: 56, height: 56, borderRadius: 3, mx: 'auto', mb: 2,
                                background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}
                        >
                            <LoginIcon sx={{ color: '#fff', fontSize: 28 }} />
                        </Box>
                        <Typography variant="h5" fontWeight={700}>Welcome Back</Typography>
                        <Typography variant="body2" color="text.secondary">
                            Sign in to your AesthetiCare account
                        </Typography>
                    </Box>

                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                    <form onSubmit={handleSubmit}>
                        <TextField
                            label="Username"
                            fullWidth
                            value={form.username}
                            onChange={(e) => setForm({ ...form, username: e.target.value })}
                            sx={{ mb: 2 }}
                            required
                        />
                        <TextField
                            label="Password"
                            type="password"
                            fullWidth
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            sx={{ mb: 3 }}
                            required
                        />
                        <Button
                            type="submit"
                            variant="contained"
                            fullWidth
                            size="large"
                            disabled={loading}
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </Button>
                    </form>

                    <Typography variant="body2" textAlign="center" sx={{ mt: 3 }}>
                        Don't have an account?{' '}
                        <MUILink component={Link} to="/register" fontWeight={600}>
                            Sign Up
                        </MUILink>
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
