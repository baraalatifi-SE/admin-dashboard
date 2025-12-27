import React from "react";
import { ResponsiveRadar } from "@nivo/radar";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import RadarIcon from "@mui/icons-material/Radar";

const data = [
  {
    metric: "Performance",
    "Team A": 85,
    "Team B": 92,
    "Team C": 78,
  },
  {
    metric: "Quality",
    "Team A": 90,
    "Team B": 85,
    "Team C": 88,
  },
  {
    metric: "Innovation",
    "Team A": 75,
    "Team B": 88,
    "Team C": 95,
  },
  {
    metric: "Efficiency",
    "Team A": 88,
    "Team B": 80,
    "Team C": 85,
  },
  {
    metric: "Collaboration",
    "Team A": 92,
    "Team B": 90,
    "Team C": 87,
  },
  {
    metric: "Customer Satisfaction",
    "Team A": 87,
    "Team B": 93,
    "Team C": 90,
  },
];

const PageWrapper = styled(Box)({
  padding: "24px",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)",
});

const StyledContainer = styled(Box)({
  backgroundColor: "rgba(20, 20, 20, 0.6)",
  backdropFilter: "blur(20px)",
  borderRadius: "24px",
  padding: "0",
  maxWidth: "1600px",
  margin: "0 auto",
  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  overflow: "hidden",
});

const HeaderSection = styled(Box)({
  background:
    "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)",
  padding: "40px 48px",
  borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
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
      "radial-gradient(circle at 30% 50%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)",
    pointerEvents: "none",
  },
});

const HeaderContent = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "24px",
  position: "relative",
  zIndex: 1,
});

const IconWrapper = styled(Box)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: "72px",
  height: "72px",
  borderRadius: "20px",
  background:
    "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
  border: "2px solid rgba(139, 92, 246, 0.3)",
  boxShadow: "0 8px 32px rgba(139, 92, 246, 0.2)",
  transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    transform: "translateY(-4px) scale(1.05)",
    boxShadow: "0 12px 48px rgba(139, 92, 246, 0.4)",
    background:
      "linear-gradient(135deg, rgba(139, 92, 246, 0.3) 0%, rgba(59, 130, 246, 0.3) 100%)",
  },
});

const TitleWrapper = styled(Box)({
  flex: 1,
});

const StyledTitle = styled(Typography)({
  color: "#ffffff",
  fontWeight: 700,
  fontSize: "36px",
  letterSpacing: "-0.5px",
  marginBottom: "8px",
  background: "linear-gradient(135deg, #ffffff 0%, #a78bfa 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
});

const Subtitle = styled(Typography)({
  color: "rgba(255, 255, 255, 0.5)",
  fontSize: "15px",
  fontWeight: 400,
  letterSpacing: "0.2px",
});

const ChartSection = styled(Box)({
  padding: "48px",
});

const ChartWrapper = styled(Box)({
  minHeight: "700px",
  backgroundColor: "rgba(0, 0, 0, 0.3)",
  borderRadius: "20px",
  padding: "40px",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  boxShadow:
    "0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
  position: "relative",
  overflow: "hidden",
  backdropFilter: "blur(20px)",
  display: "flex",
  flexDirection: "column",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "radial-gradient(circle at 10% 20%, rgba(139, 92, 246, 0.08) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(59, 130, 246, 0.08) 0%, transparent 40%)",
    borderRadius: "20px",
    pointerEvents: "none",
  },
});

const LegendBox = styled(Box)({
  display: "flex",
  gap: "32px",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "24px",
  flexWrap: "wrap",
  padding: "24px 0 0 0",
  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
});

const LegendItem = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  padding: "8px 0px",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  opacity: 0.85,
  "&:hover": {
    opacity: 1,
    transform: "translateY(-2px)",
  },
});

const LegendColor = styled(Box)({
  width: "32px",
  height: "4px",
  borderRadius: "2px",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
});

const LegendLabel = styled(Typography)({
  color: "rgba(255, 255, 255, 0.8)",
  fontSize: "14px",
  fontWeight: 500,
  letterSpacing: "0.3px",
  transition: "all 0.3s ease",
});

const teams = [
  { id: "Team A", color: "#8b5cf6" },
  { id: "Team B", color: "#3b82f6" },
  { id: "Team C", color: "#10b981" },
];

function Performance() {
  return (
    <PageWrapper>
      <StyledContainer>
        <HeaderSection>
          <HeaderContent>
            <IconWrapper>
              <RadarIcon sx={{ fontSize: 40, color: "#8b5cf6" }} />
            </IconWrapper>
            <TitleWrapper>
              <StyledTitle>Team Performance Analysis</StyledTitle>
              <Subtitle>
                Comprehensive comparison of team metrics across key performance
                indicators
              </Subtitle>
            </TitleWrapper>
          </HeaderContent>
        </HeaderSection>

        <ChartSection>
          <ChartWrapper>
            <Box
              sx={{
                flex: 1,
                minHeight: "550px",
                position: "relative",
                zIndex: 1,
              }}
            >
              <ResponsiveRadar
                data={data}
                keys={["Team A", "Team B", "Team C"]}
                indexBy="metric"
                maxValue={100}
                margin={{ top: 70, right: 80, bottom: 70, left: 80 }}
                curve="linearClosed"
                borderWidth={2}
                borderColor={{ from: "color" }}
                gridLevels={5}
                gridShape="circular"
                gridLabelOffset={36}
                enableDots={true}
                dotSize={10}
                dotColor={{ from: "color" }}
                dotBorderWidth={2}
                dotBorderColor={{ from: "color" }}
                enableDotLabel={false}
                colors={["#8b5cf6", "#3b82f6", "#10b981"]}
                fillOpacity={0.15}
                blendMode="multiply"
                animate={true}
                motionConfig="gentle"
                isInteractive={true}
                theme={{
                  background: "transparent",
                  text: {
                    fontSize: 12,
                    fill: "rgba(255, 255, 255, 0.7)",
                    fontWeight: 500,
                  },
                  grid: {
                    line: {
                      stroke: "rgba(255, 255, 255, 0.1)",
                      strokeWidth: 1,
                    },
                  },
                  legends: {
                    text: {
                      fontSize: 12,
                      fill: "rgba(255, 255, 255, 0.8)",
                    },
                  },
                  tooltip: {
                    container: {
                      background: "rgba(15, 15, 35, 0.98)",
                      backdropFilter: "blur(16px)",
                      color: "#ffffff",
                      fontSize: 14,
                      borderRadius: "12px",
                      boxShadow: "0 8px 32px rgba(139, 92, 246, 0.4)",
                      border: "1px solid rgba(139, 92, 246, 0.3)",
                      padding: "12px 16px",
                    },
                  },
                }}
              />
            </Box>

            <LegendBox>
              {teams.map((team) => (
                <LegendItem key={team.id}>
                  <LegendColor
                    sx={{
                      background: team.color,
                      boxShadow: `0 0 12px ${team.color}CC, 0 2px 8px rgba(0, 0, 0, 0.4)`,
                    }}
                  />
                  <LegendLabel>{team.id}</LegendLabel>
                </LegendItem>
              ))}
            </LegendBox>
          </ChartWrapper>
        </ChartSection>
      </StyledContainer>
    </PageWrapper>
  );
}

export default Performance;

