export type Branch = { id: string; name: string; address: string; phone?: string; hours?: string; note?: string; image: string };

export const branches: Branch[] = [
  { id: "ramna-road", name: "Ramna Road · Main Branch", address: "Ramna Road, Durga Bari, Gaya Ji, Bihar 823001", phone: "+91 87894 93586", hours: "Daily · 8:00 AM to 10:00 PM", image: "/images/licensed/gaya-vishnupad.jpg" },
  { id: "manpur", name: "Manpur · Mofussil Mod", address: "Mofussil Mod, Manpur, Gaya Ji, Bihar 823003", hours: "Daily until 10:00 PM", note: "Visit for morning opening time.", image: "/images/licensed/gaya-mahabodhi.jpg" },
  { id: "swarajpuri-road", name: "Swarajpuri Road", address: "Near Hotel Samrat (Anand Cinema area), Nagmatia Colony, Gaya Ji, Bihar 823001", phone: "+91 95343 33133", hours: "Daily · 9:00 AM to 10:00 PM", image: "/images/licensed/gaya-vishnupad-2.jpg" },
  { id: "chandauti-mod", name: "Chandauti Mod", address: "Bandi Market, near Pale, Gaya Ji, Bihar 823004", image: "/images/licensed/gaya-vishnupad-3.jpg" },
];

export const branchDirections = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
