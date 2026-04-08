import { useState } from 'react';
import { Box, Typography, Card, CardContent, Button, Grid, LinearProgress, Chip, Alert } from '@mui/material';
import { CloudUpload, FaceRetouchingNatural, CheckCircle, Warning } from '@mui/icons-material';
import { skinAPI } from '../../api';

export default function SkinAnalysis() {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFileChange = (e) => {
        const f = e.target.files[0];
        if (f) {
            setFile(f);
            setPreview(URL.createObjectURL(f));
            setResults(null);
            setError('');
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;
        setLoading(true);
        setError('');
        try {
            const { data } = await skinAPI.analyze(file);
            setResults(data.results);
        } catch (err) {
            setError(err.response?.data?.error || 'Analysis failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const severityColors = { none: 'success', mild: 'warning', moderate: 'error' };

    return (
        <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>
                AI Skin Analysis
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                Upload a clear photo of your face for an AI-powered skin assessment.
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

            <Grid container spacing={3}>
                {/* Upload Section */}
                <Grid size={{ xs: 12, md: 5 }}>
                    <Card>
                        <CardContent sx={{ p: 4, textAlign: 'center' }}>
                            {preview ? (
                                <Box
                                    component="img"
                                    src={preview}
                                    sx={{ width: '100%', maxHeight: 300, objectFit: 'cover', borderRadius: 3, mb: 2 }}
                                />
                            ) : (
                                <Box
                                    sx={{
                                        border: '2px dashed',
                                        borderColor: 'divider',
                                        borderRadius: 3,
                                        p: 6,
                                        mb: 2,
                                        cursor: 'pointer',
                                    }}
                                    onClick={() => document.getElementById('skin-upload').click()}
                                >
                                    <CloudUpload sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
                                    <Typography color="text.secondary">Click to upload a photo</Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        JPEG, PNG, or WebP (max 10MB)
                                    </Typography>
                                </Box>
                            )}

                            <input
                                id="skin-upload"
                                type="file"
                                accept="image/jpeg,image/png,image/webp"
                                onChange={handleFileChange}
                                style={{ display: 'none' }}
                            />

                            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                                <Button
                                    variant="outlined"
                                    onClick={() => document.getElementById('skin-upload').click()}
                                >
                                    {preview ? 'Change Photo' : 'Select Photo'}
                                </Button>
                                <Button
                                    variant="contained"
                                    onClick={handleAnalyze}
                                    disabled={!file || loading}
                                    startIcon={<FaceRetouchingNatural />}
                                >
                                    {loading ? 'Analyzing...' : 'Analyze'}
                                </Button>
                            </Box>

                            {loading && <LinearProgress sx={{ mt: 2 }} />}
                        </CardContent>
                    </Card>
                </Grid>

                {/* Results Section */}
                <Grid size={{ xs: 12, md: 7 }}>
                    {results && (
                        <Box>
                            {/* Score Card */}
                            <Card sx={{ mb: 3 }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                        <Box
                                            sx={{
                                                width: 80, height: 80, borderRadius: '50%',
                                                background: `conic-gradient(#6C63FF ${results.skin_score * 3.6}deg, rgba(108,99,255,0.1) 0deg)`,
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 65, height: 65, borderRadius: '50%',
                                                    bgcolor: 'background.paper', display: 'flex',
                                                    alignItems: 'center', justifyContent: 'center',
                                                }}
                                            >
                                                <Typography variant="h5" fontWeight={700}>{results.skin_score}</Typography>
                                            </Box>
                                        </Box>
                                        <Box>
                                            <Typography variant="h6" fontWeight={600}>Skin Health Score</Typography>
                                            <Chip label={results.skin_type} color="primary" variant="outlined" size="small" sx={{ mt: 0.5 }} />
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>

                            {/* Conditions */}
                            <Card sx={{ mb: 3 }}>
                                <CardContent sx={{ p: 3 }}>
                                    <Typography variant="h6" fontWeight={600} gutterBottom>Detected Conditions</Typography>
                                    {results.conditions?.length === 0 ? (
                                        <Typography color="text.secondary">No significant conditions detected.</Typography>
                                    ) : (
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                            {results.conditions?.map((c, i) => (
                                                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                                    {c.severity === 'none' ? (
                                                        <CheckCircle color="success" />
                                                    ) : (
                                                        <Warning color={c.severity === 'moderate' ? 'error' : 'warning'} />
                                                    )}
                                                    <Box>
                                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                            <Typography fontWeight={500}>{c.name}</Typography>
                                                            <Chip label={c.severity} size="small" color={severityColors[c.severity]} variant="outlined" />
                                                        </Box>
                                                        <Typography variant="caption" color="text.secondary">{c.description}</Typography>
                                                    </Box>
                                                </Box>
                                            ))}
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Recommendations */}
                            <Card>
                                <CardContent sx={{ p: 3 }}>
                                    <Typography variant="h6" fontWeight={600} gutterBottom>Recommended Treatments</Typography>
                                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                        {results.recommendations?.map((r, i) => (
                                            <Chip key={i} label={r} color="primary" variant="outlined" />
                                        ))}
                                    </Box>
                                </CardContent>
                            </Card>
                        </Box>
                    )}

                    {!results && !loading && (
                        <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
                            <CardContent sx={{ textAlign: 'center' }}>
                                <FaceRetouchingNatural sx={{ fontSize: 64, color: 'text.secondary', opacity: 0.3, mb: 2 }} />
                                <Typography variant="h6" color="text.secondary">Upload a photo to see results</Typography>
                            </CardContent>
                        </Card>
                    )}
                </Grid>
            </Grid>
        </Box>
    );
}
