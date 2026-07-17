import { Box, Container, Card, CardContent, Typography, Chip } from '@mui/material';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE } from '../data/profile';
import SectionHeading from './SectionHeading';

export default function Skills() {
  const { lang, t } = useLanguage();

  return (
    <Box id="skills" component="section" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          summary={t.skills.summary}
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' },
            gap: 3,
          }}
        >
          {PROFILE.skills.map((category) => (
            <Card
              key={category.title.en}
              variant="outlined"
              sx={{
                height: '100%',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  boxShadow: (theme) => (theme.palette.mode === 'dark' ? 8 : 6),
                  borderColor: 'primary.main',
                },
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                  <Typography sx={{ fontSize: '1.5rem' }} component="span" aria-hidden>
                    {category.icon}
                  </Typography>
                  <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
                    {category.title[lang]}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {category.skills.map((skill) => (
                    <Chip
                      key={skill}
                      label={skill}
                      size="small"
                      sx={{
                        fontWeight: 500,
                        '&:hover': { bgcolor: 'primary.main', color: '#fff' },
                      }}
                    />
                  ))}
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
