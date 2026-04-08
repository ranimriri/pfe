import { Box, Typography, Button, Container, Grid, Card, CardContent, Chip, Avatar, Rating } from '@mui/material';
import { ArrowForward, AutoAwesome, CalendarMonth, FaceRetouchingNatural, Analytics, Shield } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useThemeContext } from '../../context/ThemeContext';

const features = [
    { icon: <CalendarMonth sx={{ fontSize: 32 }} />, title: 'Smart Scheduling', desc: 'Book appointments with intelligent time slot suggestions and conflict prevention.' },
    { icon: <FaceRetouchingNatural sx={{ fontSize: 32 }} />, title: 'AI Skin Analysis', desc: 'Upload a photo and get AI-powered skin assessment with treatment recommendations.' },
    { icon: <Analytics sx={{ fontSize: 32 }} />, title: 'Advanced Analytics', desc: 'Real-time revenue tracking, patient growth, and treatment success metrics.' },
    { icon: <Shield sx={{ fontSize: 32 }} />, title: 'Secure Records', desc: 'Digital medical records with secure access control and treatment history.' },
];

const treatments = [
    { name: 'Botox', price: 'From 350 DT', tag: 'Popular' },
    { name: 'Dermal Filler', price: 'From 500 DT', tag: 'Premium' },
    { name: 'Chemical Peel', price: 'From 200 DT', tag: 'Trending' },
    { name: 'Laser Hair Removal', price: 'From 150 DT', tag: 'Best Value' },
];

export default function Landing() {
    const { mode } = useThemeContext();

    return (
        <Box sx={{ overflow: 'hidden' }}>
            {/* Hero */}
            <Box
                sx={{
                    minHeight: '80vh',
                    display: 'flex',
                    alignItems: 'center',
                    position: 'relative',
                    background: mode === 'dark'
                        ? 'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.15) 0%, transparent 60%)'
                        : 'radial-gradient(ellipse at 50% 0%, rgba(108,99,255,0.08) 0%, transparent 60%)',
                }}
            >
                <Container maxWidth="lg">
                    <Grid container spacing={6} alignItems="center">
                        <Grid size={{ xs: 12, md: 7 }}>
                            <Chip
                                icon={<AutoAwesome />}
                                label="AI-Powered Aesthetics Platform"
                                color="primary"
                                variant="outlined"
                                sx={{ mb: 3, fontWeight: 600 }}
                            />
                            <Typography
                                variant="h2"
                                fontWeight={800}
                                sx={{
                                    fontSize: { xs: '2.2rem', md: '3.5rem' },
                                    lineHeight: 1.15,
                                    mb: 3,
                                }}
                            >
                                Transform Your Clinic with{' '}
                                <Box
                                    component="span"
                                    sx={{
                                        background: 'linear-gradient(135deg, #6C63FF 0%, #FF6B9D 100%)',
                                        WebkitBackgroundClip: 'text',
                                        WebkitTextFillColor: 'transparent',
                                    }}
                                >
                                    Smart Technology
                                </Box>
                            </Typography>
                            <Typography
                                variant="h6"
                                color="text.secondary"
                                fontWeight={400}
                                sx={{ mb: 4, lineHeight: 1.6, maxWidth: 520 }}
                            >
                                The complete platform for aesthetic medicine clinics. Manage patients,
                                appointments, treatments, and analytics — all in one beautiful interface.
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                                <Button
                                    component={Link}
                                    to="/register"
                                    variant="contained"
                                    size="large"
                                    endIcon={<ArrowForward />}
                                    sx={{ px: 4, py: 1.5 }}
                                >
                                    Get Started Free
                                </Button>
                                <Button
                                    component={Link}
                                    to="/treatments"
                                    variant="outlined"
                                    size="large"
                                    sx={{ px: 4, py: 1.5 }}
                                >
                                    Explore Treatments
                                </Button>
                            </Box>

                            {/* Trust badges */}
                            <Box sx={{ display: 'flex', gap: 4, mt: 5, alignItems: 'center' }}>
                                <Box>
                                    <Typography variant="h5" fontWeight={700} color="primary.main">500+</Typography>
                                    <Typography variant="caption" color="text.secondary">Happy Patients</Typography>
                                </Box>
                                <Box>
                                    <Typography variant="h5" fontWeight={700} color="primary.main">15+</Typography>
                                    <Typography variant="caption" color="text.secondary">Expert Doctors</Typography>
                                </Box>
                                <Box>
                                    <Typography variant="h5" fontWeight={700} color="primary.main">4.9</Typography>
                                    <Typography variant="caption" color="text.secondary">Average Rating</Typography>
                                </Box>
                            </Box>
                        </Grid>

                        <Grid size={{ xs: 12, md: 5 }}>
                            <Box
                                sx={{
                                    borderRadius: 4,
                                    overflow: 'hidden',
                                    background: 'linear-gradient(135deg, rgba(108,99,255,0.1), rgba(255,107,157,0.1))',
                                    p: 4,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    textAlign: 'center',
                                }}
                            >
                                <FaceRetouchingNatural sx={{ fontSize: 120, color: 'primary.main', opacity: 0.8 }} />
                                <Typography variant="h6" fontWeight={600} sx={{ mt: 2 }}>
                                    AI Skin Analysis
                                </Typography>
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                    Upload a photo and receive instant AI-powered skin analysis
                                </Typography>
                                <Button
                                    component={Link}
                                    to="/register"
                                    variant="contained"
                                    sx={{ mt: 3 }}
                                >
                                    Try Now
                                </Button>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>

            {/* Features */}
            <Container maxWidth="lg" sx={{ py: 10 }}>
                <Typography variant="h3" fontWeight={700} textAlign="center" gutterBottom>
                    Everything You Need
                </Typography>
                <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}>
                    A comprehensive suite of tools designed for modern aesthetic medicine practices.
                </Typography>
                <Grid container spacing={3}>
                    {features.map((f, i) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                            <Card
                                sx={{
                                    height: '100%',
                                    transition: 'transform 0.2s',
                                    '&:hover': { transform: 'translateY(-8px)' },
                                }}
                            >
                                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                                    <Box
                                        sx={{
                                            background: 'linear-gradient(135deg, rgba(108,99,255,0.12), rgba(255,107,157,0.08))',
                                            borderRadius: 3,
                                            width: 64,
                                            height: 64,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            mx: 'auto',
                                            mb: 2,
                                            color: 'primary.main',
                                        }}
                                    >
                                        {f.icon}
                                    </Box>
                                    <Typography variant="h6" fontWeight={600} gutterBottom>
                                        {f.title}
                                    </Typography>
                                    <Typography variant="body2" color="text.secondary">
                                        {f.desc}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            {/* Treatments Preview */}
            <Box sx={{ bgcolor: 'background.paper', py: 10 }}>
                <Container maxWidth="lg">
                    <Typography variant="h3" fontWeight={700} textAlign="center" gutterBottom>
                        Popular Treatments
                    </Typography>
                    <Typography variant="h6" color="text.secondary" textAlign="center" sx={{ mb: 6 }}>
                        Discover our most requested aesthetic treatments.
                    </Typography>
                    <Grid container spacing={3}>
                        {treatments.map((t, i) => (
                            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={i}>
                                <Card
                                    sx={{
                                        textAlign: 'center',
                                        transition: 'transform 0.2s',
                                        '&:hover': { transform: 'translateY(-4px)' },
                                    }}
                                >
                                    <CardContent sx={{ p: 3 }}>
                                        <Chip label={t.tag} size="small" color="primary" variant="outlined" sx={{ mb: 2 }} />
                                        <Typography variant="h6" fontWeight={600}>{t.name}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            {t.price}
                                        </Typography>
                                        <Button
                                            component={Link}
                                            to="/register"
                                            variant="outlined"
                                            size="small"
                                            sx={{ mt: 2 }}
                                        >
                                            Book Now
                                        </Button>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>
                    <Box textAlign="center" sx={{ mt: 4 }}>
                        <Button component={Link} to="/treatments" size="large" endIcon={<ArrowForward />}>
                            View All Treatments
                        </Button>
                    </Box>
                </Container>
            </Box>

            {/* Footer */}
            <Box sx={{ borderTop: '1px solid', borderColor: 'divider', py: 4 }}>
                <Container maxWidth="lg">
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                        <Typography
                            sx={{
                                background: 'linear-gradient(135deg, #6C63FF, #FF6B9D)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                fontWeight: 800,
                                fontSize: '1.2rem',
                            }}
                        >
                            AesthetiCare
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            &copy; 2026 AesthetiCare. Built for PFE Project.
                        </Typography>
                    </Box>
                </Container>
            </Box>
        </Box>
    );
}
