import { Box, Container, Typography, Button, Stack, Avatar, Chip } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE } from '../data/profile';

export default function Hero() {
  const { lang, t } = useLanguage();

  const stats = [
    { value: t.hero.yearsExp, label: t.hero.yearsExpLabel },
    { value: t.hero.companies, label: t.hero.companiesLabel },
    { value: t.hero.specialty, label: t.hero.specialtyLabel },
  ];

  return (
    <Box
      id="top"
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        pt: { xs: 8, md: 14 },
        pb: { xs: 10, md: 16 },
      }}
    >
      {/* Decorative background */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          background: (theme) =>
            theme.palette.mode === 'dark'
              ? 'radial-gradient(circle at 30% 20%, rgba(25,118,210,0.18), transparent 55%)'
              : 'radial-gradient(circle at 30% 20%, rgba(25,118,210,0.12), transparent 55%)',
        }}
      />

      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' },
            gap: 6,
            alignItems: 'center',
          }}
        >
          {/* Text */}
          <Box>
            <Chip
              icon={
                <Box
                  component="span"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    bgcolor: 'success.main',
                    ml: 1,
                    animation: 'pulse 1.6s infinite',
                    '@keyframes pulse': {
                      '0%': { boxShadow: '0 0 0 0 rgba(34,197,94,0.6)' },
                      '70%': { boxShadow: '0 0 0 8px rgba(34,197,94,0)' },
                      '100%': { boxShadow: '0 0 0 0 rgba(34,197,94,0)' },
                    },
                  }}
                />
              }
              label={t.hero.available}
              variant="outlined"
              sx={{
                mb: 3,
                color: 'success.main',
                borderColor: 'success.main',
                fontWeight: 600,
                pl: 1,
              }}
            />

            <Typography
              variant="h1"
              sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, lineHeight: 1.1, mb: 1 }}
            >
              {PROFILE.name}
            </Typography>
            <Typography
              variant="h4"
              sx={{ color: 'primary.main', fontWeight: 700, mb: 3 }}
            >
              {PROFILE.title[lang]}
            </Typography>

            <Typography variant="h6" sx={{ color: 'text.secondary', maxWidth: 540, mb: 4 }}>
              {t.hero.tagline}
            </Typography>

            {/* Stats */}
            <Stack direction="row" spacing={4} sx={{ mb: 4, flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
              {stats.map((stat) => (
                <Box key={stat.label}>
                  <Typography variant="h4" sx={{ fontWeight: 800 }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Stack>

            {/* CTAs */}
            <Stack direction="row" spacing={2} sx={{ flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Button
                variant="contained"
                size="large"
                href="#experience"
                endIcon={<ArrowForwardIcon />}
              >
                {t.hero.viewExperience}
              </Button>
              <Button variant="outlined" size="large" href="#contact">
                {t.hero.contactMe}
              </Button>
            </Stack>
          </Box>

          {/* Avatar */}
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ position: 'relative' }}>
              <Box
                aria-hidden
                sx={{
                  position: 'absolute',
                  inset: -16,
                  borderRadius: '50%',
                  filter: 'blur(40px)',
                  background: 'linear-gradient(135deg, rgba(25,118,210,0.4), rgba(6,182,212,0.3))',
                  zIndex: -1,
                }}
              />
              {/* <Avatar
                sx={{
                  width: { xs: 160, md: 220 },
                  height: { xs: 160, md: 220 },
                  fontSize: { xs: '3rem', md: '4.5rem' },
                  fontWeight: 800,
                  background: 'linear-gradient(135deg,#1976d2,#06b6d4)',
                  boxShadow: '0 20px 60px rgba(25,118,210,0.35)',
                }}
              >
                {PROFILE.initials}
              </Avatar> */}

              <Avatar 
              
              alt={PROFILE.name} src={PROFILE.pictureprofile} 

              
              sx={{
                  width: { xs: 160, md: 220 },
                  height: { xs: 160, md: 220 },
                  fontSize: { xs: '3rem', md: '4.5rem' },
                  fontWeight: 800,
                  background: 'linear-gradient(135deg,#1976d2,#06b6d4)',
                  boxShadow: '0 20px 60px rgba(25,118,210,0.35)',
                }}
              />

            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
