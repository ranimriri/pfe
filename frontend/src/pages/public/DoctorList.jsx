import { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, Avatar, Chip, Box, Rating } from '@mui/material';
import { LocalHospital } from '@mui/icons-material';
import { authAPI } from '../../api';

export default function DoctorList() {
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        authAPI.getDoctors().then(({ data }) => setDoctors(data.results || data)).catch(console.error);
    }, []);

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h3" fontWeight={700} gutterBottom>
                Our Doctors
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Meet our team of experienced aesthetic medicine specialists.
            </Typography>

            <Grid container spacing={3}>
                {doctors.map((d) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={d.id}>
                        <Card
                            sx={{
                                textAlign: 'center',
                                transition: 'transform 0.2s',
                                '&:hover': { transform: 'translateY(-4px)' },
                            }}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Avatar
                                    src={d.user?.avatar}
                                    sx={{
                                        width: 80,
                                        height: 80,
                                        mx: 'auto',
                                        mb: 2,
                                        background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                                        fontSize: 28,
                                    }}
                                >
                                    {d.user?.first_name?.[0]}{d.user?.last_name?.[0]}
                                </Avatar>
                                <Typography variant="h6" fontWeight={600}>
                                    Dr. {d.user?.first_name} {d.user?.last_name}
                                </Typography>
                                <Chip
                                    label={d.specialization}
                                    size="small"
                                    color="primary"
                                    variant="outlined"
                                    sx={{ mt: 1 }}
                                />
                                {d.average_rating > 0 && (
                                    <Box sx={{ mt: 1 }}>
                                        <Rating value={d.average_rating} precision={0.5} size="small" readOnly />
                                    </Box>
                                )}
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                    {d.experience_years} years experience
                                </Typography>
                                {d.clinic_name && (
                                    <Chip
                                        icon={<LocalHospital />}
                                        label={d.clinic_name}
                                        size="small"
                                        sx={{ mt: 1 }}
                                        variant="outlined"
                                    />
                                )}
                                {d.bio && (
                                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                                        {d.bio.slice(0, 80)}...
                                    </Typography>
                                )}
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}
