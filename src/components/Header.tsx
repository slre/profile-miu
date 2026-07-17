import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Container,
  Stack,
  Avatar,
  Typography,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { useLanguage } from '../i18n/LanguageContext';
import { PROFILE } from '../data/profile';
import ThemeToggle from './ThemeToggle';
import LanguageToggle from './LanguageToggle';

export default function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const links = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.skills, href: '#skills' },
    { label: t.nav.experience, href: '#experience' },
    { label: t.nav.education, href: '#education' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backdropFilter: 'blur(8px)',
        bgcolor: (theme) =>
          theme.palette.mode === 'dark' ? 'rgba(15,23,42,0.8)' : 'rgba(248,250,252,0.8)',
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2, minHeight: { xs: 64, md: 72 } }}>
          {/* Brand */}
          <Box
            component="a"
            href="#top"
            sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none' }}
          >
            {/* <Avatar
              sx={{
                width: 36,
                height: 36,
                fontWeight: 800,
                fontSize: 14,
                background: 'linear-gradient(135deg,#1976d2,#06b6d4)',
              }}
            >
              {PROFILE.initials}
            </Avatar> */}

            <Avatar 
            sx={{
                width: 36,
                height: 36,
                fontWeight: 800,
                fontSize: 14,
                background: 'linear-gradient(135deg,#1976d2,#06b6d4)',
              }}
              alt={PROFILE.name} src="../pictures/profile.jpg" />

            <Typography
              variant="h6"
              sx={{ color: 'text.primary', fontWeight: 800, display: { xs: 'none', sm: 'block' } }}
            >
              {PROFILE.name}
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          {/* Desktop nav */}
          <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {links.map((link) => (
              <Button
                key={link.href}
                href={link.href}
                sx={{ color: 'text.primary', fontWeight: 600, textTransform: 'none' }}
              >
                {link.label}
              </Button>
            ))}
          </Stack>

          <Stack direction="row" spacing={1} sx={{ display: { xs: 'flex', md: 'flex' }, ml: 1 }}>
            <LanguageToggle />
            <ThemeToggle />
            {/* Mobile menu button */}
            <IconButton
              onClick={() => setOpen(true)}
              sx={{
                display: { xs: 'inline-flex', md: 'none' },
                border: (theme) => `1px solid ${theme.palette.divider}`,
              }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>

      {/* Mobile drawer */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250 }} role="presentation" onClick={() => setOpen(false)}>
          <List>
            {links.map((link) => (
              <ListItem key={link.href} disablePadding>
                <ListItemButton component="a" href={link.href}>
                  <ListItemText
                    primary={link.label}
                    slotProps={{ primary: { sx: { fontWeight: 600 } } }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
