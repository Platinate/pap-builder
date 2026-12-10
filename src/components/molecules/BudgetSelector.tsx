import React, { useContext, useState } from "react";
import {
  Alert,
  Box,
  FormControl,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Typography,
} from "@mui/material";
import { useFormContext } from "react-hook-form";
import { ABILITY_KEYS, BUDGETS, TALENT_KEYS } from "../../constants";
import AppContext from "../../contexts/AppContext";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { STITCH_TOKENS } from "../../theme";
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
    <Box sx={{ mb: 2 }}>
      <Box
        sx={{
          p: 1.5,
          borderRadius: "12px",
          bgcolor: STITCH_TOKENS.surfaceContainer,
          border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-end" }}>
          <FormControl fullWidth size="small">
            <Typography
              component="label"
              htmlFor="power-level-select"
              id="power-level-select-label"
              sx={{
                fontSize: "0.6875rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: STITCH_TOKENS.onSurfaceVariant,
                mb: 0.75,
              }}
            >
              {t.powerLevelLabel}
            </Typography>
            <Select
              labelId="power-level-select-label"
              id="power-level-select"
              value={state.budget.name}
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
          <InfoTooltip
            title={t.help.budget}
            ariaLabel={t.powerLevelLabel}
            size="md"
          />
        </Stack>
      </Box>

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
