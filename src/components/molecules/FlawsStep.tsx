import React, { useState } from "react";
import {
  Alert,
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
import { MAX_STARTING_FLAWS } from "../../constants";
import flawsData from "../../data/flaws.json";
import { getLocalizedEntry } from "../../i18n/localizeData";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { IFlawDefinition } from "../../models/flaw";

const ALL_FLAWS = flawsData as IFlawDefinition[];

const FlawsStep: React.FC = () => {
  const { t, locale } = useTranslation();
  const { control } = useFormContext<IHero>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "flaws",
  });
  const flawsValues = useWatch<IHero, "flaws">({ name: "flaws" });
  const [selectedFlaw, setSelectedFlaw] = useState<IFlawDefinition | null>(null);

  const atLimit = fields.length >= MAX_STARTING_FLAWS;

  const handleAddFlaw = () => {
    if (!selectedFlaw || atLimit) return;
    append({
      ...selectedFlaw,
      notes: "",
    });
    setSelectedFlaw(null);
  };

  return (
    <Stack spacing={2.5}>
      <Alert severity={atLimit ? "warning" : "info"} sx={{ py: 0.25 }}>
        {t.flaws.infoBanner(fields.length, MAX_STARTING_FLAWS)}
      </Alert>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <Autocomplete
          sx={{ flex: 1 }}
          options={ALL_FLAWS}
          value={selectedFlaw}
          disabled={atLimit}
          onChange={(_, value) => setSelectedFlaw(value)}
          getOptionLabel={(option) => {
            const loc = getLocalizedEntry(
              "flaws",
              option.name,
              option.description,
              locale,
            );
            return option.bonusResolve
              ? `${loc.name} (${t.flaws.startingResolveBonus(option.bonusResolve)})`
              : loc.name;
          }}
          renderInput={(params) => (
            <TextField {...params} label={t.flaws.searchLabel} size="small" />
          )}
        />
        <Button
          variant="contained"
          onClick={handleAddFlaw}
          disabled={!selectedFlaw || atLimit}
        >
          {t.flaws.addButton}
        </Button>
      </Stack>

      {fields.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          {t.flaws.empty}
        </Typography>
      ) : (
        <Stack spacing={2.25}>
          {fields.map((field, index) => {
            const current = flawsValues?.[index] ?? field;
            const loc = getLocalizedEntry(
              "flaws",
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
                      {current.bonusResolve ? (
                        <Chip
                          size="small"
                          color="success"
                          label={t.flaws.startingResolveBonus(
                            current.bonusResolve,
                          )}
                        />
                      ) : null}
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

                  <Controller
                    name={`flaws.${index}.notes`}
                    control={control}
                    render={({ field: notesField }) => (
                      <TextField
                        {...notesField}
                        value={notesField.value ?? ""}
                        size="small"
                        label={t.flaws.notesLabel}
                        fullWidth
                      />
                    )}
                  />
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}
    </Stack>
  );
};

export default FlawsStep;
