// organisms/MultiStepForm.tsx

import { useState } from "react";
import { Box, Button, Paper, Step, StepLabel, Stepper } from "@mui/material";

import AbilityStep from "../molecules/AbilityStep";
import TalentStep from "../molecules/TalentStep";

const steps = ["Abilities", "Talents", "Powers"];

export default function MultiStepForm() {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = () => setActiveStep((prev) => prev + 1);

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const renderStep = () => {
    switch (activeStep) {
      case 0:
        return <AbilityStep />;
      case 1:
        return <TalentStep />;

      default:
        return null;
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        height: "100%",
        p: 4,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((step) => (
          <Step key={step}>
            <StepLabel>{step}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Box sx={{ flex: 1 }}>{renderStep()}</Box>

      <Box
        sx={{
          mt: 4,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Button disabled={activeStep === 0} onClick={handleBack}>
          Back
        </Button>

        <Button variant="contained" onClick={handleNext}>
          {activeStep === steps.length - 1 ? "Submit" : "Next"}
        </Button>
      </Box>
    </Paper>
  );
}
