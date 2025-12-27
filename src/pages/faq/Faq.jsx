import React, { useState } from "react";
import {
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import SearchIcon from "@mui/icons-material/Search";

const faqData = [
  {
    id: 1,
    category: "General",
    question: "What is this Admin Dashboard?",
    answer:
      "This is a comprehensive admin dashboard designed to help you manage your business operations efficiently. It provides tools for team management, invoice tracking, appointment scheduling, and data visualization through various charts and reports.",
  },
  {
    id: 2,
    category: "General",
    question: "How do I navigate through different sections?",
    answer:
      "Use the sidebar menu on the left to navigate between different sections like Dashboard, Team Management, Contacts, Invoices, Forms, Calendar, and various chart views. Each section is designed to handle specific administrative tasks.",
  },
  {
    id: 3,
    category: "Team Management",
    question: "How can I add new team members?",
    answer:
      "Navigate to the 'Create User' form from the sidebar menu. Fill in all required information including name, email, contact number, and address details. Click 'Create New User' to add them to your team.",
  },
  {
    id: 4,
    category: "Team Management",
    question: "What are the different access levels?",
    answer:
      "The system supports multiple access levels including Admin, Manager, and User. Admins have full access to all features, Managers can oversee specific departments, and Users have limited access based on their role requirements.",
  },
  {
    id: 5,
    category: "Invoices",
    question: "How do I track invoice payments?",
    answer:
      "The Invoices page displays all your invoices with status indicators: Paid (green), Pending (yellow), and Cancelled (red). You can view total invoices, paid count, pending count, and total revenue at a glance in the header statistics.",
  },
  {
    id: 6,
    category: "Invoices",
    question: "Can I delete multiple invoices at once?",
    answer:
      "Yes! Use the checkboxes to select multiple invoices, then click the 'Delete Selected' button in the action bar. This allows you to efficiently manage your invoice records.",
  },
  {
    id: 7,
    category: "Calendar",
    question: "How do I schedule appointments?",
    answer:
      "You can schedule appointments in two ways: 1) Click on any date/time in the calendar to create an appointment, or 2) Use the 'Add New Appointment' button in the sidebar. Fill in the appointment details including title, start/end times, and optional description.",
  },
  {
    id: 8,
    category: "Calendar",
    question: "Can I reschedule appointments?",
    answer:
      "Absolutely! Simply drag and drop any appointment to a new date or time. You can also resize appointments by dragging their edges to adjust duration. To delete an appointment, click on it and confirm the deletion.",
  },
  {
    id: 9,
    category: "Calendar",
    question: "What are the weekend days?",
    answer:
      "The calendar is configured for Saudi Arabia's weekend schedule (Friday and Saturday). Weekend days are highlighted in blue. You can toggle weekend visibility using the checkbox in the sidebar.",
  },
  {
    id: 10,
    category: "Data & Reports",
    question: "What types of charts are available?",
    answer:
      "The dashboard provides multiple chart types including Bar Charts for comparative data, Line Charts for trends over time, Pie Charts for distribution analysis, and Geographical charts for location-based insights.",
  },
  {
    id: 11,
    category: "Data & Reports",
    question: "How often is the data updated?",
    answer:
      "Dashboard data is updated in real-time as you make changes. Statistics, charts, and reports reflect the most current information from your system to help you make informed decisions.",
  },
  {
    id: 12,
    category: "Security & Access",
    question: "Is my data secure?",
    answer:
      "Yes, we implement industry-standard security measures including encrypted data transmission, secure authentication, and role-based access control to ensure your data remains protected at all times.",
  },
  {
    id: 13,
    category: "Security & Access",
    question: "Can I customize user permissions?",
    answer:
      "Yes, administrators can assign specific roles and permissions to team members, controlling what features and data each user can access within the dashboard.",
  },
  {
    id: 14,
    category: "Technical",
    question: "What browsers are supported?",
    answer:
      "The dashboard works best on modern browsers including Chrome, Firefox, Safari, and Edge. We recommend keeping your browser updated to the latest version for optimal performance and security.",
  },
  {
    id: 15,
    category: "Technical",
    question: "Is there a mobile version?",
    answer:
      "The dashboard is fully responsive and adapts to different screen sizes. While you can access it on mobile devices, we recommend using a tablet or desktop for the best experience with data-intensive features.",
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

const ContentSection = styled(Box)({
  padding: "48px",
});

const SearchBox = styled(Box)({
  marginBottom: "32px",
  position: "relative",
});

const SearchInput = styled("input")({
  width: "100%",
  padding: "16px 24px 16px 52px",
  backgroundColor: "rgba(139, 92, 246, 0.05)",
  border: "1px solid rgba(139, 92, 246, 0.2)",
  borderRadius: "12px",
  color: "rgba(255, 255, 255, 0.9)",
  fontSize: "15px",
  fontFamily: "inherit",
  transition: "all 0.3s ease",
  outline: "none",
  "&::placeholder": {
    color: "rgba(255, 255, 255, 0.4)",
  },
  "&:focus": {
    backgroundColor: "rgba(139, 92, 246, 0.08)",
    borderColor: "#8b5cf6",
    boxShadow: "0 0 0 3px rgba(139, 92, 246, 0.1)",
  },
});

const SearchIconWrapper = styled(Box)({
  position: "absolute",
  left: "20px",
  top: "50%",
  transform: "translateY(-50%)",
  color: "rgba(139, 92, 246, 0.6)",
  pointerEvents: "none",
});

const CategoryTag = styled(Box)({
  display: "inline-block",
  padding: "4px 12px",
  borderRadius: "6px",
  fontSize: "11px",
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  marginBottom: "8px",
  background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
  color: "#ffffff",
  boxShadow: "0 2px 8px rgba(139, 92, 246, 0.3)",
});

const StyledAccordion = styled(Accordion)({
  backgroundColor: "rgba(0, 0, 0, 0.2)",
  backgroundImage: "none",
  borderRadius: "12px !important",
  marginBottom: "16px",
  border: "1px solid rgba(139, 92, 246, 0.1)",
  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  overflow: "hidden",
  "&:before": {
    display: "none",
  },
  "&.Mui-expanded": {
    margin: "0 0 16px 0",
    border: "1px solid rgba(139, 92, 246, 0.3)",
    boxShadow: "0 8px 24px rgba(139, 92, 246, 0.2)",
    transform: "translateY(-2px)",
  },
  "&:hover": {
    borderColor: "rgba(139, 92, 246, 0.3)",
    backgroundColor: "rgba(139, 92, 246, 0.05)",
  },
});

const StyledAccordionSummary = styled(AccordionSummary)({
  padding: "8px 24px",
  minHeight: "72px",
  backgroundColor: "transparent",
  transition: "all 0.3s ease",
  "&.Mui-expanded": {
    backgroundColor: "rgba(139, 92, 246, 0.08)",
    minHeight: "72px",
    borderBottom: "1px solid rgba(139, 92, 246, 0.2)",
  },
  "& .MuiAccordionSummary-content": {
    margin: "16px 0",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  "& .MuiAccordionSummary-expandIconWrapper": {
    color: "#8b5cf6",
    transition: "all 0.3s ease",
    "&.Mui-expanded": {
      transform: "rotate(180deg)",
    },
  },
});

const QuestionText = styled(Typography)({
  color: "rgba(255, 255, 255, 0.95)",
  fontSize: "16px",
  fontWeight: 600,
  lineHeight: 1.5,
});

const StyledAccordionDetails = styled(AccordionDetails)({
  padding: "24px",
  backgroundColor: "rgba(0, 0, 0, 0.2)",
  borderTop: "none",
});

const AnswerText = styled(Typography)({
  color: "rgba(255, 255, 255, 0.7)",
  fontSize: "15px",
  lineHeight: 1.7,
  fontWeight: 400,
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

function Faq() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  // Filter FAQ based on search query
  const filteredFaq = faqData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get unique categories
  const categories = [...new Set(faqData.map((faq) => faq.category))];

  return (
    <PageWrapper>
      <StyledContainer>
        <HeaderSection>
          <HeaderContent>
            <IconWrapper>
              <HelpOutlineOutlinedIcon sx={{ fontSize: 40, color: "#8b5cf6" }} />
            </IconWrapper>
            <TitleWrapper>
              <StyledTitle>Frequently Asked Questions</StyledTitle>
              <Subtitle>
                Find answers to common questions about the admin dashboard
              </Subtitle>
            </TitleWrapper>
            <StatsBox>
              <StatItem>
                <StatValue>{faqData.length}</StatValue>
                <StatLabel>Questions</StatLabel>
              </StatItem>
              <StatItem>
                <StatValue>{categories.length}</StatValue>
                <StatLabel>Categories</StatLabel>
              </StatItem>
            </StatsBox>
          </HeaderContent>
        </HeaderSection>

        <ContentSection>
          <SearchBox>
            <SearchIconWrapper>
              <SearchIcon />
            </SearchIconWrapper>
            <SearchInput
              type="text"
              placeholder="Search for questions or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </SearchBox>

          {filteredFaq.length > 0 ? (
            filteredFaq.map((faq) => (
              <StyledAccordion
                key={faq.id}
                expanded={expanded === `panel${faq.id}`}
                onChange={handleChange(`panel${faq.id}`)}
              >
                <StyledAccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`panel${faq.id}-content`}
                  id={`panel${faq.id}-header`}
                >
                  <CategoryTag>{faq.category}</CategoryTag>
                  <QuestionText>{faq.question}</QuestionText>
                </StyledAccordionSummary>
                <StyledAccordionDetails>
                  <AnswerText>{faq.answer}</AnswerText>
                </StyledAccordionDetails>
              </StyledAccordion>
            ))
          ) : (
            <Box
              sx={{
                textAlign: "center",
                padding: "64px 24px",
                backgroundColor: "rgba(139, 92, 246, 0.05)",
                borderRadius: "12px",
                border: "1px solid rgba(139, 92, 246, 0.1)",
              }}
            >
              <SearchIcon
                sx={{
                  fontSize: 64,
                  color: "rgba(139, 92, 246, 0.3)",
                  marginBottom: "16px",
                }}
              />
              <Typography
                sx={{
                  color: "rgba(255, 255, 255, 0.7)",
                  fontSize: "18px",
                  fontWeight: 600,
                  marginBottom: "8px",
                }}
              >
                No Results Found
              </Typography>
              <Typography
                sx={{
                  color: "rgba(255, 255, 255, 0.5)",
                  fontSize: "14px",
                }}
              >
                Try adjusting your search query or browse all questions above
              </Typography>
            </Box>
          )}
        </ContentSection>
      </StyledContainer>
    </PageWrapper>
  );
}

export default Faq;
