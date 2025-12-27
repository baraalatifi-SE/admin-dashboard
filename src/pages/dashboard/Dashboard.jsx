import React from "react";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useNavigate } from "react-router-dom";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import SpeedOutlinedIcon from "@mui/icons-material/SpeedOutlined";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import PeopleIcon from "@mui/icons-material/People";
import AssignmentIcon from "@mui/icons-material/Assignment";

// Styled Components
const PageWrapper = styled(Box)({
  padding: "24px",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)",
});

const HeroSection = styled(Box)({
  background:
    "linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.15) 100%)",
  backdropFilter: "blur(20px)",
  borderRadius: "24px",
  padding: "48px",
  marginBottom: "32px",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)",
    pointerEvents: "none",
  },
});

const HeroContent = styled(Box)({
  position: "relative",
  zIndex: 1,
  textAlign: "center",
});

const MainTitle = styled(Typography)({
  fontSize: "48px",
  fontWeight: 800,
  marginBottom: "16px",
  background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  letterSpacing: "-1px",
});

const HeroSubtitle = styled(Typography)({
  fontSize: "18px",
  color: "rgba(255, 255, 255, 0.6)",
  maxWidth: "600px",
  margin: "0 auto",
  lineHeight: 1.6,
});

const SectionTitle = styled(Typography)({
  fontSize: "24px",
  fontWeight: 700,
  color: "#ffffff",
  marginBottom: "24px",
  paddingLeft: "16px",
  borderLeft: "4px solid #8b5cf6",
});

const StatsContainer = styled(Box)({
  display: "flex",
  gap: "24px",
  marginBottom: "48px",
  flexWrap: "wrap",
  justifyContent: "center",
});

const StatCard = styled(Box)({
  flex: "1 1 250px",
  background: "rgba(20, 20, 20, 0.6)",
  backdropFilter: "blur(20px)",
  borderRadius: "20px",
  padding: "32px",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, transparent 100%)",
    opacity: 0,
    transition: "opacity 0.4s ease",
  },
  "&:hover": {
    transform: "translateY(-8px)",
    boxShadow: "0 20px 60px rgba(139, 92, 246, 0.3)",
    border: "1px solid rgba(139, 92, 246, 0.3)",
    "&::before": {
      opacity: 1,
    },
  },
});

const StatIconWrapper = styled(Box)({
  width: "56px",
  height: "56px",
  borderRadius: "16px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "16px",
  background:
    "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
  border: "2px solid rgba(139, 92, 246, 0.3)",
  "& .MuiSvgIcon-root": {
    display: "block",
    margin: "auto",
  },
});

const StatValue = styled(Typography)({
  fontSize: "36px",
  fontWeight: 800,
  background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
  marginBottom: "8px",
});

const StatLabel = styled(Typography)({
  fontSize: "14px",
  color: "rgba(255, 255, 255, 0.5)",
  fontWeight: 500,
});

const FeatureCard = styled(Box)({
  background: "rgba(20, 20, 20, 0.6)",
  backdropFilter: "blur(20px)",
  borderRadius: "20px",
  padding: "32px",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  height: "100%",
  cursor: "pointer",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  position: "relative",
  overflow: "hidden",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "linear-gradient(135deg, rgba(139, 92, 246, 0.15) 0%, rgba(59, 130, 246, 0.15) 100%)",
    opacity: 0,
    transition: "opacity 0.4s ease",
  },
  "&:hover": {
    transform: "translateY(-8px) scale(1.02)",
    boxShadow: "0 20px 60px rgba(139, 92, 246, 0.4)",
    border: "1px solid rgba(139, 92, 246, 0.4)",
    "&::before": {
      opacity: 1,
    },
  },
});

const FeatureIconWrapper = styled(Box)({
  width: "64px",
  height: "64px",
  borderRadius: "18px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  marginBottom: "20px",
  background:
    "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
  border: "2px solid rgba(139, 92, 246, 0.3)",
  position: "relative",
  zIndex: 1,
  transition: "all 0.4s ease",
  ".MuiSvgIcon-root": {
    fontSize: "32px",
    color: "#8b5cf6",
    transition: "all 0.4s ease",
    display: "block",
    margin: "auto",
  },
  "&:hover": {
    transform: "scale(1.1) rotate(5deg)",
    boxShadow: "0 8px 32px rgba(139, 92, 246, 0.4)",
  },
});

const FeatureTitle = styled(Typography)({
  fontSize: "20px",
  fontWeight: 700,
  color: "#ffffff",
  marginBottom: "12px",
  position: "relative",
  zIndex: 1,
});

const FeatureDescription = styled(Typography)({
  fontSize: "14px",
  color: "rgba(255, 255, 255, 0.5)",
  lineHeight: 1.6,
  position: "relative",
  zIndex: 1,
});

const FeatureBadge = styled(Box)({
  display: "inline-block",
  padding: "4px 12px",
  borderRadius: "8px",
  fontSize: "11px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  marginTop: "12px",
  background: "rgba(139, 92, 246, 0.2)",
  color: "#a78bfa",
  border: "1px solid rgba(139, 92, 246, 0.3)",
  position: "relative",
  zIndex: 1,
});

function Dashboard() {
  const navigate = useNavigate();

  const features = [
    {
      title: "Team Management",
      description:
        "Manage your team members, assign roles, and control access permissions across the platform.",
      icon: <GroupsOutlinedIcon />,
      path: "/team",
      badge: "Core",
    },
    {
      title: "Contact Directory",
      description:
        "Comprehensive contact management system with detailed information and communication history.",
      icon: <ContactsOutlinedIcon />,
      path: "/contact",
      badge: "Essential",
    },
    {
      title: "Invoice Management",
      description:
        "Track invoices, payments, and financial transactions with detailed reporting capabilities.",
      icon: <ReceiptOutlinedIcon />,
      path: "/invoices",
      badge: "Finance",
    },
    {
      title: "User Forms",
      description:
        "Create and manage user profiles with custom form fields and validation rules.",
      icon: <PersonOutlinedIcon />,
      path: "/form",
      badge: "Data Entry",
    },
    {
      title: "Calendar & Events",
      description:
        "Schedule meetings, track events, and manage your team's calendar in one place.",
      icon: <CalendarTodayOutlinedIcon />,
      path: "/calendar",
      badge: "Scheduling",
    },
    {
      title: "FAQ Center",
      description:
        "Browse frequently asked questions and find quick answers to common queries.",
      icon: <HelpOutlineOutlinedIcon />,
      path: "/faq",
      badge: "Support",
    },
    {
      title: "Bar Analytics",
      description:
        "Visualize data trends with interactive bar charts and comparative analysis tools.",
      icon: <BarChartOutlinedIcon />,
      path: "/bar",
      badge: "Analytics",
    },
    {
      title: "Timeline Charts",
      description:
        "Track performance metrics over time with detailed line chart visualizations.",
      icon: <TimelineOutlinedIcon />,
      path: "/line",
      badge: "Analytics",
    },
    {
      title: "Distribution Charts",
      description:
        "Analyze data distribution and proportions with interactive pie chart visualizations.",
      icon: <PieChartOutlineOutlinedIcon />,
      path: "/pie",
      badge: "Analytics",
    },
    {
      title: "Performance Monitor",
      description:
        "Real-time performance metrics and system health monitoring dashboard.",
      icon: <SpeedOutlinedIcon />,
      path: "/performance",
      badge: "Monitoring",
    },
  ];

  return (
    <PageWrapper>
      {/* Hero Section */}
      <HeroSection>
        <HeroContent>
          <DashboardOutlinedIcon
            sx={{
              fontSize: 64,
              color: "#8b5cf6",
              marginBottom: "16px",
              filter: "drop-shadow(0 8px 16px rgba(139, 92, 246, 0.4))",
            }}
          />
          <MainTitle>Admin Dashboard</MainTitle>
          <HeroSubtitle>
            Your central hub for managing teams, analytics, communications, and
            business operations. Everything you need to run your platform
            efficiently, all in one place.
          </HeroSubtitle>
        </HeroContent>
      </HeroSection>

      {/* Quick Stats */}
      <StatsContainer>
        <StatCard>
          <StatIconWrapper>
            <PeopleIcon sx={{ fontSize: 28, color: "#8b5cf6" }} />
          </StatIconWrapper>
          <StatValue>1,234</StatValue>
          <StatLabel>Total Users</StatLabel>
        </StatCard>

        <StatCard>
          <StatIconWrapper>
            <TrendingUpIcon sx={{ fontSize: 28, color: "#3b82f6" }} />
          </StatIconWrapper>
          <StatValue>89.2%</StatValue>
          <StatLabel>Growth Rate</StatLabel>
        </StatCard>

        <StatCard>
          <StatIconWrapper>
            <AssignmentIcon sx={{ fontSize: 28, color: "#8b5cf6" }} />
          </StatIconWrapper>
          <StatValue>342</StatValue>
          <StatLabel>Active Projects</StatLabel>
        </StatCard>

        <StatCard>
          <StatIconWrapper>
            <ReceiptOutlinedIcon sx={{ fontSize: 28, color: "#3b82f6" }} />
          </StatIconWrapper>
          <StatValue>$124K</StatValue>
          <StatLabel>Revenue (MTD)</StatLabel>
        </StatCard>
      </StatsContainer>

      {/* Features Grid */}
      <Box sx={{ marginBottom: "32px" }}>
        <SectionTitle>Platform Features</SectionTitle>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: "24px",
          }}
        >
          {features.map((feature, index) => (
            <FeatureCard key={index} onClick={() => navigate(feature.path)}>
              <FeatureIconWrapper>{feature.icon}</FeatureIconWrapper>
              <FeatureTitle>{feature.title}</FeatureTitle>
              <FeatureDescription>{feature.description}</FeatureDescription>
              <FeatureBadge>{feature.badge}</FeatureBadge>
            </FeatureCard>
          ))}
        </Box>
      </Box>
    </PageWrapper>
  );
}

export default Dashboard;
