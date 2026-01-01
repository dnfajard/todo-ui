import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#4299e1',
    },
    secondary: {
      main: '#48bb78',
    },
    error: {
      main: '#fc8181',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
    text: {
      primary: '#2d3748',
      secondary: '#a0aec0',
    },
  },
  shape: {
    borderRadius: 12,
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          fontWeight: 600,
          textTransform: 'none',
          fontSize: '1rem',
        },
        contained: {
          paddingLeft: 32,
          paddingRight: 32,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
          },
        },
      },
    },
  },
});

// Custom color constants for todo items
export const TODO_COLORS = {
  border: ['#4299e1', '#48bb78', '#ed8936'],
  background: {
    normal: '#f7fafc',
    editing: '#fff5f5',
    hover: '#edf2f7',
  },
  icon: {
    default: '#cbd5e0',
    cancel: '#e2e8f0',
    cancelHover: '#cbd5e0',
  },
};