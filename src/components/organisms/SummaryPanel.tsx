import React, { useContext, useMemo } from "react";
import {
  Box,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { RadarChart } from "@mui/x-charts/RadarChart";
import { useWatch } from "react-hook-form";
import { ABILITY_KEYS, TALENT_KEYS } from "../../constants";
import AppContext from "../../contexts/AppContext";
import { getLocalizedName } from "../../i18n/localizeData";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import {
  calculateDerivedStats,
  calculatePowerCost,
  getEffectivePowerRank,
} from "../../utils/heroCalculations";

export default function SummaryPanel() {
  const { state } = useContext(AppContext);
  const { t, locale } = useTranslation();
  const values = useWatch<IHero>();

  const derived = useMemo(
    () => calculateDerivedStats(values, state.budget),
    [values, state.budget],
  );

  const overBudget = derived.heroPointsRemaining < 0;

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        minHeight: "100%",
      }}
    >
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 1 }}
      >
        <Typography variant="h5" fontWeight={700}>
          {values.alias || values.name || t.heroSummary}
        </Typography>
        <Chip
          label={`${t.budgets[state.budget.name] ?? state.budget.name} (${t.cap} ${state.budget.limit}d)`}
          color="primary"
          variant="outlined"
        />
      </Stack>

      {(values.alias && values.name) || values.team || values.quote ? (
        <Box sx={{ mb: 1.5 }}>
          {(values.alias && values.name) || values.team ? (
            <Typography variant="body2" color="text.secondary">
              {[
                values.alias && values.name ? values.name : null,
                values.team ? values.team : null,
              ]
                .filter(Boolean)
                .join(" • ")}
            </Typography>
          ) : null}
          {values.quote ? (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontStyle: "italic", mt: 0.5 }}
            >
              “{values.quote}”
            </Typography>
          ) : null}
        </Box>
      ) : null}

      <Typography
        variant="h6"
        color={overBudget ? "error" : "text.primary"}
        sx={{ mb: 2 }}
      >
        {t.heroPoints}: {derived.heroPointsSpent} / {state.budget.budget}{" "}
        <Typography component="span" variant="body2" color="text.secondary">
          (
          {overBudget
            ? `${Math.abs(derived.heroPointsRemaining)} ${t.over}`
            : `${derived.heroPointsRemaining} ${t.left}`}
          )
        </Typography>
      </Typography>

      {/* Derived Characteristics */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid size={4}>
          <Card variant="outlined">
            <CardContent
              sx={{
                textAlign: "center",
                py: 1.5,
                "&:last-child": { pb: 1.5 },
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {t.derived.edge}
              </Typography>
              <Typography variant="h5" fontWeight={700}>
                {derived.edge}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={4}>
          <Card variant="outlined">
            <CardContent
              sx={{
                textAlign: "center",
                py: 1.5,
                "&:last-child": { pb: 1.5 },
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {t.derived.health}
              </Typography>
              <Typography variant="h5" fontWeight={700}>
                {derived.health}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid size={4}>
          <Card variant="outlined">
            <CardContent
              sx={{
                textAlign: "center",
                py: 1.5,
                "&:last-child": { pb: 1.5 },
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {t.derived.resolve}
              </Typography>
              <Typography variant="h5" fontWeight={700}>
                {derived.resolve}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Radar Charts */}
      <Grid container spacing={1} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <RadarChart
            height={260}
            shape="circular"
            series={[
              {
                label: t.summary.abilitiesChart,
                data: ABILITY_KEYS.map((key) => Number(values[key] ?? 0)),
                fillArea: true,
              },
            ]}
            radar={{
              max: state.budget.limit,
              metrics: ABILITY_KEYS.map((key) => t.abilities[key]),
            }}
          />
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <RadarChart
            height={260}
            shape="circular"
            series={[
              {
                label: t.summary.talentsChart,
                data: TALENT_KEYS.map((key) => Number(values[key] ?? 0)),
                fillArea: true,
                color: "#19d251",
              },
            ]}
            radar={{
              max: state.budget.limit,
              metrics: TALENT_KEYS.map((key) => t.talents[key]),
            }}
          />
        </Grid>
      </Grid>

      <Divider sx={{ my: 2 }} />

      <Stack spacing={2}>
        <Box>
          <Typography variant="subtitle2" gutterBottom>
            {t.summary.powers} ({values.powers?.length ?? 0})
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            {(values.powers ?? []).length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                {t.none}
              </Typography>
            ) : (
              (values.powers ?? []).map((power, idx) => {
                const powerName = getLocalizedName(
                  "powers",
                  power?.name ?? "",
                  locale,
                );
                const modSuffix =
                  power?.modifiers && power.modifiers.length > 0
                    ? ` [${power.modifiers
                        .map((m) =>
                          `${m.kind === "pro" ? "+" : "-"}${getLocalizedName("prosCons", m.name, locale)}`,
                        )
                        .join(", ")}]`
                    : "";
                return (
                  <Chip
                    key={`${power?.name}-${idx}`}
                    size="small"
                    label={
                      power?.costType === "flat"
                        ? `${powerName}${modSuffix} (${calculatePowerCost(power)} ${t.hpShort})`
                        : `${powerName} ${getEffectivePowerRank(power ?? {}, values)}d${modSuffix} (${calculatePowerCost(power ?? {})} ${t.hpShort})`
                    }
                  />
                );
              })
            )}
          </Stack>
        </Box>

        <Box>
          <Typography variant="subtitle2" gutterBottom>
            {t.summary.perks} ({values.perks?.length ?? 0})
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            {(values.perks ?? []).length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                {t.none}
              </Typography>
            ) : (
              (values.perks ?? []).map((perk, idx) => (
                <Chip
                  key={`${perk?.name}-${idx}`}
                  size="small"
                  variant="outlined"
                  label={`${getLocalizedName("perks", perk?.name ?? "", locale)} (${perk?.cost ?? 0} ${t.hpShort})`}
                />
              ))
            )}
          </Stack>
        </Box>

        <Box>
          <Typography variant="subtitle2" gutterBottom>
            {t.summary.flaws} ({values.flaws?.length ?? 0})
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            {(values.flaws ?? []).length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                {t.none}
              </Typography>
            ) : (
              (values.flaws ?? []).map((flaw, idx) => {
                const flawName = getLocalizedName(
                  "flaws",
                  flaw?.name ?? "",
                  locale,
                );
                return (
                  <Chip
                    key={`${flaw?.name}-${idx}`}
                    size="small"
                    color={flaw?.bonusResolve ? "success" : "default"}
                    variant="outlined"
                    label={
                      flaw?.bonusResolve
                        ? `${flawName} (${t.summary.resolveChip(flaw.bonusResolve)})`
                        : flawName
                    }
                  />
                );
              })
            )}
          </Stack>
        </Box>

        <Box>
          <Typography variant="subtitle2" gutterBottom>
            {t.summary.motivation}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {values.motivation
              ? getLocalizedName("motivations", values.motivation, locale)
              : t.notSelected}
          </Typography>
        </Box>

        <Box>
          <Typography variant="subtitle2" gutterBottom>
            {t.summary.gear} ({values.gear?.length ?? 0})
          </Typography>
          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: "wrap" }}>
            {(values.gear ?? []).length === 0 ? (
              <Typography variant="body2" color="text.secondary">
                {t.none}
              </Typography>
            ) : (
              (values.gear ?? []).map((item, idx) => (
                <Chip
                  key={`${item?.name}-${idx}`}
                  size="small"
                  variant="outlined"
                  label={
                    item?.cost
                      ? `${item.name} (${item.cost} ${t.hpShort})`
                      : item?.name
                  }
                />
              ))
            )}
          </Stack>
        </Box>
      </Stack>
    </Paper>
  );
}
