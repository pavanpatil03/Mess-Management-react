import { addDaysISO, dateTimeISO, todayISO } from "../utils/dates.js";

/** Demo-only accounts. Passwords are stored in the browser for the college demo, not for production. */
export const DEMO_ACCOUNTS = [
  {
    id: 1,
    name: "Rajesh Patil",
    username: "admin",
    password: "admin123",
    role: "admin",
    memberId: null,
    email: "rajesh.patil@annapurna-mess.in",
    phone: "9822011100",
    status: "Active",
  },
  {
    id: 2,
    name: "Sneha Kulkarni",
    username: "staff",
    password: "staff123",
    role: "staff",
    memberId: null,
    email: "sneha.kulkarni@annapurna-mess.in",
    phone: "9822011101",
    status: "Active",
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    username: "member",
    password: "member123",
    role: "member",
    memberId: 2,
    email: "amit.deshmukh@gmail.com",
    phone: "9876501009",
    status: "Active",
  },
  {
    id: 4,
    name: "Nitin Pawar",
    username: "inactive",
    password: "inactive123",
    role: "staff",
    memberId: null,
    email: "nitin.pawar@annapurna-mess.in",
    phone: "9822011199",
    status: "Inactive",
  },
];

const PEOPLE = [
  { id: 1, name: "Aarav Sharma", contactNo: "9876501001", joinedDaysAgo: 80, expiryOffset: -12, presentToday: false },
  { id: 2, name: "Amit Deshmukh", contactNo: "9876501009", joinedDaysAgo: 40, expiryOffset: 21, presentToday: true },
  { id: 3, name: "Ananya Iyer", contactNo: "9876501006", joinedDaysAgo: 20, expiryOffset: 6, presentToday: false },
  { id: 4, name: "Arjun Kapoor", contactNo: "9876501017", joinedDaysAgo: 50, expiryOffset: 16, presentToday: true },
  { id: 5, name: "Divya Choudhary", contactNo: "9876501016", joinedDaysAgo: 15, expiryOffset: 28, presentToday: true },
  { id: 6, name: "Ishita Banerjee", contactNo: "9876501012", joinedDaysAgo: 33, expiryOffset: 9, presentToday: false },
  { id: 7, name: "Karan Patel", contactNo: "9876501007", joinedDaysAgo: 12, expiryOffset: 3, presentToday: true },
  { id: 8, name: "Kavya Menon", contactNo: "9876501014", joinedDaysAgo: 44, expiryOffset: 7, presentToday: false },
  { id: 9, name: "Meera Krishnan", contactNo: "9876501018", joinedDaysAgo: 90, expiryOffset: 45, presentToday: true },
  { id: 10, name: "Mohit Agarwal", contactNo: "9876501013", joinedDaysAgo: 70, expiryOffset: -20, presentToday: false },
  { id: 11, name: "Neha Joshi", contactNo: "9876501002", joinedDaysAgo: 25, expiryOffset: 2, presentToday: true },
  { id: 12, name: "Pooja Reddy", contactNo: "9876501010", joinedDaysAgo: 18, expiryOffset: 1, presentToday: false },
  { id: 13, name: "Priya Nair", contactNo: "9876501004", joinedDaysAgo: 60, expiryOffset: 40, presentToday: true },
  { id: 14, name: "Rahul Verma", contactNo: "9876501011", joinedDaysAgo: 22, expiryOffset: 14, presentToday: false },
  { id: 15, name: "Rohan Mehta", contactNo: "9876501003", joinedDaysAgo: 28, expiryOffset: 4, presentToday: true },
  { id: 16, name: "Sanjay Yadav", contactNo: "9876501015", joinedDaysAgo: 36, expiryOffset: 11, presentToday: true },
  { id: 17, name: "Smita Kulkarni", contactNo: "9876501008", joinedDaysAgo: 55, expiryOffset: 25, presentToday: false },
  { id: 18, name: "Vikram Singh", contactNo: "9876501005", joinedDaysAgo: 48, expiryOffset: -3, presentToday: false },
];

function buildMember(person, today) {
  const joiningDate = addDaysISO(today, -person.joinedDaysAgo);
  const expiryDate = addDaysISO(today, person.expiryOffset);
  const attendanceByDate = {};

  for (let offset = -45; offset <= 0; offset += 1) {
    const date = addDaysISO(today, offset);
    if (date < joiningDate) continue;
    let present = (person.id + Math.abs(offset) * 3) % 5 !== 0;
    if (date > expiryDate) present = false;
    attendanceByDate[date] = present;
  }

  attendanceByDate[today] = person.expiryOffset < 0 ? false : person.presentToday;

  return {
    id: person.id,
    name: person.name,
    contactNo: person.contactNo,
    joiningDate,
    expiryDate,
    isPresentToday: Boolean(attendanceByDate[today]),
    lastAttendanceDate: today,
    attendanceByDate,
  };
}

export function createSeedData() {
  const today = todayISO();
  return {
    version: 1,
    settings: {
      id: 1,
      messName: "Annapurna Hostel Mess",
      mealPrice: 120,
      autoExpiryDays: 30,
      supportPhone: "8624982448",
    },
    users: DEMO_ACCOUNTS.map((account) => ({ ...account })),
    members: PEOPLE.map((person) => buildMember(person, today)),
    activities: [
      {
        id: 1,
        type: "attendance",
        message: "Sneha Kulkarni marked Amit Deshmukh present for dinner.",
        actor: "Sneha Kulkarni",
        role: "staff",
        createdAt: dateTimeISO(-1, 19, 40),
      },
      {
        id: 2,
        type: "member_created",
        message: "Rajesh Patil added member Kavya Menon.",
        actor: "Rajesh Patil",
        role: "admin",
        createdAt: dateTimeISO(-2, 11, 15),
      },
      {
        id: 3,
        type: "attendance",
        message: "Sneha Kulkarni marked Rohan Mehta absent for dinner.",
        actor: "Sneha Kulkarni",
        role: "staff",
        createdAt: dateTimeISO(-2, 20, 5),
      },
      {
        id: 4,
        type: "settings",
        message: "Rajesh Patil updated the mess meal price and support phone.",
        actor: "Rajesh Patil",
        role: "admin",
        createdAt: dateTimeISO(-4, 9, 30),
      },
      {
        id: 5,
        type: "member_created",
        message: "Sneha Kulkarni added member Pooja Reddy.",
        actor: "Sneha Kulkarni",
        role: "staff",
        createdAt: dateTimeISO(-6, 16, 10),
      },
      {
        id: 6,
        type: "login",
        message: "Rajesh Patil logged in as admin.",
        actor: "Rajesh Patil",
        role: "admin",
        createdAt: dateTimeISO(0, 8, 5),
      },
    ],
    notifications: [
      {
        id: 1,
        message: "Review members whose meal plans expire this week.",
        read: false,
        createdAt: dateTimeISO(0, 8, 0),
        audience: "admin",
      },
      {
        id: 2,
        message: "Some memberships are past their expiry date.",
        read: false,
        createdAt: dateTimeISO(-1, 9, 0),
        audience: "admin",
      },
      {
        id: 3,
        message: "Tonight's dinner attendance is ready to mark.",
        read: false,
        createdAt: dateTimeISO(0, 7, 30),
        audience: "staff",
      },
      {
        id: 4,
        message: "Meal price is set from mess settings and used in the monthly report.",
        read: true,
        createdAt: dateTimeISO(-4, 9, 35),
        audience: "admin",
      },
      {
        id: 5,
        message: "Amit Deshmukh's member login can view dinner status.",
        read: true,
        createdAt: dateTimeISO(-3, 14, 20),
        audience: "member",
      },
    ],
  };
}
