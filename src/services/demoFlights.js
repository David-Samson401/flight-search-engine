// Sample flight offers for the demo.
//
// Amadeus closed its self-service API on 17 July 2026, so live searches no longer work.
// This file builds made-up offers in the same shape the Amadeus Flight Offers Search API
// returned, so the rest of the app (transformFlightOffer, filters, sorting, chart) is unchanged.
// The same search always gives the same results.

const CARRIERS = {
  EK: "Emirates",
  QR: "Qatar Airlines",
  BA: "British Airways",
  KL: "KLM",
  LH: "Lufthansa",
  TK: "Turkish Airline",
  UA: "United Airlines",
  AA: "American Airlines",
  AI: "Air India",
  B6: "JetBlue",
};

// Where each airline connects when the flight isn't direct
const HUBS = {
  EK: "DXB", QR: "DOH", BA: "LHR", KL: "AMS", LH: "FRA",
  TK: "IST", UA: "EWR", AA: "PHL", AI: "DEL", B6: "BOS",
};

const AIRCRAFT = { 359: "Airbus A350-900", 789: "Boeing 787-9", "77W": "Boeing 777-300ER", 333: "Airbus A330-300" };
const CABIN_MULTIPLIER = { ECONOMY: 1, PREMIUM_ECONOMY: 1.5, BUSINESS: 2.8, FIRST: 4.2 };
const OFFER_COUNT = 14;

// Small seeded random number generator (mulberry32)
function seededRandom(text) {
  let seed = 0;
  for (const char of text) seed = (Math.imul(seed, 31) + char.charCodeAt(0)) | 0;
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const isoDuration = (minutes) => `PT${Math.floor(minutes / 60)}H${minutes % 60}M`;
// Local time without a zone, as Amadeus sends it
const localIso = (ms) => new Date(ms).toISOString().slice(0, 19);

function buildOffer(id, code, route, random) {
  const { from, to, date, cabin, returnDate, baseMinutes } = route;
  const hub = HUBS[code];
  const canConnect = hub !== from && hub !== to;
  const roll = random();
  const stops = !canConnect || roll < 0.3 ? 0 : 1;

  const start = Date.parse(`${date}T00:00:00Z`) + (5 + Math.floor(random() * 18)) * 3600000 + Math.floor(random() * 12) * 300000;
  const airMinutes = baseMinutes + Math.floor(random() * 50) + stops * 70;
  const layover = stops ? 65 + Math.floor(random() * 190) : 0;
  const total = airMinutes + layover;

  const leg = (origin, destination, startsAt, minutes) => ({
    departure: { iataCode: origin, at: localIso(startsAt) },
    arrival: { iataCode: destination, at: localIso(startsAt + minutes * 60000) },
    carrierCode: code,
    number: String(100 + Math.floor(random() * 800)),
    aircraft: { code: Object.keys(AIRCRAFT)[Math.floor(random() * 4)] },
    duration: isoDuration(minutes),
  });

  const firstLeg = Math.round(airMinutes * 0.55);
  const segments = stops
    ? [
        leg(from, hub, start, firstLeg),
        leg(hub, to, start + (firstLeg + layover) * 60000, airMinutes - firstLeg),
      ]
    : [leg(from, to, start, total)];

  const fare =
    (170 + baseMinutes * 0.55 + random() * 260 - stops * 60) *
    CABIN_MULTIPLIER[cabin] *
    (returnDate ? 1.45 : 1);

  return {
    id: String(id),
    price: { total: String(Math.round(fare)), currency: "USD" },
    itineraries: [{ duration: isoDuration(total), segments }],
    travelerPricings: [{ fareDetailsBySegment: [{ cabin }] }],
    numberOfBookableSeats: 1 + Math.floor(random() * 9),
  };
}

/**
 * Search the sample flights. Same arguments and response shape as the Amadeus version.
 */
export async function searchFlights(origin, destination, departureDate, options = {}) {
  const from = origin.trim().toUpperCase();
  const to = destination.trim().toUpperCase();

  if (from === to) {
    throw new Error("Origin and destination are the same. Please choose two different airports.");
  }

  const random = seededRandom(`${[from, to].sort().join("")}${departureDate}`);
  const route = {
    from,
    to,
    date: departureDate,
    returnDate: options.returnDate,
    cabin: options.travelClass || "ECONOMY",
    baseMinutes: 330 + Math.floor(random() * 240),
  };

  const codes = Object.keys(CARRIERS);
  const data = Array.from({ length: OFFER_COUNT }, (_, i) =>
    buildOffer(i + 1, codes[i % codes.length], route, random),
  );

  // Long enough to show the loading state
  await new Promise((resolve) => setTimeout(resolve, 700));

  return { data, dictionaries: { carriers: CARRIERS, aircraft: AIRCRAFT } };
}
