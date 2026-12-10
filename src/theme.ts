import { createTheme } from "@mui/material/styles";

export const STITCH_TOKENS = {
  surface: "#141218",
  surfaceLowest: "#0F0D13",
  surfaceLow: "#1D1B21",
  surfaceContainer: "#211F25",
  surfaceHigh: "#2B292F",
  surfaceHighest: "#36343A",
  onSurface: "#E7E0E9",
  onSurfaceVariant: "#E1BFB8",
  outline: "#A88A83",
  outlineVariant: "#59413C",
  primary: "#FFB4A3",
  primaryContainer: "#FF6B4A",
  onPrimaryContainer: "#661000",
  secondary: "#45DFA4",
  onSecondary: "#003825",
  tertiary: "#56D9D8",
  error: "#FFB4AB",
  errorContainer: "#93000A",
} as const;

export const DISPLAY_FONT = '"Alatsi", sans-serif';
export const BODY_FONT =
  '"Instrument Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
export const MONO_FONT = '"Red Hat Mono", monospace';

const darkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: STITCH_TOKENS.primaryContainer,
      light: STITCH_TOKENS.primary,
      dark: "#E05536",
      contrastText: STITCH_TOKENS.onPrimaryContainer,
    },
    secondary: {
      main: STITCH_TOKENS.secondary,
      dark: "#00BD85",
      contrastText: STITCH_TOKENS.onSecondary,
    },
    info: {
      main: STITCH_TOKENS.tertiary,
      contrastText: "#003736",
    },
    success: {
      main: STITCH_TOKENS.secondary,
      contrastText: STITCH_TOKENS.onSecondary,
    },
    warning: {
      main: "#FFB74D",
    },
    error: {
      main: STITCH_TOKENS.error,
      dark: STITCH_TOKENS.errorContainer,
      contrastText: "#690005",
    },
    background: {
      default: STITCH_TOKENS.surface,
      paper: STITCH_TOKENS.surfaceLow,
    },
    text: {
      primary: STITCH_TOKENS.onSurface,
      secondary: STITCH_TOKENS.onSurfaceVariant,
    },
    divider: STITCH_TOKENS.outlineVariant,
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: BODY_FONT,
    fontSize: 13.5,
    h4: {
      fontFamily: DISPLAY_FONT,
      fontWeight: 400,
      letterSpacing: "-0.25px",
    },
    h5: {
      fontFamily: DISPLAY_FONT,
      fontSize: "1.5rem",
      lineHeight: 1.25,
      fontWeight: 400,
      letterSpacing: "-0.25px",
    },
    h6: {
      fontFamily: DISPLAY_FONT,
      fontSize: "1.25rem",
      lineHeight: 1.3,
      fontWeight: 400,
    },
    subtitle1: {
      fontWeight: 600,
      fontSize: "1rem",
    },
    subtitle2: {
      fontWeight: 600,
      fontSize: "0.875rem",
    },
    body2: {
      fontSize: "0.8125rem",
    },
    caption: {
      fontSize: "0.75rem",
    },
    button: {
      fontWeight: 600,
      textTransform: "none",
      letterSpacing: "0.2px",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: STITCH_TOKENS.surface,
          color: STITCH_TOKENS.onSurface,
          selection: {
            backgroundColor: STITCH_TOKENS.primaryContainer,
            color: STITCH_TOKENS.onPrimaryContainer,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        outlined: {
          borderColor: STITCH_TOKENS.outlineVariant,
          backgroundImage: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: STITCH_TOKENS.surfaceContainer,
          borderColor: STITCH_TOKENS.outlineVariant,
          borderRadius: 12,
          backgroundImage: "none",
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: 14,
          "&:last-child": {
            paddingBottom: 14,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: STITCH_TOKENS.surfaceLowest,
          borderRadius: 8,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: STITCH_TOKENS.outlineVariant,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: STITCH_TOKENS.outline,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: STITCH_TOKENS.primaryContainer,
            borderWidth: 1,
          },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: STITCH_TOKENS.onSurfaceVariant,
          "&.Mui-focused": {
            color: STITCH_TOKENS.primary,
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "small",
      },
    },
    MuiFormControl: {
      defaultProps: {
        size: "small",
      },
    },
    MuiButton: {
      defaultProps: {
        size: "small",
      },
      styleOverrides: {
        root: {
          borderRadius: 8,
          transition: "background-color 100ms ease-out, border-color 100ms ease-out, opacity 100ms ease-out",
        },
        containedPrimary: {
          backgroundColor: STITCH_TOKENS.primaryContainer,
          color: STITCH_TOKENS.onPrimaryContainer,
          "&:hover": {
            backgroundColor: STITCH_TOKENS.primaryContainer,
            opacity: 0.9,
          },
        },
        containedSecondary: {
          backgroundColor: STITCH_TOKENS.secondary,
          color: STITCH_TOKENS.onSecondary,
          "&:hover": {
            backgroundColor: STITCH_TOKENS.secondary,
            opacity: 0.9,
          },
        },
        outlined: {
          borderColor: STITCH_TOKENS.outlineVariant,
          backgroundColor: STITCH_TOKENS.surfaceHigh,
          color: STITCH_TOKENS.onSurface,
          "&:hover": {
            borderColor: STITCH_TOKENS.primaryContainer,
            backgroundColor: STITCH_TOKENS.surfaceHighest,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          fontFamily: BODY_FONT,
        },
        sizeSmall: {
          height: 24,
          fontSize: "0.75rem",
        },
        outlined: {
          borderColor: STITCH_TOKENS.outlineVariant,
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: STITCH_TOKENS.outlineVariant,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: STITCH_TOKENS.surfaceContainer,
          border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
          backgroundImage: "none",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
        },
      },
    },
  },
});

export default darkTheme;
