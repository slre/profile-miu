import { Box, Container, Card, CardContent, Typography, Stack, Chip } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE } from '../data/profile';
import SectionHeading from './SectionHeading';

export default function Education() {
  const { lang, t } = useLanguage();

  return (
    <Box id="education" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <SectionHeading eyebrow={t.education.eyebrow} title={t.education.title} />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 3,
            mb: 3,
          }}
        >
          {/* Education */}
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                {t.education.education}
              </Typography>
              {PROFILE.education.map((edu) => (
                <Box key={edu.degree.en}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                    {edu.degree[lang]}
                  </Typography>
                  <Typography variant="body2" color="primary.main" sx={{ fontWeight: 600 }}>
                    {edu.institution}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {edu.period}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>

          {/* Certifications */}
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 3 }}>
                {t.education.certifications}
              </Typography>
              <Stack spacing={1.5}>
                {PROFILE.certifications.map((cert) => (
                  <Box
                    key={cert}
                    sx={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 1.5,
                      p: 1.5,
                      borderRadius: 2,
                      bgcolor: (theme) =>
                        theme.palette.mode === 'dark' ? 'rgba(15,23,42,0.5)' : 'rgba(241,245,249,0.7)',
                    }}
                  >
                    <CheckCircleIcon color="success" fontSize="small" sx={{ mt: 0.25 }} />
                    <Typography variant="body2">{cert}</Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Box>

        {/* Languages */}
        <Card variant="outlined">
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
              {t.education.languages}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              {PROFILE.languages.map((language) => (
                <Chip
                  key={language.name}
                  label={`${language.name} — ${language.level[lang]}`}
                  variant="outlined"
                  sx={{ fontWeight: 600, fontSize: '0.9rem', py: 0.5 }}
                />
              ))}
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
