import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, CircularProgress } from '@mui/material';
import { Warning } from '@mui/icons-material';
import { inventoryAPI } from '../../api';

export default function AdminInventory() {
    const [products, setProducts] = useState([]);
    const [lowStock, setLowStock] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        Promise.all([
            inventoryAPI.products().then(({ data }) => setProducts(data.results || data)),
            inventoryAPI.lowStock().then(({ data }) => setLowStock(data)).catch(() => setLowStock([])),
        ]).catch(console.error).finally(() => setLoading(false));
    };
    useEffect(() => { load(); }, []);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>Inventory Management</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Monitor product stock levels and manage alerts.
            </Typography>

            {lowStock.length > 0 && (
                <Card sx={{ mb: 3, borderLeft: '4px solid', borderColor: 'warning.main' }}>
                    <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Warning color="warning" />
                        <Box>
                            <Typography fontWeight={600}>Low Stock Alert</Typography>
                            <Typography variant="body2" color="text.secondary">
                                {lowStock.length} product{lowStock.length > 1 ? 's' : ''} below minimum level:
                                {' '}{lowStock.map(p => p.name).join(', ')}
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
            )}

            <Card>
                <CardContent sx={{ p: { xs: 1, sm: 2 }, '&:last-child': { pb: { xs: 1, sm: 2 } } }}>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Product</TableCell>
                                    <TableCell>Category</TableCell>
                                    <TableCell>Quantity</TableCell>
                                    <TableCell>Unit</TableCell>
                                    <TableCell>Min Alert</TableCell>
                                    <TableCell>Status</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {products.map((p) => (
                                    <TableRow key={p.id} hover>
                                        <TableCell><Typography fontWeight={500}>{p.name}</Typography></TableCell>
                                        <TableCell><Chip label={p.category} size="small" variant="outlined" /></TableCell>
                                        <TableCell>{p.quantity}</TableCell>
                                        <TableCell>{p.unit}</TableCell>
                                        <TableCell>{p.min_stock_alert}</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={p.is_low_stock ? 'Low Stock' : 'In Stock'}
                                                size="small"
                                                color={p.is_low_stock ? 'warning' : 'success'}
                                                variant="outlined"
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {products.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={6} align="center">
                                            <Typography color="text.secondary" sx={{ py: 3 }}>No products found.</Typography>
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
