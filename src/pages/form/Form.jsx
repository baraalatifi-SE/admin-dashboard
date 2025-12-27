import React, { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Formik } from "formik";
import * as yup from "yup";
import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CloseIcon from "@mui/icons-material/Close";

const phoneRegExp = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;

const userSchema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  contact: yup
    .string()
    .matches(phoneRegExp, "Phone number is not valid")
    .required("Contact number is required"),
  address1: yup.string().required("Address is required"),
  address2: yup.string(),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  zipCode: yup.string().required("Zip code is required"),
});

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  contact: "",
  address1: "",
  address2: "",
  city: "",
  state: "",
  zipCode: "",
};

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
  maxWidth: "1400px",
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

const FormSection = styled(Box)({
  padding: "48px",
});

const StyledTextField = styled(TextField)({
  "& .MuiFilledInput-root": {
    backgroundColor: "rgba(139, 92, 246, 0.05)",
    borderRadius: "12px",
    border: "1px solid rgba(139, 92, 246, 0.1)",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    "&:hover": {
      backgroundColor: "rgba(139, 92, 246, 0.08)",
      borderColor: "rgba(139, 92, 246, 0.3)",
    },
    "&.Mui-focused": {
      backgroundColor: "rgba(139, 92, 246, 0.1)",
      borderColor: "#8b5cf6",
      boxShadow: "0 0 0 3px rgba(139, 92, 246, 0.1)",
    },
    "&::before": {
      display: "none",
    },
    "&::after": {
      display: "none",
    },
  },
  "& .MuiInputLabel-root": {
    color: "rgba(255, 255, 255, 0.5)",
    fontWeight: 500,
    fontSize: "14px",
    "&.Mui-focused": {
      color: "#a78bfa",
    },
  },
  "& .MuiFilledInput-input": {
    color: "rgba(255, 255, 255, 0.9)",
    fontSize: "15px",
    padding: "20px 16px 12px 16px",
  },
  "& .MuiFormHelperText-root": {
    marginLeft: "8px",
    marginTop: "6px",
    fontSize: "12px",
    "&.Mui-error": {
      color: "#ef4444",
    },
  },
});

const SubmitButton = styled(Button)({
  background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
  color: "#ffffff",
  fontWeight: 600,
  padding: "14px 32px",
  borderRadius: "12px",
  textTransform: "none",
  fontSize: "15px",
  boxShadow: "0 8px 24px rgba(139, 92, 246, 0.4)",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  border: "none",
  "&:hover": {
    background: "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)",
    transform: "translateY(-2px)",
    boxShadow: "0 12px 32px rgba(139, 92, 246, 0.6)",
  },
  "&:active": {
    transform: "translateY(0)",
  },
});

const StickyNote = styled(Box)(({ show }) => ({
  position: "fixed",
  top: show ? "24px" : "-200px",
  left: "50%",
  transform: show
    ? "translateX(-50%) rotate(-1.5deg) scale(1)"
    : "translateX(-50%) rotate(-5deg) scale(0.8)",
  background:
    "linear-gradient(135deg, rgba(30, 30, 45, 0.95) 0%, rgba(25, 25, 40, 0.95) 100%)",
  padding: "24px 28px",
  borderRadius: "16px",
  boxShadow: show
    ? "0 20px 60px rgba(0, 0, 0, 0.5), 0 8px 16px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(139, 92, 246, 0.2), 0 0 30px rgba(139, 92, 246, 0.15)"
    : "0 5px 20px rgba(0, 0, 0, 0.2)",
  zIndex: 9999,
  display: "flex",
  alignItems: "center",
  gap: "20px",
  minWidth: "450px",
  maxWidth: "550px",
  border: "1px solid rgba(139, 92, 246, 0.25)",
  transition: "all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)",
  opacity: show ? 1 : 0,
  backdropFilter: "blur(20px)",
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-12px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "80px",
    height: "20px",
    background:
      "linear-gradient(180deg, rgba(139, 92, 246, 0.2) 0%, rgba(139, 92, 246, 0.1) 100%)",
    borderRadius: "0 0 8px 8px",
    boxShadow: "inset 0 3px 6px rgba(0, 0, 0, 0.4)",
    border: "1px solid rgba(139, 92, 246, 0.15)",
    borderTop: "none",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background:
      "linear-gradient(135deg, rgba(139, 92, 246, 0.03) 0%, transparent 50%, rgba(0, 0, 0, 0.2) 100%)",
    borderRadius: "16px",
    pointerEvents: "none",
  },
  "&:hover": {
    transform: "translateX(-50%) rotate(0deg) scale(1.02)",
    boxShadow:
      "0 25px 70px rgba(0, 0, 0, 0.6), 0 10px 20px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(139, 92, 246, 0.3), 0 0 40px rgba(139, 92, 246, 0.2)",
  },
}));

function Form() {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleFormSubmit = (values, { resetForm }) => {
    console.log("Form submitted with values:", values);
    // Here you can add your API call to submit the form data
    
    // Show success notification
    setShowSuccess(true);
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 4000);
    
    resetForm();
  };

  return (
    <PageWrapper>
      <StickyNote show={showSuccess}>
        {/* Decorative sparkles */}
        {[...Array(6)].map((_, i) => (
          <Box
            key={i}
            sx={{
              position: "absolute",
              width: "6px",
              height: "6px",
              backgroundColor: "rgba(139, 92, 246, 0.4)",
              borderRadius: "50%",
              boxShadow: "0 0 8px rgba(139, 92, 246, 0.3)",
              animation: showSuccess
                ? `sparkle 1.5s ease-out ${i * 0.1}s forwards`
                : "none",
              opacity: 0,
              zIndex: 1,
              "@keyframes sparkle": {
                "0%": {
                  opacity: 0,
                  transform: "translate(0, 0) scale(0)",
                },
                "50%": {
                  opacity: 1,
                },
                "100%": {
                  opacity: 0,
                  transform: `translate(${Math.cos((i * Math.PI) / 3) * 80}px, ${
                    Math.sin((i * Math.PI) / 3) * 80
                  }px) scale(0.5)`,
                },
              },
              left: "50%",
              top: "50%",
            }}
          />
        ))}

        {/* Progress bar for auto-dismiss */}
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            height: "3px",
            background: "linear-gradient(90deg, rgba(139, 92, 246, 0.6) 0%, rgba(59, 130, 246, 0.6) 100%)",
            borderRadius: "0 0 16px 16px",
            animation: showSuccess ? "shrink 4s linear forwards" : "none",
            boxShadow: "0 0 8px rgba(139, 92, 246, 0.3)",
            zIndex: 3,
            "@keyframes shrink": {
              "0%": {
                width: "100%",
              },
              "100%": {
                width: "0%",
              },
            },
          }}
        />
        
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "52px",
            height: "52px",
            borderRadius: "14px",
            background: "linear-gradient(135deg, rgba(139, 92, 246, 0.25) 0%, rgba(59, 130, 246, 0.25) 100%)",
            boxShadow:
              "0 4px 16px rgba(0, 0, 0, 0.3), inset 0 1px 2px rgba(139, 92, 246, 0.2)",
            position: "relative",
            zIndex: 2,
            border: "1px solid rgba(139, 92, 246, 0.3)",
            animation: showSuccess ? "bounceIn 0.6s ease-out" : "none",
            "@keyframes bounceIn": {
              "0%": {
                transform: "scale(0) rotate(-180deg)",
                opacity: 0,
              },
              "50%": {
                transform: "scale(1.15) rotate(10deg)",
              },
              "100%": {
                transform: "scale(1) rotate(0deg)",
                opacity: 1,
              },
            },
          }}
        >
          <CheckCircleOutlineIcon
            sx={{
              color: "#a78bfa",
              fontSize: 32,
              filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4))",
            }}
          />
        </Box>
        <Box sx={{ flex: 1, position: "relative", zIndex: 2 }}>
          <Typography
            sx={{
              color: "rgba(255, 255, 255, 0.95)",
              fontWeight: 700,
              fontSize: "17px",
              marginBottom: "4px",
              letterSpacing: "0.2px",
            }}
          >
            ✓ User Created Successfully!
          </Typography>
          <Typography
            sx={{
              color: "rgba(255, 255, 255, 0.65)",
              fontSize: "13px",
              fontWeight: 400,
              lineHeight: 1.5,
            }}
          >
            The new user profile has been added to the system.
          </Typography>
        </Box>
        <Button
          onClick={() => setShowSuccess(false)}
          sx={{
            minWidth: "auto",
            width: "32px",
            height: "32px",
            padding: "0",
            borderRadius: "8px",
            color: "rgba(255, 255, 255, 0.7)",
            backgroundColor: "rgba(139, 92, 246, 0.15)",
            border: "1px solid rgba(139, 92, 246, 0.25)",
            transition: "all 0.3s ease",
            position: "relative",
            zIndex: 2,
            "&:hover": {
              backgroundColor: "rgba(139, 92, 246, 0.25)",
              color: "rgba(255, 255, 255, 0.9)",
              transform: "rotate(90deg) scale(1.05)",
              borderColor: "rgba(139, 92, 246, 0.4)",
            },
          }}
        >
          <CloseIcon sx={{ fontSize: 18 }} />
        </Button>
      </StickyNote>

      <StyledContainer>
        <HeaderSection>
          <HeaderContent>
            <IconWrapper>
              <PersonAddOutlinedIcon sx={{ fontSize: 40, color: "#8b5cf6" }} />
            </IconWrapper>
            <TitleWrapper>
              <StyledTitle>Create New User</StyledTitle>
              <Subtitle>
                Add a new user profile with complete information
              </Subtitle>
            </TitleWrapper>
          </HeaderContent>
        </HeaderSection>

        <FormSection>
          <Formik
            onSubmit={handleFormSubmit}
            initialValues={initialValues}
            validationSchema={userSchema}
          >
            {({
              values,
              errors,
              touched,
              handleBlur,
              handleChange,
              handleSubmit,
            }) => (
              <form onSubmit={handleSubmit}>
                <Box
                  display="grid"
                  gap="24px"
                  gridTemplateColumns="repeat(4, minmax(0, 1fr))"
                  sx={{
                    "& > div": { gridColumn: "span 4" },
                    "@media (min-width: 768px)": {
                      "& .span-2": { gridColumn: "span 2" },
                      "& .span-1": { gridColumn: "span 1" },
                    },
                  }}
                >
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="First Name"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.firstName}
                    name="firstName"
                    error={!!touched.firstName && !!errors.firstName}
                    helperText={touched.firstName && errors.firstName}
                    className="span-2"
                  />
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="Last Name"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.lastName}
                    name="lastName"
                    error={!!touched.lastName && !!errors.lastName}
                    helperText={touched.lastName && errors.lastName}
                    className="span-2"
                  />
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="Email Address"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.email}
                    name="email"
                    error={!!touched.email && !!errors.email}
                    helperText={touched.email && errors.email}
                  />
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="Contact Number"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.contact}
                    name="contact"
                    error={!!touched.contact && !!errors.contact}
                    helperText={touched.contact && errors.contact}
                  />
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="Address Line 1"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.address1}
                    name="address1"
                    error={!!touched.address1 && !!errors.address1}
                    helperText={touched.address1 && errors.address1}
                  />
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="Address Line 2 (Optional)"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.address2}
                    name="address2"
                    error={!!touched.address2 && !!errors.address2}
                    helperText={touched.address2 && errors.address2}
                  />
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="City"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.city}
                    name="city"
                    error={!!touched.city && !!errors.city}
                    helperText={touched.city && errors.city}
                    className="span-2"
                  />
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="State"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.state}
                    name="state"
                    error={!!touched.state && !!errors.state}
                    helperText={touched.state && errors.state}
                    className="span-1"
                  />
                  <StyledTextField
                    fullWidth
                    variant="filled"
                    type="text"
                    label="Zip Code"
                    onBlur={handleBlur}
                    onChange={handleChange}
                    value={values.zipCode}
                    name="zipCode"
                    error={!!touched.zipCode && !!errors.zipCode}
                    helperText={touched.zipCode && errors.zipCode}
                    className="span-1"
                  />
                </Box>

                <Box
                  display="flex"
                  justifyContent="flex-end"
                  mt="40px"
                  pt="32px"
                  borderTop="1px solid rgba(255, 255, 255, 0.05)"
                >
                  <SubmitButton
                    type="submit"
                    variant="contained"
                    startIcon={<SaveOutlinedIcon />}
                  >
                    Create New User
                  </SubmitButton>
                </Box>
              </form>
            )}
          </Formik>
        </FormSection>
      </StyledContainer>
    </PageWrapper>
  );
}

export default Form;
