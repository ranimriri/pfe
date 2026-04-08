import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, Chip, CircularProgress } from '@mui/material';
import { clinicAPI } from '../../api';

export default function AdminClinics() {
    const [clinics, setClinics] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        clinicAPI.list()
            .then(({ data }) => setClinics(data.results || data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>Clinics</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Manage clinic locations and their details.
            </Typography>
            {clinics.length === 0 ? (
                <Card>
                    <CardContent sx={{ textAlign: 'center', py: 6 }}>
                        <Typography color="text.secondary">No clinics found.</Typography>
                    </CardContent>
                </Card>
            ) : (
                <Grid container spacing={3}>
                    {clinics.map((c) => (
                        <Grid size={{ xs: 12, sm: 6 }} key={c.id}>
                            <Card sx={{ height: '100%', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                                        <Typography variant="h6" fontWeight={600}>{c.name}</Typography>
                                        <Chip label={c.is_active ? 'Active' : 'Inactive'} size="small" color={c.is_active ? 'success' : 'error'} variant="outlined" />
                                    </Box>
                                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{c.address}</Typography>
                                    <Typography variant="body2">Phone: {c.phone}</Typography>
                                    {c.email && <Typography variant="body2">Email: {c.email}</Typography>}
                                    <Typography variant="body2" sx={{ mt: 1 }}>
                                        Hours: {c.working_hours_start} - {c.working_hours_end}
                                    </Typography>
                                    <Chip label={`${c.doctor_count} doctors`} size="small" sx={{ mt: 1 }} />
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}
        </Box>
    );
}
