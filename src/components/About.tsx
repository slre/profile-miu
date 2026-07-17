import { Box, Container, Typography, Grid, Chip } from '@mui/material';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE } from '../data/profile';

export default function About() {
  const { lang } = useLanguage();

  return (
    <Box id="about" component="section" sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={6} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', letterSpacing: '0.15em', fontWeight: 700 }}
            >
              Salvador Lara
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
              {PROFILE.title[lang]}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, lineHeight: 1.8 }}>
              {lang === 'es'
                ? 'IT Engineer con más de 8 años de experiencia como Front-End Developer, especializado en Angular, JavaScript y desarrollo UI/UX. Sólida formación en metodologías Agile, pipelines CI/CD y gestión de bases de datos. Habilidado para mentoría, colaboración con equipos multifuncionales y automatización de tareas.'
                : 'IT Engineer with 8+ years of experience as a Front-End Developer, specializing in Angular, JavaScript and UI/UX development. Strong background in Agile methodologies, CI/CD pipelines and database management. Skilled in mentoring, collaborating with cross-functional teams and task automation.'}
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                p: 3,
                borderRadius: 3,
                border: (theme) => `1px solid ${theme.palette.divider}`,
                bgcolor: 'background.paper',
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                {lang === 'es' ? 'Idiomas' : 'Languages'}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                {PROFILE.languages.map((language) => (
                  <Chip
                    key={language.name}
                    label={`${language.name} — ${language.level[lang]}`}
                    sx={{ fontWeight: 600 }}
                  />
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
