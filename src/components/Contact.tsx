import { useEffect, useRef } from 'react';
import {
  Box,
  Container,
  Card,
  CardContent,
  Typography,
} from '@mui/material';
import QRCode from 'qrcode';
import EmailIcon from '@mui/icons-material/Email';
//import PhoneIcon from '@mui/icons-material/Phone';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE } from '../data/profile';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const { t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    QRCode.toCanvas(
      canvasRef.current,
      PROFILE.linkedin,
      {
        width: 200,
        margin: 2,
        color: { dark: '#1e293b', light: '#ffffff' },
      },
      (error) => {
        if (error) console.error('QR generation failed', error);
      },
    );
  }, []);

  const channels = [
    {
      icon: <EmailIcon />,
      label: t.contact.email,
      value: PROFILE.email,
      href: `mailto:${PROFILE.email}`,
    },
    // {
    //   icon: <PhoneIcon />,
    //   label: t.contact.phone,
    //   value: PROFILE.phoneDisplay,
    //   href: `tel:${PROFILE.phone}`,
    // },
    {
      icon: <LinkedInIcon />,
      label: t.contact.linkedin,
      value: `/${PROFILE.linkedinUser}`,
      href: PROFILE.linkedin,
    },
  ];

  return (
    <Box
      id="contact"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        bgcolor: (theme) => (theme.palette.mode === 'dark' ? 'rgba(30,41,59,0.3)' : 'rgba(241,245,249,0.5)'),
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} summary={t.contact.subtitle} />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: 3,
            mb: 4,
          }}
        >
          {channels.map((channel) => (
            <Card
              key={channel.label}
              variant="outlined"
              component="a"
              href={channel.href}
              target={channel.href.startsWith('http') ? '_blank' : undefined}
              rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              sx={{
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-6px)',
                  borderColor: 'primary.main',
                  boxShadow: 4,
                },
              }}
            >
              <CardContent sx={{ textAlign: 'center' }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    p: 1.5,
                    mb: 2,
                    borderRadius: 2,
                    bgcolor: 'primary.main',
                    color: '#fff',
                  }}
                >
                  {channel.icon}
                </Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                  {channel.label}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {channel.value}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        {/* QR */}
        <Card variant="outlined" sx={{ maxWidth: 360, mx: 'auto' }}>
          <CardContent sx={{ textAlign: 'center' }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
              {t.contact.qrHint}
            </Typography>
            <Box
              sx={{
                display: 'inline-block',
                p: 1.5,
                borderRadius: 2,
                bgcolor: '#ffffff',
              }}
            >
              <canvas ref={canvasRef} />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
              {t.contact.qrNote}
            </Typography>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
