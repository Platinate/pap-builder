import React, { useState } from "react";
import {
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useFieldArray, useFormContext } from "react-hook-form";
import { useTranslation } from "../../i18n/useTranslation";
import IHero from "../../models/hero";

const GearsStep: React.FC = () => {
  const { t } = useTranslation();
  const { control } = useFormContext<IHero>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "gear",
  });

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [cost, setCost] = useState(0);

  const handleAddGear = () => {
    if (!name.trim()) return;
    append({
      name: name.trim(),
      description: description.trim(),
      cost: Math.max(0, cost),
    });
    setName("");
    setDescription("");
    setCost(0);
  };

  return (
    <Stack spacing={2.5}>
      <Stack spacing={2.25}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
          <TextField
            label={t.gears.nameLabel}
            size="small"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <TextField
            label={t.gears.costLabel}
            type="number"
            size="small"
            sx={{ width: { xs: "100%", sm: 140 } }}
            value={cost}
            slotProps={{ htmlInput: { min: 0 } }}
            onChange={(e) => {
              const parsed = parseInt(e.target.value, 10);
              setCost(Number.isNaN(parsed) ? 0 : Math.max(0, parsed));
            }}
          />
        </Stack>
        <TextField
          label={t.gears.descriptionLabel}
          size="small"
          fullWidth
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Button
          variant="contained"
          onClick={handleAddGear}
          disabled={!name.trim()}
          sx={{ alignSelf: "flex-start" }}
        >
          {t.gears.addButton}
        </Button>
      </Stack>

      {fields.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          {t.gears.empty}
        </Typography>
      ) : (
        <Stack spacing={2.25}>
          {fields.map((field, index) => (
            <Card key={field.id} variant="outlined">
              <CardContent>
                <Stack
                  direction="row"
                  sx={{ justifyContent: "space-between", alignItems: "center" }}
                >
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Typography variant="subtitle1" fontWeight={600}>
                      {field.name}
                    </Typography>
                    <Chip
                      size="small"
                      label={
                        field.cost > 0
                          ? `${field.cost} ${t.hpShort}`
                          : t.gears.mundane
                      }
                      variant="outlined"
                    />
                  </Stack>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => remove(index)}
                  >
                    {t.remove}
                  </Button>
                </Stack>
                {field.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 1 }}
                  >
                    {field.description}
                  </Typography>
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Stack>
  );
};

export default GearsStep;
