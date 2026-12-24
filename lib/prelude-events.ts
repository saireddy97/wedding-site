import type { PreludeEvent } from "./prelude-types";

// The default wedding dates, times, locations, and display order.
//   audience "everyone": shown to every visitor.
//   audience "guests":   shown only after a guest signs in with a number on the list.
//   date: YYYY-MM-DD, or null to show "Date to be announced".
//   dressCode / locationUrl: optional. locationUrl must start with https://
const EVENTS: PreludeEvent[] = [
  {
    id: "haldi",
    title: "Haldi",
    date: "2027-02-15",
    time: "9:00 AM",
    venue: "",
    details: "",
    dressCode: "",
    locationUrl: "",
    audience: "everyone",
    sortOrder: 1,
  },
  {
    id: "sangeet",
    title: "Sangeet",
    date: "2027-02-14",
    time: "6:00 PM",
    venue: "",
    details: "",
    dressCode: "",
    locationUrl: "",
    audience: "everyone",
    sortOrder: 2,
  },
  {
    id: "pellikuturu",
    title: "Pellikuturu",
    date: "2027-02-20",
    time: "10:00 AM",
    venue: "Shapur Nagar, Hyderabad",
    details: "",
    dressCode: "",
    locationUrl: "",
    audience: "everyone",
    sortOrder: 4,
  },
  {
    id: "pellikoduku",
    title: "Pellikoduku",
    date: "2027-02-20",
    time: "10:00 AM",
    venue: "Indugupalli, NTR District, Andhra Pradesh",
    details: "",
    dressCode: "",
    locationUrl: "",
    audience: "everyone",
    sortOrder: 3,
  },
  {
    id: "marriage",
    title: "Marriage",
    date: "2027-02-21",
    time: "10:30 AM",
    googleCalendarTime: "10:00 AM",
    venue: "LV Convention, Suchitra Rd, Beside Spring Fields Colony, Hyderabad",
    venueLabel: "LV Convention, Suchitra Rd, Hyderabad",
    details: "",
    dressCode: "",
    locationUrl: "",
    audience: "everyone",
    sortOrder: 5,
  },
];

// Shown in sortOrder, so the list above can be in any order.
export const PRELUDE_EVENTS: PreludeEvent[] = [...EVENTS].sort((a, b) => a.sortOrder - b.sortOrder);
