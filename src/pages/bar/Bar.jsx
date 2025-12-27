import React from "react";
import { ResponsiveBar } from "@nivo/bar";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";

const data = [
  { year: "2024", Jeddah: 150, Riyadh: 250, Mecca: 350, Medina: 450 },
  { year: "2025", Jeddah: 200, Riyadh: 300, Mecca: 400, Medina: 500 },
  { year: "2026", Jeddah: 250, Riyadh: 350, Mecca: 450, Medina: 550 },
  { year: "2027", Jeddah: 300, Riyadh: 400, Mecca: 500, Medina: 600 },
  { year: "2028", Jeddah: 350, Riyadh: 450, Mecca: 550, Medina: 650 },
  { year: "2029", Jeddah: 400, Riyadh: 500, Mecca: 600, Medina: 700 },
  { year: "2030", Jeddah: 450, Riyadh: 550, Mecca: 650, Medina: 750 },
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
      "radial-gradient(circle at 10% 20%, rgba(245, 158, 11, 0.08) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 40%)",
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
  width: "16px",
  height: "16px",
  borderRadius: "50%",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
});

const LegendLabel = styled(Typography)({
  color: "rgba(255, 255, 255, 0.8)",
  fontSize: "14px",
  fontWeight: 500,
  letterSpacing: "0.3px",
  transition: "all 0.3s ease",
});

function Bar() {
  const cities = [
    { name: "Jeddah", color: "#f59e0b" },
    { name: "Riyadh", color: "#ef4444" },
    { name: "Mecca", color: "#ec4899" },
    { name: "Medina", color: "#8b5cf6" },
  ];

  return (
    <PageWrapper>
      <StyledContainer>
        <HeaderSection>
          <HeaderContent>
            <IconWrapper>
              <BarChartOutlinedIcon sx={{ fontSize: 40, color: "#8b5cf6" }} />
            </IconWrapper>
            <TitleWrapper>
              <StyledTitle>Revenue by City</StyledTitle>
              <Subtitle>
                Annual revenue comparison across major cities (2024-2030)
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
              <ResponsiveBar
                data={data}
                keys={["Jeddah", "Riyadh", "Mecca", "Medina"]}
                indexBy="year"
                margin={{ top: 20, right: 40, bottom: 60, left: 70 }}
                padding={0.35}
                innerPadding={4}
                valueScale={{ type: "linear" }}
                indexScale={{ type: "band", round: true }}
                colors={["#f59e0b", "#ef4444", "#ec4899", "#8b5cf6"]}
                borderRadius={8}
                borderColor={{
                  from: "color",
                  modifiers: [["darker", 0.2]],
                }}
                defs={[
                  {
                    id: "gradientA",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#fbbf24" },
                      { offset: 100, color: "#f59e0b" },
                    ],
                  },
                  {
                    id: "gradientB",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#f87171" },
                      { offset: 100, color: "#dc2626" },
                    ],
                  },
                  {
                    id: "gradientC",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#f472b6" },
                      { offset: 100, color: "#db2777" },
                    ],
                  },
                  {
                    id: "gradientD",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#a78bfa" },
                      { offset: 100, color: "#7c3aed" },
                    ],
                  },
                ]}
                fill={[
                  { match: { id: "Jeddah" }, id: "gradientA" },
                  { match: { id: "Riyadh" }, id: "gradientB" },
                  { match: { id: "Mecca" }, id: "gradientC" },
                  { match: { id: "Medina" }, id: "gradientD" },
                ]}
                axisTop={null}
                axisRight={null}
                axisBottom={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                  legend: "Year",
                  legendPosition: "middle",
                  legendOffset: 45,
                }}
                axisLeft={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                  legend: "Revenue ($)",
                  legendPosition: "middle",
                  legendOffset: -60,
                }}
                labelSkipWidth={12}
                labelSkipHeight={12}
                labelTextColor="#ffffff"
                role="application"
                ariaLabel="Revenue bar chart"
                tooltip={({ id, value, indexValue, color }) => (
                  <Box
                    sx={{
                      background: "rgba(15, 15, 35, 0.98)",
                      backdropFilter: "blur(16px)",
                      padding: "14px 18px",
                      borderRadius: "12px",
                      border: `2px solid ${color}`,
                      boxShadow: `0 8px 32px ${color}60, 0 0 0 1px rgba(255, 255, 255, 0.1)`,
                    }}
                  >
                    <Typography
                      sx={{
                        color: "rgba(255, 255, 255, 0.7)",
                        fontSize: "11px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                        marginBottom: "6px",
                      }}
                    >
                      {indexValue}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#ffffff",
                        fontSize: "14px",
                        fontWeight: 600,
                        marginBottom: "4px",
                      }}
                    >
                      {id}
                    </Typography>
                    <Typography
                      sx={{
                        color: color,
                        fontSize: "20px",
                        fontWeight: 700,
                        textShadow: `0 0 20px ${color}80`,
                      }}
                    >
                      ${value}
                    </Typography>
                  </Box>
                )}
                theme={{
                  background: "transparent",
                  axis: {
                    domain: {
                      line: {
                        stroke: "rgba(255, 255, 255, 0.15)",
                        strokeWidth: 1.5,
                      },
                    },
                    legend: {
                      text: {
                        fontSize: 14,
                        fill: "rgba(255, 255, 255, 0.9)",
                        fontWeight: 600,
                      },
                    },
                    ticks: {
                      line: {
                        stroke: "rgba(255, 255, 255, 0.1)",
                        strokeWidth: 1,
                      },
                      text: {
                        fontSize: 12,
                        fill: "rgba(255, 255, 255, 0.7)",
                      },
                    },
                  },
                  grid: {
                    line: {
                      stroke: "rgba(255, 255, 255, 0.06)",
                      strokeWidth: 1,
                      strokeDasharray: "3 3",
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
                      background: "rgba(20, 20, 20, 0.95)",
                      color: "#ffffff",
                      fontSize: 12,
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.5)",
                    },
                  },
                }}
                animate={true}
                motionConfig="gentle"
              />
            </Box>

            <LegendBox>
              {cities.map((city) => (
                <LegendItem key={city.name}>
                  <LegendColor
                    sx={{
                      background: city.color,
                      boxShadow: `0 0 12px ${city.color}CC, 0 2px 8px rgba(0, 0, 0, 0.4)`,
                    }}
                  />
                  <LegendLabel>{city.name}</LegendLabel>
                </LegendItem>
              ))}
            </LegendBox>
          </ChartWrapper>
        </ChartSection>
      </StyledContainer>
    </PageWrapper>
  );
}

export default Bar;
