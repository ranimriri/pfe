import { useState, useEffect } from 'react';
import {
    Box, Typography, Card, CardContent, TextField, MenuItem, Button, Grid, Alert,
    Stepper, Step, StepLabel, Divider, useMediaQuery, useTheme
} from '@mui/material';
import { EventAvailable, CheckCircleOutline } from '@mui/icons-material';
import { authAPI, treatmentAPI, appointmentAPI, clinicAPI } from '../../api';
import { useAuth } from '../../context/AuthContext';

export default function BookAppointment() {
    const { user } = useAuth();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
    const [activeStep, setActiveStep] = useState(0);
    const [clinics, setClinics] = useState([]);
    const [doctors, setDoctors] = useState([]);
    const [treatments, setTreatments] = useState([]);
    const [form, setForm] = useState({ clinic: '', doctor: '', treatment: '', date: '', time: '', notes: '' });
    const [success, setSuccess] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        clinicAPI.list().then(({ data }) => setClinics(data.results || data)).catch(console.error);
        authAPI.getDoctors().then(({ data }) => setDoctors(data.results || data)).catch(console.error);
        treatmentAPI.list().then(({ data }) => setTreatments(data.results || data)).catch(console.error);
    }, []);

    const filteredDoctors = form.clinic
        ? doctors.filter(d => String(d.clinic) === String(form.clinic))
        : doctors;

    const filteredTreatments = form.doctor
        ? treatments.filter(t => String(t.doctor) === String(form.doctor))
        : treatments;

    const handleSubmit = async () => {
        setError('');
        setLoading(true);
        try {
            const profileRes = await authAPI.getProfile();
            const patientId = profileRes.data.patient_profile?.id;
            if (!patientId) {
                setError('Patient profile not found.');
                return;
            }

            await appointmentAPI.create({
                patient: patientId,
                doctor: form.doctor,
                treatment: form.treatment || null,
                clinic: form.clinic,
                date: form.date,
                time: form.time,
                notes: form.notes,
            });
            setSuccess('Appointment booked successfully! Waiting for doctor approval.');
            setForm({ clinic: '', doctor: '', treatment: '', date: '', time: '', notes: '' });
            setActiveStep(0);
        } catch (err) {
            const data = err.response?.data;
            const msg = data ? (typeof data === 'string' ? data : JSON.stringify(data)) : 'Booking failed.';
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    const update = (field) => (e) => {
        setForm({ ...form, [field]: e.target.value });
        setError('');
    };

    const steps = ['Select Clinic & Doctor', 'Choose Date & Time', 'Confirm'];

    const canNext = () => {
        if (activeStep === 0) return form.clinic && form.doctor;
        if (activeStep === 1) return form.date && form.time;
        return true;
    };

    const selectedClinic = clinics.find(c => c.id === Number(form.clinic));
    const selectedDoctor = filteredDoctors.find(d => d.id === Number(form.doctor));
    const selectedTreatment = treatments.find(t => t.id === Number(form.treatment));

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>Book Appointment</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Schedule your next aesthetic treatment session.
            </Typography>

            {success && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>{success}</Alert>}
            {error && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>{error}</Alert>}

            <Stepper
                activeStep={activeStep}
                alternativeLabel={!isMobile}
                orientation={isMobile ? 'vertical' : 'horizontal'}
                sx={{ mb: 4 }}
            >
                {steps.map((label) => (
                    <Step key={label}><StepLabel>{label}</StepLabel></Step>
                ))}
            </Stepper>

            <Card>
                <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
                    {/* Step 1: Clinic & Doctor */}
                    {activeStep === 0 && (
                        <Box>
                            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2.5 }}>
                                Choose your clinic and doctor
                            </Typography>
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        select
                                        label="Clinic"
                                        fullWidth
                                        value={form.clinic}
                                        onChange={update('clinic')}
                                        required
                                        helperText="Select a clinic location"
                                    >
                                        {clinics.map(c => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
                                    </TextField>
                                </Grid>
                                <Grid size={{ xs: 12, md: 6 }}>
                                    <TextField
                                        select
                                        label="Doctor"
                                        fullWidth
                                        value={form.doctor}
                                        onChange={update('doctor')}
                                        required
                                        helperText={form.clinic ? 'Doctors at selected clinic' : 'Select a clinic first'}
                                    >
                                        {filteredDoctors.map(d => (
                                            <MenuItem key={d.id} value={d.id}>
                                                Dr. {d.user?.first_name} {d.user?.last_name} — {d.specialization}
                                            </MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        select
                                        label="Treatment (Optional)"
                                        fullWidth
                                        value={form.treatment}
                                        onChange={update('treatment')}
                                        helperText="You can also discuss treatments during your visit"
                                    >
                                        <MenuItem value="">No specific treatment</MenuItem>
                                        {filteredTreatments.map(t => (
                                            <MenuItem key={t.id} value={t.id}>{t.name} — {t.price} DT</MenuItem>
                                        ))}
                                    </TextField>
                                </Grid>
                            </Grid>
                        </Box>
                    )}

                    {/* Step 2: Date & Time */}
                    {activeStep === 1 && (
                        <Box>
                            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2.5 }}>
                                Pick your preferred date and time
                            </Typography>
                            <Grid container spacing={3}>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        label="Date"
                                        type="date"
                                        fullWidth
                                        value={form.date}
                                        onChange={update('date')}
                                        InputLabelProps={{ shrink: true }}
                                        inputProps={{ min: new Date().toISOString().split('T')[0] }}
                                        required
                                    />
                                </Grid>
                                <Grid size={{ xs: 12, sm: 6 }}>
                                    <TextField
                                        label="Time"
                                        type="time"
                                        fullWidth
                                        value={form.time}
                                        onChange={update('time')}
                                        InputLabelProps={{ shrink: true }}
                                        required
                                    />
                                </Grid>
                                <Grid size={{ xs: 12 }}>
                                    <TextField
                                        label="Notes (optional)"
                                        multiline
                                        rows={3}
                                        fullWidth
                                        value={form.notes}
                                        onChange={update('notes')}
                                        placeholder="Any special requests, medical concerns, or questions..."
                                    />
                                </Grid>
                            </Grid>
                        </Box>
                    )}

                    {/* Step 3: Confirmation */}
                    {activeStep === 2 && (
                        <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                                <CheckCircleOutline color="success" />
                                <Typography variant="subtitle1" fontWeight={600}>
                                    Review & Confirm Your Appointment
                                </Typography>
                            </Box>
                            <Box
                                sx={{
                                    p: { xs: 2, sm: 3 },
                                    borderRadius: 2,
                                    border: '1px solid',
                                    borderColor: 'divider',
                                    bgcolor: 'action.hover',
                                }}
                            >
                                <Grid container spacing={2.5}>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                            Clinic
                                        </Typography>
                                        <Typography fontWeight={600} sx={{ mt: 0.5 }}>
                                            {selectedClinic?.name || '—'}
                                        </Typography>
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                            Doctor
                                        </Typography>
                                        <Typography fontWeight={600} sx={{ mt: 0.5 }}>
                                            {selectedDoctor ? `Dr. ${selectedDoctor.user?.first_name} ${selectedDoctor.user?.last_name}` : '—'}
                                        </Typography>
                                    </Grid>
                                    <Grid size={{ xs: 12 }}><Divider /></Grid>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                            Date
                                        </Typography>
                                        <Typography fontWeight={600} sx={{ mt: 0.5 }}>
                                            {form.date ? new Date(form.date + 'T00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '—'}
                                        </Typography>
                                    </Grid>
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                            Time
                                        </Typography>
                                        <Typography fontWeight={600} sx={{ mt: 0.5 }}>
                                            {form.time || '—'}
                                        </Typography>
                                    </Grid>
                                    {selectedTreatment && (
                                        <>
                                            <Grid size={{ xs: 12 }}><Divider /></Grid>
                                            <Grid size={{ xs: 12, sm: 6 }}>
                                                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                                    Treatment
                                                </Typography>
                                                <Typography fontWeight={600} sx={{ mt: 0.5 }}>
                                                    {selectedTreatment.name}
                                                </Typography>
                                            </Grid>
                                            <Grid size={{ xs: 12, sm: 6 }}>
                                                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                                    Price
                                                </Typography>
                                                <Typography fontWeight={600} sx={{ mt: 0.5 }}>
                                                    {selectedTreatment.price} DT
                                                </Typography>
                                            </Grid>
                                        </>
                                    )}
                                    {form.notes && (
                                        <>
                                            <Grid size={{ xs: 12 }}><Divider /></Grid>
                                            <Grid size={{ xs: 12 }}>
                                                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}>
                                                    Notes
                                                </Typography>
                                                <Typography sx={{ mt: 0.5 }}>{form.notes}</Typography>
                                            </Grid>
                                        </>
                                    )}
                                </Grid>
                            </Box>
                        </Box>
                    )}

                    {/* Navigation Buttons */}
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                        <Button
                            disabled={activeStep === 0}
                            onClick={() => setActiveStep(s => s - 1)}
                            variant="outlined"
                            size="large"
                        >
                            Back
                        </Button>
                        {activeStep < 2 ? (
                            <Button variant="contained" size="large" disabled={!canNext()} onClick={() => setActiveStep(s => s + 1)}>
                                Next Step
                            </Button>
                        ) : (
                            <Button
                                variant="contained"
                                size="large"
                                onClick={handleSubmit}
                                disabled={loading}
                                startIcon={<EventAvailable />}
                                sx={{ px: 4 }}
                            >
                                {loading ? 'Booking...' : 'Confirm Booking'}
                            </Button>
                        )}
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
}
