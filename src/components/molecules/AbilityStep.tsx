import React from "react";
import { Stack, TextField } from "@mui/material";
import { useFormContext, Controller } from "react-hook-form";

const AbilityStep = () => {
  const { control } = useFormContext();

  return (
    <Stack spacing={3}>
      <Controller
        name="agility"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="Agility"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="intellect"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="Intellect"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="might"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="Might"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="perception"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="Perception"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="thoughness"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="Thoughness"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="willpower"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="Willpower"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
    </Stack>
  );
};

export default AbilityStep;
