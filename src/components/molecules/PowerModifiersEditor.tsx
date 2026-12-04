import React, { useState } from "react";
import {
  Autocomplete,
  Box,
  Button,
  Chip,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import prosConsData from "../../data/prosCons.json";
import { getLocalizedEntry } from "../../i18n/localizeData";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { IModifierDefinition } from "../../models/modifier";
import { PowerCostType } from "../../models/power";

const ALL_MODIFIERS = prosConsData as IModifierDefinition[];

type PowerModifiersEditorProps = {
  powerIndex: number;
  powerCostType?: PowerCostType;
};

const PowerModifiersEditor: React.FC<PowerModifiersEditorProps> = ({
  powerIndex,
  powerCostType,
}) => {
  const { t, locale } = useTranslation();
  const { control } = useFormContext<IHero>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: `powers.${powerIndex}.modifiers`,
  });
  const currentModifiers = useWatch({
    control,
    name: `powers.${powerIndex}.modifiers`,
  });

  const [selectedDef, setSelectedDef] = useState<IModifierDefinition | null>(
    null,
  );
  const [selectedCost, setSelectedCost] = useState<number>(0);

  const attachedNames = new Set((currentModifiers ?? []).map((m) => m?.name));

  const formatCostLabel = (def: IModifierDefinition, cost?: number): string => {
    if (def.costMode === "per_rank_reduction") {
      return t.powers.perRankReductionTag;
    }
    const formatNum = (n: number) => `${n > 0 ? "+" : ""}${n}`;
    if (cost !== undefined) {
      return `${formatNum(cost)} ${t.hpShort}`;
    }
    if (def.costOptions.length === 1) {
      return `${formatNum(def.costOptions[0])} ${t.hpShort}`;
    }
    const first = def.costOptions[0];
    const last = def.costOptions[def.costOptions.length - 1];
    return `${formatNum(first)}..${formatNum(last)} ${t.hpShort}`;
  };

  const isOptionDisabled = (option: IModifierDefinition): boolean => {
    if (attachedNames.has(option.name)) return true;
    if (
      option.costMode === "per_rank_reduction" &&
      powerCostType === "flat"
    ) {
      return true;
    }
    if (
      option.conflictsWith?.some((conflict) => attachedNames.has(conflict))
    ) {
      return true;
    }
    for (const attached of currentModifiers ?? []) {
      const def = ALL_MODIFIERS.find((d) => d.name === attached?.name);
      if (def?.conflictsWith?.includes(option.name)) {
        return true;
      }
    }
    return false;
  };

  const handleSelectModifier = (def: IModifierDefinition | null) => {
    setSelectedDef(def);
    setSelectedCost(def ? def.costOptions[0] : 0);
  };

  const handleAddModifier = () => {
    if (!selectedDef || isOptionDisabled(selectedDef)) return;
    append({
      name: selectedDef.name,
      kind: selectedDef.kind,
      cost: selectedCost,
      costMode: selectedDef.costMode,
    });
    setSelectedDef(null);
    setSelectedCost(0);
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Divider sx={{ mb: 1.5 }} />
      <Typography variant="caption" color="text.secondary" fontWeight={600}>
        {t.powers.prosAndConsLabel}
      </Typography>

      {fields.length > 0 && (
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ flexWrap: "wrap", mt: 1, mb: 1.5 }}
        >
          {fields.map((field, modIdx) => {
            const mod = currentModifiers?.[modIdx] ?? field;
            const def = ALL_MODIFIERS.find((d) => d.name === mod.name);
            const loc = getLocalizedEntry(
              "prosCons",
              mod.name,
              def?.description ?? "",
              locale,
            );
            const costText =
              mod.costMode === "per_rank_reduction"
                ? t.powers.perRankReductionTag
                : `${mod.cost > 0 ? "+" : ""}${mod.cost} ${t.hpShort}`;

            return (
              <Tooltip key={field.id} title={loc.description} arrow>
                <Chip
                  size="small"
                  color={mod.kind === "pro" ? "success" : "warning"}
                  variant="outlined"
                  label={`${loc.name} (${costText})`}
                  onDelete={() => remove(modIdx)}
                />
              </Tooltip>
            );
          })}
        </Stack>
      )}

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.5}
        sx={{ mt: 1, alignItems: { sm: "center" } }}
      >
        <Autocomplete
          sx={{ flex: 1 }}
          size="small"
          options={ALL_MODIFIERS}
          value={selectedDef}
          onChange={(_, value) => handleSelectModifier(value)}
          getOptionDisabled={isOptionDisabled}
          getOptionLabel={(option) => {
            const loc = getLocalizedEntry(
              "prosCons",
              option.name,
              option.description,
              locale,
            );
            const tag = option.kind === "pro" ? t.powers.proTag : t.powers.conTag;
            return `[${tag}] ${loc.name} (${formatCostLabel(option)})`;
          }}
          renderInput={(params) => (
            <TextField {...params} label={t.powers.addModifierLabel} />
          )}
        />

        {selectedDef && selectedDef.costOptions.length > 1 && (
          <FormControl size="small" sx={{ minWidth: 110 }}>
            <InputLabel>{t.powers.modifierCostLabel}</InputLabel>
            <Select
              value={selectedCost}
              label={t.powers.modifierCostLabel}
              onChange={(e) => setSelectedCost(Number(e.target.value))}
            >
              {selectedDef.costOptions.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  {`${opt > 0 ? "+" : ""}${opt} ${t.hpShort}`}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        <Button
          size="small"
          variant="outlined"
          onClick={handleAddModifier}
          disabled={!selectedDef}
        >
          {t.powers.addModifierButton}
        </Button>
      </Stack>

      {selectedDef && (
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 0.75 }}
        >
          {
            getLocalizedEntry(
              "prosCons",
              selectedDef.name,
              selectedDef.description,
              locale,
            ).description
          }
        </Typography>
      )}
    </Box>
  );
};

export default PowerModifiersEditor;
