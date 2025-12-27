import { DataGrid } from "@mui/x-data-grid";
import { rows, columns } from "./data.jsx";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";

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

const StatsBox = styled(Box)({
  display: "flex",
  gap: "32px",
  alignItems: "center",
});

const StatItem = styled(Box)({
  textAlign: "center",
  padding: "12px 24px",
  borderRadius: "12px",
  backgroundColor: "rgba(255, 255, 255, 0.03)",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  transition: "all 0.3s ease",
  "&:hover": {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    transform: "translateY(-2px)",
  },
});

const StatValue = styled(Typography)({
  fontSize: "28px",
  fontWeight: 700,
  background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
});

const StatLabel = styled(Typography)({
  fontSize: "12px",
  color: "rgba(255, 255, 255, 0.4)",
  textTransform: "uppercase",
  letterSpacing: "1px",
  marginTop: "4px",
});

function Team() {
  // Calculate team statistics
  const totalMembers = rows.length;
  const adminCount = rows.filter((row) => row.access === "Admin").length;
  const managerCount = rows.filter((row) => row.access === "Manager").length;

  return (
    <PageWrapper>
      <StyledContainer>
        <HeaderSection>
          <HeaderContent>
            <IconWrapper>
              <GroupsOutlinedIcon sx={{ fontSize: 40, color: "#8b5cf6" }} />
            </IconWrapper>
            <TitleWrapper>
              <StyledTitle>Team Management</StyledTitle>
              <Subtitle>
                Manage your team members and their account permissions
              </Subtitle>
            </TitleWrapper>
            <StatsBox>
              <StatItem>
                <StatValue>{totalMembers}</StatValue>
                <StatLabel>Total Members</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>{adminCount}</StatValue>
                <StatLabel>Admins</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>{managerCount}</StatValue>
                <StatLabel>Managers</StatLabel>
              </StatItem>
            </StatsBox>
          </HeaderContent>
        </HeaderSection>

        <Box sx={{ padding: "32px 48px" }}>
          <Box sx={{ height: "calc(100vh - 380px)", minHeight: "500px" }}>
            <DataGrid
              rows={rows}
              // @ts-ignore
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: { pageSize: 25 },
                },
              }}
              pageSizeOptions={[10, 25, 50]}
              disableRowSelectionOnClick
              sx={{
                border: "none",
                borderRadius: "16px",
                backgroundColor: "rgba(0, 0, 0, 0.2)",
                overflow: "hidden",
                "& .MuiDataGrid-root": {
                  border: "none",
                },
                "& .MuiDataGrid-main": {
                  borderRadius: "16px",
                },
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "rgba(139, 92, 246, 0.08)",
                  borderBottom: "2px solid rgba(139, 92, 246, 0.2)",
                  borderRadius: "16px 16px 0 0",
                  minHeight: "64px !important",
                  maxHeight: "64px !important",
                },
                "& .MuiDataGrid-columnHeader": {
                  padding: "0 24px",
                  "&:focus": {
                    outline: "none",
                  },
                  "&:focus-within": {
                    outline: "none",
                  },
                },
                "& .MuiDataGrid-columnHeaderTitle": {
                  color: "rgba(255, 255, 255, 0.9)",
                  fontWeight: 600,
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "1.2px",
                },
                "& .MuiDataGrid-row": {
                  backgroundColor: "transparent",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.03)",
                  minHeight: "72px !important",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  cursor: "pointer",
                  "&:hover": {
                    backgroundColor: "rgba(139, 92, 246, 0.08)",
                    transform: "translateX(4px)",
                    borderLeft: "3px solid #8b5cf6",
                  },
                  "&:nth-of-type(odd)": {
                    backgroundColor: "rgba(255, 255, 255, 0.01)",
                  },
                },
                "& .MuiDataGrid-cell": {
                  borderBottom: "none",
                  color: "rgba(255, 255, 255, 0.8)",
                  fontSize: "14px",
                  padding: "0 24px",
                  display: "flex",
                  alignItems: "center",
                  "&:focus": {
                    outline: "none",
                  },
                  "&:focus-within": {
                    outline: "none",
                  },
                },
                "& .name-column--cell": {
                  color: "#a78bfa",
                  fontWeight: 600,
                  fontSize: "15px",
                },
                "& .MuiDataGrid-footerContainer": {
                  backgroundColor: "rgba(139, 92, 246, 0.05)",
                  borderTop: "2px solid rgba(139, 92, 246, 0.2)",
                  borderRadius: "0 0 16px 16px",
                  minHeight: "64px",
                  padding: "0 24px",
                },
                "& .MuiTablePagination-root": {
                  color: "rgba(255, 255, 255, 0.7)",
                },
                "& .MuiTablePagination-select": {
                  color: "rgba(255, 255, 255, 0.9)",
                },
                "& .MuiTablePagination-displayedRows": {
                  color: "rgba(255, 255, 255, 0.7)",
                },
                "& .MuiIconButton-root": {
                  color: "#8b5cf6",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "rgba(139, 92, 246, 0.2)",
                    transform: "scale(1.1)",
                  },
                  "&.Mui-disabled": {
                    color: "rgba(139, 92, 246, 0.3)",
                  },
                },
                "& .MuiDataGrid-menuIconButton": {
                  color: "#8b5cf6",
                },
                "& .MuiDataGrid-sortIcon": {
                  color: "#8b5cf6",
                  opacity: 0.7,
                },
                "& .MuiDataGrid-virtualScroller": {
                  "&::-webkit-scrollbar": {
                    width: "10px",
                    height: "10px",
                  },
                  "&::-webkit-scrollbar-track": {
                    background: "rgba(255, 255, 255, 0.02)",
                    borderRadius: "8px",
                  },
                  "&::-webkit-scrollbar-thumb": {
                    background: "rgba(139, 92, 246, 0.4)",
                    borderRadius: "8px",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      background: "rgba(139, 92, 246, 0.6)",
                    },
                  },
                },
              }}
            />
          </Box>
        </Box>
      </StyledContainer>
    </PageWrapper>
  );
}

export default Team;
