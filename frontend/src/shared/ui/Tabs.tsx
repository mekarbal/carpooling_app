import Box from "@mui/material/Box";
import { Mono } from "./primitives";
import { tabCountSx, tabSx, tabsRowSx } from "./styles";

export interface TabItem {
  key: string;
  label: string;
  count?: number;
}

interface TabsProps {
  items: readonly TabItem[];
  value: string;
  onChange: (key: string) => void;
}

export default function Tabs({ items, value, onChange }: TabsProps) {
  return (
    <Box sx={tabsRowSx} role="tablist">
      {items.map((item) => {
        const isActive = item.key === value;
        return (
          <Box
            key={item.key}
            component="button"
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.key)}
            sx={tabSx(isActive)}
          >
            {item.label}
            {item.count !== undefined && (
              <>
                {" "}
                <Mono sx={tabCountSx}>{item.count}</Mono>
              </>
            )}
          </Box>
        );
      })}
    </Box>
  );
}
