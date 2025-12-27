import React from "react";
import { ResponsiveLine } from "@nivo/line";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import ShowChartIcon from "@mui/icons-material/ShowChart";

const data = [
  {
    id: "Revenue",
    color: "#8b5cf6",
    data: [
      { x: "Jan", y: 65 },
      { x: "Feb", y: 78 },
      { x: "Mar", y: 90 },
      { x: "Apr", y: 81 },
      { x: "May", y: 95 },
      { x: "Jun", y: 110 },
      { x: "Jul", y: 125 },
      { x: "Aug", y: 115 },
      { x: "Sep", y: 140 },
      { x: "Oct", y: 155 },
      { x: "Nov", y: 165 },
      { x: "Dec", y: 180 },
    ],
  },
  {
    id: "Expenses",
    color: "#ec4899",
    data: [
      { x: "Jan", y: 45 },
      { x: "Feb", y: 52 },
      { x: "Mar", y: 61 },
      { x: "Apr", y: 58 },
      { x: "May", y: 65 },
      { x: "Jun", y: 72 },
      { x: "Jul", y: 85 },
      { x: "Aug", y: 78 },
      { x: "Sep", y: 88 },
      { x: "Oct", y: 92 },
      { x: "Nov", y: 98 },
      { x: "Dec", y: 105 },
    ],
  },
  {
    id: "Profit",
    color: "#10b981",
    data: [
      { x: "Jan", y: 20 },
      { x: "Feb", y: 26 },
      { x: "Mar", y: 29 },
      { x: "Apr", y: 23 },
      { x: "May", y: 30 },
      { x: "Jun", y: 38 },
      { x: "Jul", y: 40 },
      { x: "Aug", y: 37 },
      { x: "Sep", y: 52 },
      { x: "Oct", y: 63 },
      { x: "Nov", y: 67 },
      { x: "Dec", y: 75 },
    ],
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
  minHeight: "600px",
  backgroundColor: "rgba(0, 0, 0, 0.3)",
  borderRadius: "20px",
  padding: "40px",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  boxShadow:
    "0 20px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.05)",
  position: "relative",
  overflow: "hidden",
  backdropFilter: "blur(20px)",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "radial-gradient(circle at 10% 20%, rgba(139, 92, 246, 0.08) 0%, transparent 40%), radial-gradient(circle at 90% 80%, rgba(16, 185, 129, 0.08) 0%, transparent 40%)",
    borderRadius: "20px",
    pointerEvents: "none",
  },
});

const LegendBox = styled(Box)({
  display: "flex",
  gap: "32px",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "32px",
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

function Line() {
  return (
    <PageWrapper>
      <StyledContainer>
        <HeaderSection>
          <HeaderContent>
            <IconWrapper>
              <ShowChartIcon sx={{ fontSize: 40, color: "#8b5cf6" }} />
            </IconWrapper>
            <TitleWrapper>
              <StyledTitle>Annual Financial Performance</StyledTitle>
              <Subtitle>
                Revenue, expenses, and profit trends throughout 2025
              </Subtitle>
            </TitleWrapper>
          </HeaderContent>
        </HeaderSection>

        <ChartSection>
          <ChartWrapper>
            <Box
              sx={{
                height: "500px",
                position: "relative",
                zIndex: 1,
              }}
            >
              <ResponsiveLine
                data={data}
                margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
                xScale={{ type: "point" }}
                yScale={{
                  type: "linear",
                  min: 0,
                  max: "auto",
                  stacked: false,
                  reverse: false,
                }}
                curve="catmullRom"
                axisTop={null}
                axisRight={null}
                axisBottom={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                  legend: "Month",
                  legendOffset: 36,
                  legendPosition: "middle",
                }}
                axisLeft={{
                  tickSize: 5,
                  tickPadding: 5,
                  tickRotation: 0,
                  legend: "Amount (in thousands)",
                  legendOffset: -50,
                  legendPosition: "middle",
                }}
                colors={{ datum: "color" }}
                lineWidth={3}
                pointSize={10}
                pointColor={{ from: "color" }}
                pointBorderWidth={2}
                pointBorderColor={{ from: "serieColor" }}
                pointLabelYOffset={-12}
                enableArea={true}
                areaOpacity={0.1}
                useMesh={true}
                enableGridX={false}
                gridYValues={5}
                theme={{
                  background: "transparent",
                  text: {
                    fontSize: 12,
                    fill: "rgba(255, 255, 255, 0.7)",
                    fontWeight: 500,
                  },
                  axis: {
                    domain: {
                      line: {
                        stroke: "rgba(255, 255, 255, 0.1)",
                        strokeWidth: 1,
                      },
                    },
                    legend: {
                      text: {
                        fontSize: 13,
                        fill: "rgba(255, 255, 255, 0.6)",
                        fontWeight: 600,
                      },
                    },
                    ticks: {
                      line: {
                        stroke: "rgba(255, 255, 255, 0.1)",
                        strokeWidth: 1,
                      },
                      text: {
                        fontSize: 11,
                        fill: "rgba(255, 255, 255, 0.6)",
                      },
                    },
                  },
                  grid: {
                    line: {
                      stroke: "rgba(255, 255, 255, 0.05)",
                      strokeWidth: 1,
                    },
                  },
                  crosshair: {
                    line: {
                      stroke: "rgba(139, 92, 246, 0.5)",
                      strokeWidth: 2,
                      strokeOpacity: 0.75,
                    },
                  },
                  legends: {
                    text: {
                      fontSize: 12,
                      fill: "rgba(255, 255, 255, 0.8)",
                    },
                  },
                }}
                tooltip={({ point }) => (
                  <Box
                    sx={{
                      background: "rgba(15, 15, 35, 0.98)",
                      backdropFilter: "blur(16px)",
                      padding: "14px 18px",
                      borderRadius: "12px",
                      border: `2px solid ${point.serieColor}`,
                      boxShadow: `0 8px 32px ${point.serieColor}60, 0 0 0 1px rgba(255, 255, 255, 0.1)`,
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
                      {point.data.xFormatted}
                    </Typography>
                    <Typography
                      sx={{
                        color: "#ffffff",
                        fontSize: "14px",
                        fontWeight: 600,
                        marginBottom: "4px",
                      }}
                    >
                      {point.serieId}
                    </Typography>
                    <Typography
                      sx={{
                        color: point.serieColor,
                        fontSize: "20px",
                        fontWeight: 700,
                        textShadow: `0 0 20px ${point.serieColor}80`,
                      }}
                    >
                      ${point.data.yFormatted}k
                    </Typography>
                  </Box>
                )}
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
                  <LegendLabel>{item.id}</LegendLabel>
                </LegendItem>
              ))}
            </LegendBox>
          </ChartWrapper>
        </ChartSection>
      </StyledContainer>
    </PageWrapper>
  );
}

export default Line;
