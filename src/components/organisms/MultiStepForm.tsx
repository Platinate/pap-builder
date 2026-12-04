import React, { useState } from "react";
import {
  Box,
  Button,
  Paper,
  Stack,
  Step,
  StepButton,
  Stepper,
  Typography,
} from "@mui/material";
import { useTranslation } from "../../i18n/useTranslation";
import LanguageSwitcher from "../atoms/LanguageSwitcher";
import AbilityStep from "../molecules/AbilityStep";
import BudgetSelector from "../molecules/BudgetSelector";
import FlawsStep from "../molecules/FlawsStep";
import GearsStep from "../molecules/GearsStep";
import MotivationsStep from "../molecules/MotivationsStep";
import PerksStep from "../molecules/PerksStep";
import PowersStep from "../molecules/PowersStep";
import TalentStep from "../molecules/TalentStep";

export const WIZARD_STEP_KEYS = [
  "abilities",
  "talents",
  "powers",
  "perks",
  "flaws",
  "motivations",
  "gears",
] as const;

export default function MultiStepForm() {
  const [activeStep, setActiveStep] = useState(0);
  const { t } = useTranslation();

  const handleNext = () =>
    setActiveStep((prev) => Math.min(prev + 1, WIZARD_STEP_KEYS.length - 1));

  const handleBack = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return <AbilityStep />;
      case 1:
        return <TalentStep />;
      case 2:
        return <PowersStep />;
      case 3:
        return <PerksStep />;
      case 4:
        return <FlawsStep />;
      case 5:
        return <MotivationsStep />;
      case 6:
        return <GearsStep />;
      default:
        return null;
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        p: 3,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "center", mb: 2 }}
      >
        <Typography variant="h5" fontWeight={700}>
          {t.appTitle}
        </Typography>
        <LanguageSwitcher />
      </Stack>

      <BudgetSelector />

      <Stepper
        nonLinear
        activeStep={activeStep}
        alternativeLabel
        sx={{ mb: 4 }}
      >
        {WIZARD_STEP_KEYS.map((stepKey, index) => (
          <Step key={stepKey}>
            <StepButton onClick={() => setActiveStep(index)}>
              {t.steps[stepKey]}
            </StepButton>
          </Step>
        ))}
      </Stepper>

      <Typography variant="h6" sx={{ mb: 2 }}>
        {t.steps[WIZARD_STEP_KEYS[activeStep]]}
      </Typography>

      <Box sx={{ flex: 1 }}>{renderStep()}</Box>

      <Box
        sx={{
          mt: 4,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Button disabled={activeStep === 0} onClick={handleBack}>
          {t.back}
        </Button>

        <Button
          variant="contained"
          onClick={handleNext}
          disabled={activeStep === WIZARD_STEP_KEYS.length - 1}
        >
          {activeStep === WIZARD_STEP_KEYS.length - 1 ? t.complete : t.next}
        </Button>
      </Box>
    </Paper>
  );
}
