import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import MuiAppBar from "@mui/material/AppBar";
import { styled } from "@mui/material/styles";
import { alpha } from "@mui/material/styles";
import SearchIcon from "@mui/icons-material/Search";
import InputBase from "@mui/material/InputBase";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import Tooltip from "@mui/material/Tooltip";
import Badge from "@mui/material/Badge";
import Avatar from "@mui/material/Avatar";
// icons
import Person2OutlinedIcon from "@mui/icons-material/Person2Outlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import NotificationsNoneOutlinedIcon from "@mui/icons-material/NotificationsNoneOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";

const drawerWidth = 260;

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(135deg, rgba(15, 15, 25, 0.9) 0%, rgba(25, 25, 40, 0.9) 100%)"
      : "linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(245, 245, 250, 0.9) 100%)",
  backdropFilter: "blur(20px)",
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 4px 30px rgba(0, 0, 0, 0.3), 0 1px 0 rgba(139, 92, 246, 0.1)"
      : "0 4px 30px rgba(0, 0, 0, 0.1), 0 1px 0 rgba(139, 92, 246, 0.15)",
  borderBottom: `1px solid ${
    theme.palette.mode === "dark"
      ? "rgba(139, 92, 246, 0.1)"
      : "rgba(139, 92, 246, 0.15)"
  }`,
  transition: theme.transitions.create(["width", "margin"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  variants: [
    {
      props: ({ open }) => open,
      style: {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(["width", "margin"], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.enteringScreen,
        }),
      },
    },
  ],
}));

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "12px",
  backgroundColor:
    theme.palette.mode === "dark"
      ? alpha(theme.palette.common.white, 0.08)
      : alpha(theme.palette.common.black, 0.03),
  border: `1px solid ${
    theme.palette.mode === "dark"
      ? "rgba(139, 92, 246, 0.2)"
      : "rgba(139, 92, 246, 0.2)"
  }`,
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? alpha(theme.palette.common.white, 0.12)
        : "rgba(139, 92, 246, 0.05)",
    borderColor:
      theme.palette.mode === "dark"
        ? "rgba(139, 92, 246, 0.4)"
        : "rgba(139, 92, 246, 0.4)",
  },
  "&:focus-within": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? alpha(theme.palette.common.white, 0.15)
        : "rgba(139, 92, 246, 0.08)",
    borderColor: "#8b5cf6",
    boxShadow: `0 0 0 3px ${
      theme.palette.mode === "dark"
        ? "rgba(139, 92, 246, 0.15)"
        : "rgba(139, 92, 246, 0.2)"
    }`,
  },
  marginLeft: theme.spacing(3),
  width: "300px",
  [theme.breakpoints.down("sm")]: {
    width: "200px",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color:
    theme.palette.mode === "dark"
      ? "rgba(139, 92, 246, 0.7)"
      : "rgba(139, 92, 246, 0.8)",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1.2, 1.2, 1.2, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    width: "100%",
    fontSize: "14px",
  },
}));

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  color:
    theme.palette.mode === "dark"
      ? "rgba(255, 255, 255, 0.8)"
      : "rgba(0, 0, 0, 0.7)",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(139, 92, 246, 0.15)"
        : "rgba(139, 92, 246, 0.12)",
    color: "#8b5cf6",
    transform: "scale(1.05)",
  },
  "&:active": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(139, 92, 246, 0.25)"
        : "rgba(139, 92, 246, 0.2)",
    transform: "scale(0.98)",
  },
}));

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    backgroundColor: "#8b5cf6",
    color: "#ffffff",
    boxShadow: `0 0 0 2px ${
      theme.palette.mode === "dark" ? "#1a1a2e" : "#ffffff"
    }, ${
      theme.palette.mode === "dark"
        ? "0 2px 8px rgba(139, 92, 246, 0.3)"
        : "0 2px 8px rgba(139, 92, 246, 0.4)"
    }`,
  },
}));

const UserAvatar = styled(Avatar)(({ theme }) => ({
  width: 36,
  height: 36,
  background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
  border: `2px solid ${
    theme.palette.mode === "dark"
      ? "rgba(139, 92, 246, 0.3)"
      : "rgba(139, 92, 246, 0.25)"
  }`,
  cursor: "pointer",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "scale(1.1)",
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 4px 20px rgba(139, 92, 246, 0.4)"
        : "0 4px 20px rgba(139, 92, 246, 0.5)",
    border: `2px solid ${
      theme.palette.mode === "dark"
        ? "rgba(139, 92, 246, 0.5)"
        : "rgba(139, 92, 246, 0.4)"
    }`,
  },
  "&:active": {
    transform: "scale(1.05)",
  },
}));

function TopBar({ open, handleDrawerOpen, setMode }) {
  const theme = useTheme();

  const handleModeToggle = () => {
    const newMode = theme.palette.mode === "light" ? "dark" : "light";
    localStorage.setItem("currentMode", newMode);
    setMode(newMode);
  };

  return (
    <AppBar position="fixed" open={open}>
      <Toolbar sx={{ minHeight: { xs: 64, sm: 70 } }}>
        <Tooltip title="Open Menu" arrow>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={[
              {
                marginRight: 2,
                color:
                  theme.palette.mode === "dark"
                    ? "rgba(255, 255, 255, 0.8)"
                    : "rgba(0, 0, 0, 0.7)",
                transition: "all 0.3s ease",
                "&:hover": {
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(139, 92, 246, 0.15)"
                      : "rgba(139, 92, 246, 0.12)",
                  color: "#8b5cf6",
                  transform: "scale(1.05)",
                },
                "&:active": {
                  backgroundColor:
                    theme.palette.mode === "dark"
                      ? "rgba(139, 92, 246, 0.25)"
                      : "rgba(139, 92, 246, 0.2)",
                  transform: "scale(0.98)",
                },
              },
              open && { display: "none" },
            ]}
          >
            <MenuIcon />
          </IconButton>
        </Tooltip>

        <Search>
          <SearchIconWrapper>
            <SearchIcon sx={{ fontSize: 20 }} />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search anything..."
            inputProps={{ "aria-label": "search" }}
          />
        </Search>

        <Box flexGrow={1} />

        <Stack direction="row" spacing={1} alignItems="center">
          <Tooltip
            title={theme.palette.mode === "light" ? "Light Mode" : "Dark Mode"}
            arrow
          >
            <StyledIconButton
              onClick={handleModeToggle}
              aria-label="toggle theme"
            >
              {theme.palette.mode === "light" ? (
                <LightModeOutlinedIcon />
              ) : (
                <DarkModeOutlinedIcon />
              )}
            </StyledIconButton>
          </Tooltip>

          <Tooltip title="Notifications" arrow>
            <StyledIconButton aria-label="notifications">
              <StyledBadge badgeContent={4} color="primary">
                <NotificationsNoneOutlinedIcon />
              </StyledBadge>
            </StyledIconButton>
          </Tooltip>

          <Tooltip title="Settings" arrow>
            <StyledIconButton aria-label="settings">
              <SettingsOutlinedIcon />
            </StyledIconButton>
          </Tooltip>

          <Tooltip title="Profile" arrow>
            <Box sx={{ ml: 1 }}>
              <UserAvatar>
                <Person2OutlinedIcon />
              </UserAvatar>
            </Box>
          </Tooltip>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default TopBar;
