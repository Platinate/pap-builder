import React, { useContext, useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Controller, useFieldArray, useFormContext, useWatch } from "react-hook-form";
import { POWER_SOURCES } from "../../constants";
import AppContext from "../../contexts/AppContext";
import powersData from "../../data/powers.json";
import { getLocalizedEntry } from "../../i18n/localizeData";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { IPowerDefinition, PowerSource } from "../../models/power";
import { MONO_FONT, STITCH_TOKENS } from "../../theme";
import {
  calculatePowerCost,
  clampRank,
  getEffectivePowerRank,
  getMaxPurchasedPowerRank,
} from "../../utils/heroCalculations";
import PowerModifiersEditor from "./PowerModifiersEditor";

const ALL_POWERS = powersData as IPowerDefinition[];

const PowersStep: React.FC = () => {
  const { state } = useContext(AppContext);
  const { t, locale } = useTranslation();
  const { control } = useFormContext<IHero>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "powers",
  });
  const heroValues = useWatch<IHero>();
  const [selectedPower, setSelectedPower] = useState<IPowerDefinition | null>(
    null,
  );

  const limit = state.budget.limit;
  const existingNames = new Set((heroValues.powers ?? []).map((p) => p?.name));

  const handleAddPower = () => {
    if (!selectedPower) return;
    if (!selectedPower.multipleBuy && existingNames.has(selectedPower.name)) {
      return;
    }

    const maxRank = getMaxPurchasedPowerRank(selectedPower, heroValues, limit);
    const initialRank =
      selectedPower.costType === "flat" ? 0 : Math.min(1, maxRank);

    append({
      ...selectedPower,
      source: "super" as PowerSource,
      rank: initialRank,
      modifiers: [],
    });
    setSelectedPower(null);
  };

  return (
    <Stack spacing={2.5}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <Autocomplete
          sx={{ flex: 1 }}
          options={ALL_POWERS}
          value={selectedPower}
          onChange={(_, value) => setSelectedPower(value)}
          getOptionLabel={(option) => {
            const loc = getLocalizedEntry(
              "powers",
              option.name,
              option.description,
              locale,
            );
            return `${loc.name} (${
              option.costType === "flat"
                ? `${option.cost} ${t.powers.flatSuffix}`
                : `${option.cost} ${t.powers.perRankSuffix}`
            })`;
          }}
          getOptionDisabled={(option) =>
            !option.multipleBuy && existingNames.has(option.name)
          }
          renderInput={(params) => (
            <TextField {...params} label={t.powers.searchLabel} size="small" />
          )}
        />
        <Button
          variant="contained"
          color="secondary"
          onClick={handleAddPower}
          disabled={!selectedPower}
          sx={{ px: 2, flexShrink: 0 }}
        >
          + {t.powers.addButton}
        </Button>
      </Stack>

      {selectedPower && (() => {
        const loc = getLocalizedEntry(
          "powers",
          selectedPower.name,
          selectedPower.description,
          locale,
        );
        return (
          <Box
            sx={{
              p: 1.25,
              bgcolor: "action.hover",
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
            }}
          >
            <Typography variant="subtitle2">{loc.name}</Typography>
            <Typography variant="body2" color="text.secondary">
              {loc.description}
            </Typography>
          </Box>
        );
      })()}

      {fields.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          {t.powers.empty}
        </Typography>
      ) : (
        <Stack spacing={2.25}>
          {fields.map((field, index) => {
            const currentPower = heroValues.powers?.[index] ?? field;
            const maxPurchased = getMaxPurchasedPowerRank(
              currentPower,
              heroValues,
              limit,
            );
            const effectiveRank = getEffectivePowerRank(
              currentPower,
              heroValues,
            );
            const hpCost = calculatePowerCost(currentPower);
            const loc = getLocalizedEntry(
              "powers",
              currentPower.name ?? "",
              currentPower.description ?? "",
              locale,
            );

            return (
              <Card key={field.id} variant="outlined">
                <CardContent>
                  <Stack
                    direction="row"
                    sx={{ justifyContent: "space-between", alignItems: "center", mb: 1 }}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                      <Typography variant="subtitle1" fontWeight={600}>
                        {loc.name}
                      </Typography>
                      <Chip
                        size="small"
                        label={`${hpCost} ${t.hpShort}`}
                        sx={{
                          bgcolor: STITCH_TOKENS.surfaceHigh,
                          color: STITCH_TOKENS.primary,
                          fontFamily: MONO_FONT,
                          fontWeight: 600,
                          fontVariantNumeric: "tabular-nums",
                        }}
                      />
                      {currentPower.baseRank && (
                        <Chip
                          size="small"
                          label={`${t.powers.basePrefix}: ${t.abilities[currentPower.baseRank]}`}
                        />
                      )}
                      {currentPower.costType === "per_rank" &&
                        currentPower.baseRank && (
                          <Chip
                            size="small"
                            color="secondary"
                            variant="outlined"
                            label={`${t.powers.totalPrefix}: ${effectiveRank}d`}
                          />
                        )}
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
                    <Controller
                      name={`powers.${index}.source`}
                      control={control}
                      render={({ field: sourceField }) => (
                        <FormControl size="small" sx={{ minWidth: 150 }}>
                          <InputLabel>{t.powers.sourceLabel}</InputLabel>
                          <Select {...sourceField} label={t.powers.sourceLabel}>
                            {POWER_SOURCES.map((src) => (
                              <MenuItem key={src} value={src}>
                                {t.sources[src]}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      )}
                    />

                    {currentPower.costType === "per_rank" ? (
                      <Controller
                        name={`powers.${index}.rank`}
                        control={control}
                        render={({ field: rankField }) => (
                          <TextField
                            {...rankField}
                            value={rankField.value ?? 0}
                            type="number"
                            size="small"
                            label={t.powers.purchasedRankLabel}
                            helperText={t.powers.rankHelper(maxPurchased, limit)}
                            slotProps={{
                              htmlInput: { min: 0, max: maxPurchased },
                            }}
                            onChange={(e) => {
                              const raw = e.target.value;
                              const parsed = raw === "" ? 0 : parseInt(raw, 10);
                              rankField.onChange(
                                clampRank(parsed, maxPurchased, 0),
                              );
                            }}
                          />
                        )}
                      />
                    ) : (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ alignSelf: "center" }}
                      >
                        {t.powers.flatCostText(currentPower.cost)}
                      </Typography>
                    )}
                  </Stack>

                  <PowerModifiersEditor
                    powerIndex={index}
                    powerName={currentPower.name ?? ""}
                    powerCostType={currentPower.costType}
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

export default PowersStep;
