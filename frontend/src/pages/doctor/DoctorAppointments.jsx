import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Chip, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, CircularProgress } from '@mui/material';
import { appointmentAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function DoctorAppointments() {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        appointmentAPI.list()
            .then(({ data }) => setAppointments(data.results || data))
            .catch(console.error)
            .finally(() => setLoading(false));
    };
    useEffect(() => { load(); }, []);

    const handleAction = async (id, action) => {
        try {
            if (action === 'approve') await appointmentAPI.approve(id);
            else if (action === 'complete') await appointmentAPI.complete(id);
            else if (action === 'cancel') await appointmentAPI.cancel(id);
            load();
        } catch (err) { console.error(err); }
    };

    const statusColors = { PENDING: 'warning', APPROVED: 'info', COMPLETED: 'success', CANCELLED: 'error' };

    // Adjust title for admin view vs doctor view
    const isAdmin = user?.role === 'ADMIN';
    const pageTitle = isAdmin ? 'All Appointments' : 'My Appointments';
    const pageSubtitle = isAdmin
        ? 'View and manage all clinic appointments across doctors.'
        : 'Manage all your clinic appointments in one place.';

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>{pageTitle}</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                {pageSubtitle}
            </Typography>
            <Card>
                <CardContent sx={{ p: { xs: 1, sm: 2 }, '&:last-child': { pb: { xs: 1, sm: 2 } } }}>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Patient</TableCell>
                                    <TableCell>Treatment</TableCell>
                                    <TableCell>Clinic</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell>Time</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {appointments.map((a) => (
                                    <TableRow key={a.id} hover>
                                        <TableCell>{a.patient_name}</TableCell>
                                        <TableCell>{a.treatment_name || 'N/A'}</TableCell>
                                        <TableCell>{a.clinic_name}</TableCell>
                                        <TableCell>{a.date}</TableCell>
                                        <TableCell>{a.time}</TableCell>
                                        <TableCell><Chip label={a.status} size="small" color={statusColors[a.status]} variant="outlined" /></TableCell>
                                        <TableCell>
                                            {a.status === 'PENDING' && (
                                                <Box sx={{ display: 'flex', gap: 1 }}>
                                                    <Button size="small" color="success" variant="outlined" onClick={() => handleAction(a.id, 'approve')}>Approve</Button>
                                                    <Button size="small" color="error" variant="outlined" onClick={() => handleAction(a.id, 'cancel')}>Cancel</Button>
                                                </Box>
                                            )}
                                            {a.status === 'APPROVED' && (
                                                <Button size="small" color="primary" variant="outlined" onClick={() => handleAction(a.id, 'complete')}>Complete</Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {appointments.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center">
                                            <Typography color="text.secondary" sx={{ py: 3 }}>No appointments found.</Typography>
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
