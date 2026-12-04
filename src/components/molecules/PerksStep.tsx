import React, { useState } from "react";
import {
  Autocomplete,
  Button,
  Card,
  CardContent,
  Chip,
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
    <Stack spacing={2.5}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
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
          variant="contained"
          onClick={handleAddPerk}
          disabled={!selectedPerk}
        >
          {t.perks.addButton}
        </Button>
      </Stack>

      {fields.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          {t.perks.empty}
        </Typography>
      ) : (
        <Stack spacing={2.25}>
          {fields.map((field, index) => {
            const current = perksValues?.[index] ?? field;
            const loc = getLocalizedEntry(
              "perks",
              current.name ?? "",
              current.description ?? "",
              locale,
            );
            return (
              <Card key={field.id} variant="outlined">
                <CardContent>
                  <Stack
                    direction="row"
                    sx={{ justifyContent: "space-between", alignItems: "center", mb: 1 }}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <Typography variant="subtitle1" fontWeight={600}>
                        {loc.name}
                      </Typography>
                      <Chip
                        size="small"
                        label={`${current.cost} ${t.hpShort}`}
                        color="primary"
                        variant="outlined"
                      />
                    </Stack>
                    <Button
                      size="small"
                      color="error"
                      onClick={() => remove(index)}
                    >
                      {t.remove}
                    </Button>
                  </Stack>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 2 }}
                  >
                    {loc.description}
                  </Typography>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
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
                            sx={{ width: 170 }}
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
            );
          })}
        </Stack>
      )}
    </Stack>
  );
};

export default PerksStep;
