import React from "react";
import { Stack, TextField } from "@mui/material";
import { useFormContext, Controller } from "react-hook-form";

const TalentStep = () => {
  const { control } = useFormContext();

  return (
    <Stack spacing={3}>
      <Controller
        name="academics"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="charm"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="command"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="covert"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="investigation"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="medicine"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="professional"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="science"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="streetwise"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="survival"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="technology"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
            fullWidth
            onChange={(e) => {
              const value = e.target.value;
              field.onChange(value === "" ? 0 : parseInt(value, 10));
            }}
          />
        )}
      />
      <Controller
        name="vehicles"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            type="number"
            label="First Name"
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

export default TalentStep;
