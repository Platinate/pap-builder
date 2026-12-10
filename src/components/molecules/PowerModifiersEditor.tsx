import React, { useMemo, useState } from "react";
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
import powerSpecificProsConsData from "../../data/powerSpecificProsCons.json";
import prosConsData from "../../data/prosCons.json";
import { getLocalizedModifier } from "../../i18n/localizeData";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { IModifierDefinition } from "../../models/modifier";
import { PowerCostType } from "../../models/power";
import { STITCH_TOKENS } from "../../theme";
import InfoTooltip from "../atoms/InfoTooltip";

const GENERAL_MODIFIERS: IModifierDefinition[] = (
  prosConsData as IModifierDefinition[]
).map((m) => ({ ...m, scope: "general" }));

const POWER_SPECIFIC_MAP = powerSpecificProsConsData as Record<
  string,
  IModifierDefinition[]
>;

type PowerModifiersEditorProps = {
  powerIndex: number;
  powerName: string;
  powerCostType?: PowerCostType;
};

const PowerModifiersEditor: React.FC<PowerModifiersEditorProps> = ({
  powerIndex,
  powerName,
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

  const allOptions = useMemo(() => {
    const specific: IModifierDefinition[] = (
      POWER_SPECIFIC_MAP[powerName] ?? []
    ).map((m) => ({ ...m, scope: "power" }));
    return [...specific, ...GENERAL_MODIFIERS];
  }, [powerName]);

  const attachedNames = new Set((currentModifiers ?? []).map((m) => m?.name));

  const formatCostLabel = (def: IModifierDefinition, cost?: number): string => {
    if (def.costMode === "per_rank_reduction") {
      return t.powers.perRankReductionTag;
    }
    const suffix =
      def.costMode === "per_rank_delta" ? t.powers.perRankSuffix : t.hpShort;
    const formatNum = (n: number) => `${n > 0 ? "+" : ""}${n}`;
    if (cost !== undefined) {
      return `${formatNum(cost)} ${suffix}`;
    }
    if (def.costOptions.length === 1) {
      return `${formatNum(def.costOptions[0])} ${suffix}`;
    }
    const first = def.costOptions[0];
    const last = def.costOptions[def.costOptions.length - 1];
    return `${formatNum(first)}..${formatNum(last)} ${suffix}`;
  };

  const isOptionDisabled = (option: IModifierDefinition): boolean => {
    if (attachedNames.has(option.name)) return true;
    if (
      (option.costMode === "per_rank_reduction" ||
        option.costMode === "per_rank_delta") &&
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
      const def = allOptions.find((d) => d.name === attached?.name);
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
      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
        <Typography variant="caption" color="text.secondary" fontWeight={600}>
          {t.powers.prosAndConsLabel}
        </Typography>
        <InfoTooltip
          title={t.help.prosAndCons}
          ariaLabel={t.powers.prosAndConsLabel}
        />
      </Stack>

      {fields.length > 0 && (
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ flexWrap: "wrap", mt: 1, mb: 1.5 }}
        >
          {fields.map((field, modIdx) => {
            const mod = currentModifiers?.[modIdx] ?? field;
            const def = allOptions.find((d) => d.name === mod.name);
            const loc = getLocalizedModifier(
              powerName,
              mod.name,
              def?.description ?? "",
              locale,
            );
            const suffix =
              mod.costMode === "per_rank_delta"
                ? t.powers.perRankSuffix
                : t.hpShort;
            const costText =
              mod.costMode === "per_rank_reduction"
                ? t.powers.perRankReductionTag
                : `${mod.cost > 0 ? "+" : ""}${mod.cost} ${suffix}`;

            return (
              <Tooltip key={field.id} title={loc.description} arrow>
                <Chip
                  size="small"
                  color={mod.kind === "pro" ? "success" : "warning"}
                  variant="outlined"
                  label={`${loc.name} (${costText})`}
                  onDelete={() => remove(modIdx)}
                  sx={{ bgcolor: STITCH_TOKENS.surfaceHigh }}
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
          options={allOptions}
          value={selectedDef}
          onChange={(_, value) => handleSelectModifier(value)}
          groupBy={(option) =>
            option.scope === "power"
              ? t.powers.specificGroupLabel
              : t.powers.generalGroupLabel
          }
          isOptionEqualToValue={(a, b) =>
            a.name === b.name && a.scope === b.scope
          }
          getOptionDisabled={isOptionDisabled}
          getOptionLabel={(option) => {
            const loc = getLocalizedModifier(
              powerName,
              option.name,
              option.description,
              locale,
            );
            const tag =
              option.kind === "pro" ? t.powers.proTag : t.powers.conTag;
            return `[${tag}] ${loc.name} (${formatCostLabel(option)})`;
          }}
          renderInput={(params) => (
            <TextField {...params} label={t.powers.addModifierLabel} />
          )}
        />

        {selectedDef && selectedDef.costOptions.length > 1 && (
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>{t.powers.modifierCostLabel}</InputLabel>
            <Select
              value={selectedCost}
              label={t.powers.modifierCostLabel}
              onChange={(e) => setSelectedCost(Number(e.target.value))}
            >
              {selectedDef.costOptions.map((opt) => (
                <MenuItem key={opt} value={opt}>
                  {formatCostLabel(selectedDef, opt)}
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
            getLocalizedModifier(
              powerName,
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
