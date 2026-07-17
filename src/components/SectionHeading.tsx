import { Box, Typography } from '@mui/material';

interface Props {
  eyebrow: string;
  title: string;
  summary?: string;
}

/** Reusable centered section heading with an accent eyebrow. */
export default function SectionHeading({ eyebrow, title, summary }: Props) {
  return (
    <Box sx={{ textAlign: 'center', mb: 6 }}>
      <Typography
        component="p"
        sx={{
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          fontSize: '0.75rem',
          fontWeight: 700,
          color: 'primary.main',
          mb: 1,
        }}
      >
        {eyebrow}
      </Typography>
      <Typography variant="h2" sx={{ fontSize: { xs: '1.875rem', md: '2.5rem' } }}>
        {title}
      </Typography>
      {summary && (
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ maxWidth: 640, mx: 'auto', mt: 2 }}
        >
          {summary}
        </Typography>
      )}
    </Box>
  );
}
