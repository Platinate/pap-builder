// organisms/SummaryPanel.tsx

import { Paper, Typography, Stack, Grid } from "@mui/material";
import { RadarChart } from "@mui/x-charts/RadarChart";
import { useContext, useMemo } from "react";
import { useWatch } from "react-hook-form";
import AppContext from "../../contexts/AppContext";
import IHero from "../../models/hero";

export default function SummaryPanel() {
  const context = useContext(AppContext);
  const values = useWatch<IHero>();

  const budgetTotal = useMemo(() => {
    let total = 0;

    total += values.agility ?? 0;
    total += values.intellect ?? 0;
    total += values.might ?? 0;
    total += values.perception ?? 0;
    total += values.thoughness ?? 0;
    total += values.willpower ?? 0;

    total += values.academics ?? 0;
    total += values.charm ?? 0;
    total += values.command ?? 0;
    total += values.covert ?? 0;
    total += values.investigation ?? 0;
    total += values.medicine ?? 0;
    total += values.professional ?? 0;
    total += values.science ?? 0;
    total += values.streetwise ?? 0;
    total += values.survival ?? 0;
    total += values.technology ?? 0;
    total += values.vehicles ?? 0;

    if (values.powers)
      total += values.powers.reduce((sum, p) => sum + p!.cost * p!.rank, 0);
    if (values.perks)
      total += values.perks.reduce((sum, p) => sum + (p.cost ?? 0), 0);
    if (values.flaws)
      total -= values.flaws.reduce((sum, f) => sum + (f.cost ?? 0), 0);

    return total;
  }, [values]);

  return (
    <Paper
      sx={{
        height: "100vh",
        p: 4,
        position: "sticky",
        top: 0,
      }}
    >
      <Typography variant="h4">Journey Summary</Typography>
      <Typography variant="h5">
        Budget: {budgetTotal} / {context.state.budget.budget}
      </Typography>
      <Grid container>
        <Grid size={6}>
          <RadarChart
            height={300}
            shape="circular"
            series={[
              {
                label: "Ability",
                data: [
                  values.agility,
                  values.intellect,
                  values.might,
                  values.perception,
                  values.thoughness,
                  values.willpower,
                ],
                fillArea: true,
              },
            ]}
            radar={{
              max: context.state?.budget?.limit ?? 8,
              metrics: [
                "Agility",
                "Intellect",
                "Might",
                "Perception",
                "Thoughness",
                "Willpower",
              ],
            }}
          />
        </Grid>
        <Grid size={6}>
          <RadarChart
            height={300}
            shape="circular"
            series={[
              {
                label: "Talents",
                data: [
                  values.academics,
                  values.charm,
                  values.command,
                  values.covert,
                  values.investigation,
                  values.medicine,
                  values.professional,
                  values.science,
                  values.streetwise,
                  values.survival,
                  values.technology,
                  values.vehicles,
                ],
                fillArea: true,
                color: "#19d251",
              },
            ]}
            radar={{
              max: context.state?.budget?.limit ?? 8,
              metrics: [
                "Academics",
                "Charm",
                "Command",
                "Covert",
                "Investigation",
                "Medicine",
                "Professional",
                "Science",
                "Streetwise",
                "Survival",
                "Technology",
                "Vehicles",
              ],
            }}
          />
        </Grid>
      </Grid>
      <Stack spacing={2} sx={{ mt: 3 }}>
        <Typography>Values: {JSON.stringify(values)}</Typography>
      </Stack>
      <Typography variant="h6">Powers</Typography>
    </Paper>
  );
}
