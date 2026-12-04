import React from "react";
import { Grid } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import { AppType } from "../../contexts/AppContext";
import MultiStepForm from "../organisms/MultiStepForm";
import SummaryPanel from "../organisms/SummaryPanel";
import IHero from "../../models/hero";

export default function QuoteJourneyPage() {
  const methods = useForm<IHero>({
    mode: "onChange",
    defaultValues: {
      name: "",
      alias: "",
      team: "",
      motivation: "",
      // ABILITIES
      agility: 0,
      intellect: 0,
      might: 0,
      perception: 0,
      thoughness: 0,
      willpower: 0,
      // TALENTS
      academics: 0,
      charm: 0,
      command: 0,
      covert: 0,
      investigation: 0,
      medicine: 0,
      professional: 0,
      science: 0,
      streetwise: 0,
      survival: 0,
      technology: 0,
      vehicles: 0,
      // POWERS
      powers: [],
      // PERKS
      perks: [],
      // FLAWS
      flaws: [],
      // GEAR
      gear: [],
      edge: 0,
      health: 0,
      resolve: 0,
      heroPoints: 0,
      notes: "",
      description: "",
      details: "",
      connections: "",
      origin: "",
    },
  });

  return (
    <FormProvider {...methods}>
      <Grid container sx={{ height: "100vh" }}>
        <Grid
          size={6}
          sx={{
            overflowY: "auto",
            p: 4,
          }}
        >
          <MultiStepForm />
        </Grid>

        <Grid
          size={6}
          sx={{
            position: "sticky",
            top: 0,
            height: "100vh",
            p: 4,
            bgcolor: "grey.50",
            borderLeft: 1,
            borderColor: "divider",
          }}
        >
          <SummaryPanel />
        </Grid>
      </Grid>
    </FormProvider>
  );
}
