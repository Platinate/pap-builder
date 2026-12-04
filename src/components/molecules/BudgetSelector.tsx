import React, { useContext, useState } from "react";
import {
  Alert,
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
} from "@mui/material";
import { useFormContext } from "react-hook-form";
import { ABILITY_KEYS, BUDGETS, TALENT_KEYS } from "../../constants";
import AppContext from "../../contexts/AppContext";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { clampHeroTraitsToLimit } from "../../utils/heroCalculations";
import InfoTooltip from "../atoms/InfoTooltip";

const BudgetSelector: React.FC = () => {
  const { state, setState } = useContext(AppContext);
  const { t } = useTranslation();
  const { getValues, setValue } = useFormContext<IHero>();
  const [trimmedNotice, setTrimmedNotice] = useState<string[] | null>(null);

  const handleBudgetChange = (event: SelectChangeEvent<string>) => {
    const selected = BUDGETS.find((b) => b.name === event.target.value);
    if (!selected) return;

    setState((prev) => ({
      ...prev,
      budget: selected,
    }));

    const currentHero = getValues();
    const { hero: clampedHero, trimmedFields } = clampHeroTraitsToLimit(
      currentHero,
      selected.limit,
    );

    if (trimmedFields.length > 0) {
      for (const key of ABILITY_KEYS) {
        if (clampedHero[key] !== currentHero[key]) {
          setValue(key, clampedHero[key], {
            shouldDirty: true,
            shouldValidate: true,
          });
        }
      }
      for (const key of TALENT_KEYS) {
        if (clampedHero[key] !== currentHero[key]) {
          setValue(key, clampedHero[key], {
            shouldDirty: true,
            shouldValidate: true,
          });
        }
      }
      setValue("powers", clampedHero.powers, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setTrimmedNotice(trimmedFields);
    } else {
      setTrimmedNotice(null);
    }
  };

  return (
    <Box sx={{ mb: 2.5 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
        <FormControl fullWidth size="small">
          <InputLabel id="power-level-select-label">
            {t.powerLevelLabel}
          </InputLabel>
          <Select
            labelId="power-level-select-label"
            id="power-level-select"
            value={state.budget.name}
            label={t.powerLevelLabel}
            onChange={handleBudgetChange}
          >
            {BUDGETS.map((tier) => (
              <MenuItem key={tier.name} value={tier.name}>
                {t.budgets[tier.name] ?? tier.name} — {tier.budget}{" "}
                {t.heroPoints} ({t.cap}: {tier.limit}d)
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <InfoTooltip title={t.help.budget} ariaLabel={t.powerLevelLabel} />
      </Stack>

      {trimmedNotice && trimmedNotice.length > 0 && (
        <Alert
          severity="info"
          onClose={() => setTrimmedNotice(null)}
          sx={{ mt: 1.5 }}
        >
          {t.trimmedNotice(state.budget.limit, trimmedNotice.join(", "))}
        </Alert>
      )}
    </Box>
  );
};

export default BudgetSelector;
