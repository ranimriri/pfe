import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, CircularProgress } from '@mui/material';
import { invoiceAPI } from '../../api';

export default function AdminInvoices() {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        invoiceAPI.list()
            .then(({ data }) => setInvoices(data.results || data))
            .catch(console.error)
            .finally(() => setLoading(false));
    };
    useEffect(() => { load(); }, []);

    const handleMarkPaid = async (id) => {
        await invoiceAPI.markPaid(id);
        load();
    };

    const statusColors = { UNPAID: 'warning', PAID: 'success', REFUNDED: 'error' };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>Invoices</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Track and manage all billing invoices.
            </Typography>
            <Card>
                <CardContent sx={{ p: { xs: 1, sm: 2 }, '&:last-child': { pb: { xs: 1, sm: 2 } } }}>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>#</TableCell>
                                    <TableCell>Patient</TableCell>
                                    <TableCell>Treatment</TableCell>
                                    <TableCell>Amount</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell>Date</TableCell>
                                    <TableCell>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {invoices.map((inv) => (
                                    <TableRow key={inv.id} hover>
                                        <TableCell>{inv.id}</TableCell>
                                        <TableCell>{inv.patient_name}</TableCell>
                                        <TableCell>{inv.treatment_name || 'N/A'}</TableCell>
                                        <TableCell><Typography fontWeight={500}>{inv.total} DT</Typography></TableCell>
                                        <TableCell><Chip label={inv.status} size="small" color={statusColors[inv.status]} variant="outlined" /></TableCell>
                                        <TableCell>{new Date(inv.created_at).toLocaleDateString()}</TableCell>
                                        <TableCell>
                                            {inv.status === 'UNPAID' && (
                                                <Button size="small" color="success" variant="outlined" onClick={() => handleMarkPaid(inv.id)}>
                                                    Mark Paid
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {invoices.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center">
                                            <Typography color="text.secondary" sx={{ py: 3 }}>No invoices found.</Typography>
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
