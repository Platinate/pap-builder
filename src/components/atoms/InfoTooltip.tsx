import React from "react";
import { Box, Tooltip } from "@mui/material";
import { STITCH_TOKENS } from "../../theme";

type InfoTooltipProps = {
  title: string;
  ariaLabel?: string;
  size?: "sm" | "md";
};

const InfoTooltip: React.FC<InfoTooltipProps> = ({
  title,
  ariaLabel = "More information",
  size = "sm",
}) => {
  const dimension = size === "md" ? 36 : 26;

  return (
    <Tooltip title={title} arrow enterTouchDelay={0}>
      <Box
        component="span"
        role="button"
        tabIndex={0}
        aria-label={ariaLabel}
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: dimension,
          height: dimension,
          borderRadius: "8px",
          border: `1px solid ${STITCH_TOKENS.outlineVariant}`,
          bgcolor:
            size === "md"
              ? STITCH_TOKENS.surfaceHigh
              : STITCH_TOKENS.surfaceContainer,
          color: STITCH_TOKENS.onSurfaceVariant,
          fontSize: size === "md" ? 13 : 11,
          fontWeight: 700,
          lineHeight: 1,
          cursor: "help",
          userSelect: "none",
          flexShrink: 0,
          transition: "color 100ms ease-out, border-color 100ms ease-out",
          "&:hover": {
            borderColor: STITCH_TOKENS.primaryContainer,
            color: STITCH_TOKENS.onSurface,
          },
        }}
      >
        i
      </Box>
    </Tooltip>
  );
};

export default InfoTooltip;
