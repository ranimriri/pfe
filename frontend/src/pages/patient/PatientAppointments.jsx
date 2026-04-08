import { useState, useEffect } from 'react';
import { Box, Typography, Card, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, CircularProgress, CardContent } from '@mui/material';
import { appointmentAPI } from '../../api';

export default function PatientAppointments() {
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

    const handleCancel = async (id) => {
        if (window.confirm('Cancel this appointment?')) {
            try {
                await appointmentAPI.cancel(id);
                load();
            } catch (err) {
                alert(err.response?.data?.error || 'Failed to cancel appointment');
            }
        }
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
            <Typography variant="h4" fontWeight={700} gutterBottom>My Appointments</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                View and manage all your scheduled appointments.
            </Typography>
            <Card>
                <CardContent sx={{ p: { xs: 1, sm: 2 }, '&:last-child': { pb: { xs: 1, sm: 2 } } }}>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Treatment</TableCell>
                                    <TableCell>Doctor</TableCell>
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
                                        <TableCell>{a.treatment_name || 'N/A'}</TableCell>
                                        <TableCell>Dr. {a.doctor_name}</TableCell>
                                        <TableCell>{a.clinic_name}</TableCell>
                                        <TableCell>{a.date}</TableCell>
                                        <TableCell>{a.time}</TableCell>
                                        <TableCell>
                                            <Chip label={a.status} size="small" color={statusColors[a.status]} variant="outlined" />
                                        </TableCell>
                                        <TableCell>
                                            {a.status === 'PENDING' && (
                                                <Button size="small" color="error" variant="outlined" onClick={() => handleCancel(a.id)}>
                                                    Cancel
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {appointments.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center">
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
