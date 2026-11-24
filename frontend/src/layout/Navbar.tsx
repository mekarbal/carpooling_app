import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Typography from "@mui/material/Typography";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useAuth } from "../features/auth/useAuth";
import {
  brandMarkSx,
  brandSx,
  brandTextSx,
  burgerSx,
  drawerBodySx,
  drawerCtaSx,
  drawerDividerSx,
  drawerFooterSx,
  drawerHeaderSx,
  drawerLinkSx,
  drawerPaperSx,
  drawerSectionLabelSx,
  navCtaSx,
  navGhostStyle,
  navInnerSx,
  navLinkStyle,
  navLinksSx,
  navMobileSx,
  navRightSx,
  navSx,
} from "./styles";
import { Wrap } from "../shared/ui";
import LanguageSwitcher from "../features/language/components/LanguageSwitcher";
import NotificationBell from "../features/notifications/components/NotificationBell";

const NavItem = styled(NavLink)(navLinkStyle);
const GhostButton = styled("button")(navGhostStyle);
const GhostLink = styled(Link)(navGhostStyle);
const DrawerItem = styled(NavLink)(drawerLinkSx);
const DrawerButton = styled("button")(drawerLinkSx);

export default function Navbar() {
  const { t } = useTranslation();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => setIsMenuOpen(false), [location.pathname]);

  const closeMenu = () => setIsMenuOpen(false);
  const handleLogout = () => {
    closeMenu();
    logout();
    navigate("/connexion");
  };

  return (
    <Box component="nav" sx={navSx}>
      <Wrap sx={navInnerSx}>
        <Box component={Link} to="/" sx={brandSx}>
          <Box sx={brandMarkSx}>WM</Box>
          <Typography sx={brandTextSx}>WasalniM3ak</Typography>
        </Box>

        <Box sx={navLinksSx}>
          <NavItem to="/recherche">{t("nav.search")}</NavItem>
          {isAuthenticated && (
            <>
              <NavItem to="/publier">{t("nav.publishTrip")}</NavItem>
              <NavItem to="/mes-trajets">{t("nav.myTrips")}</NavItem>
              <NavItem to="/mes-reservations">{t("nav.myBookings")}</NavItem>
            </>
          )}
        </Box>

        <Box sx={navRightSx}>
          {isAuthenticated ? (
            <>
              <NotificationBell />
              <GhostLink to="/profil">{user?.name}</GhostLink>
              <GhostButton type="button" onClick={handleLogout}>
                {t("nav.logout")}
              </GhostButton>
            </>
          ) : (
            <>
              <GhostLink to="/connexion">{t("nav.login")}</GhostLink>
              <Box component={Link} to="/inscription" sx={navCtaSx}>
                {t("nav.register")}
              </Box>
            </>
          )}
          <LanguageSwitcher />
        </Box>

        <Box sx={navMobileSx}>
          {isAuthenticated && <NotificationBell />}
          <Box
            component="button"
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label={t("nav.openMenu")}
            aria-expanded={isMenuOpen}
            sx={burgerSx}
          >
            <MenuIcon fontSize="small" />
          </Box>
        </Box>
      </Wrap>

      <Drawer
        anchor="right"
        open={isMenuOpen}
        onClose={closeMenu}
        PaperProps={{ sx: drawerPaperSx }}
      >
        <Box sx={drawerHeaderSx}>
          <Typography sx={brandTextSx}>WasalniM3ak</Typography>
          <Box
            component="button"
            type="button"
            onClick={closeMenu}
            aria-label={t("nav.closeMenu")}
            sx={burgerSx}
          >
            <CloseIcon fontSize="small" />
          </Box>
        </Box>

        <Box sx={drawerBodySx}>
          <DrawerItem to="/recherche">{t("nav.search")}</DrawerItem>
          {isAuthenticated ? (
            <>
              <DrawerItem to="/publier">{t("nav.publishTrip")}</DrawerItem>
              <DrawerItem to="/mes-trajets">{t("nav.myTrips")}</DrawerItem>
              <DrawerItem to="/mes-reservations">
                {t("nav.myBookings")}
              </DrawerItem>
              <Box sx={drawerDividerSx} />
              <Typography sx={drawerSectionLabelSx}>
                {t("nav.account")}
              </Typography>
              <DrawerItem to="/profil">{user?.name}</DrawerItem>
              <DrawerButton type="button" onClick={handleLogout}>
                {t("nav.logout")}
              </DrawerButton>
            </>
          ) : (
            <>
              <Box sx={drawerDividerSx} />
              <DrawerItem to="/connexion">{t("nav.login")}</DrawerItem>
              <Box component={Link} to="/inscription" sx={drawerCtaSx}>
                {t("nav.register")}
              </Box>
            </>
          )}
        </Box>

        <Box sx={drawerFooterSx}>
          <LanguageSwitcher />
        </Box>
      </Drawer>
    </Box>
  );
}
