import type { MouseEvent } from "react";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import { useLanguage } from "../useLanguage";
import { languageSwitcherSx } from "../../../layout/styles";

export default function LanguageSwitcher() {
  const { current, changeLanguage } = useLanguage();

  const handleChange = (
    _event: MouseEvent<HTMLElement>,
    value: string | null,
  ) => {
    if (value) changeLanguage(value);
  };

  return (
    <ToggleButtonGroup
      value={current}
      exclusive
      onChange={handleChange}
      size="small"
      sx={languageSwitcherSx}
    >
      <ToggleButton value="fr">FR</ToggleButton>
      <ToggleButton value="en">EN</ToggleButton>
    </ToggleButtonGroup>
  );
}
