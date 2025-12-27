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
    flex: 0.5,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "name",
    headerName: "NAME",
    flex: 1.5,
    cellClassName: "name-column--cell",
  },
  {
    field: "email",
    headerName: "EMAIL",
    flex: 2,
  },
  {
    field: "age",
    headerName: "AGE",
    flex: 0.5,
    align: "center",
    headerAlign: "center",
  },
  {
    field: "phone",
    headerName: "PHONE",
    flex: 1.5,
  },
  {
    field: "access",
    headerName: "ACCESS",
    flex: 1.5,
    renderCell: ({ row: { access } }) => {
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
          {access === "Admin" && (
            <Chip
              icon={<AdminPanelSettingsOutlinedIcon />}
              label="Admin"
              sx={{
                backgroundColor: "rgba(94, 53, 177, 0.2)",
                color: "#b39ddb",
                border: "1px solid #b39ddb",
                fontWeight: 600,
                fontSize: "12px",
                "& .MuiChip-icon": {
                  color: "#b39ddb",
                },
              }}
            />
          )}
          {access === "Manager" && (
            <Chip
              icon={<SecurityOutlinedIcon />}
              label="Manager"
              sx={{
                backgroundColor: "rgba(0, 151, 167, 0.2)",
                color: "#4dd0e1",
                border: "1px solid #4dd0e1",
                fontWeight: 600,
                fontSize: "12px",
                "& .MuiChip-icon": {
                  color: "#4dd0e1",
                },
              }}
            />
          )}
          {access === "User" && (
            <Chip
              icon={<PersonOutlineOutlinedIcon />}
              label="User"
              sx={{
                backgroundColor: "rgba(76, 175, 80, 0.2)",
                color: "#81c784",
                border: "1px solid #81c784",
                fontWeight: 600,
                fontSize: "12px",
                "& .MuiChip-icon": {
                  color: "#81c784",
                },
              }}
            />
          )}
        </Box>
      );
    },
  },
];
