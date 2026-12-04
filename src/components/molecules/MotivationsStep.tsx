import React from "react";
import {
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import motivationsData from "../../data/motivations.json";
import { getLocalizedEntry, getLocalizedName } from "../../i18n/localizeData";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import IMotivation from "../../models/motivation";

const ALL_MOTIVATIONS = motivationsData as IMotivation[];

const MotivationsStep: React.FC = () => {
  const { t, locale } = useTranslation();
  const { control } = useFormContext<IHero>();
  const currentMotivationName = useWatch<IHero, "motivation">({
    name: "motivation",
  });

  const selected = ALL_MOTIVATIONS.find(
    (m) => m.name === currentMotivationName,
  );

  return (
    <Stack spacing={2.5}>
      <Controller
        name="motivation"
        control={control}
        render={({ field }) => (
          <FormControl fullWidth>
            <InputLabel id="motivation-select-label">
              {t.motivations.selectLabel}
            </InputLabel>
            <Select
              {...field}
              value={field.value ?? ""}
              labelId="motivation-select-label"
              label={t.motivations.selectLabel}
            >
              <MenuItem value="">
                <em>{t.motivations.placeholder}</em>
              </MenuItem>
              {ALL_MOTIVATIONS.map((motivation) => (
                <MenuItem key={motivation.name} value={motivation.name}>
                  {getLocalizedName("motivations", motivation.name, locale)}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}
      />

      {selected ? (() => {
        const loc = getLocalizedEntry(
          "motivations",
          selected.name,
          selected.description,
          locale,
        );
        return (
          <Card variant="outlined">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {loc.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {loc.description}
              </Typography>
            </CardContent>
          </Card>
        );
      })() : (
        <Typography variant="body2" color="text.secondary">
          {t.motivations.empty}
        </Typography>
      )}
    </Stack>
  );
};

export default MotivationsStep;
