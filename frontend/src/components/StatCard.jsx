import { Card, CardContent, Typography, Box } from '@mui/material';

export default function StatCard({ title, value, icon, color = 'primary', subtitle }) {
    const gradients = {
        primary: 'linear-gradient(135deg, #6C63FF 0%, #8B85FF 100%)',
        secondary: 'linear-gradient(135deg, #FF6B9D 0%, #FF8FB5 100%)',
        success: 'linear-gradient(135deg, #22C55E 0%, #4ADE80 100%)',
        warning: 'linear-gradient(135deg, #F59E0B 0%, #FCD34D 100%)',
        error: 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)',
        info: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
    };

    return (
        <Card
            sx={{
                position: 'relative',
                overflow: 'hidden',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                },
            }}
        >
            <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                        <Typography variant="body2" color="text.secondary" fontWeight={500} gutterBottom>
                            {title}
                        </Typography>
                        <Typography variant="h4" fontWeight={700}>
                            {value}
                        </Typography>
                        {subtitle && (
                            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                                {subtitle}
                            </Typography>
                        )}
                    </Box>
                    <Box
                        sx={{
                            background: gradients[color],
                            borderRadius: 3,
                            p: 1.5,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: `0 4px 14px ${color === 'primary' ? 'rgba(108,99,255,0.4)' : 'rgba(0,0,0,0.15)'}`,
                        }}
                    >
                        {icon && <Box sx={{ color: '#fff', display: 'flex' }}>{icon}</Box>}
                    </Box>
                </Box>
            </CardContent>
            <Box
                sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: gradients[color],
                }}
            />
        </Card>
    );
}
