import { useState } from 'react';
import { Box, Card, CardContent, Typography, TextField, Button, Alert, MenuItem, Link as MUILink } from '@mui/material';
import { PersonAdd } from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Register() {
    const [form, setForm] = useState({
        username: '', email: '', first_name: '', last_name: '',
        password: '', password2: '', role: 'PATIENT', phone: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (form.password !== form.password2) {
            setError('Passwords do not match.');
            return;
        }
        setLoading(true);
        try {
            const user = await register(form);
            const role = user.role?.toLowerCase();
            navigate(role === 'doctor' ? '/doctor/dashboard' : '/patient/dashboard');
        } catch (err) {
            const data = err.response?.data;
            const msg = data ? Object.values(data).flat().join(' ') : 'Registration failed.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

    return (
        <Box
            sx={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.08) 0%, transparent 60%)',
                py: 4,
            }}
        >
            <Card sx={{ width: '100%', maxWidth: 520 }}>
                <CardContent sx={{ p: 4 }}>
                    <Box textAlign="center" mb={3}>
                        <Box
                            sx={{
                                width: 56, height: 56, borderRadius: 3, mx: 'auto', mb: 2,
                                background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}
                        >
                            <PersonAdd sx={{ color: '#fff', fontSize: 28 }} />
                        </Box>
                        <Typography variant="h5" fontWeight={700}>Create Account</Typography>
                        <Typography variant="body2" color="text.secondary">
                            Join AesthetiCare today
                        </Typography>
                    </Box>

                    {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                    <form onSubmit={handleSubmit}>
                        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                            <TextField label="First Name" required fullWidth value={form.first_name} onChange={update('first_name')} />
                            <TextField label="Last Name" required fullWidth value={form.last_name} onChange={update('last_name')} />
                        </Box>
                        <TextField label="Username" required fullWidth value={form.username} onChange={update('username')} sx={{ mb: 2 }} />
                        <TextField label="Email" type="email" required fullWidth value={form.email} onChange={update('email')} sx={{ mb: 2 }} />
                        <TextField label="Phone" fullWidth value={form.phone} onChange={update('phone')} sx={{ mb: 2 }} />
                        <TextField select label="I am a..." required fullWidth value={form.role} onChange={update('role')} sx={{ mb: 2 }}>
                            <MenuItem value="PATIENT">Patient</MenuItem>
                            <MenuItem value="DOCTOR">Doctor</MenuItem>
                        </TextField>
                        <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                            <TextField label="Password" type="password" required fullWidth value={form.password} onChange={update('password')} />
                            <TextField label="Confirm" type="password" required fullWidth value={form.password2} onChange={update('password2')} />
                        </Box>
                        <Button type="submit" variant="contained" fullWidth size="large" disabled={loading}>
                            {loading ? 'Creating...' : 'Create Account'}
                        </Button>
                    </form>

                    <Typography variant="body2" textAlign="center" sx={{ mt: 3 }}>
                        Already have an account?{' '}
                        <MUILink component={Link} to="/login" fontWeight={600}>Sign In</MUILink>
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
