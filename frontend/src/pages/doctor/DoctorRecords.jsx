import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, List, ListItem, ListItemText, Divider, CircularProgress } from '@mui/material';
import { recordAPI } from '../../api';

export default function DoctorRecords() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        recordAPI.list()
            .then(({ data }) => setRecords(data.results || data))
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
            <Typography variant="h4" fontWeight={700} gutterBottom>Patient Records</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Access and manage medical records for your patients.
            </Typography>
            <Card>
                <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                    {records.length === 0 ? (
                        <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>No records yet.</Typography>
                    ) : (
                        <List disablePadding>
                            {records.map((r, i) => (
                                <Box key={r.id}>
                                    {i > 0 && <Divider />}
                                    <ListItem sx={{ px: 0, py: 1.5 }}>
                                        <ListItemText
                                            primary={
                                                <Typography fontWeight={500}>
                                                    {r.patient_name} — {r.treatment_name || 'General'}
                                                </Typography>
                                            }
                                            secondary={
                                                <>
                                                    {new Date(r.created_at).toLocaleDateString()}
                                                    {r.notes && <><br />{r.notes.slice(0, 120)}</>}
                                                    {r.prescription && <><br /><strong>Rx:</strong> {r.prescription.slice(0, 80)}</>}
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
