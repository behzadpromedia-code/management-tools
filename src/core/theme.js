export const SUPPORTED_THEMES = ['visual', 'classic'];
export const SUPPORTED_SCHEMES = ['light', 'dark'];
export const THEME_KEY = 'management-theme';
export const COLOR_SCHEME_KEY = 'management-color-scheme';

export function resolveTheme(requested, stored) {
  if (SUPPORTED_THEMES.includes(requested)) return requested;
  if (SUPPORTED_THEMES.includes(stored)) return stored;
  return 'visual';
}

export function resolveColorScheme(stored, prefersDark = false) {
  if (SUPPORTED_SCHEMES.includes(stored)) return stored;
  return prefersDark ? 'dark' : 'light';
}

export function getChartPalette(theme = 'visual', scheme = 'light') {
  const classic = theme === 'classic';
  if (scheme === 'dark') {
    return {
      gold: classic ? '#E2B340' : '#34D399',
      goldSoft: classic ? 'rgba(226,179,64,.16)' : 'rgba(52,211,153,.16)',
      ink: '#EDF2F7',
      teal: classic ? '#34D399' : '#38BDF8',
      rust: '#F87171',
      border: 'rgba(148,163,184,.2)',
      paper: '#090E15',
      panel: '#101722',
      muted: '#8B9AB0',
      ok: '#34D399',
      warn: '#FBBF24',
      danger: '#F87171'
    };
  }
  return {
    gold: classic ? '#AD8324' : '#10B981',
    goldSoft: classic ? '#EFE3C3' : '#ECFDF5',
    ink: classic ? '#14181F' : '#0F172A',
    teal: classic ? '#1F6F5C' : '#0284C7',
    rust: classic ? '#A6432F' : '#DC2626',
    border: classic ? '#DEDCD2' : '#DCE5EC',
    paper: classic ? '#F1F3EF' : '#EDF2F6',
    panel: '#FFFFFF',
    muted: classic ? '#6B7178' : '#64748B',
    ok: '#059669',
    warn: '#D97706',
    danger: '#DC2626'
  };
}
