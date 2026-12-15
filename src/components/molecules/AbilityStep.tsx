import React, { useContext } from "react";
import { Grid } from "@mui/material";
import { ABILITY_KEYS } from "../../constants";
import AppContext from "../../contexts/AppContext";
import { useTranslation } from "../../i18n/useTranslation";
import TraitNumberField from "../atoms/TraitNumberField";

const AbilityStep: React.FC = () => {
  const { state } = useContext(AppContext);
  const { t } = useTranslation();
  const limit = state.budget.limit;

  return (
    <Grid container spacing={1.5}>
      {ABILITY_KEYS.map((key) => (
        <Grid size={{ xs: 12, sm: 6 }} key={key}>
          <TraitNumberField
            name={key}
            label={t.abilities[key]}
            limit={limit}
            variant="card"
            costMultiplier={1}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default AbilityStep;
