import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import Typography from "@mui/material/Typography";
import {
  fieldErrorSx,
  fieldInputSx,
  fieldLabelSx,
  fieldWrapperSx,
} from "./styles";

interface FormFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  type?: string;
  placeholder?: string;
  multiline?: boolean;
  rows?: number;
  min?: number;
  max?: number;
  step?: number;
}

export default function FormField<T extends FieldValues>({
  name,
  control,
  label,
  type = "text",
  placeholder,
  multiline,
  rows = 3,
  min,
  max,
  step,
}: FormFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <Box sx={fieldWrapperSx}>
          <Typography component="label" htmlFor={field.name} sx={fieldLabelSx}>
            {label}
          </Typography>
          <InputBase
            {...field}
            id={field.name}
            value={field.value ?? ""}
            type={type}
            placeholder={placeholder}
            multiline={multiline}
            minRows={multiline ? rows : undefined}
            inputProps={{ min, max, step }}
            sx={fieldInputSx(Boolean(error))}
          />
          {error && <Typography sx={fieldErrorSx}>{error.message}</Typography>}
        </Box>
      )}
    />
  );
}
