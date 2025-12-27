import { Box, Chip } from "@mui/material";
import AdminPanelSettingsOutlinedIcon from "@mui/icons-material/AdminPanelSettingsOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";

export const rows = [
  {
    id: 1,
    name: "سارة أحمد",
    email: "sara.ahmed@company.sa",
    age: 32,
    phone: "+966 50 123 4567",
    access: "Admin",
  },
  {
    id: 2,
    name: "محمد العتيبي",
    email: "mohammed.alotaibi@company.sa",
    age: 28,
    phone: "+966 55 234 5678",
    access: "Manager",
  },
  {
    id: 3,
    name: "فاطمة الشهري",
    email: "fatima.alshehri@company.sa",
    age: 25,
    phone: "+966 50 345 6789",
    access: "User",
  },
  {
    id: 4,
    name: "عبدالله القحطاني",
    email: "abdullah.alqahtani@company.sa",
    age: 41,
    phone: "+966 56 456 7890",
    access: "Manager",
  },
  {
    id: 5,
    name: "نورة الغامدي",
    email: "noura.alghamdi@company.sa",
    age: 29,
    phone: "+966 50 567 8901",
    access: "User",
  },
  {
    id: 6,
    name: "خالد الدوسري",
    email: "khaled.aldosari@company.sa",
    age: 35,
    phone: "+966 54 678 9012",
    access: "Admin",
  },
  {
    id: 7,
    name: "مريم الحربي",
    email: "maryam.alharbi@company.sa",
    age: 27,
    phone: "+966 55 789 0123",
    access: "User",
  },
  {
    id: 8,
    name: "عمر المطيري",
    email: "omar.almutairi@company.sa",
    age: 38,
    phone: "+966 53 890 1234",
    access: "Manager",
  },
  {
    id: 9,
    name: "ريم العمري",
    email: "reem.alomari@company.sa",
    age: 31,
    phone: "+966 50 901 2345",
    access: "User",
  },
];

export const columns = [
  {
    field: "id",
    headerName: "ID",
    flex: 0.4,
    align: "center",
    headerAlign: "center",
    minWidth: 80,
  },
  {
    field: "name",
    headerName: "Name",
    flex: 1.5,
    cellClassName: "name-column--cell",
    minWidth: 180,
  },
  {
    field: "email",
    headerName: "Email Address",
    flex: 2,
    minWidth: 240,
  },
  {
    field: "age",
    headerName: "Age",
    flex: 0.4,
    align: "center",
    headerAlign: "center",
    minWidth: 80,
  },
  {
    field: "phone",
    headerName: "Phone Number",
    flex: 1.3,
    minWidth: 160,
  },
  {
    field: "access",
    headerName: "Access Level",
    flex: 1.2,
    minWidth: 140,
    align: "center",
    headerAlign: "center",
    renderCell: ({ row: { access } }) => {
      const accessConfig = {
        Admin: {
          icon: <AdminPanelSettingsOutlinedIcon />,
          gradient: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
          bgColor: "rgba(139, 92, 246, 0.15)",
          borderColor: "rgba(139, 92, 246, 0.4)",
          textColor: "#a78bfa",
          shadowColor: "rgba(139, 92, 246, 0.3)",
        },
        Manager: {
          icon: <SecurityOutlinedIcon />,
          gradient: "linear-gradient(135deg, #06b6d4 0%, #0ea5e9 100%)",
          bgColor: "rgba(6, 182, 212, 0.15)",
          borderColor: "rgba(6, 182, 212, 0.4)",
          textColor: "#67e8f9",
          shadowColor: "rgba(6, 182, 212, 0.3)",
        },
        User: {
          icon: <PersonOutlineOutlinedIcon />,
          gradient: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)",
          bgColor: "rgba(16, 185, 129, 0.15)",
          borderColor: "rgba(16, 185, 129, 0.4)",
          textColor: "#6ee7b7",
          shadowColor: "rgba(16, 185, 129, 0.3)",
        },
      };

      const config = accessConfig[access];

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
            label={access}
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
