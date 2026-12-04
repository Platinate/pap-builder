import React from "react";
import { Box, Tooltip } from "@mui/material";

type InfoTooltipProps = {
  title: string;
  ariaLabel?: string;
};

const InfoTooltip: React.FC<InfoTooltipProps> = ({
  title,
  ariaLabel = "More information",
}) => {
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
          width: 18,
          height: 18,
          borderRadius: "50%",
          border: 1,
          borderColor: "text.secondary",
          color: "text.secondary",
          fontSize: 11,
          fontWeight: 700,
          lineHeight: 1,
          cursor: "help",
          userSelect: "none",
          flexShrink: 0,
          "&:hover": {
            borderColor: "primary.main",
            color: "primary.main",
          },
        }}
      >
        i
      </Box>
    </Tooltip>
  );
};

export default InfoTooltip;
