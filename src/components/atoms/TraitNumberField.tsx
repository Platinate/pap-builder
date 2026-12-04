import React from "react";
import { TextField } from "@mui/material";
import { Controller, FieldPath, useFormContext } from "react-hook-form";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";
import { clampRank } from "../../utils/heroCalculations";

type TraitNumberFieldProps = {
  name: FieldPath<IHero>;
  label: string;
  limit: number;
  min?: number;
};

const TraitNumberField: React.FC<TraitNumberFieldProps> = ({
  name,
  label,
  limit,
  min = 0,
}) => {
  const { control } = useFormContext<IHero>();
  const { t } = useTranslation();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <TextField
          {...field}
          value={field.value ?? 0}
          type="number"
          label={label}
          helperText={t.maxRank(limit)}
          fullWidth
          slotProps={{
            htmlInput: {
              min,
              max: limit,
            },
          }}
          onChange={(e) => {
            const raw = e.target.value;
            const parsed = raw === "" ? min : parseInt(raw, 10);
            field.onChange(clampRank(parsed, limit, min));
          }}
        />
      )}
    />
  );
};

export default TraitNumberField;
