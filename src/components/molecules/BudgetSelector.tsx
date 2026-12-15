import React, { useContext, useState } from "react";
import {
  Alert,
  Box,
  Button,
  FormControl,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { useFormContext } from "react-hook-form";
import { ABILITY_KEYS, BUDGETS, TALENT_KEYS } from "../../constants";
import AppContext from "../../contexts/AppContext";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { STITCH_TOKENS } from "../../theme";
import { clampHeroTraitsToLimit } from "../../utils/heroCalculations";
import { generateRandomHero } from "../../utils/randomHero";
import InfoTooltip from "../atoms/InfoTooltip";

const BudgetSelector: React.FC = () => {
  const { state, setState } = useContext(AppContext);
  const { t, locale } = useTranslation();
  const { getValues, reset, setValue } = useFormContext<IHero>();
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

  const handleRandomize = () => {
    const randomHero = generateRandomHero(state.budget, locale);
    reset(randomHero);
    setTrimmedNotice(null);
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
        <Stack direction="row" spacing={1} sx={{ alignItems: "flex-end" }}>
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

          <Tooltip title={t.randomizeTooltip} describeChild arrow>
            <Button
              type="button"
              variant="outlined"
              onClick={handleRandomize}
              sx={{
                height: 36,
                px: 1.5,
                flexShrink: 0,
                gap: 0.75,
                whiteSpace: "nowrap",
                "&:hover": {
                  borderColor: STITCH_TOKENS.secondary,
                },
              }}
            >
              <Box
                component="span"
                aria-hidden="true"
                sx={{
                  display: "inline-flex",
                  color: STITCH_TOKENS.secondary,
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
                  <circle cx="15.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
                  <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
                  <circle cx="8.5" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
                  <circle cx="15.5" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
                </svg>
              </Box>
              {t.randomizeButton}
            </Button>
          </Tooltip>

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
