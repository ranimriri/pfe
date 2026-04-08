import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, CircularProgress } from '@mui/material';
import { treatmentAPI } from '../../api';

export default function DoctorTreatments() {
    const [treatments, setTreatments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        treatmentAPI.list()
            .then(({ data }) => setTreatments(data.results || data))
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
            <Typography variant="h4" fontWeight={700} gutterBottom>My Treatments</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                View and manage your offered treatments and their ratings.
            </Typography>
            <Card>
                <CardContent sx={{ p: { xs: 1, sm: 2 }, '&:last-child': { pb: { xs: 1, sm: 2 } } }}>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Name</TableCell>
                                    <TableCell>Category</TableCell>
                                    <TableCell>Price (DT)</TableCell>
                                    <TableCell>Duration</TableCell>
                                    <TableCell>Sessions</TableCell>
                                    <TableCell>Rating</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {treatments.map((t) => (
                                    <TableRow key={t.id} hover>
                                        <TableCell><Typography fontWeight={500}>{t.name}</Typography></TableCell>
                                        <TableCell><Chip label={t.category} size="small" variant="outlined" /></TableCell>
                                        <TableCell>{t.price}</TableCell>
                                        <TableCell>{t.duration_minutes} min</TableCell>
                                        <TableCell>{t.sessions_count}</TableCell>
                                        <TableCell>{t.average_rating > 0 ? `${t.average_rating}/5` : '—'}</TableCell>
                                    </TableRow>
                                ))}
                                {treatments.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">
                                            <Typography color="text.secondary" sx={{ py: 3 }}>No treatments found.</Typography>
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
