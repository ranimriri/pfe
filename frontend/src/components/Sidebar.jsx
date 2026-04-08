import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider } from '@mui/material';
import {
    Dashboard, CalendarMonth, MedicalServices, People, Receipt,
    Inventory2, Analytics, FaceRetouchingNatural, Star, LocalHospital,
    Person, Settings
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const menuItems = {
    PATIENT: [
        { text: 'Dashboard', icon: <Dashboard />, path: '/patient/dashboard' },
        { text: 'Book Appointment', icon: <CalendarMonth />, path: '/patient/book' },
        { text: 'My Appointments', icon: <MedicalServices />, path: '/patient/appointments' },
        { text: 'Skin Analysis', icon: <FaceRetouchingNatural />, path: '/patient/skin-analysis' },
        { text: 'My Records', icon: <LocalHospital />, path: '/patient/records' },
    ],
    DOCTOR: [
        { text: 'Dashboard', icon: <Dashboard />, path: '/doctor/dashboard' },
        { text: 'Appointments', icon: <CalendarMonth />, path: '/doctor/appointments' },
        { text: 'My Treatments', icon: <MedicalServices />, path: '/doctor/treatments' },
        { text: 'Patient Records', icon: <People />, path: '/doctor/records' },
        { text: 'Reviews', icon: <Star />, path: '/doctor/reviews' },
    ],
    ADMIN: [
        { text: 'Dashboard', icon: <Dashboard />, path: '/admin/dashboard' },
        { text: 'Users', icon: <People />, path: '/admin/users' },
        { text: 'Clinics', icon: <LocalHospital />, path: '/admin/clinics' },
        { text: 'Appointments', icon: <CalendarMonth />, path: '/admin/appointments' },
        { text: 'Invoices', icon: <Receipt />, path: '/admin/invoices' },
        { text: 'Inventory', icon: <Inventory2 />, path: '/admin/inventory' },
        { text: 'Analytics', icon: <Analytics />, path: '/admin/analytics' },
    ],
};

export default function Sidebar() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    if (!user) return null;

    const items = menuItems[user.role] || [];

    return (
        <Box
            sx={{
                width: 260,
                minHeight: 'calc(100vh - 64px)',
                borderRight: '1px solid',
                borderColor: 'divider',
                bgcolor: 'background.paper',
                py: 2,
            }}
        >
            <Box sx={{ px: 3, mb: 2 }}>
                <Typography variant="overline" color="text.secondary" fontWeight={600}>
                    {user.role} Panel
                </Typography>
            </Box>
            <Divider sx={{ mb: 1 }} />
            <List sx={{ px: 1 }}>
                {items.map((item) => (
                    <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                        <ListItemButton
                            onClick={() => navigate(item.path)}
                            selected={location.pathname === item.path}
                            sx={{
                                borderRadius: 2,
                                '&.Mui-selected': {
                                    background: 'linear-gradient(135deg, rgba(108,99,255,0.12), rgba(255,107,157,0.08))',
                                    '&:hover': {
                                        background: 'linear-gradient(135deg, rgba(108,99,255,0.18), rgba(255,107,157,0.12))',
                                    },
                                },
                            }}
                        >
                            <ListItemIcon sx={{
                                minWidth: 40,
                                color: location.pathname === item.path ? 'primary.main' : 'text.secondary',
                            }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.text}
                                primaryTypographyProps={{
                                    fontSize: 14,
                                    fontWeight: location.pathname === item.path ? 600 : 400,
                                }}
                            />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Box>
    );
}
