import React, { useContext, useEffect } from "react";
import { Box, Grid } from "@mui/material";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import AppContext from "../../contexts/AppContext";
import IHero, { DEFAULT_HERO } from "../../models/hero";
import { calculateDerivedStats } from "../../utils/heroCalculations";
import MultiStepForm from "../organisms/MultiStepForm";
import SummaryPanel from "../organisms/SummaryPanel";

export default function QuoteJourneyPage() {
  const { state } = useContext(AppContext);
  const methods = useForm<IHero>({
    mode: "onChange",
    defaultValues: DEFAULT_HERO,
  });

  const watchedValues = useWatch({ control: methods.control });

  useEffect(() => {
    const derived = calculateDerivedStats(watchedValues, state.budget);

    if (watchedValues.edge !== derived.edge) {
      methods.setValue("edge", derived.edge);
    }
    if (watchedValues.health !== derived.health) {
      methods.setValue("health", derived.health);
    }
    if (watchedValues.resolve !== derived.resolve) {
      methods.setValue("resolve", derived.resolve);
    }
    if (watchedValues.heroPoints !== derived.heroPointsSpent) {
      methods.setValue("heroPoints", derived.heroPointsSpent);
    }
  }, [watchedValues, state.budget, methods]);

  return (
    <FormProvider {...methods}>
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "background.default",
          px: { xs: 1.5, lg: 2.5 },
          py: { xs: 1.5, lg: 2.5 },
        }}
      >
        <Grid
          container
          spacing={2}
          sx={{
            maxWidth: 1440,
            mx: "auto",
            alignItems: "flex-start",
          }}
        >
          <Grid size={{ xs: 12, lg: 6 }}>
            <MultiStepForm />
          </Grid>

          <Grid
            size={{ xs: 12, lg: 6 }}
            sx={{
              position: { lg: "sticky" },
              top: { lg: 20 },
              maxHeight: { lg: "calc(100vh - 40px)" },
              overflowY: { lg: "auto" },
            }}
          >
            <SummaryPanel />
          </Grid>
        </Grid>
      </Box>
    </FormProvider>
  );
}
