import React from "react";
import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { Locale } from "../../i18n/translations";
import { useTranslation } from "../../i18n/useTranslation";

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
