export const COLORS = {
  // Instagram Brand Colors & Gradients
  primaryGradient: ['#833AB4', '#FD1D1D', '#FCB045'] as const,
  instagramButtonGradient: ['#405DE6', '#5851DB', '#833AB4', '#C13584', '#E1306C', '#FD1D1D'] as const,
  igOrange: '#FF8533',
  igPink: '#DD2A7B',
  igPurple: '#833AB4',
  igBlue: '#0095F6',
  igBluePressed: '#0077CC',
  
  // Backgrounds & Surface
  background: '#FFFFFF',
  surface: '#FAFAFA',
  card: '#FFFFFF',
  modalOverlay: 'rgba(0, 0, 0, 0.5)',
  
  // Text Colors
  textPrimary: '#262626',
  textSecondary: '#737373',
  textMuted: '#A8A8A8',
  textWhite: '#FFFFFF',
  textLink: '#0095F6',
  textDanger: '#ED4956',
  
  // Status & Accents
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#ED4956',
  info: '#3B82F6',
  
  // Borders & Dividers
  border: '#DBDBDB',
  borderLight: '#EFEFEF',
  borderDark: '#262626',
  
  // Todo List Pre-set Color Palette
  presetColors: [
    '#ED4956', // IG Red
    '#DD2A7B', // IG Pink
    '#833AB4', // IG Purple
    '#0095F6', // IG Blue
    '#10B981', // Emerald
    '#F59E0B', // Amber
    '#6366F1', // Indigo
    '#EC4899', // Hot Pink
  ],
};

export const FONTS = {
  regular: {
    fontFamily: 'System',
    fontWeight: '400' as const,
  },
  medium: {
    fontFamily: 'System',
    fontWeight: '500' as const,
  },
  semiBold: {
    fontFamily: 'System',
    fontWeight: '600' as const,
  },
  bold: {
    fontFamily: 'System',
    fontWeight: '700' as const,
  },
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
};

export const RADIUS = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const SHADOWS = {
  subtle: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  medium: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  gradientGlow: {
    shadowColor: '#DD2A7B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
};
