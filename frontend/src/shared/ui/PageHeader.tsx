import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {
  eyebrowSx,
  pageHeadSx,
  pageSubtitleSx,
  pageTitleSx,
} from "../styles/common";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: PageHeaderProps) {
  return (
    <Box sx={pageHeadSx}>
      <Typography sx={eyebrowSx}>{eyebrow}</Typography>
      <Typography component="h1" sx={pageTitleSx}>
        {title}
      </Typography>
      {subtitle && <Typography sx={pageSubtitleSx}>{subtitle}</Typography>}
    </Box>
  );
}
