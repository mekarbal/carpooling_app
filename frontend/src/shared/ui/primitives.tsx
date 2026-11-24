import type { ReactNode } from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { eyebrowSx, panelSx, wrapSx } from "../styles/common";
import {
  avatarSx,
  monoSx,
  seatsBadgeSx,
  starsSx,
  statusPillSx,
} from "./styles";
import { initialsOf } from "../utils/initials";

export const Wrap = styled(Box)(wrapSx);

export const Panel = styled(Box)(panelSx);

export const Mono = styled("span")(monoSx);

export function Eyebrow({ children }: { children: ReactNode }) {
  return <Typography sx={eyebrowSx}>{children}</Typography>;
}

export function StatusPill({
  status,
  children,
}: {
  status: string;
  children: ReactNode;
}) {
  return (
    <Box component="span" sx={statusPillSx(status)}>
      {children}
    </Box>
  );
}

export function SeatsBadge({
  low,
  children,
}: {
  low: boolean;
  children: ReactNode;
}) {
  return (
    <Box component="span" sx={seatsBadgeSx(low)}>
      {children}
    </Box>
  );
}

export function InitialsAvatar({
  name,
  size = 46,
}: {
  name?: string;
  size?: number;
}) {
  return <Box sx={avatarSx(size)}>{initialsOf(name)}</Box>;
}

export function Stars({ rating }: { rating?: number }) {
  return (
    <Box component="span" sx={starsSx}>
      {rating || 0}
    </Box>
  );
}
