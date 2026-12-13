import { DemoOrder, UserProfile } from "@/types";

export const DEMO_USER: UserProfile = {
  id: "user-demo-1",
  name: "Meera Iyer",
  email: "meera.iyer@example.com",
  phone: "+91 98111 00002",
  joinedAt: "12 Dec 2026",
  addresses: [
    {
      id: "addr-1",
      label: "Home",
      recipientName: "Meera Iyer",
      phone: "+91 98111 00002",
      line1: "14, Indiranagar 12th Main",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560038",
      isDefault: true,
    },
  ],
};

export const DEMO_ORDERS: DemoOrder[] = [
  {
    id: "GP-D1044",
    placedAt: "11 Dec 2026, 2:43 pm",
    status: "PLACED",
    total: 700,
    items: [
      { name: "Bhringraj Hair Oil", packSize: "100ml", quantity: 1, price: 340 },
      { name: "Dashmool Oil", packSize: "100ml", quantity: 1, price: 380 },
    ],
  },
  {
    id: "GP-D1002",
    placedAt: "11 Dec 2026, 1:51 am",
    status: "DELIVERED",
    total: 918,
    items: [
      { name: "Ashwagandha Churna", packSize: "100g", quantity: 1, price: 480 },
      { name: "Triphala Churna", packSize: "100g", quantity: 1, price: 330 },
    ],
  },
];

export function createUserFromSignIn(identifier: string, name?: string): UserProfile {
  const isEmail = identifier.includes("@");
  return {
    ...DEMO_USER,
    name: name?.trim() || (isEmail ? identifier.split("@")[0] : "Gopal Customer"),
    email: isEmail ? identifier.trim() : DEMO_USER.email,
    phone: !isEmail ? identifier.trim() : DEMO_USER.phone,
  };
}
