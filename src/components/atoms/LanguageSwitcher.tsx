import React from "react";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { Locale } from "../../i18n/translations";
import { useTranslation } from "../../i18n/useTranslation";
import { STITCH_TOKENS } from "../../theme";

const LanguageSwitcher: React.FC = () => {
  const { locale, setLocale } = useTranslation();

  const handleChange = (
    _: React.MouseEvent<HTMLElement>,
    nextLocale: Locale | null,
  ) => {
    if (nextLocale) {
      setLocale(nextLocale);
    }
  };

  return (
    <ToggleButtonGroup
      value={locale}
      exclusive
      size="small"
      onChange={handleChange}
      aria-label="Language"
      sx={{
        p: "4px",
        gap: "4px",
        borderRadius: "8px",
        bgcolor: STITCH_TOKENS.surfaceContainer,
        border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
        "& .MuiToggleButton-root": {
          border: "none",
          borderRadius: "6px !important",
          px: 1.5,
          py: 0.5,
          minWidth: 36,
          fontSize: "0.7rem",
          fontWeight: 600,
          letterSpacing: "0.3px",
          color: STITCH_TOKENS.onSurfaceVariant,
          transition: "background-color 100ms ease-out, color 100ms ease-out",
          "&:hover": {
            bgcolor: "transparent",
            color: STITCH_TOKENS.onSurface,
          },
          "&.Mui-selected": {
            bgcolor: STITCH_TOKENS.primaryContainer,
            color: STITCH_TOKENS.onPrimaryContainer,
            "&:hover": {
              bgcolor: STITCH_TOKENS.primaryContainer,
              opacity: 0.92,
            },
          },
        },
      }}
    >
      <ToggleButton value="en" aria-label="English">
        EN
      </ToggleButton>
      <ToggleButton value="fr" aria-label="Français">
        FR
      </ToggleButton>
    </ToggleButtonGroup>
  );
};

export default LanguageSwitcher;
