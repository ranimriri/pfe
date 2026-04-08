import { useState, useEffect } from 'react';
import { Box, Typography, Card, CardContent, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Avatar, CircularProgress } from '@mui/material';
import { Delete } from '@mui/icons-material';
import { authAPI } from '../../api';

export default function AdminUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        authAPI.getUsers()
            .then(({ data }) => setUsers(data.results || data))
            .catch(console.error)
            .finally(() => setLoading(false));
    };
    useEffect(() => { load(); }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Delete this user?')) {
            await authAPI.deleteUser(id);
            load();
        }
    };

    const roleColors = { ADMIN: 'error', DOCTOR: 'info', PATIENT: 'success' };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>Users Management</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                View, manage, and remove user accounts.
            </Typography>
            <Card>
                <CardContent sx={{ p: { xs: 1, sm: 2 }, '&:last-child': { pb: { xs: 1, sm: 2 } } }}>
                    <TableContainer>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>User</TableCell>
                                    <TableCell>Email</TableCell>
                                    <TableCell>Role</TableCell>
                                    <TableCell>Joined</TableCell>
                                    <TableCell>Actions</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {users.map((u) => (
                                    <TableRow key={u.id} hover>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                                <Avatar sx={{ width: 32, height: 32, background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)', fontSize: 13 }}>
                                                    {u.first_name?.[0]}{u.last_name?.[0]}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" fontWeight={500}>{u.first_name} {u.last_name}</Typography>
                                                    <Typography variant="caption" color="text.secondary">@{u.username}</Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>{u.email}</TableCell>
                                        <TableCell><Chip label={u.role} size="small" color={roleColors[u.role]} variant="outlined" /></TableCell>
                                        <TableCell>{new Date(u.date_joined).toLocaleDateString()}</TableCell>
                                        <TableCell>
                                            <IconButton size="small" color="error" onClick={() => handleDelete(u.id)}>
                                                <Delete fontSize="small" />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                                {users.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} align="center">
                                            <Typography color="text.secondary" sx={{ py: 3 }}>No users found.</Typography>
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
