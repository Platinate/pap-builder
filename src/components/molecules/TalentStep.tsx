import React, { useContext } from "react";
import { Grid } from "@mui/material";
import { TALENT_KEYS } from "../../constants";
import AppContext from "../../contexts/AppContext";
import { useTranslation } from "../../i18n/useTranslation";
import TraitNumberField from "../atoms/TraitNumberField";

const TalentStep: React.FC = () => {
  const { state } = useContext(AppContext);
  const { t } = useTranslation();
  const limit = state.budget.limit;

  return (
    <Grid container rowSpacing={2.5} columnSpacing={1.5}>
      {TALENT_KEYS.map((key) => (
        <Grid size={{ xs: 6, sm: 4 }} key={key}>
          <TraitNumberField
            name={key}
            label={t.talents[key]}
            limit={limit}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default TalentStep;
