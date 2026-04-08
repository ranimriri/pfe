import { AppBar, Toolbar, Typography, Button, IconButton, Avatar, Box, Menu, MenuItem, Chip } from '@mui/material';
import { DarkMode, LightMode, Logout, Person, Dashboard } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useThemeContext } from '../context/ThemeContext';
import { useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { mode, toggleTheme } = useThemeContext();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState(null);

    const handleLogout = () => {
        logout();
        navigate('/login');
        setAnchorEl(null);
    };

    const getDashboardPath = () => {
        if (!user) return '/login';
        const role = user.role?.toLowerCase();
        if (role === 'admin') return '/admin/dashboard';
        if (role === 'doctor') return '/doctor/dashboard';
        return '/patient/dashboard';
    };

    const roleColors = {
        ADMIN: 'error',
        DOCTOR: 'info',
        PATIENT: 'success',
    };

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                background: mode === 'dark'
                    ? 'rgba(17, 24, 39, 0.8)'
                    : 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(20px)',
                borderBottom: '1px solid',
                borderColor: 'divider',
            }}
        >
            <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 1, sm: 2 } }}>
                <Typography
                    variant="h5"
                    component={Link}
                    to="/"
                    sx={{
                        textDecoration: 'none',
                        background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        fontSize: { xs: '1.1rem', sm: '1.5rem' },
                    }}
                >
                    AesthetiCare
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 1 } }}>
                    {!user && (
                        <>
                            <Button
                                component={Link}
                                to="/treatments"
                                color="inherit"
                                sx={{ fontWeight: 500, display: { xs: 'none', sm: 'inline-flex' } }}
                            >
                                Treatments
                            </Button>
                            <Button
                                component={Link}
                                to="/doctors"
                                color="inherit"
                                sx={{ fontWeight: 500, display: { xs: 'none', sm: 'inline-flex' } }}
                            >
                                Doctors
                            </Button>
                        </>
                    )}

                    <IconButton onClick={toggleTheme} color="inherit" size="small">
                        {mode === 'dark' ? <LightMode /> : <DarkMode />}
                    </IconButton>

                    {user ? (
                        <>
                            <Button
                                startIcon={<Dashboard />}
                                onClick={() => navigate(getDashboardPath())}
                                variant="outlined"
                                size="small"
                                sx={{ borderRadius: 2, display: { xs: 'none', sm: 'inline-flex' } }}
                            >
                                Dashboard
                            </Button>
                            <Chip
                                label={user.role}
                                color={roleColors[user.role] || 'default'}
                                size="small"
                                variant="outlined"
                                sx={{ display: { xs: 'none', md: 'inline-flex' } }}
                            />
                            <IconButton onClick={(e) => setAnchorEl(e.currentTarget)}>
                                <Avatar
                                    src={user.avatar}
                                    sx={{
                                        width: 36, height: 36,
                                        background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                                        fontSize: 14,
                                    }}
                                >
                                    {user.first_name?.[0]}{user.last_name?.[0]}
                                </Avatar>
                            </IconButton>
                            <Menu
                                anchorEl={anchorEl}
                                open={Boolean(anchorEl)}
                                onClose={() => setAnchorEl(null)}
                                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                                PaperProps={{
                                    sx: { minWidth: 200, mt: 1 },
                                }}
                            >
                                <MenuItem disabled>
                                    <Typography variant="body2" color="text.secondary">
                                        {user.first_name} {user.last_name}
                                    </Typography>
                                </MenuItem>
                                <MenuItem onClick={() => { navigate(getDashboardPath()); setAnchorEl(null); }}>
                                    <Dashboard sx={{ mr: 1, fontSize: 18 }} /> Dashboard
                                </MenuItem>
                                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                                    <Logout sx={{ mr: 1, fontSize: 18 }} /> Logout
                                </MenuItem>
                            </Menu>
                        </>
                    ) : (
                        <>
                            <Button component={Link} to="/login" variant="outlined" size="small" sx={{ borderRadius: 2 }}>
                                Login
                            </Button>
                            <Button component={Link} to="/register" variant="contained" size="small">
                                Register
                            </Button>
                        </>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}
