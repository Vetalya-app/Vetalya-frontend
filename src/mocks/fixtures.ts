import type { RecordValues, ResourceId } from "@/contracts/records";
import type { Session } from "@/lib/auth/session";

// Apply these offsets only when the local mock repository seeds a new calendar.
export const appointmentFixtureDayOffsets: Record<
  string,
  Record<string, number>
> = {
  "green-paws/pune-main": { Bruno: 0, Milo: 0, Luna: 1 },
  "solo-practice/mumbai-main": { Pepper: 0 },
};

export const primaryFixtures: Record<ResourceId, RecordValues[]> = {
  "subscription-plans": [],
  appointments: [
    {
      time: "09:00",
      patient: "Bruno",
      caregiver: "Aarav Sharma",
      doctor: "Dr. Mehta",
      service: "Vaccination",
      status: "Confirmed",
    },
    {
      time: "09:30",
      patient: "Milo",
      caregiver: "Riya Patil",
      doctor: "Dr. Iyer",
      service: "Check-up",
      status: "Checked in",
    },
    {
      time: "10:15",
      patient: "Luna",
      caregiver: "Sana Khan",
      doctor: "Dr. Mehta",
      service: "Follow-up",
      status: "Waiting",
    },
    {
      time: "11:00",
      patient: "Coco",
      caregiver: "Priya Joshi",
      doctor: "Dr. Shah",
      service: "Skin consult",
      status: "Confirmed",
    },
  ],
  patients: [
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
      patient: "Bruno",
      doctor: "Dr. Mehta",
      reason: "Vaccination",
      status: "Draft",
    },
    {
      patient: "Milo",
      doctor: "Dr. Iyer",
      reason: "Check-up",
      status: "Waiting",
    },
  ],
  prescriptions: [
    {
      prescriptionId: "RX-1001",
      patient: "Bruno",
      doctor: "Dr. Mehta",
      status: "Issued",
    },
    {
      prescriptionId: "RX-1002",
      patient: "Milo",
      doctor: "Dr. Iyer",
      status: "Draft",
    },
  ],
  billing: [
    {
      invoice: "INV-101",
      patient: "Bruno",
      amount: "500",
      status: "Paid",
    },
    {
      invoice: "INV-102",
      patient: "Milo",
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
  patients: [
    {
      pet: "Pepper",
      speciesBreed: "Cat / Domestic shorthair",
      caregiver: "Demo caregiver",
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
      patient: "Pepper",
      caregiver: "Demo caregiver",
      doctor: "Dr. Nair",
      service: "Check-up",
      status: "Confirmed",
    },
  ],
};
