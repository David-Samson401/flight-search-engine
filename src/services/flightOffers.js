/**
 * Transform Amadeus flight offer to app-friendly format
 * @param {object} offer - Amadeus flight offer
 * @param {object} dictionaries - Amadeus dictionaries (carriers, aircraft, etc.)
 * @returns {object} Transformed flight data
 */
export function transformFlightOffer(offer, dictionaries) {
  const firstSegment = offer.itineraries[0]?.segments[0];
  const lastSegment =
    offer.itineraries[0]?.segments[offer.itineraries[0].segments.length - 1];
  const segments = offer.itineraries[0]?.segments || [];

  // Calculate total duration
  const duration = offer.itineraries[0]?.duration || "";
  const formattedDuration = duration
    .replace("PT", "")
    .replace("H", "h ")
    .replace("M", "m")
    .trim();

  // Get carrier info
  const carrierCode = firstSegment?.carrierCode || "";
  const carrierName = dictionaries?.carriers?.[carrierCode] || carrierCode;

  // Determine stops
  const stopCount = segments.length - 1;
  const stopsText =
    stopCount === 0
      ? "Non-stop"
      : stopCount === 1
        ? "1 Stop"
        : `${stopCount} Stops`;

  return {
    id: offer.id,
    price: parseFloat(offer.price.total),
    currency: offer.price.currency,
    airline: carrierName,
    airlineCode: carrierCode,
    flightNumber: `${carrierCode}${firstSegment?.number || ""}`,
    origin: firstSegment?.departure?.iataCode || "",
    destination: lastSegment?.arrival?.iataCode || "",
    departureTime: formatTime(firstSegment?.departure?.at),
    departureMinutes: minutesIntoDay(firstSegment?.departure?.at),
    arrivalTime: formatTime(lastSegment?.arrival?.at),
    duration: formattedDuration,
    durationMinutes: parseDurationToMinutes(duration),
    stops: stopsText,
    stopCount: stopCount,
    segments: segments.map((seg) => ({
      departure: seg.departure,
      arrival: seg.arrival,
      carrierCode: seg.carrierCode,
      flightNumber: `${seg.carrierCode}${seg.number}`,
      aircraft:
        dictionaries?.aircraft?.[seg.aircraft?.code] || seg.aircraft?.code,
      duration: seg.duration,
    })),
    aircraft: dictionaries?.aircraft?.[firstSegment?.aircraft?.code],
    bookingClass:
      offer.travelerPricings?.[0]?.fareDetailsBySegment?.[0]?.cabin ||
      "ECONOMY",
    seatsAvailable: offer.numberOfBookableSeats,
    rawOffer: offer, // Keep original for booking
  };
}

/**
 * Format ISO datetime to readable time
 */
function formatTime(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

/**
 * Minutes after midnight, for sorting and filtering by departure time
 */
function minutesIntoDay(isoString) {
  if (!isoString) return 0;
  const date = new Date(isoString);
  return date.getHours() * 60 + date.getMinutes();
}

/**
 * Parse ISO 8601 duration to minutes
 */
function parseDurationToMinutes(duration) {
  if (!duration) return 0;
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?/);
  if (!match) return 0;
  const hours = parseInt(match[1] || 0);
  const minutes = parseInt(match[2] || 0);
  return hours * 60 + minutes;
}
