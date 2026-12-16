// Trip Planner Module - per-user LocalStorage

function getTripsKey() {
  const session = getSession();
  if (!session) return null;
  return `ute_trips_${session.email}`;
}

function getSavedTrips() {
  const key = getTripsKey();
  if (!key) return [];
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    return [];
  }
}

function saveTrips(trips) {
  const key = getTripsKey();
  if (!key) return;
  localStorage.setItem(key, JSON.stringify(trips));
}

function createTrip(name, startDate, endDate, destinationIds) {
  const trips = getSavedTrips();
  const trip = {
    id: Date.now(),
    name: name || 'My Trip',
    startDate,
    endDate,
    destinations: destinationIds.map(id => parseInt(id)),
    createdAt: new Date().toISOString()
  };
  trips.push(trip);
  saveTrips(trips);
  return trip;
}

function deleteTrip(tripId) {
  let trips = getSavedTrips();
  trips = trips.filter(t => t.id !== parseInt(tripId));
  saveTrips(trips);
}

function getTripById(tripId) {
  return getSavedTrips().find(t => t.id === parseInt(tripId));
}

// Current itinerary being built (session only, not persisted until save)
let currentItinerary = [];

function addToItinerary(destId) {
  destId = parseInt(destId);
  if (!currentItinerary.includes(destId)) {
    currentItinerary.push(destId);
  }
  return currentItinerary;
}

function removeFromItinerary(destId) {
  currentItinerary = currentItinerary.filter(id => id !== parseInt(destId));
  return currentItinerary;
}

function clearItinerary() {
  currentItinerary = [];
}

function getItineraryDestinations() {
  return currentItinerary.map(id => getDestinationById(id)).filter(Boolean);
}
