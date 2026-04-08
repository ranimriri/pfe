import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, List, ListItem, ListItemText, Divider, Rating, CircularProgress } from '@mui/material';
import { reviewAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function DoctorReviews() {
    const { user } = useAuth();
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        reviewAPI.list({ doctor: user?.doctor_profile_id })
            .then(({ data }) => setReviews(data.results || data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [user]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>Patient Reviews</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                See what your patients are saying about your treatments.
            </Typography>
            <Card>
                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    {reviews.length === 0 ? (
                        <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>No reviews yet.</Typography>
                    ) : (
                        <List disablePadding>
                            {reviews.map((r, i) => (
                                <Box key={r.id}>
                                    {i > 0 && <Divider />}
                                    <ListItem sx={{ px: 0, py: 1.5 }}>
                                        <ListItemText
                                            primary={
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Typography fontWeight={500}>{r.patient_name}</Typography>
                                                    <Rating value={r.rating} size="small" readOnly />
                                                </Box>
                                            }
                                            secondary={
                                                <>
                                                    {r.treatment_name && <>{r.treatment_name} · </>}
                                                    {r.comment}
                                                </>
                                            }
                                        />
                                    </ListItem>
                                </Box>
                            ))}
                        </List>
                    )}
                </CardContent>
            </Card>
        </Box>
    );
}
