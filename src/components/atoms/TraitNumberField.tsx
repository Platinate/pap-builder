import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Controller, FieldPath, useFormContext } from "react-hook-form";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { MONO_FONT, STITCH_TOKENS } from "../../theme";
import { clampRank } from "../../utils/heroCalculations";

type TraitNumberFieldProps = {
  name: FieldPath<IHero>;
  label: string;
  limit: number;
  min?: number;
  variant?: "card" | "compact";
  costMultiplier?: number;
};

const TraitNumberField: React.FC<TraitNumberFieldProps> = ({
  name,
  label,
  limit,
  min = 0,
  variant = "card",
  costMultiplier = 2,
}) => {
  const { control } = useFormContext<IHero>();
  const { t } = useTranslation();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const value = Number(field.value ?? 0);
        const pct = limit > 0 ? Math.min(100, Math.round((value / limit) * 100)) : 0;

        const updateValue = (next: number) => {
          field.onChange(clampRank(next, limit, min));
        };

        if (variant === "compact") {
          return (
            <Box
              sx={{
                borderRadius: "8px",
                bgcolor: STITCH_TOKENS.surfaceContainer,
                border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
                px: 1.25,
                py: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 0.75,
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.78rem",
                  color: STITCH_TOKENS.onSurface,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {label}
              </Typography>
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", flexShrink: 0 }}>
                <Box
                  component="button"
                  type="button"
                  aria-label={`Decrease ${label}`}
                  disabled={value <= min}
                  onClick={() => updateValue(value - 1)}
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: "6px",
                    border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
                    bgcolor: STITCH_TOKENS.surfaceHigh,
                    color: STITCH_TOKENS.onSurface,
                    fontFamily: MONO_FONT,
                    fontSize: "0.78rem",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    "&:hover:not(:disabled)": {
                      borderColor: STITCH_TOKENS.secondary,
                    },
                    "&:disabled": {
                      opacity: 0.4,
                      cursor: "not-allowed",
                    },
                  }}
                >
                  −
                </Box>
                <Typography
                  component="span"
                  sx={{
                    minWidth: 26,
                    textAlign: "center",
                    fontFamily: MONO_FONT,
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    fontVariantNumeric: "tabular-nums",
                    color: STITCH_TOKENS.secondary,
                  }}
                >
                  {value}d
                </Typography>
                <Box
                  component="button"
                  type="button"
                  aria-label={`Increase ${label}`}
                  disabled={value >= limit}
                  onClick={() => updateValue(value + 1)}
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: "6px",
                    border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
                    bgcolor: STITCH_TOKENS.surfaceHigh,
                    color: STITCH_TOKENS.onSurface,
                    fontFamily: MONO_FONT,
                    fontSize: "0.78rem",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    "&:hover:not(:disabled)": {
                      borderColor: STITCH_TOKENS.secondary,
                    },
                    "&:disabled": {
                      opacity: 0.4,
                      cursor: "not-allowed",
                    },
                  }}
                >
                  +
                </Box>
              </Stack>
            </Box>
          );
        }

        return (
          <Box
            component="article"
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
              sx={{ justifyContent: "space-between", alignItems: "center" }}
            >
              <Typography
                component="h3"
                sx={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: STITCH_TOKENS.onSurface,
                }}
              >
                {label}
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontFamily: MONO_FONT,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  fontVariantNumeric: "tabular-nums",
                  color: STITCH_TOKENS.primary,
                }}
              >
                {value}d
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Box
                component="button"
                type="button"
                aria-label={`Decrease ${label}`}
                disabled={value <= min}
                onClick={() => updateValue(value - 1)}
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "8px",
                  border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
                  bgcolor: STITCH_TOKENS.surfaceHigh,
                  color: STITCH_TOKENS.onSurface,
                  fontFamily: MONO_FONT,
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "border-color 100ms ease-out",
                  "&:hover:not(:disabled)": {
                    borderColor: STITCH_TOKENS.primaryContainer,
                  },
                  "&:disabled": {
                    opacity: 0.4,
                    cursor: "not-allowed",
                  },
                }}
              >
                −
              </Box>

              <Box
                component="input"
                type="number"
                min={min}
                max={limit}
                value={value}
                aria-label={label}
                onBlur={field.onBlur}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  const raw = e.target.value;
                  const parsed = raw === "" ? min : parseInt(raw, 10);
                  updateValue(parsed);
                }}
                sx={{
                  flex: 1,
                  minWidth: 0,
                  height: 32,
                  textAlign: "center",
                  borderRadius: "8px",
                  bgcolor: STITCH_TOKENS.surfaceLowest,
                  border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
                  color: STITCH_TOKENS.onSurface,
                  fontFamily: MONO_FONT,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  fontVariantNumeric: "tabular-nums",
                  outline: "none",
                  "&:focus": {
                    borderColor: STITCH_TOKENS.primaryContainer,
                  },
                }}
              />

              <Box
                component="button"
                type="button"
                aria-label={`Increase ${label}`}
                disabled={value >= limit}
                onClick={() => updateValue(value + 1)}
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "8px",
                  border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
                  bgcolor: STITCH_TOKENS.surfaceHigh,
                  color: STITCH_TOKENS.onSurface,
                  fontFamily: MONO_FONT,
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "border-color 100ms ease-out",
                  "&:hover:not(:disabled)": {
                    borderColor: STITCH_TOKENS.primaryContainer,
                  },
                  "&:disabled": {
                    opacity: 0.4,
                    cursor: "not-allowed",
                  },
                }}
              >
                +
              </Box>
            </Stack>

            <Box
              sx={{
                width: "100%",
                height: 4,
                borderRadius: 9999,
                bgcolor: STITCH_TOKENS.surfaceHighest,
                overflow: "hidden",
              }}
            >
              <Box
                sx={{
                  height: "100%",
                  width: `${pct}%`,
                  borderRadius: 9999,
                  bgcolor: STITCH_TOKENS.primaryContainer,
                  transition: "width 100ms ease-out",
                }}
              />
            </Box>

            <Stack
              direction="row"
              sx={{ justifyContent: "space-between", alignItems: "center" }}
            >
              <Typography
                variant="caption"
                sx={{ color: STITCH_TOKENS.onSurfaceVariant }}
              >
                {t.maxRank(limit)}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  fontFamily: MONO_FONT,
                  fontVariantNumeric: "tabular-nums",
                  color: STITCH_TOKENS.onSurfaceVariant,
                }}
              >
                {value * costMultiplier} {t.hpShort}
              </Typography>
            </Stack>
          </Box>
        );
      }}
    />
  );
};

export default TraitNumberField;
