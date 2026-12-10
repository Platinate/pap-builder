import React, { useState } from "react";
import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Controller, useFieldArray, useFormContext, useWatch } from "react-hook-form";
import perksData from "../../data/perks.json";
import { getLocalizedEntry } from "../../i18n/localizeData";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { IPerkDefinition } from "../../models/perk";
import { MONO_FONT, STITCH_TOKENS } from "../../theme";

const ALL_PERKS = perksData as IPerkDefinition[];

const PerksStep: React.FC = () => {
  const { t, locale } = useTranslation();
  const { control } = useFormContext<IHero>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "perks",
  });
  const perksValues = useWatch<IHero, "perks">({ name: "perks" });
  const [selectedPerk, setSelectedPerk] = useState<IPerkDefinition | null>(null);

  const handleAddPerk = () => {
    if (!selectedPerk) return;
    append({
      ...selectedPerk,
      notes: "",
    });
    setSelectedPerk(null);
  };

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
        <Autocomplete
          sx={{ flex: 1 }}
          options={ALL_PERKS}
          value={selectedPerk}
          onChange={(_, value) => setSelectedPerk(value)}
          getOptionLabel={(option) => {
            const loc = getLocalizedEntry(
              "perks",
              option.name,
              option.description,
              locale,
            );
            return `${loc.name} (${option.cost} ${t.hpShort}${option.variableCost ? "+" : ""})`;
          }}
          renderInput={(params) => (
            <TextField {...params} label={t.perks.searchLabel} size="small" />
          )}
        />
        <Button
          variant="outlined"
          onClick={handleAddPerk}
          disabled={!selectedPerk}
          sx={{ px: 2, flexShrink: 0 }}
        >
          + {t.perks.addButton}
        </Button>
      </Stack>

      {fields.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          {t.perks.empty}
        </Typography>
      ) : (
        <Grid container spacing={1.25}>
          {fields.map((field, index) => {
            const current = perksValues?.[index] ?? field;
            const loc = getLocalizedEntry(
              "perks",
              current.name ?? "",
              current.description ?? "",
              locale,
            );
            return (
              <Grid size={{ xs: 12, sm: 6 }} key={field.id}>
                <Card variant="outlined" sx={{ height: "100%" }}>
                  <CardContent
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                      height: "100%",
                    }}
                  >
                    <Stack
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 1,
                      }}
                    >
                      <Typography variant="subtitle2" fontWeight={600}>
                        {loc.name}
                      </Typography>
                      <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexShrink: 0 }}>
                        <Typography
                          component="span"
                          sx={{
                            fontFamily: MONO_FONT,
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            fontVariantNumeric: "tabular-nums",
                            color: STITCH_TOKENS.secondary,
                          }}
                        >
                          {current.cost} {t.hpShort}
                        </Typography>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => remove(index)}
                          sx={{ minWidth: "auto", px: 0.5, py: 0 }}
                        >
                          {t.remove}
                        </Button>
                      </Stack>
                    </Stack>

                    <Typography variant="caption" color="text.secondary">
                      {loc.description}
                    </Typography>

                    <Stack direction="row" spacing={1} sx={{ mt: "auto", pt: 0.5 }}>
                      {current.variableCost && (
                        <Controller
                          name={`perks.${index}.cost`}
                          control={control}
                          render={({ field: costField }) => (
                            <TextField
                              {...costField}
                              value={costField.value ?? 1}
                              type="number"
                              size="small"
                              label={t.perks.hpSpentLabel}
                              sx={{ width: 110 }}
                              slotProps={{ htmlInput: { min: 1 } }}
                              onChange={(e) => {
                                const parsed = parseInt(e.target.value, 10);
                                costField.onChange(
                                  Number.isNaN(parsed) ? 1 : Math.max(1, parsed),
                                );
                              }}
                            />
                          )}
                        />
                      )}

                      <Controller
                        name={`perks.${index}.notes`}
                        control={control}
                        render={({ field: notesField }) => (
                          <TextField
                            {...notesField}
                            value={notesField.value ?? ""}
                            size="small"
                            label={t.perks.notesLabel}
                            fullWidth
                          />
                        )}
                      />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Stack>
  );
};

export default PerksStep;
