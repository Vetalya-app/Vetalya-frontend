import type { RecordValues, ResourceId } from "@/contracts/records";
import type { Session } from "@/lib/auth/session";
import { fixtureId } from "./fixture-id";

// Apply these offsets only when the local mock repository seeds a new calendar.
export const appointmentFixtureDayOffsets: Record<
  string,
  readonly (number | null)[]
> = {
  "green-paws/pune-main": [0, 0, 1, null],
  "solo-practice/mumbai-main": [0],
};

const mainLocation = "green-paws/pune-main";
const greenPawsPet = (index: number) => fixtureId("pets", "green-paws", index);
const bruno = greenPawsPet(0);
const milo = greenPawsPet(1);
const earlierBrunoVisit = fixtureId("consultations", mainLocation, 2);

export const primaryFixtures: Record<ResourceId, RecordValues[]> = {
  "subscription-plans": [],
  appointments: [
    {
      time: "09:00",
      pet: "Bruno",
      petId: bruno,
      caregiver: "Aarav Sharma",
      doctor: "Dr. Mehta",
      service: "Vaccination",
      status: "Confirmed",
    },
    {
      time: "09:30",
      pet: "Milo",
      petId: milo,
      caregiver: "Riya Patil",
      doctor: "Dr. Iyer",
      service: "Check-up",
      status: "Checked in",
    },
    {
      time: "10:15",
      pet: "Luna",
      petId: greenPawsPet(2),
      caregiver: "Sana Khan",
      doctor: "Dr. Mehta",
      service: "Follow-up",
      status: "Waiting",
    },
    {
      time: "11:00",
      pet: "Coco",
      petId: greenPawsPet(3),
      caregiver: "Priya Joshi",
      doctor: "Dr. Shah",
      service: "Skin consult",
      status: "Confirmed",
    },
  ],
  pets: [
    {
      pet: "Bruno",
      speciesBreed: "Dog / Labrador",
      caregiver: "Aarav Sharma",
      phone: "Demo contact",
      status: "Active",
    },
    {
      pet: "Milo",
      speciesBreed: "Cat / Persian",
      caregiver: "Riya Patil",
      phone: "Demo contact",
      status: "Active",
    },
    {
      pet: "Luna",
      speciesBreed: "Dog / Indie",
      caregiver: "Sana Khan",
      phone: "Demo contact",
      status: "Active",
    },
    {
      pet: "Coco",
      speciesBreed: "Dog / Indie",
      caregiver: "Priya Joshi",
      phone: "Demo contact",
      status: "Active",
    },
  ],
  consultations: [
    {
      pet: "Bruno",
      petId: bruno,
      appointmentId: fixtureId("appointments", mainLocation, 0),
      doctor: "Dr. Mehta",
      reason: "Vaccination",
      status: "Draft",
    },
    {
      pet: "Milo",
      petId: milo,
      appointmentId: fixtureId("appointments", mainLocation, 1),
      doctor: "Dr. Iyer",
      reason: "Check-up",
      status: "Waiting",
    },
    {
      pet: "Bruno",
      petId: bruno,
      doctor: "Dr. Mehta",
      reason: "Wellness visit",
      recordedDate: "2025-11-15",
      status: "Finalized",
    },
  ],
  prescriptions: [
    {
      prescriptionId: "RX-1001",
      pet: "Bruno",
      petId: bruno,
      consultationId: earlierBrunoVisit,
      doctor: "Dr. Mehta",
      recordedDate: "2025-11-15",
      medication: "Demo medication",
      instructions: "Recorded instructions from the fictional visit.",
      status: "Issued",
    },
    {
      prescriptionId: "RX-1002",
      pet: "Milo",
      petId: milo,
      consultationId: fixtureId("consultations", mainLocation, 1),
      doctor: "Dr. Iyer",
      status: "Draft",
    },
  ],
  billing: [
    {
      invoice: "INV-101",
      pet: "Bruno",
      petId: bruno,
      consultationId: earlierBrunoVisit,
      recordedDate: "2025-11-15",
      amount: "500",
      status: "Paid",
    },
    {
      invoice: "INV-102",
      pet: "Milo",
      petId: milo,
      consultationId: fixtureId("consultations", mainLocation, 1),
      amount: "750",
      status: "Pending",
    },
  ],
  team: [
    {
      name: "Dr. Mehta",
      role: "Veterinarian",
      specialty: "General medicine",
      status: "Active",
    },
    {
      name: "Dr. Iyer",
      role: "Veterinarian",
      specialty: "Internal medicine",
      status: "Active",
    },
    {
      name: "Riya",
      role: "Receptionist",
      specialty: "Front desk",
      status: "Active",
    },
    {
      name: "Dr. Shah",
      role: "Veterinarian",
      specialty: "Dermatology",
      status: "Active",
    },
  ],
  scheduling: [
    {
      doctor: "Dr. Mehta",
      day: "Monday",
      start: "09:00",
      end: "18:00",
      status: "Active",
    },
    {
      doctor: "Dr. Iyer",
      day: "Tuesday",
      start: "10:00",
      end: "17:00",
      status: "Active",
    },
  ],
  services: [
    {
      service: "Consultation",
      duration: "30 min",
      price: "500",
      status: "Active",
    },
    {
      service: "Vaccination",
      duration: "20 min",
      price: "350",
      status: "Active",
    },
  ],
  notifications: [
    {
      title: "Appointment",
      details: "Milo has checked in",
      status: "Unread",
    },
    {
      title: "Prescription",
      details: "Milo has a draft",
      status: "Unread",
    },
  ],
  "admin/organizations": [
    {
      organization: "Green Paws Clinic",
      city: "Pune",
      plan: "Clinic",
      status: "Active",
    },
    {
      organization: "Demo Solo Practice",
      city: "Mumbai",
      plan: "Trial",
      status: "Active",
    },
  ],
  "admin/veterinarians": [
    {
      name: "Dr. Demo",
      council: "Maharashtra",
      registration: "DEMO-001",
      status: "Pending",
    },
  ],
  "admin/plans": [
    {
      plan: "Solo",
      price: "799",
      seats: "1",
      locations: "1",
      status: "Active",
    },
    {
      plan: "Clinic",
      price: "1999",
      seats: "3",
      locations: "1",
      status: "Active",
    },
    {
      plan: "Hospital",
      price: "Custom",
      seats: "Configurable",
      locations: "Configurable",
      status: "Draft",
    },
  ],
  "admin/coupons": [
    {
      code: "WELCOME10",
      discount: "10%",
      expiry: "2027-01-31",
      status: "Active",
    },
  ],
  "admin/audit": [
    {
      event: "Record released",
      actor: "Dr. Mehta",
      time: "09:15",
      status: "Recorded",
    },
  ],
  profile: [
    {
      name: "Green Paws Clinic",
      city: "Pune",
      email: "clinic@example.com",
      hours: "09:00 – 18:00",
    },
  ],
  verification: [],
};

export const demoSession: Session = {
  user: { id: "demo-user", name: "Dr. Mehta" },
  platformRole: "PLATFORM_ADMIN",
  memberships: [
    {
      organizationId: "green-paws",
      name: "Green Paws Clinic",
      role: "ORGANIZATION_ADMIN",
      subscription: "trial",
      locations: [
        { id: "pune-main", name: "Pune Main", city: "Pune" },
        { id: "pune-east", name: "Pune East", city: "Pune" },
      ],
    },
    {
      organizationId: "solo-practice",
      name: "Demo Solo Practice",
      role: "ORGANIZATION_ADMIN",
      subscription: "active",
      locations: [{ id: "mumbai-main", name: "Mumbai Main", city: "Mumbai" }],
    },
  ],
};

export const secondaryFixtures: Partial<Record<ResourceId, RecordValues[]>> = {
  pets: [
    {
      pet: "Pepper",
      speciesBreed: "Cat / Domestic shorthair",
      caregiver: "Demo pet parent",
      phone: "",
      status: "Active",
    },
  ],
  team: [
    {
      name: "Dr. Nair",
      role: "Veterinarian",
      specialty: "General medicine",
      status: "Active",
    },
  ],
  profile: [
    {
      name: "Demo Solo Practice",
      city: "Mumbai",
      email: "solo@example.com",
      hours: "10:00 – 17:00",
    },
  ],
  appointments: [
    {
      time: "10:00",
      pet: "Pepper",
      petId: fixtureId("pets", "solo-practice", 0),
      caregiver: "Demo pet parent",
      doctor: "Dr. Nair",
      service: "Check-up",
      status: "Confirmed",
    },
  ],
};
