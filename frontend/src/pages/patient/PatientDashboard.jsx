import { useState, useEffect } from 'react';
import { Typography, Grid, Box, Card, CardContent, Chip, Button, List, ListItem, ListItemText, ListItemIcon, Divider, Avatar } from '@mui/material';
import { CalendarMonth, MedicalServices, FaceRetouchingNatural, Receipt, ArrowForward, EventNote } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { appointmentAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';

export default function PatientDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {
        appointmentAPI.list().then(({ data }) => setAppointments(data.results || data)).catch(console.error);
    }, []);

    const upcoming = appointments.filter(a => a.status === 'APPROVED' || a.status === 'PENDING');
    const completed = appointments.filter(a => a.status === 'COMPLETED');

    const statusColors = {
        PENDING: 'warning',
        APPROVED: 'info',
        COMPLETED: 'success',
        CANCELLED: 'error',
    };

    const quickActions = [
        { label: 'Book Appointment', desc: 'Schedule a visit', path: '/patient/book', icon: <CalendarMonth />, color: 'primary' },
        { label: 'Skin Analysis', desc: 'AI-powered scan', path: '/patient/skin-analysis', icon: <FaceRetouchingNatural />, color: 'secondary' },
        { label: 'My Appointments', desc: 'View all visits', path: '/patient/appointments', icon: <MedicalServices />, color: 'info' },
        { label: 'Medical Records', desc: 'Treatment history', path: '/patient/records', icon: <Receipt />, color: 'success' },
    ];

    return (
        <Box>
            {/* Header */}
            <Typography variant="h4" fontWeight={700} gutterBottom>
                Welcome back, {user?.first_name}!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Here's an overview of your health journey.
            </Typography>

            {/* Stat Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Total Appointments" value={appointments.length} icon={<CalendarMonth />} color="primary" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Upcoming" value={upcoming.length} icon={<MedicalServices />} color="info" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Completed" value={completed.length} icon={<Receipt />} color="success" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <Box onClick={() => navigate('/patient/skin-analysis')} sx={{ cursor: 'pointer', height: '100%' }}>
                        <StatCard title="Skin Analysis" value="Try Now" icon={<FaceRetouchingNatural />} color="secondary" subtitle="AI-Powered" />
                    </Box>
                </Grid>
            </Grid>

            {/* Main Content */}
            <Grid container spacing={3}>
                {/* Upcoming Appointments */}
                <Grid size={{ xs: 12, md: 7 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6" fontWeight={600}>Upcoming Appointments</Typography>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    endIcon={<ArrowForward />}
                                    onClick={() => navigate('/patient/book')}
                                    sx={{ borderRadius: 2 }}
                                >
                                    Book New
                                </Button>
                            </Box>
                            {upcoming.length === 0 ? (
                                <Box sx={{ textAlign: 'center', py: 4 }}>
                                    <EventNote sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.4, mb: 1 }} />
                                    <Typography variant="body2" color="text.secondary">
                                        No upcoming appointments.
                                    </Typography>
                                    <Button
                                        variant="contained"
                                        size="small"
                                        sx={{ mt: 2 }}
                                        onClick={() => navigate('/patient/book')}
                                    >
                                        Book Your First
                                    </Button>
                                </Box>
                            ) : (
                                <List disablePadding>
                                    {upcoming.slice(0, 5).map((a, i) => (
                                        <Box key={a.id}>
                                            {i > 0 && <Divider />}
                                            <ListItem sx={{ px: 0, py: 1.5 }}>
                                                <ListItemIcon sx={{ minWidth: 44 }}>
                                                    <Avatar
                                                        sx={{
                                                            width: 36,
                                                            height: 36,
                                                            bgcolor: `${statusColors[a.status]}.main`,
                                                            fontSize: 14,
                                                        }}
                                                    >
                                                        {a.treatment_name?.[0] || 'A'}
                                                    </Avatar>
                                                </ListItemIcon>
                                                <ListItemText
                                                    primary={
                                                        <Typography variant="body2" fontWeight={600}>
                                                            {a.treatment_name || 'Appointment'}
                                                        </Typography>
                                                    }
                                                    secondary={`Dr. ${a.doctor_name} · ${a.date} at ${a.time}`}
                                                />
                                                <Chip label={a.status} size="small" color={statusColors[a.status]} variant="outlined" />
                                            </ListItem>
                                        </Box>
                                    ))}
                                </List>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                {/* Quick Actions */}
                <Grid size={{ xs: 12, md: 5 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                            <Typography variant="h6" fontWeight={600} gutterBottom>Quick Actions</Typography>
                            <Grid container spacing={2} sx={{ mt: 0.5 }}>
                                {quickActions.map((action) => (
                                    <Grid size={{ xs: 6 }} key={action.path}>
                                        <Card
                                            onClick={() => navigate(action.path)}
                                            sx={{
                                                cursor: 'pointer',
                                                textAlign: 'center',
                                                py: 2.5,
                                                px: 1.5,
                                                height: '100%',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.2s ease',
                                                '&:hover': {
                                                    transform: 'translateY(-3px)',
                                                    borderColor: `${action.color}.main`,
                                                    boxShadow: 4,
                                                },
                                                background: 'transparent',
                                                border: '1px solid',
                                                borderColor: 'divider',
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 44,
                                                    height: 44,
                                                    borderRadius: 2,
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    bgcolor: `${action.color}.main`,
                                                    color: '#fff',
                                                    mb: 1.5,
                                                }}
                                            >
                                                {action.icon}
                                            </Box>
                                            <Typography variant="body2" fontWeight={600}>{action.label}</Typography>
                                            <Typography variant="caption" color="text.secondary">{action.desc}</Typography>
                                        </Card>
                                    </Grid>
                                ))}
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
