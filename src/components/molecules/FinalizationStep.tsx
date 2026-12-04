import React from "react";
import { Grid, TextField } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";

const FinalizationStep: React.FC = () => {
  const { control } = useFormContext<IHero>();
  const { t } = useTranslation();

  return (
    <Grid container rowSpacing={2.5} columnSpacing={1.5}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="alias"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              label={t.finalization.aliasLabel}
              fullWidth
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              label={t.finalization.nameLabel}
              fullWidth
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="team"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              label={t.finalization.teamLabel}
              fullWidth
            />
          )}
        />
      </Grid>

      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="quote"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              label={t.finalization.quoteLabel}
              fullWidth
            />
          )}
        />
      </Grid>

      <Grid size={12}>
        <Controller
          name="origin"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              label={t.finalization.originLabel}
              multiline
              minRows={2}
              fullWidth
            />
          )}
        />
      </Grid>

      <Grid size={12}>
        <Controller
          name="description"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              label={t.finalization.descriptionLabel}
              multiline
              minRows={2}
              fullWidth
            />
          )}
        />
      </Grid>

      <Grid size={12}>
        <Controller
          name="connections"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              value={field.value ?? ""}
              label={t.finalization.connectionsLabel}
              multiline
              minRows={2}
              fullWidth
            />
          )}
        />
      </Grid>
    </Grid>
  );
};

export default FinalizationStep;
