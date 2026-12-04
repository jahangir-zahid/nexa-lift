export type ContactRecord = {
  name: string;
  email: string;
  phone: string;
};

export const contactGroups: Record<"pmo" | "customerSupport", { title: string; contacts: ContactRecord[] }> = {
  pmo: {
    title: "PMO",
    contacts: [
      { name: "Md Humera Tasneem", email: "pathanhumeratasneem@gmail.com", phone: "7675802009" },
      { name: "Sahiya Nuzhath", email: "sahiyanuzhath77@gmail.com", phone: "9440142352" },
    ],
  },
  customerSupport: {
    title: "Customer Support",
    contacts: [
      { name: "Jahangir Ali", email: "zahid.editz.6@gmail.com", phone: "8639446180" },
      { name: "Syed Zaheer", email: "syednzaheer15@gmail.com", phone: "7396567244" },
    ],
  },
};
