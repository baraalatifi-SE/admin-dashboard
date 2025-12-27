import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MuiDrawer from "@mui/material/Drawer";
import { styled, useTheme } from "@mui/material/styles";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Diversity3Icon from "@mui/icons-material/Diversity3";
import ReceiptIcon from "@mui/icons-material/Receipt";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import HelpCenterIcon from "@mui/icons-material/HelpCenter";
import BarChartIcon from "@mui/icons-material/BarChart";
import PieChartIcon from "@mui/icons-material/PieChart";
import TroubleshootIcon from "@mui/icons-material/Troubleshoot";
import RadarIcon from "@mui/icons-material/Radar";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import { useNavigate, useLocation } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";

const drawerWidth = 260;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": {
          ...openedMixin(theme),
          background:
            theme.palette.mode === "dark"
              ? "linear-gradient(180deg, rgba(15, 15, 25, 0.95) 0%, rgba(25, 25, 40, 0.95) 100%)"
              : "linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(245, 245, 250, 0.95) 100%)",
          backdropFilter: "blur(20px)",
          borderRight: `1px solid ${
            theme.palette.mode === "dark"
              ? "rgba(139, 92, 246, 0.1)"
              : "rgba(139, 92, 246, 0.15)"
          }`,
          boxShadow:
            theme.palette.mode === "dark"
              ? "4px 0 24px rgba(0, 0, 0, 0.5)"
              : "4px 0 24px rgba(0, 0, 0, 0.1)",
        },
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": {
          ...closedMixin(theme),
          background:
            theme.palette.mode === "dark"
              ? "linear-gradient(180deg, rgba(15, 15, 25, 0.95) 0%, rgba(25, 25, 40, 0.95) 100%)"
              : "linear-gradient(180deg, rgba(255, 255, 255, 0.95) 0%, rgba(245, 245, 250, 0.95) 100%)",
          backdropFilter: "blur(20px)",
          borderRight: `1px solid ${
            theme.palette.mode === "dark"
              ? "rgba(139, 92, 246, 0.1)"
              : "rgba(139, 92, 246, 0.15)"
          }`,
          boxShadow:
            theme.palette.mode === "dark"
              ? "4px 0 24px rgba(0, 0, 0, 0.5)"
              : "4px 0 24px rgba(0, 0, 0, 0.1)",
        },
      },
    },
  ],
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(0, 2),
  ...theme.mixins.toolbar,
  borderBottom: `1px solid ${
    theme.palette.mode === "dark"
      ? "rgba(139, 92, 246, 0.1)"
      : "rgba(139, 92, 246, 0.15)"
  }`,
}));

const Logo = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "12px",
  fontWeight: 700,
  fontSize: "20px",
  background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
});

const SectionHeader = styled(Typography)(({ theme }) => ({
  fontSize: "11px",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "1px",
  color:
    theme.palette.mode === "dark"
      ? "rgba(139, 92, 246, 0.7)"
      : "rgba(139, 92, 246, 0.8)",
  padding: theme.spacing(2, 2.5, 1, 2.5),
  marginTop: theme.spacing(1),
}));

const StyledListItemButton = styled(ListItemButton)(({ theme, isActive }) => ({
  minHeight: 48,
  margin: "4px 8px",
  borderRadius: "12px",
  padding: theme.spacing(1.2, 2),
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: isActive
      ? "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)"
      : "transparent",
    opacity: isActive ? 1 : 0,
    transition: "opacity 0.3s ease",
  },
  border: isActive
    ? `1px solid ${
        theme.palette.mode === "dark"
          ? "rgba(139, 92, 246, 0.4)"
          : "rgba(139, 92, 246, 0.3)"
      }`
    : "1px solid transparent",
  backgroundColor: isActive
    ? theme.palette.mode === "dark"
      ? "rgba(139, 92, 246, 0.1)"
      : "rgba(139, 92, 246, 0.08)"
    : "transparent",
  "&:hover": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(139, 92, 246, 0.15)"
        : "rgba(139, 92, 246, 0.1)",
    transform: "translateX(4px)",
    border: `1px solid ${
      theme.palette.mode === "dark"
        ? "rgba(139, 92, 246, 0.3)"
        : "rgba(139, 92, 246, 0.25)"
    }`,
    "&::before": {
      opacity: 1,
    },
  },
}));

const StyledListItemIcon = styled(ListItemIcon)(({ isActive }) => ({
  minWidth: 0,
  marginRight: "16px",
  justifyContent: "center",
  color: isActive ? "#8b5cf6" : "inherit",
  position: "relative",
  zIndex: 1,
  "& .MuiSvgIcon-root": {
    fontSize: "22px",
    transition: "all 0.3s ease",
    filter: isActive
      ? "drop-shadow(0 2px 8px rgba(139, 92, 246, 0.4))"
      : "none",
  },
}));

const StyledListItemText = styled(ListItemText)(({ isActive, theme }) => ({
  position: "relative",
  zIndex: 1,
  "& .MuiTypography-root": {
    fontWeight: isActive ? 600 : 500,
    fontSize: "14px",
    color: isActive
      ? theme.palette.mode === "dark"
        ? "#ffffff"
        : "#1a1a1a"
      : theme.palette.mode === "dark"
      ? "rgba(255, 255, 255, 0.7)"
      : "rgba(0, 0, 0, 0.7)",
  },
}));

function SideBar({ open, handleDrawerClose }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  // Organized menu sections
  const menuSections = [
    {
      title: "Main",
      items: [
        {
          text: "Dashboard",
          icon: <DashboardIcon />,
          path: "/",
        },
      ],
    },
    {
      title: "Management",
      items: [
        {
          text: "Profile Form",
          icon: <AccountBoxIcon />,
          path: "/form",
        },
        {
          text: "Manage Teams",
          icon: <Diversity3Icon />,
          path: "/team",
        },

        {
          text: "Invoices",
          icon: <ReceiptIcon />,
          path: "/invoices",
        },
      ],
    },
    {
      title: "Pages",
      items: [
        {
          text: "Calendar",
          icon: <CalendarMonthIcon />,
          path: "/calender",
        },
        {
          text: "FAQ",
          icon: <HelpCenterIcon />,
          path: "/faq",
        },
      ],
    },
    {
      title: "Analytics",
      items: [
        {
          text: "Bar Chart",
          icon: <BarChartIcon />,
          path: "/bar",
        },
        {
          text: "Pie Chart",
          icon: <PieChartIcon />,
          path: "/pie",
        },
        {
          text: "Line Chart",
          icon: <TroubleshootIcon />,
          path: "/line",
        },
        {
          text: "Performance",
          icon: <RadarIcon />,
          path: "/performance",
        },
      ],
    },
  ];

  const renderMenuItem = (item) => {
    const isActive = location.pathname === item.path;

    return (
      <Tooltip
        key={item.text}
        title={!open ? item.text : ""}
        placement="right"
        arrow
      >
        <ListItem disablePadding sx={{ display: "block" }}>
          <StyledListItemButton
            isActive={isActive}
            onClick={() => navigate(item.path)}
            sx={{
              justifyContent: open ? "initial" : "center",
            }}
          >
            <StyledListItemIcon isActive={isActive}>
              {item.icon}
            </StyledListItemIcon>
            <StyledListItemText
              isActive={isActive}
              primary={item.text}
              sx={{
                opacity: open ? 1 : 0,
              }}
            />
          </StyledListItemButton>
        </ListItem>
      </Tooltip>
    );
  };

  return (
    <Drawer variant="permanent" open={open}>
      <DrawerHeader>
        {open && (
          <Logo>
            <DashboardIcon sx={{ fontSize: 28, color: "#8b5cf6" }} />
            <span>Admin</span>
          </Logo>
        )}
        <IconButton
          onClick={handleDrawerClose}
          sx={{
            color: theme.palette.mode === "dark" ? "#8b5cf6" : "#8b5cf6",
            "&:hover": {
              backgroundColor:
                theme.palette.mode === "dark"
                  ? "rgba(139, 92, 246, 0.1)"
                  : "rgba(139, 92, 246, 0.08)",
            },
          }}
        >
          {theme.direction === "rtl" ? (
            <ChevronRightIcon />
          ) : (
            <ChevronLeftIcon />
          )}
        </IconButton>
      </DrawerHeader>

      <Box sx={{ overflow: "auto", mt: 1 }}>
        {menuSections.map((section, index) => (
          <Box key={section.title}>
            {open && <SectionHeader>{section.title}</SectionHeader>}
            <List sx={{ py: 0.5 }}>
              {section.items.map((item) => renderMenuItem(item))}
            </List>
            {index < menuSections.length - 1 && (
              <Divider
                sx={{
                  borderColor:
                    theme.palette.mode === "dark"
                      ? "rgba(139, 92, 246, 0.1)"
                      : "rgba(139, 92, 246, 0.15)",
                  mx: 2,
                  my: 1,
                }}
              />
            )}
          </Box>
        ))}
      </Box>
    </Drawer>
  );
}

export default SideBar;
