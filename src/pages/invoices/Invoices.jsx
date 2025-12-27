import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { styled } from "@mui/material/styles";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PendingOutlinedIcon from "@mui/icons-material/PendingOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

// Initial invoice data
const initialRows = [
  {
    id: 1,
    invoiceNumber: "INV-2024-001",
    clientName: "شركة الأعمال المتقدمة",
    email: "contact@advanced-business.sa",
    amount: 15750.0,
    status: "Paid",
    date: "2024-01-15",
  },
  {
    id: 2,
    invoiceNumber: "INV-2024-002",
    clientName: "مؤسسة التقنية الحديثة",
    email: "info@modern-tech.sa",
    amount: 8920.5,
    status: "Pending",
    date: "2024-01-18",
  },
  {
    id: 3,
    invoiceNumber: "INV-2024-003",
    clientName: "شركة الابتكار الرقمي",
    email: "support@digital-innovation.sa",
    amount: 23400.0,
    status: "Paid",
    date: "2024-01-20",
  },
  {
    id: 4,
    invoiceNumber: "INV-2024-004",
    clientName: "مجموعة الأعمال الذكية",
    email: "hello@smart-business.sa",
    amount: 5600.75,
    status: "Cancelled",
    date: "2024-01-22",
  },
  {
    id: 5,
    invoiceNumber: "INV-2024-005",
    clientName: "شركة التطوير الشامل",
    email: "contact@comprehensive-dev.sa",
    amount: 12300.0,
    status: "Pending",
    date: "2024-01-25",
  },
  {
    id: 6,
    invoiceNumber: "INV-2024-006",
    clientName: "مؤسسة الحلول الذكية",
    email: "info@smart-solutions.sa",
    amount: 18750.5,
    status: "Paid",
    date: "2024-01-28",
  },
  {
    id: 7,
    invoiceNumber: "INV-2024-007",
    clientName: "شركة التكنولوجيا المستقبلية",
    email: "contact@future-tech.sa",
    amount: 9875.25,
    status: "Pending",
    date: "2024-02-01",
  },
  {
    id: 8,
    invoiceNumber: "INV-2024-008",
    clientName: "مجموعة الأنظمة المتطورة",
    email: "support@advanced-systems.sa",
    amount: 31200.0,
    status: "Paid",
    date: "2024-02-05",
  },
  {
    id: 9,
    invoiceNumber: "INV-2024-009",
    clientName: "شركة البرمجيات المبتكرة",
    email: "hello@innovative-software.sa",
    amount: 7450.0,
    status: "Cancelled",
    date: "2024-02-08",
  },
  {
    id: 10,
    invoiceNumber: "INV-2024-010",
    clientName: "مؤسسة الخدمات الرقمية",
    email: "info@digital-services.sa",
    amount: 14680.75,
    status: "Pending",
    date: "2024-02-12",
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

const ActionBar = styled(Box)({
  padding: "16px 48px",
  borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  backgroundColor: "rgba(139, 92, 246, 0.03)",
});

const DeleteButton = styled(Button)({
  background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
  color: "#ffffff",
  fontWeight: 600,
  padding: "10px 24px",
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "14px",
  boxShadow: "0 4px 12px rgba(239, 68, 68, 0.3)",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
    transform: "translateY(-2px)",
    boxShadow: "0 6px 20px rgba(239, 68, 68, 0.5)",
  },
  "&:disabled": {
    background: "rgba(239, 68, 68, 0.2)",
    color: "rgba(255, 255, 255, 0.3)",
    boxShadow: "none",
  },
});

function Invoices() {
  const [rows, setRows] = useState(initialRows);
  const [selectedRows, setSelectedRows] = useState([]);

  // Calculate invoice statistics
  const totalInvoices = rows.length;
  const paidCount = rows.filter((row) => row.status === "Paid").length;
  const pendingCount = rows.filter((row) => row.status === "Pending").length;
  const totalRevenue = rows
    .filter((row) => row.status === "Paid")
    .reduce((sum, row) => sum + row.amount, 0);

  // Handle delete selected rows
  const handleDeleteSelected = () => {
    setRows((prevRows) =>
      prevRows.filter((row) => !selectedRows.includes(row.id))
    );
    setSelectedRows([]);
  };

  const columns = [
    {
      field: "id",
      headerName: "ID",
      flex: 0.3,
      align: "center",
      headerAlign: "center",
      minWidth: 70,
    },
    {
      field: "invoiceNumber",
      headerName: "Invoice Number",
      flex: 1,
      cellClassName: "name-column--cell",
      minWidth: 150,
    },
    {
      field: "clientName",
      headerName: "Client Name",
      flex: 1.5,
      minWidth: 200,
    },
    {
      field: "email",
      headerName: "Email Address",
      flex: 1.8,
      minWidth: 220,
    },
    {
      field: "amount",
      headerName: "Amount",
      flex: 0.8,
      minWidth: 120,
      align: "right",
      headerAlign: "right",
      renderCell: ({ row }) => (
        <Box
          sx={{
            color: "#10b981",
            fontWeight: 600,
            fontSize: "14px",
          }}
        >
          ${row.amount.toFixed(2)}
        </Box>
      ),
    },
    {
      field: "date",
      headerName: "Date",
      flex: 0.8,
      minWidth: 120,
    },
    {
      field: "status",
      headerName: "Status",
      flex: 1,
      minWidth: 130,
      align: "center",
      headerAlign: "center",
      renderCell: ({ row: { status } }) => {
        const statusConfig = {
          Paid: {
            icon: <CheckCircleOutlineIcon />,
            gradient: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)",
            bgColor: "rgba(16, 185, 129, 0.15)",
            borderColor: "rgba(16, 185, 129, 0.4)",
            textColor: "#6ee7b7",
            shadowColor: "rgba(16, 185, 129, 0.3)",
          },
          Pending: {
            icon: <PendingOutlinedIcon />,
            gradient: "linear-gradient(135deg, #f59e0b 0%, #f97316 100%)",
            bgColor: "rgba(245, 158, 11, 0.15)",
            borderColor: "rgba(245, 158, 11, 0.4)",
            textColor: "#fbbf24",
            shadowColor: "rgba(245, 158, 11, 0.3)",
          },
          Cancelled: {
            icon: <CancelOutlinedIcon />,
            gradient: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
            bgColor: "rgba(239, 68, 68, 0.15)",
            borderColor: "rgba(239, 68, 68, 0.4)",
            textColor: "#fca5a5",
            shadowColor: "rgba(239, 68, 68, 0.3)",
          },
        };

        const config = statusConfig[status];

        return (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              height: "100%",
            }}
          >
            <Chip
              icon={config.icon}
              label={status}
              sx={{
                background: config.bgColor,
                color: config.textColor,
                border: `1.5px solid ${config.borderColor}`,
                fontWeight: 600,
                fontSize: "13px",
                padding: "4px 8px",
                height: "36px",
                borderRadius: "10px",
                boxShadow: `0 4px 12px ${config.shadowColor}`,
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                backdropFilter: "blur(10px)",
                "& .MuiChip-icon": {
                  color: config.textColor,
                  fontSize: "20px",
                  marginLeft: "4px",
                },
                "& .MuiChip-label": {
                  padding: "0 12px 0 8px",
                  fontWeight: 600,
                },
                "&:hover": {
                  background: config.gradient,
                  transform: "translateY(-2px)",
                  boxShadow: `0 8px 24px ${config.shadowColor}`,
                  border: `1.5px solid ${config.textColor}`,
                },
              }}
            />
          </Box>
        );
      },
    },
  ];

  return (
    <PageWrapper>
      <StyledContainer>
        <HeaderSection>
          <HeaderContent>
            <IconWrapper>
              <ReceiptLongOutlinedIcon
                sx={{ fontSize: 40, color: "#8b5cf6" }}
              />
            </IconWrapper>
            <TitleWrapper>
              <StyledTitle>Invoice Management</StyledTitle>
              <Subtitle>
                Track and manage all your invoices and payments
              </Subtitle>
            </TitleWrapper>
            <StatsBox>
              <StatItem>
                <StatValue>{totalInvoices}</StatValue>
                <StatLabel>Total Invoices</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>{paidCount}</StatValue>
                <StatLabel>Paid</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>{pendingCount}</StatValue>
                <StatLabel>Pending</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>${totalRevenue.toFixed(0)}</StatValue>
                <StatLabel>Revenue</StatLabel>
              </StatItem>
            </StatsBox>
          </HeaderContent>
        </HeaderSection>

        <ActionBar>
          <Typography
            sx={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "14px" }}
          >
            {selectedRows.length > 0
              ? `${selectedRows.length} invoice(s) selected`
              : "Select invoices to perform actions"}
          </Typography>
          <DeleteButton
            startIcon={<DeleteOutlineIcon />}
            disabled={selectedRows.length === 0}
            onClick={handleDeleteSelected}
          >
            Delete Selected ({selectedRows.length})
          </DeleteButton>
        </ActionBar>

        <Box sx={{ padding: "32px 48px" }}>
          <Box sx={{ height: "calc(100vh - 450px)", minHeight: "500px" }}>
            <DataGrid
              rows={rows}
              // @ts-ignore
              columns={columns}
              checkboxSelection
              disableRowSelectionOnClick
              onSelectionModelChange={(newSelection) => {
                setSelectedRows(newSelection);
              }}
              selectionModel={selectedRows}
              pageSize={25}
              rowsPerPageOptions={[10, 25, 50]}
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
                  "&.Mui-selected": {
                    backgroundColor: "rgba(139, 92, 246, 0.15) !important",
                    borderLeft: "3px solid #8b5cf6",
                    "&:hover": {
                      backgroundColor: "rgba(139, 92, 246, 0.2) !important",
                    },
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
                "& .MuiCheckbox-root": {
                  color: "rgba(139, 92, 246, 0.6)",
                  "&.Mui-checked": {
                    color: "#8b5cf6",
                  },
                  "&:hover": {
                    backgroundColor: "rgba(139, 92, 246, 0.1)",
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

export default Invoices;
