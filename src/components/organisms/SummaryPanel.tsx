import React, { useContext, useMemo } from "react";
import {
  Box,
  Chip,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { RadarChart } from "@mui/x-charts/RadarChart";
import { useWatch } from "react-hook-form";
import { ABILITY_KEYS, TALENT_KEYS } from "../../constants";
import AppContext from "../../contexts/AppContext";
import { getLocalizedModifier, getLocalizedName } from "../../i18n/localizeData";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { DISPLAY_FONT, MONO_FONT, STITCH_TOKENS } from "../../theme";
import {
  calculateDerivedStats,
  calculatePowerCost,
  getEffectivePowerRank,
} from "../../utils/heroCalculations";
import InfoTooltip from "../atoms/InfoTooltip";

export default function SummaryPanel() {
  const { state } = useContext(AppContext);
  const { t, locale } = useTranslation();
  const values = useWatch<IHero>();

  const derived = useMemo(
    () => calculateDerivedStats(values, state.budget),
    [values, state.budget],
  );

  const overBudget = derived.heroPointsRemaining < 0;
  const budgetPct =
    state.budget.budget > 0
      ? Math.max(0, Math.min(100, (derived.heroPointsSpent / state.budget.budget) * 100))
      : 0;

  const powersTotalHp = useMemo(
    () =>
      (values.powers ?? []).reduce(
        (sum, p) => sum + calculatePowerCost(p ?? {}),
        0,
      ),
    [values.powers],
  );

  const perksTotalHp = useMemo(
    () =>
      (values.perks ?? []).reduce(
        (sum, p) => sum + Math.max(0, Number(p?.cost ?? 0)),
        0,
      ),
    [values.perks],
  );

  const heroBadgeName = values.alias || values.name;

  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        borderRadius: "12px",
        bgcolor: STITCH_TOKENS.surfaceLow,
        borderColor: STITCH_TOKENS.outlineVariant,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      {/* Summary Header */}
      <Stack
        direction="row"
        sx={{
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1.5,
          flexWrap: "wrap",
        }}
      >
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
          <Typography
            component="h2"
            sx={{
              fontFamily: DISPLAY_FONT,
              fontSize: "1.5rem",
              lineHeight: 1.25,
              color: STITCH_TOKENS.onSurface,
            }}
          >
            {t.heroSummary}
          </Typography>
          {heroBadgeName && (
            <Box
              component="span"
              sx={{
                px: 1.25,
                py: 0.35,
                borderRadius: 9999,
                bgcolor: STITCH_TOKENS.surfaceHigh,
                color: STITCH_TOKENS.onSurfaceVariant,
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              {heroBadgeName}
            </Box>
          )}
        </Stack>

        <Box
          component="span"
          sx={{
            px: 1.5,
            py: 0.5,
            borderRadius: 9999,
            bgcolor: STITCH_TOKENS.surfaceContainer,
            border: `1px solid ${STITCH_TOKENS.secondary}`,
            color: STITCH_TOKENS.secondary,
            fontFamily: MONO_FONT,
            fontSize: "0.75rem",
            fontWeight: 500,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {t.budgets[state.budget.name] ?? state.budget.name} ({t.cap}{" "}
          {state.budget.limit}d)
        </Box>
      </Stack>

      {(values.alias && values.name) || values.team || values.quote ? (
        <Box sx={{ mt: -1 }}>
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

      {/* Hero Points Budget Bar */}
      <Box
        sx={{
          borderRadius: "12px",
          bgcolor: STITCH_TOKENS.surfaceContainer,
          border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
          p: 1.5,
          display: "flex",
          flexDirection: "column",
          gap: 1,
        }}
      >
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center", gap: 1 }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Typography
              sx={{
                fontSize: "0.8125rem",
                fontWeight: 600,
                color: STITCH_TOKENS.onSurface,
              }}
            >
              {t.heroPoints}
            </Typography>
            <InfoTooltip title={t.help.heroPoints} ariaLabel={t.heroPoints} />
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: "baseline",
              fontFamily: MONO_FONT,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <Typography
              component="span"
              sx={{
                fontFamily: MONO_FONT,
                fontSize: "0.875rem",
                fontWeight: 600,
                color: overBudget ? STITCH_TOKENS.error : STITCH_TOKENS.primary,
              }}
            >
              {derived.heroPointsSpent} / {state.budget.budget}
            </Typography>
            <Typography
              component="span"
              sx={{
                fontFamily: MONO_FONT,
                fontSize: "0.75rem",
                color: overBudget ? STITCH_TOKENS.error : STITCH_TOKENS.secondary,
              }}
            >
              (
              {overBudget
                ? `${Math.abs(derived.heroPointsRemaining)} ${t.over}`
                : `${derived.heroPointsRemaining} ${t.left}`}
              )
            </Typography>
          </Stack>
        </Stack>

        <Box
          sx={{
            width: "100%",
            height: 8,
            borderRadius: 9999,
            bgcolor: STITCH_TOKENS.surfaceHighest,
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              height: "100%",
              width: `${budgetPct}%`,
              borderRadius: 9999,
              bgcolor: overBudget
                ? STITCH_TOKENS.error
                : STITCH_TOKENS.primaryContainer,
              transition: "width 180ms cubic-bezier(0.2, 0, 0, 1)",
            }}
          />
        </Box>
      </Box>

      {/* Derived Combat Metrics: EDGE / HEALTH / RESOLVE */}
      <Grid container spacing={1.5}>
        <Grid size={4}>
          <Box
            component="article"
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              display: "flex",
              flexDirection: "column",
              gap: 0.75,
            }}
          >
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", alignItems: "center", gap: 0.5 }}
            >
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <Typography
                  component="h3"
                  sx={{
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: STITCH_TOKENS.onSurfaceVariant,
                  }}
                >
                  {t.derived.edge}
                </Typography>
                <InfoTooltip title={t.help.edge} ariaLabel={t.derived.edge} />
              </Stack>
              <Box component="span" sx={{ color: STITCH_TOKENS.primary, display: "flex" }} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11 21h-1l1-7H7.5c-.58 0-.57-.32-.38-.66l.1-.16L13 3h1l-1 7h3.5c.49 0 .56.33.47.51l-.07.15L11 21Z" />
                </svg>
              </Box>
            </Stack>
            <Typography
              sx={{
                fontFamily: MONO_FONT,
                fontSize: "1.375rem",
                lineHeight: 1.2,
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
                color: STITCH_TOKENS.onSurface,
              }}
            >
              {derived.edge}
            </Typography>
          </Box>
        </Grid>

        <Grid size={4}>
          <Box
            component="article"
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              display: "flex",
              flexDirection: "column",
              gap: 0.75,
            }}
          >
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", alignItems: "center", gap: 0.5 }}
            >
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <Typography
                  component="h3"
                  sx={{
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: STITCH_TOKENS.onSurfaceVariant,
                  }}
                >
                  {t.derived.health}
                </Typography>
                <InfoTooltip title={t.help.health} ariaLabel={t.derived.health} />
              </Stack>
              <Box component="span" sx={{ color: STITCH_TOKENS.secondary, display: "flex" }} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" />
                </svg>
              </Box>
            </Stack>
            <Typography
              sx={{
                fontFamily: MONO_FONT,
                fontSize: "1.375rem",
                lineHeight: 1.2,
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
                color: STITCH_TOKENS.onSurface,
              }}
            >
              {derived.health}
            </Typography>
          </Box>
        </Grid>

        <Grid size={4}>
          <Box
            component="article"
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              display: "flex",
              flexDirection: "column",
              gap: 0.75,
            }}
          >
            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", alignItems: "center", gap: 0.5 }}
            >
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <Typography
                  component="h3"
                  sx={{
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: STITCH_TOKENS.onSurfaceVariant,
                  }}
                >
                  {t.derived.resolve}
                </Typography>
                <InfoTooltip title={t.help.resolve} ariaLabel={t.derived.resolve} />
              </Stack>
              <Box component="span" sx={{ color: STITCH_TOKENS.tertiary, display: "flex" }} aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3Z" />
                </svg>
              </Box>
            </Stack>
            <Typography
              sx={{
                fontFamily: MONO_FONT,
                fontSize: "1.375rem",
                lineHeight: 1.2,
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
                color: STITCH_TOKENS.onSurface,
              }}
            >
              {derived.resolve}
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {/* Radar Charts: Abilities & Talents */}
      <Grid container spacing={1.5}>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              display: "flex",
              flexDirection: "column",
              gap: 0.5,
            }}
          >
            <Stack
              direction="row"
              spacing={0.75}
              sx={{ alignItems: "center", justifyContent: "center" }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "3px",
                  bgcolor: STITCH_TOKENS.primaryContainer,
                }}
              />
              <Typography sx={{ fontSize: "0.8125rem", fontWeight: 600 }}>
                {t.summary.abilitiesChart}
              </Typography>
            </Stack>
            <Box sx={{ width: "100%" }}>
              <RadarChart
                height={235}
                shape="sharp"
                divisions={4}
                stripeColor={null}
                hideLegend
                margin={{ top: 20, right: 28, bottom: 20, left: 28 }}
                series={[
                  {
                    label: t.summary.abilitiesChart,
                    data: ABILITY_KEYS.map((key) => Number(values[key] ?? 0)),
                    fillArea: true,
                    color: STITCH_TOKENS.primaryContainer,
                  },
                ]}
                radar={{
                  max: state.budget.limit,
                  metrics: ABILITY_KEYS.map((key) => ({
                    name: t.abilities[key],
                    min: 0,
                    max: state.budget.limit,
                  })),
                }}
              />
            </Box>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Box
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              display: "flex",
              flexDirection: "column",
              gap: 0.5,
            }}
          >
            <Stack
              direction="row"
              spacing={0.75}
              sx={{ alignItems: "center", justifyContent: "center" }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "3px",
                  bgcolor: STITCH_TOKENS.secondary,
                }}
              />
              <Typography sx={{ fontSize: "0.8125rem", fontWeight: 600 }}>
                {t.summary.talentsChart}
              </Typography>
            </Stack>
            <Box sx={{ width: "100%" }}>
              <RadarChart
                height={235}
                shape="sharp"
                divisions={4}
                stripeColor={null}
                hideLegend
                margin={{ top: 20, right: 28, bottom: 20, left: 28 }}
                series={[
                  {
                    label: t.summary.talentsChart,
                    data: TALENT_KEYS.map((key) => Number(values[key] ?? 0)),
                    fillArea: true,
                    color: STITCH_TOKENS.secondary,
                  },
                ]}
                radar={{
                  max: state.budget.limit,
                  metrics: TALENT_KEYS.map((key) => ({
                    name: t.talents[key],
                    min: 0,
                    max: state.budget.limit,
                  })),
                }}
              />
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Compact Build Breakdown Cards */}
      <Grid container spacing={1.5}>
        {/* Powers */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 0.75,
            }}
          >
            <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="subtitle2">
                {t.summary.powers} ({values.powers?.length ?? 0})
              </Typography>
              <Typography
                sx={{
                  fontFamily: MONO_FONT,
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  fontVariantNumeric: "tabular-nums",
                  color: STITCH_TOKENS.primary,
                }}
              >
                {powersTotalHp} {t.hpShort}
              </Typography>
            </Stack>
            {(values.powers ?? []).length === 0 ? (
              <Typography variant="caption" color="text.secondary">
                {t.none}
              </Typography>
            ) : (
              <Stack spacing={0.5}>
                {(values.powers ?? []).map((power, idx) => {
                  const powerName = getLocalizedName(
                    "powers",
                    power?.name ?? "",
                    locale,
                  );
                  const modSuffix =
                    power?.modifiers && power.modifiers.length > 0
                      ? ` [${power.modifiers
                          .map(
                            (m) =>
                              `${m.kind === "pro" ? "+" : "-"}${getLocalizedModifier(power?.name ?? "", m.name, "", locale).name}`,
                          )
                          .join(", ")}]`
                      : "";
                  const rightLabel =
                    power?.costType === "flat"
                      ? `${calculatePowerCost(power)} ${t.hpShort}`
                      : `${getEffectivePowerRank(power ?? {}, values)}d · ${calculatePowerCost(power ?? {})} ${t.hpShort}`;
                  return (
                    <Stack
                      key={`${power?.name}-${idx}`}
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        gap: 1,
                      }}
                    >
                      <Typography variant="caption" color="text.secondary">
                        {powerName}
                        {modSuffix}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: MONO_FONT,
                          fontVariantNumeric: "tabular-nums",
                          color: STITCH_TOKENS.onSurface,
                          flexShrink: 0,
                        }}
                      >
                        {rightLabel}
                      </Typography>
                    </Stack>
                  );
                })}
              </Stack>
            )}
          </Box>
        </Grid>

        {/* Perks */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 0.75,
            }}
          >
            <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
              <Typography variant="subtitle2">
                {t.summary.perks} ({values.perks?.length ?? 0})
              </Typography>
              <Typography
                sx={{
                  fontFamily: MONO_FONT,
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  fontVariantNumeric: "tabular-nums",
                  color: STITCH_TOKENS.secondary,
                }}
              >
                {perksTotalHp} {t.hpShort}
              </Typography>
            </Stack>
            {(values.perks ?? []).length === 0 ? (
              <Typography variant="caption" color="text.secondary">
                {t.none}
              </Typography>
            ) : (
              <Stack spacing={0.5}>
                {(values.perks ?? []).map((perk, idx) => (
                  <Stack
                    key={`${perk?.name}-${idx}`}
                    direction="row"
                    sx={{ justifyContent: "space-between", gap: 1 }}
                  >
                    <Typography variant="caption" color="text.secondary">
                      {getLocalizedName("perks", perk?.name ?? "", locale)}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: MONO_FONT,
                        fontVariantNumeric: "tabular-nums",
                        color: STITCH_TOKENS.onSurface,
                        flexShrink: 0,
                      }}
                    >
                      {perk?.cost ?? 0} {t.hpShort}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            )}
          </Box>
        </Grid>

        {/* Flaws */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 0.75,
            }}
          >
            <Typography variant="subtitle2">
              {t.summary.flaws} ({values.flaws?.length ?? 0})
            </Typography>
            {(values.flaws ?? []).length === 0 ? (
              <Typography variant="caption" color="text.secondary">
                {t.none}
              </Typography>
            ) : (
              <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
                {(values.flaws ?? []).map((flaw, idx) => {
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
                })}
              </Stack>
            )}
          </Box>
        </Grid>

        {/* Motivation */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Box
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              height: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 0.75,
            }}
          >
            <Typography variant="subtitle2">{t.summary.motivation}</Typography>
            <Typography variant="caption" color="text.secondary">
              {values.motivation
                ? getLocalizedName("motivations", values.motivation, locale)
                : t.notSelected}
            </Typography>
          </Box>
        </Grid>

        {/* Gear */}
        <Grid size={12}>
          <Box
            sx={{
              borderRadius: "12px",
              bgcolor: STITCH_TOKENS.surfaceContainer,
              border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
              p: 1.5,
              display: "flex",
              flexDirection: "column",
              gap: 0.75,
            }}
          >
            <Typography variant="subtitle2">
              {t.summary.gear} ({values.gear?.length ?? 0})
            </Typography>
            {(values.gear ?? []).length === 0 ? (
              <Typography variant="caption" color="text.secondary">
                {t.none}
              </Typography>
            ) : (
              <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
                {(values.gear ?? []).map((item, idx) => (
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
                ))}
              </Stack>
            )}
          </Box>
        </Grid>
      </Grid>
    </Paper>
  );
}
