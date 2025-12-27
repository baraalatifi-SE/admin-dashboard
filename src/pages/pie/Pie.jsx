import React from "react";
import { ResponsivePie } from "@nivo/pie";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import PieChartOutlineIcon from "@mui/icons-material/PieChartOutline";

const data = [
  {
    id: "Development",
    label: "Development",
    value: 35,
    color: "#8b5cf6",
  },
  {
    id: "Marketing",
    label: "Marketing",
    value: 25,
    color: "#3b82f6",
  },
  {
    id: "Design",
    label: "Design",
    value: 20,
    color: "#ec4899",
  },
  {
    id: "Sales",
    label: "Sales",
    value: 15,
    color: "#f59e0b",
  },
  {
    id: "Support",
    label: "Support",
    value: 5,
    color: "#10b981",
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

const LegendValue = styled(Typography)({
  color: "rgba(255, 255, 255, 0.6)",
  fontSize: "13px",
  fontWeight: 400,
  marginLeft: "4px",
});

function Pie() {
  return (
    <PageWrapper>
      <StyledContainer>
        <HeaderSection>
          <HeaderContent>
            <IconWrapper>
              <PieChartOutlineIcon sx={{ fontSize: 40, color: "#8b5cf6" }} />
            </IconWrapper>
            <TitleWrapper>
              <StyledTitle>Department Budget Distribution</StyledTitle>
              <Subtitle>
                Resource allocation across company departments for Q4 2025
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
              <ResponsivePie
                data={data}
                margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
                innerRadius={0.5}
                padAngle={2}
                cornerRadius={8}
                activeOuterRadiusOffset={12}
                colors={{ datum: "data.color" }}
                borderWidth={2}
                borderColor={{
                  from: "color",
                  modifiers: [["darker", 0.3]],
                }}
                arcLinkLabelsSkipAngle={10}
                arcLinkLabelsTextColor="rgba(255, 255, 255, 0.8)"
                arcLinkLabelsThickness={2}
                arcLinkLabelsColor={{ from: "color" }}
                arcLinkLabelsDiagonalLength={16}
                arcLinkLabelsStraightLength={24}
                arcLabelsSkipAngle={10}
                arcLabelsTextColor="#ffffff"
                arcLabel={(d) => `${d.value}%`}
                defs={[
                  {
                    id: "gradientPurple",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#a78bfa" },
                      { offset: 100, color: "#7c3aed" },
                    ],
                  },
                  {
                    id: "gradientBlue",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#60a5fa" },
                      { offset: 100, color: "#2563eb" },
                    ],
                  },
                  {
                    id: "gradientPink",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#f472b6" },
                      { offset: 100, color: "#db2777" },
                    ],
                  },
                  {
                    id: "gradientOrange",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#fbbf24" },
                      { offset: 100, color: "#f59e0b" },
                    ],
                  },
                  {
                    id: "gradientGreen",
                    type: "linearGradient",
                    colors: [
                      { offset: 0, color: "#34d399" },
                      { offset: 100, color: "#059669" },
                    ],
                  },
                ]}
                fill={[
                  { match: { id: "Development" }, id: "gradientPurple" },
                  { match: { id: "Marketing" }, id: "gradientBlue" },
                  { match: { id: "Design" }, id: "gradientPink" },
                  { match: { id: "Sales" }, id: "gradientOrange" },
                  { match: { id: "Support" }, id: "gradientGreen" },
                ]}
                tooltip={({ datum }) => (
                  <Box
                    sx={{
                      background: "rgba(15, 15, 35, 0.98)",
                      backdropFilter: "blur(16px)",
                      padding: "14px 18px",
                      borderRadius: "12px",
                      border: `2px solid ${datum.color}`,
                      boxShadow: `0 8px 32px ${datum.color}60, 0 0 0 1px rgba(255, 255, 255, 0.1)`,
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
                      Department
                    </Typography>
                    <Typography
                      sx={{
                        color: "#ffffff",
                        fontSize: "14px",
                        fontWeight: 600,
                        marginBottom: "4px",
                      }}
                    >
                      {datum.label}
                    </Typography>
                    <Typography
                      sx={{
                        color: datum.color,
                        fontSize: "20px",
                        fontWeight: 700,
                        textShadow: `0 0 20px ${datum.color}80`,
                      }}
                    >
                      {datum.value}%
                    </Typography>
                  </Box>
                )}
                theme={{
                  background: "transparent",
                  text: {
                    fontSize: 12,
                    fill: "rgba(255, 255, 255, 0.8)",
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
              {data.map((item) => (
                <LegendItem key={item.id}>
                  <LegendColor
                    sx={{
                      background: item.color,
                      boxShadow: `0 0 12px ${item.color}CC, 0 2px 8px rgba(0, 0, 0, 0.4)`,
                    }}
                  />
                  <LegendLabel>{item.label}</LegendLabel>
                  <LegendValue>({item.value}%)</LegendValue>
                </LegendItem>
              ))}
            </LegendBox>
          </ChartWrapper>
        </ChartSection>
      </StyledContainer>
    </PageWrapper>
  );
}

export default Pie;
