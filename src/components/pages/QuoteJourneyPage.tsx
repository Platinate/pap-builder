import React, { useContext, useEffect } from "react";
import { Grid } from "@mui/material";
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
      <Grid container sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            overflowY: "auto",
            p: 1.5,
          }}
        >
          <MultiStepForm />
        </Grid>

        <Grid
          size={{ xs: 12, md: 6 }}
          sx={{
            position: { md: "sticky" },
            top: 0,
            height: { md: "100vh" },
            overflowY: "auto",
            p: 1.5,
            bgcolor: "background.default",
            borderLeft: { md: 1 },
            borderColor: "divider",
          }}
        >
          <SummaryPanel />
        </Grid>
      </Grid>
    </FormProvider>
  );
}
