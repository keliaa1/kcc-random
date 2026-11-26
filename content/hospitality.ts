/**
 * Hospitality content. The hotel and its outlets are operated by Radisson;
 * KCC-operated spaces are marked `operator: "kcc"`.
 */
export const hotel = {
  name: "Radisson Blu Hotel & Convention Centre, Kigali",
  operator: "Radisson Hotel Group",
  rooms: 292,
  floors: 6,
  bookingUrl: "https://www.radissonhotels.com/en-us/hotels/radisson-blu-convention-kigali",
  intro:
    "Wrapped in the woven, basket-inspired façade, the Radisson Blu shares KCC's site and connects directly to the convention centre — delegates move from guest room to plenary without leaving the complex.",
  source: { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kigali_Convention_Centre" },
};

export const outlets = [
  {
    name: "Filini Restaurant",
    operator: "hotel" as const,
    style: "Italian dining",
    text: "Italian cuisine for lunch and dinner, and a refined setting for private dinners during congress weeks.",
    url: "https://www.radissonhotels.com/en-us/hotels/radisson-blu-convention-kigali/dining/filini-restaurant",
  },
  {
    name: "Piazza Bar",
    operator: "hotel" as const,
    style: "Bar & terrace",
    text: "Cocktails and conversation after the final session, with views across Kigali.",
    url: hotel.bookingUrl,
  },
  {
    name: "Business Class Lounge",
    operator: "kcc" as const,
    style: "VIP hospitality",
    text: "An exclusive lounge for VIP delegates, speakers and hosts during events.",
    url: null,
  },
  {
    name: "Auditorium Club",
    operator: "kcc" as const,
    style: "Event hospitality",
    text: "Hospitality associated with the Auditorium for event guests and partners.",
    url: null,
  },
];
