import { useState, useEffect } from 'react';
import { Typography, Grid, Box, Card, CardContent } from '@mui/material';
import {
    People, CalendarMonth, Receipt, TrendingUp, LocalHospital, MedicalServices,
    PendingActions, MoneyOff
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';
import { analyticsAPI } from '../../api';
import StatCard from '../../components/StatCard';
import { useThemeContext } from '../../context/ThemeContext';

const CHART_COLORS = ['#6C63FF', '#FF6B9D', '#22C55E', '#F59E0B', '#3B82F6', '#8B5CF6', '#EC4899', '#14B8A6'];

export default function AdminDashboard() {
    const { mode } = useThemeContext();
    const [stats, setStats] = useState({});
    const [revenue, setRevenue] = useState([]);
    const [topTreatments, setTopTreatments] = useState([]);
    const [growth, setGrowth] = useState([]);

    useEffect(() => {
        analyticsAPI.dashboard().then(({ data }) => setStats(data)).catch(console.error);
        analyticsAPI.revenue().then(({ data }) => {
            setRevenue((data || []).map(d => ({
                ...d,
                month: d.month ? new Date(d.month).toLocaleDateString('en', { month: 'short', year: '2-digit' }) : '',
                revenue: parseFloat(d.revenue) || 0,
            })));
        }).catch(console.error);
        analyticsAPI.topTreatments().then(({ data }) => {
            setTopTreatments((data || []).map(d => ({
                name: d.treatment__name,
                count: d.count,
                revenue: parseFloat(d.revenue) || 0,
            })));
        }).catch(console.error);
        analyticsAPI.patientGrowth().then(({ data }) => {
            setGrowth((data || []).map(d => ({
                month: d.month ? new Date(d.month).toLocaleDateString('en', { month: 'short', year: '2-digit' }) : '',
                count: d.count,
            })));
        }).catch(console.error);
    }, []);

    const textColor = mode === 'dark' ? '#94A3B8' : '#64748B';
    const gridStroke = mode === 'dark' ? '#1E293B' : '#E2E8F0';
    const tooltipStyle = {
        backgroundColor: mode === 'dark' ? '#1E293B' : '#fff',
        border: 'none',
        borderRadius: 8,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        color: mode === 'dark' ? '#F1F5F9' : '#1E293B',
    };

    return (
        <Box>
            {/* Header */}
            <Typography variant="h4" fontWeight={700} gutterBottom>Admin Dashboard</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Overview of your clinic's performance and key metrics.
            </Typography>

            {/* Primary Stats Row */}
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Total Patients" value={stats.total_patients || 0} icon={<People />} color="primary" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Total Doctors" value={stats.total_doctors || 0} icon={<LocalHospital />} color="info" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Total Revenue" value={`${stats.total_revenue || 0} DT`} icon={<TrendingUp />} color="success" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Today's Appointments" value={stats.today_appointments || 0} icon={<CalendarMonth />} color="warning" />
                </Grid>
            </Grid>

            {/* Secondary Stats Row */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Treatments" value={stats.total_treatments || 0} icon={<MedicalServices />} color="secondary" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="All Appointments" value={stats.total_appointments || 0} icon={<Receipt />} color="primary" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Pending" value={stats.pending_appointments || 0} icon={<PendingActions />} color="warning" />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                    <StatCard title="Unpaid Invoices" value={stats.unpaid_invoices || 0} icon={<MoneyOff />} color="error" />
                </Grid>
            </Grid>

            {/* Charts Row */}
            <Grid container spacing={3}>
                {/* Revenue Chart */}
                <Grid size={{ xs: 12, lg: 8 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                            <Typography variant="h6" fontWeight={600} gutterBottom>Revenue Overview</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Monthly revenue breakdown
                            </Typography>
                            <ResponsiveContainer width="100%" height={320}>
                                <BarChart data={revenue} barSize={28}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                                    <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: mode === 'dark' ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)' }} />
                                    <Bar dataKey="revenue" fill="#6C63FF" radius={[6, 6, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Top Treatments Pie */}
                <Grid size={{ xs: 12, lg: 4 }}>
                    <Card sx={{ height: '100%' }}>
                        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                            <Typography variant="h6" fontWeight={600} gutterBottom>Top Treatments</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Most popular procedures
                            </Typography>
                            {topTreatments.length > 0 ? (
                                <>
                                    <ResponsiveContainer width="100%" height={220}>
                                        <PieChart>
                                            <Pie
                                                data={topTreatments}
                                                dataKey="count"
                                                nameKey="name"
                                                cx="50%"
                                                cy="50%"
                                                outerRadius={85}
                                                innerRadius={55}
                                                paddingAngle={3}
                                            >
                                                {topTreatments.map((_, i) => (
                                                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip contentStyle={tooltipStyle} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    {/* Legend */}
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 2 }}>
                                        {topTreatments.slice(0, 5).map((t, i) => (
                                            <Box key={i} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: CHART_COLORS[i], flexShrink: 0 }} />
                                                    <Typography variant="body2" noWrap sx={{ maxWidth: 140 }}>{t.name}</Typography>
                                                </Box>
                                                <Typography variant="body2" fontWeight={600} color="text.secondary">
                                                    {t.count}
                                                </Typography>
                                            </Box>
                                        ))}
                                    </Box>
                                </>
                            ) : (
                                <Box sx={{ textAlign: 'center', py: 6 }}>
                                    <Typography color="text.secondary" variant="body2">No treatment data yet.</Typography>
                                </Box>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                {/* Patient Growth */}
                <Grid size={{ xs: 12 }}>
                    <Card>
                        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
                            <Typography variant="h6" fontWeight={600} gutterBottom>Patient Growth</Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                New patient registrations over time
                            </Typography>
                            <ResponsiveContainer width="100%" height={280}>
                                <LineChart data={growth}>
                                    <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
                                    <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Line
                                        type="monotone"
                                        dataKey="count"
                                        stroke="#FF6B9D"
                                        strokeWidth={3}
                                        dot={{ fill: '#FF6B9D', r: 5, strokeWidth: 2, stroke: '#fff' }}
                                        activeDot={{ r: 7, stroke: '#FF6B9D', strokeWidth: 2 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
}
