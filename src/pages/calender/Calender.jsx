import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import {
  Stack,
  Box,
  Typography,
  Checkbox,
  FormControlLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  IconButton,
} from "@mui/material";
import { formatDate } from "@fullcalendar/core";
import { useState } from "react";
import { styled } from "@mui/material/styles";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import CloseIcon from "@mui/icons-material/Close";
import EventOutlinedIcon from "@mui/icons-material/EventOutlined";

// Event utilities
let eventGuid = 0;
const createEventId = () => String(eventGuid++);

const EVENT_COLORS = [
  "#8b5cf6",
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
];

const getRandomColor = () => {
  return EVENT_COLORS[Math.floor(Math.random() * EVENT_COLORS.length)];
};

const INITIAL_EVENTS = [
  {
    id: createEventId(),
    title: "Team Meeting",
    start: new Date().toISOString().split("T")[0] + "T10:00:00",
    end: new Date().toISOString().split("T")[0] + "T11:00:00",
    backgroundColor: "#8b5cf6",
    borderColor: "#8b5cf6",
  },
  {
    id: createEventId(),
    title: "Client Presentation",
    start: new Date().toISOString().split("T")[0] + "T14:00:00",
    end: new Date().toISOString().split("T")[0] + "T15:30:00",
    backgroundColor: "#3b82f6",
    borderColor: "#3b82f6",
  },
];

const PageWrapper = styled(Box)({
  padding: "24px",
  minHeight: "100vh",
  background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)",
});

const SidebarWrapper = styled(Box)({
  backgroundColor: "rgba(20, 20, 20, 0.8)",
  backdropFilter: "blur(20px)",
  borderRadius: "16px",
  padding: "24px",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  color: "#ffffff",
  "& h2": {
    color: "#8b5cf6",
    marginBottom: "16px",
    fontSize: "20px",
    fontWeight: 600,
  },
  "& ul": {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  "& li": {
    marginBottom: "12px",
    padding: "14px",
    backgroundColor: "rgba(139, 92, 246, 0.1)",
    borderRadius: "10px",
    border: "1px solid rgba(139, 92, 246, 0.25)",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.2)",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    "&:hover": {
      backgroundColor: "rgba(139, 92, 246, 0.2)",
      transform: "translateX(4px)",
      borderColor: "rgba(139, 92, 246, 0.4)",
      boxShadow: "0 4px 12px rgba(139, 92, 246, 0.3)",
    },
    "& b": {
      color: "#a78bfa",
      fontSize: "13px",
      fontWeight: 600,
      display: "block",
      marginBottom: "4px",
    },
    "& i": {
      color: "rgba(255, 255, 255, 0.9)",
      fontSize: "14px",
      fontStyle: "normal",
      fontWeight: 500,
      display: "block",
    },
  },
});

const CalendarWrapper = styled(Box)({
  backgroundColor: "rgba(20, 20, 20, 0.8)",
  backdropFilter: "blur(20px)",
  borderRadius: "16px",
  padding: "24px",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  flex: 1,
  "& .fc": {
    color: "#ffffff",
    height: "100%",
  },
  "& .fc-toolbar-title": {
    color: "#ffffff",
    fontSize: "28px",
    fontWeight: 700,
  },
  "& .fc-button": {
    backgroundColor: "#8b5cf6",
    border: "none",
    textTransform: "capitalize",
    fontSize: "14px",
    padding: "8px 16px",
    borderRadius: "8px",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "#7c3aed",
      transform: "translateY(-2px)",
    },
    "&:disabled": {
      backgroundColor: "rgba(139, 92, 246, 0.3)",
    },
    "&.fc-button-active": {
      backgroundColor: "#6d28d9",
    },
  },
  "& .fc-day": {
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    transition: "all 0.2s ease",
  },
  "& .fc-day:hover": {
    backgroundColor: "rgba(139, 92, 246, 0.05)",
  },
  "& .fc-day-today": {
    backgroundColor: "rgba(139, 92, 246, 0.15) !important",
  },
  "& .saudi-weekend": {
    backgroundColor: "rgba(59, 130, 246, 0.08) !important",
    "& .fc-daygrid-day-number": {
      color: "#60a5fa",
      fontWeight: 600,
    },
  },
  "& .fc-day-today.saudi-weekend": {
    backgroundColor: "rgba(139, 92, 246, 0.2) !important",
  },
  "& .fc-daygrid-day-number": {
    color: "rgba(255, 255, 255, 0.8)",
    padding: "8px",
    fontSize: "14px",
    fontWeight: 500,
  },
  "& .fc-col-header-cell": {
    backgroundColor: "rgba(139, 92, 246, 0.1)",
    padding: "12px",
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  "& .fc-col-header-cell.saudi-weekend": {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    "& .fc-col-header-cell-cushion": {
      color: "#60a5fa",
    },
  },
  "& .fc-col-header-cell-cushion": {
    color: "#a78bfa",
    fontWeight: 600,
    textTransform: "uppercase",
    fontSize: "12px",
  },
  "& .fc-event": {
    cursor: "pointer",
    border: "none",
    borderRadius: "6px",
    padding: "4px 8px",
    transition: "all 0.3s ease",
    fontSize: "13px",
    fontWeight: 500,
    marginBottom: "2px",
    "&:hover": {
      transform: "scale(1.02)",
      boxShadow: "0 4px 12px rgba(139, 92, 246, 0.4)",
    },
  },
  "& .fc-event-time": {
    fontWeight: 600,
    marginRight: "4px",
  },
  "& .fc-event-title": {
    fontWeight: 500,
  },
  "& .fc-daygrid-event": {
    whiteSpace: "normal",
    alignItems: "flex-start",
    padding: "4px 6px",
    marginBottom: "2px",
  },
  "& .fc-daygrid-event-dot": {
    display: "none",
  },
  "& .fc-daygrid-more-link": {
    color: "#a78bfa",
    fontSize: "12px",
    fontWeight: 600,
    padding: "4px 8px",
    borderRadius: "4px",
    backgroundColor: "rgba(139, 92, 246, 0.1)",
    border: "1px solid rgba(139, 92, 246, 0.3)",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "rgba(139, 92, 246, 0.2)",
      color: "#ffffff",
    },
  },
  "& .fc-popover": {
    backgroundColor: "rgba(20, 20, 20, 0.98)",
    backdropFilter: "blur(20px)",
    border: "1px solid rgba(139, 92, 246, 0.3)",
    borderRadius: "12px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.6)",
    overflow: "hidden",
  },
  "& .fc-popover-header": {
    backgroundColor: "rgba(139, 92, 246, 0.2)",
    color: "#ffffff",
    padding: "12px 16px",
    fontSize: "14px",
    fontWeight: 600,
    borderBottom: "1px solid rgba(139, 92, 246, 0.3)",
  },
  "& .fc-popover-close": {
    color: "rgba(255, 255, 255, 0.7)",
    fontSize: "20px",
    opacity: 1,
    "&:hover": {
      color: "#ffffff",
    },
  },
  "& .fc-popover-body": {
    backgroundColor: "rgba(10, 10, 10, 0.8)",
    padding: "8px",
    maxHeight: "300px",
    overflowY: "auto",
    "&::-webkit-scrollbar": {
      width: "8px",
    },
    "&::-webkit-scrollbar-track": {
      background: "rgba(255, 255, 255, 0.05)",
      borderRadius: "4px",
    },
    "&::-webkit-scrollbar-thumb": {
      background: "rgba(139, 92, 246, 0.5)",
      borderRadius: "4px",
      "&:hover": {
        background: "rgba(139, 92, 246, 0.7)",
      },
    },
  },
  "& .fc-timegrid-slot": {
    height: "3em",
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  "& .fc-timegrid-slot-label": {
    color: "rgba(255, 255, 255, 0.6)",
    fontSize: "12px",
  },
  "& .fc-timegrid-event": {
    borderRadius: "6px",
    padding: "4px 8px",
  },
  "& .fc-timegrid-col.saudi-weekend": {
    backgroundColor: "rgba(59, 130, 246, 0.05)",
  },
  "& .fc-day-fri, & .fc-day-sat": {
    backgroundColor: "rgba(59, 130, 246, 0.05)",
  },
  "& .fc-col-header-cell.fc-day-fri, & .fc-col-header-cell.fc-day-sat": {
    backgroundColor: "rgba(59, 130, 246, 0.15)",
    "& .fc-col-header-cell-cushion": {
      color: "#60a5fa",
    },
  },
  "& .fc-scrollgrid": {
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  "& .fc-theme-standard td, & .fc-theme-standard th": {
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  "& .fc-more-popover .fc-event": {
    marginBottom: "4px",
  },
});

const StyledDialog = styled(Dialog)({
  "& .MuiDialog-paper": {
    backgroundColor: "rgba(20, 20, 20, 0.95)",
    backdropFilter: "blur(20px)",
    borderRadius: "16px",
    border: "1px solid rgba(139, 92, 246, 0.3)",
    minWidth: "500px",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
  },
});

const StyledDialogTitle = styled(DialogTitle)({
  background:
    "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(59, 130, 246, 0.2) 100%)",
  color: "#ffffff",
  fontSize: "24px",
  fontWeight: 700,
  padding: "24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
});

const StyledTextField = styled(TextField)({
  "& .MuiInputLabel-root": {
    color: "rgba(255, 255, 255, 0.6)",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#8b5cf6",
  },
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    "& fieldset": {
      borderColor: "rgba(139, 92, 246, 0.3)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(139, 92, 246, 0.5)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#8b5cf6",
    },
  },
  "& .MuiOutlinedInput-input": {
    color: "#ffffff",
  },
});

const ActionButton = styled(Button)({
  background: "linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)",
  color: "#ffffff",
  fontWeight: 600,
  padding: "10px 24px",
  borderRadius: "8px",
  textTransform: "none",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 20px rgba(139, 92, 246, 0.4)",
  },
});

const AddButton = styled(Button)({
  background: "linear-gradient(135deg, #10b981 0%, #14b8a6 100%)",
  color: "#ffffff",
  fontWeight: 600,
  padding: "12px 24px",
  borderRadius: "8px",
  textTransform: "none",
  marginBottom: "16px",
  width: "100%",
  transition: "all 0.3s ease",
  "&:hover": {
    background: "linear-gradient(135deg, #059669 0%, #0d9488 100%)",
    transform: "translateY(-2px)",
    boxShadow: "0 8px 20px rgba(16, 185, 129, 0.4)",
  },
});

function renderEventContent(eventInfo) {
  return (
    <>
      <b>{eventInfo.timeText}</b>
      <i>{eventInfo.event.title}</i>
    </>
  );
}

function SidebarEvent({ event }) {
  return (
    <li key={event.id}>
      <b>
        {formatDate(event.start, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </b>
      <i>{event.title}</i>
    </li>
  );
}

function Calender() {
  const [weekendsVisible, setWeekendsVisible] = useState(true);
  const [currentEvents, setCurrentEvents] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [calendarRef, setCalendarRef] = useState(null);
  const [newEvent, setNewEvent] = useState({
    title: "",
    start: "",
    end: "",
    description: "",
  });

  function handleWeekendsToggle() {
    setWeekendsVisible(!weekendsVisible);
  }

  function handleEvents(events) {
    setCurrentEvents(events);
  }

  // Handle date selection to add new appointment
  function handleDateSelect(selectInfo) {
    setSelectedDate(selectInfo);
    setNewEvent({
      title: "",
      start: selectInfo.startStr,
      end: selectInfo.endStr,
      description: "",
    });
    setOpenDialog(true);
  }

  // Handle adding new appointment
  function handleAddEvent() {
    if (newEvent.title) {
      const calendarApi = selectedDate?.view?.calendar || calendarRef;

      if (calendarApi) {
        if (selectedDate?.view?.calendar) {
          calendarApi.unselect(); // clear date selection
        }

        const randomColor = getRandomColor();

        calendarApi.addEvent({
          id: createEventId(),
          title: newEvent.title,
          start: newEvent.start,
          end: newEvent.end,
          allDay: selectedDate?.allDay || false,
          backgroundColor: randomColor,
          borderColor: randomColor,
          extendedProps: {
            description: newEvent.description,
          },
        });

        handleCloseDialog();
      }
    }
  }

  // Handle clicking on event to delete
  function handleEventClick(clickInfo) {
    if (
      window.confirm(
        `Are you sure you want to delete the appointment '${clickInfo.event.title}'?`
      )
    ) {
      clickInfo.event.remove();
    }
  }

  // Handle drag and drop to reschedule
  function handleEventDrop(eventDropInfo) {
    console.log(
      `Event "${eventDropInfo.event.title}" moved to ${eventDropInfo.event.start}`
    );
  }

  // Handle event resize
  function handleEventResize(eventResizeInfo) {
    console.log(
      `Event "${eventResizeInfo.event.title}" resized to ${eventResizeInfo.event.end}`
    );
  }

  function handleCloseDialog() {
    setOpenDialog(false);
    setSelectedDate(null);
    setNewEvent({
      title: "",
      start: "",
      end: "",
      description: "",
    });
  }

  function handleManualAdd() {
    const now = new Date();
    const start = now.toISOString().slice(0, 16);
    const end = new Date(now.getTime() + 60 * 60 * 1000)
      .toISOString()
      .slice(0, 16);

    setNewEvent({
      title: "",
      start: start,
      end: end,
      description: "",
    });
    setSelectedDate({ allDay: false, startStr: start, endStr: end });
    setOpenDialog(true);
  }

  function handleCalendarRef(calendar) {
    if (calendar) {
      setCalendarRef(calendar.getApi());
    }
  }

  return (
    <PageWrapper>
      <Stack direction="row" spacing={3}>
        <SidebarWrapper sx={{ width: "350px" }}>
          <AddButton
            startIcon={<AddCircleOutlineIcon />}
            onClick={handleManualAdd}
          >
            Add New Appointment
          </AddButton>

          <div>
            <h2>Instructions</h2>
            <ul>
              <li>Click on a date/time to create an appointment</li>
              <li>Drag and drop events to reschedule them</li>
              <li>Click an event to delete it</li>
              <li>Resize events by dragging their edges</li>
              <li
                style={{ fontSize: "12px", color: "#60a5fa", marginTop: "8px" }}
              >
                Weekend: Friday & Saturday
              </li>
            </ul>
          </div>
          <div style={{ marginTop: "32px" }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={weekendsVisible}
                  onChange={handleWeekendsToggle}
                  sx={{
                    color: "rgba(139, 92, 246, 0.6)",
                    "&.Mui-checked": {
                      color: "#8b5cf6",
                    },
                  }}
                />
              }
              label="Show Weekends (Fri & Sat)"
              sx={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "14px" }}
            />
          </div>
          <div style={{ marginTop: "32px" }}>
            <h2>All Appointments ({currentEvents.length})</h2>
            <ul>
              {currentEvents.map((event) => (
                <SidebarEvent key={event.id} event={event} />
              ))}
            </ul>
          </div>
        </SidebarWrapper>

        <CalendarWrapper>
          <FullCalendar
            ref={handleCalendarRef}
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            initialView="dayGridMonth"
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            initialEvents={INITIAL_EVENTS}
            select={handleDateSelect}
            eventContent={renderEventContent}
            eventClick={handleEventClick}
            eventDrop={handleEventDrop}
            eventResize={handleEventResize}
            eventsSet={handleEvents}
            firstDay={0}
            locale="en"
            hiddenDays={weekendsVisible ? [] : [5, 6]}
            businessHours={{
              daysOfWeek: [0, 1, 2, 3, 4],
              startTime: "08:00",
              endTime: "18:00",
            }}
            dayCellClassNames={(arg) => {
              const dayOfWeek = arg.date.getDay();
              // Friday = 5, Saturday = 6 (Saudi Weekend)
              if (dayOfWeek === 5 || dayOfWeek === 6) {
                return ["saudi-weekend"];
              }
              return [];
            }}
            dayHeaderClassNames={(arg) => {
              const dayOfWeek = arg.date.getDay();
              // Friday = 5, Saturday = 6 (Saudi Weekend)
              if (dayOfWeek === 5 || dayOfWeek === 6) {
                return ["saudi-weekend"];
              }
              return [];
            }}
          />
        </CalendarWrapper>
      </Stack>

      {/* Add Appointment Dialog */}
      <StyledDialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <StyledDialogTitle>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <EventOutlinedIcon sx={{ color: "#8b5cf6" }} />
            <span>Create New Appointment</span>
          </Box>
          <IconButton
            onClick={handleCloseDialog}
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              "&:hover": { color: "#ffffff" },
            }}
          >
            <CloseIcon />
          </IconButton>
        </StyledDialogTitle>
        <DialogContent
          sx={{ padding: "24px", backgroundColor: "rgba(10, 10, 10, 0.5)" }}
        >
          <Stack spacing={3} sx={{ marginTop: "8px" }}>
            <StyledTextField
              fullWidth
              label="Appointment Title"
              value={newEvent.title}
              onChange={(e) =>
                setNewEvent({ ...newEvent, title: e.target.value })
              }
              required
              autoFocus
            />
            <StyledTextField
              fullWidth
              label="Start Date & Time"
              type="datetime-local"
              value={newEvent.start}
              onChange={(e) =>
                setNewEvent({ ...newEvent, start: e.target.value })
              }
              InputLabelProps={{ shrink: true }}
              required
            />
            <StyledTextField
              fullWidth
              label="End Date & Time"
              type="datetime-local"
              value={newEvent.end}
              onChange={(e) =>
                setNewEvent({ ...newEvent, end: e.target.value })
              }
              InputLabelProps={{ shrink: true }}
              required
            />
            <StyledTextField
              fullWidth
              label="Description (Optional)"
              value={newEvent.description}
              onChange={(e) =>
                setNewEvent({ ...newEvent, description: e.target.value })
              }
              multiline
              rows={3}
            />
          </Stack>
        </DialogContent>
        <DialogActions
          sx={{
            padding: "16px 24px",
            backgroundColor: "rgba(10, 10, 10, 0.5)",
            borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          }}
        >
          <Button
            onClick={handleCloseDialog}
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              "&:hover": { backgroundColor: "rgba(255, 255, 255, 0.05)" },
            }}
          >
            Cancel
          </Button>
          <ActionButton
            onClick={handleAddEvent}
            disabled={!newEvent.title}
            startIcon={<AddCircleOutlineIcon />}
          >
            Add Appointment
          </ActionButton>
        </DialogActions>
      </StyledDialog>
    </PageWrapper>
  );
}

export default Calender;
