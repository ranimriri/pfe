import { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, Chip, Box, TextField, MenuItem, Rating } from '@mui/material';
import { treatmentAPI } from '../../api';

const categories = [
    { value: '', label: 'All Categories' },
    { value: 'FACIAL', label: 'Facial Treatment' },
    { value: 'BOTOX', label: 'Botox' },
    { value: 'FILLER', label: 'Dermal Filler' },
    { value: 'LASER', label: 'Laser Treatment' },
    { value: 'CHEMICAL_PEEL', label: 'Chemical Peel' },
    { value: 'HAIR', label: 'Hair Treatment' },
    { value: 'BODY', label: 'Body Contouring' },
    { value: 'SKIN', label: 'Skin Rejuvenation' },
];

export default function TreatmentList() {
    const [treatments, setTreatments] = useState([]);
    const [category, setCategory] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTreatments();
    }, [category]);

    const loadTreatments = async () => {
        try {
            setLoading(true);
            const params = {};
            if (category) params.category = category;
            const { data } = await treatmentAPI.list(params);
            setTreatments(data.results || data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h3" fontWeight={700} gutterBottom>
                Our Treatments
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Explore our comprehensive range of aesthetic treatments.
            </Typography>

            <TextField
                select
                label="Filter by Category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                sx={{ mb: 4, minWidth: 250 }}
                size="small"
            >
                {categories.map((c) => (
                    <MenuItem key={c.value} value={c.value}>{c.label}</MenuItem>
                ))}
            </TextField>

            <Grid container spacing={3}>
                {treatments.map((t) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={t.id}>
                        <Card
                            sx={{
                                height: '100%',
                                transition: 'transform 0.2s',
                                '&:hover': { transform: 'translateY(-4px)' },
                            }}
                        >
                            <CardContent sx={{ p: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                                    <Chip label={t.category} size="small" color="primary" variant="outlined" />
                                    {t.average_rating > 0 && (
                                        <Rating value={t.average_rating} precision={0.5} size="small" readOnly />
                                    )}
                                </Box>
                                <Typography variant="h6" fontWeight={600} sx={{ mt: 1 }}>
                                    {t.name}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 2 }}>
                                    {t.description?.slice(0, 100)}...
                                </Typography>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <Typography variant="h6" fontWeight={700} color="primary.main">
                                        {t.price} DT
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {t.duration_minutes} min · {t.sessions_count} session{t.sessions_count > 1 ? 's' : ''}
                                    </Typography>
                                </Box>
                                {t.doctor_name && (
                                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                                        By Dr. {t.doctor_name}
                                    </Typography>
                                )}
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {!loading && treatments.length === 0 && (
                <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mt: 4 }}>
                    No treatments found.
                </Typography>
            )}
        </Container>
    );
}
