import { Button } from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';
import { useLanguage } from '../i18n/LanguageContext';

/** Compact EN/ES toggle. Shows the language you will switch TO. */
export default function LanguageToggle() {
  const { lang, toggleLang } = useLanguage();
  const nextLang = lang === 'en' ? 'ES' : 'EN';

  return (
    <Button
      onClick={toggleLang}
      startIcon={<TranslateIcon />}
      variant="outlined"
      size="small"
      aria-label={lang === 'en' ? 'Cambiar a español' : 'Switch to English'}
      sx={{
        borderColor: (theme) => theme.palette.divider,
        color: 'text.primary',
        minWidth: 0,
        fontWeight: 700,
        px: 1.5,
        '&:hover': {
          borderColor: 'primary.main',
          bgcolor: 'primary.main',
          color: '#fff',
        },
      }}
    >
      {nextLang}
    </Button>
  );
}
