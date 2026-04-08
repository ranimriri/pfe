import { Box } from '@mui/material';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';
import { useLocation } from 'react-router-dom';

export default function Layout({ children }) {
    const { user } = useAuth();
    const location = useLocation();

    // Public pages (landing, treatments, doctors) don't need sidebar padding
    const isPublicPage = ['/', '/treatments', '/doctors', '/login', '/register'].includes(location.pathname);

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <Box sx={{ display: 'flex', flex: 1 }}>
                {user && !isPublicPage && <Sidebar />}
                <Box
                    component="main"
                    sx={{
                        flex: 1,
                        px: { xs: 2, sm: 3, md: 4 },
                        py: 3,
                        overflow: 'auto',
                        minHeight: 'calc(100vh - 64px)',
                        maxWidth: user && !isPublicPage ? 'calc(100vw - 260px)' : '100%',
                    }}
                >
                    <Box sx={{ maxWidth: 1400, mx: 'auto', width: '100%' }}>
                        {children}
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
