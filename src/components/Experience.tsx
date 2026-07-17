import { useState } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE, type Job } from '../data/profile';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <Box
      id="experience"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: (theme) =>
          theme.palette.mode === 'dark' ? 'rgba(30,41,59,0.3)' : 'rgba(241,245,249,0.5)',
      }}
    >
      <Container maxWidth="md">
        <SectionHeading eyebrow={t.experience.eyebrow} title={t.experience.title} />

        {/* Custom timeline */}
        <Box sx={{ position: 'relative', pl: 3 }}>
          {/* vertical line */}
          <Box
            aria-hidden
            sx={{ position: 'absolute', left: 7, top: 8, bottom: 8, width: 2, bgcolor: 'divider' }}
          />
          <Stack spacing={4}>
            {PROFILE.experience.map((job) => (
              <JobEntry key={job.company} job={job} />
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

function JobEntry({ job }: { job: Job }) {
  const { lang, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  return (
    <Box sx={{ position: 'relative' }}>
      {/* dot */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          left: -22,
          top: 14,
          width: 16,
          height: 16,
          borderRadius: '50%',
          border: 3,
          borderColor: 'primary.main',
          bgcolor: 'background.paper',
          boxShadow: '0 0 0 4px rgba(25,118,210,0.1)',
        }}
      />

      <Card variant="outlined">
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5, flexWrap: 'wrap' }}>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'primary.main' }}>
              {job.period[lang]}
            </Typography>
            {job.current && <Chip label={t.experience.current} size="small" color="success" />}
          </Box>

          <Typography variant="h6" component="h3" sx={{ fontWeight: 700 }}>
            {job.role[lang]}
          </Typography>
          <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
            {job.company}
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {job.summary[lang]}
          </Typography>

          <Stack spacing={1} sx={{ mb: 2 }}>
            {job.highlights.map((highlight, idx) => (
              <Box key={idx} sx={{ display: 'flex', gap: 1 }}>
                <Box
                  component="span"
                  aria-hidden
                  sx={{
                    mt: '7px',
                    width: 6,
                    height: 6,
                    minWidth: 6,
                    borderRadius: '50%',
                    bgcolor: 'primary.main',
                  }}
                />
                <Typography variant="body2" color="text.secondary">
                  {highlight[lang]}
                </Typography>
              </Box>
            ))}
          </Stack>

          {/* Sub-projects (IBM) */}
          {job.projects && job.projects.length > 0 && (
            <Accordion
              variant="outlined"
              disableGutters
              expanded={expanded}
              onChange={(_, isExpanded) => setExpanded(isExpanded)}
              sx={{ bgcolor: 'transparent', boxShadow: 'none', mb: 2, '&:before': { display: 'none' } }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ px: 1, minHeight: 40 }}>
                <Typography
                  variant="caption"
                  sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}
                >
                  {t.experience.projectsLabel}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 1 }}>
                <Stack spacing={2}>
                  {job.projects.map((project) => (
                    <Box
                      key={project.name}
                      sx={{
                        p: 2,
                        borderRadius: 2,
                        bgcolor: (theme) =>
                          theme.palette.mode === 'dark' ? 'rgba(15,23,42,0.5)' : 'rgba(241,245,249,0.7)',
                      }}
                    >
                      <Box sx={{ display: 'flex', gap: 1, alignItems: 'baseline', flexWrap: 'wrap' }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {project.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {project.period[lang]}
                        </Typography>
                      </Box>
                      <Stack spacing={0.5} sx={{ mt: 1 }}>
                        {project.description.map((d, idx) => (
                          <Typography key={idx} variant="body2" color="text.secondary">
                            • {d[lang]}
                          </Typography>
                        ))}
                      </Stack>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mt: 1.5 }}>
                        {project.stack.map((s) => (
                          <Chip key={s} label={s} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                        ))}
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </AccordionDetails>
            </Accordion>
          )}

          {/* Tech stack */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {job.stack.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                color="primary"
                variant="outlined"
                sx={{ fontSize: '0.7rem' }}
              />
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
