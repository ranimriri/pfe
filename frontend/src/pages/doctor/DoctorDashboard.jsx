import { useState, useEffect } from 'react';
import { Typography, Grid, Box, Card, CardContent, Chip, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress } from '@mui/material';
import { CalendarMonth, People, CheckCircle, Pending } from '@mui/icons-material';
import { appointmentAPI, analyticsAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';

export default function DoctorDashboard() {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            appointmentAPI.list().then(({ data }) => setAppointments(data.results || data)),
            analyticsAPI.dashboard().then(({ data }) => setStats(data)),
        ]).catch(console.error).finally(() => setLoading(false));
    }, []);

    const handleAction = async (id, action) => {
        try {
            if (action === 'approve') await appointmentAPI.approve(id);
            else if (action === 'complete') await appointmentAPI.complete(id);
            else if (action === 'cancel') await appointmentAPI.cancel(id);
            const { data } = await appointmentAPI.list();
            setAppointments(data.results || data);
        } catch (err) { console.error(err); }
    };

    const statusColors = { PENDING: 'warning', APPROVED: 'info', COMPLETED: 'success', CANCELLED: 'error' };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>
                Doctor Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Welcome back, Dr. {user?.last_name}. Here's your overview.
            </Typography>

            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Total Patients" value={stats.total_patients || 0} icon={<People />} color="primary" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Today's Appointments" value={stats.today_appointments || 0} icon={<CalendarMonth />} color="info" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Pending" value={stats.pending_appointments || 0} icon={<Pending />} color="warning" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Revenue" value={`${stats.total_revenue || 0} DT`} icon={<CheckCircle />} color="success" />
                </Grid>
            </Grid>

            <Card>
                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    <Typography variant="h6" fontWeight={600} gutterBottom>Recent Appointments</Typography>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Patient</TableCell>
                                    <TableCell>Treatment</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell>Time</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {appointments.slice(0, 10).map((a) => (
                                    <TableRow key={a.id} hover>
                                        <TableCell>{a.patient_name}</TableCell>
                                        <TableCell>{a.treatment_name || 'N/A'}</TableCell>
                                        <TableCell>{a.date}</TableCell>
                                        <TableCell>{a.time}</TableCell>
                                        <TableCell>
                                            <Chip label={a.status} size="small" color={statusColors[a.status]} variant="outlined" />
                                        </TableCell>
                                        <TableCell>
                                            {a.status === 'PENDING' && (
                                                <Box sx={{ display: 'flex', gap: 1 }}>
                                                    <Button size="small" color="success" variant="outlined" onClick={() => handleAction(a.id, 'approve')}>
                                                        Approve
                                                    </Button>
                                                    <Button size="small" color="error" variant="outlined" onClick={() => handleAction(a.id, 'cancel')}>
                                                        Cancel
                                                    </Button>
                                                </Box>
                                            )}
                                            {a.status === 'APPROVED' && (
                                                <Button size="small" color="primary" variant="outlined" onClick={() => handleAction(a.id, 'complete')}>
                                                    Complete
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {appointments.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">
                                            <Typography color="text.secondary" sx={{ py: 3 }}>No appointments yet.</Typography>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </CardContent>
            </Card>
        </Box>
    );
}
