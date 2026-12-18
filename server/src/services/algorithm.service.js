import params from "../config/params.config.js";
import h3 from "h3-js";
import geoFunctions from "../utils/geo-functions.js";
import ambulances from "../config/ambulances.config.js";
import handler from "../sockets/handlers/server.handler.js";
import { waitForResponse, clearPendingResponses } from "../utils/ambulanceResponseExchange.js";

function matchAmbulances(requestedAmbulances, availableAmbulances) {
  // Store the requested ambulance types as an array of integers for easier comparison.
  const requestedAmbulancesTypes = Object.keys(requestedAmbulances.types);

  // Set numerical rank of ambulance types
  const ambulanceTypesRank = {
    TRANSPORT: 1,
    BASIC: 2,
    ADVANCED: 3,
    INTENSIVE: 4,
  };

  // Iterate through the available ambulances and match them to the requested types.
  for (const ambulance of availableAmbulances) {
    const currentAmbulanceType = ambulance.ambulanceType;

    // If the current ambulance type is one of the requested types.
    if (requestedAmbulancesTypes.includes(currentAmbulanceType)) {
      // Add the ambulance to the matches list for that type.
      requestedAmbulances.types[currentAmbulanceType].matches.push(ambulance);

      // Decrement the pending count for the current ambulance type and the overall pending count if there are still pending ambulances of that type.
      if (requestedAmbulances.types[currentAmbulanceType].pending > 0) {
        requestedAmbulances.types[currentAmbulanceType].pending--;
        requestedAmbulances.pending--;
      }
    } else {
      // Otherwise, find the nearest requested ambulance type to the current ambulance type and add the ambulance to the alternatives list for that nearest type.
      const nearestAmbulanceType = requestedAmbulancesTypes.reduce(
        (nearest, type) => {
          // Calculate the absolute difference between the current ambulance type and the nearest type found so far, and the absolute difference between the current ambulance type and the current type being checked.
          const currentDifference = Math.abs(
            ambulanceTypesRank[type] - ambulanceTypesRank[currentAmbulanceType],
          );
          const nearestDifference = Math.abs(
            ambulanceTypesRank[nearest] -
              ambulanceTypesRank[currentAmbulanceType],
          );

          // Return the type that is closer to the current ambulance type, or if they are equal, return the one with the lower value.
          return currentDifference < nearestDifference ||
            (currentDifference === nearestDifference &&
              ambulanceTypesRank[type] < ambulanceTypesRank[nearest])
            ? type
            : nearest;
        },
      );

      // Initialize the alternatives array for the nearest ambulance type if it doesn't exist yet and add the ambulance to the alternatives list for that nearest type.
      requestedAmbulances.types[nearestAmbulanceType].alternatives.push(
        ambulance,
      );
    }
  }
}

export async function algorithm(emergencie) {
  const startTime = Date.now(); // ELIMINAR EN PRODUCCION
  // Create results attribute for storing algotithm results and set the total ambulances requests pending
  emergencie.ambulances.results = {
    types: emergencie.ambulances.requests.reduce(
      (result, { ambulanceType, quantity }) => {
        result[ambulanceType] = {
          matches: [],
          alternatives: [],
          pending: quantity,
        };

        return result;
      },
      {},
    ),
    pending: emergencie.ambulances.requests.reduce(
      (sum, request) => sum + request.quantity,
      0,
    ),
  };
  /*
    emergencie.ambulances.results takes this form:

    {
      "types": {
        "TRANSPORT": {
          "matches": [],
          "alternatives": [],
          "pending": 1
        },
        "ADVANCED": {
          "matches": [],
          "alternatives": [],
          "pending": 1
        }
      },
      "pending": 2
    }
  */

  // Initialize grids array to store ambulances by H3 cell distance from the emergency.
  let grids = new Map();

  // Calculate grid distances and linear distances for each ambulance relative to the emergency.
  for (const [_, { data: ambulance }] of ambulances) {
    if (!ambulance.isReceivingAssignments) continue;

    const distance = h3.gridDistance(
      ambulance.location.h3Index,
      emergencie.location.h3_index,
    );

    ambulance.linearDistance = geoFunctions.calculateLinearDistance(
      ambulance.location,
      emergencie.location,
    );

    // Initialize the grid list for this distance if it doesn't exist yet and group ambulances by their H3 cell distance from the emergency.
    (
      grids.get(distance) ?? (grids.set(distance, []), grids.get(distance))
    ).push(ambulance);
  }

  // Order grids map keys by distances
  grids = new Map(
    [...grids.entries()].sort(
      ([distanceA], [distanceB]) => distanceA - distanceB,
    ),
  );

  let googleMapsAPIRequests = 0; // ELIMINAR EN PRODUCCION

  const distances = [...grids.keys()];

  // For each distance in the grids
  for (const [distance, ambulances] of grids) {
    const currentAmbulances = ambulances;
    const nextDistance = distances[distances.indexOf(distance) + 1];
    const isLastIteration = nextDistance === undefined;

    // If the amount of ambulances in the current distance is less than the amount of ambulances left to be assigned, and it's not the last iteration, push them to the next distance and continue.
    if (
      currentAmbulances.length < emergencie.ambulances.results.pending &&
      !isLastIteration
    ) {
      grids.get(nextDistance).push(...currentAmbulances);
      continue;
    }

    // Order by linear distance to the emergency, so that ambulances closer to the emergency are prioritized.
    currentAmbulances.sort((a, b) => a.linearDistance - b.linearDistance);

    // ETA time exceeded flag
    let isTimeMaxExceeded = false;

    // While there are still ambulances in the current distance
    while (currentAmbulances.length) {
      // Slice the current ambulances to the number of ambulances still to be assigned.
      let currentAmbulancesSlice = currentAmbulances.splice(
        0,
        emergencie.ambulances.results.pending,
      );

      // Calculate ETAs for the current slice of ambulances using the Google Maps API.
      let ETAs = await geoFunctions.calculateETA_Test(
        currentAmbulancesSlice,
        emergencie,
      );
      googleMapsAPIRequests += currentAmbulancesSlice.length; // ELIMINAR EN PRODUCCION

      // Assign ETAs to the current slice of ambulances and sort them by ETA.
      currentAmbulancesSlice.forEach((ambulance, index) => {
        ambulance.ETA = parseInt(ETAs[index].duration, 10);
      });

      currentAmbulancesSlice.sort((a, b) => a.ETA - b.ETA);

      // Find the index of the first ambulance that exceeds the maximum allowed time and remove all ambulances after that index.
      const timeMaxIndex = currentAmbulancesSlice.findIndex(
        (ambulance) => ambulance.ETA > params.timeMaxSeconds,
      );

      isTimeMaxExceeded = timeMaxIndex >= 0;

      if (isTimeMaxExceeded) currentAmbulancesSlice.splice(timeMaxIndex);

      // Match the current slice of ambulances to the requested ambulances and update the requested ambulances object accordingly.
      matchAmbulances(emergencie.ambulances.results, currentAmbulancesSlice);

      // If there are no more pending ambulances or if the maximum allowed time has been exceeded, break out of the current ambulance distance ring.
      if (emergencie.ambulances.results.pending === 0 || isTimeMaxExceeded) {
        break;
      }
    }

    // If there are no more pending ambulances or if the maximum allowed time has been exceeded, stop iteration to the other distances rings.
    if (emergencie.ambulances.results.pending === 0 || isTimeMaxExceeded) {
      break;
    }
  }

  console.dir(emergencie, { depth: null });

  const endTime = Date.now();
  console.log(`Algorithm executed in ${endTime - startTime} ms`);
  console.log("Google Maps API Requests: ", googleMapsAPIRequests);

  return emergencie;
}

async function manager(emergencie) {
  //execute the function algorithm and obtain its result.
  const candidates = await algorithm(emergencie);

  const {
    emergencyType,
    description,
    location: { latitude, longitude },
  } = emergencie;

  const emergencyId = 4;
  const idOperator = 2;
  const emergencyData = {
    emergencyId,
    idOperator,
    emergencyType,
    description,
    location: { latitude, longitude },
  };

  //get objetct types of candidates
  const types = candidates?.ambulances?.results?.types ?? {};
  //get objetct requests of candidates
  const requests = candidates?.ambulances?.requests ?? [];

  const rejectedByType = new Map();

  // it creates a object with typeAmbulances, matches, alternatives and pending
  //to know who accept and how much ambulances yet to be assigned.
  for (const [ambulanceType, data] of Object.entries(types)) {
    const request = requests.find((r) => r.ambulanceType === ambulanceType);
    data.requested = request?.quantity ?? 0;
    data.assignments = request?.assignments ?? [];
    data.acceptedAmbulances = [];
    data.rejectedAmbulances = [];
  }

  /* const alternativesByType = {};
  for (const [ambulanceType, data] of Object.entries(types)) {
    const alts = data.alternatives ?? [];
    if (alts.length > 0) alternativesByType[ambulanceType] = alts;
  }
  */

  console.log("-----------------------------------------------");
  //console.log(alternativesByType);

  while (hasPendingWork(types)) {
    const matchesResults = await Promise.all(
      Object.entries(types).map(([ambulanceType, data]) =>
        processType(ambulanceType, data, emergencyData, idOperator),
      ),
    );

    const missingByType = {};
    const seen = new Set();
    const remainingAmbulances = [];

    for (const result of matchesResults) {
      if (result.missingAmbulances > 0) {
        missingByType[result.ambulanceType] = result.missingAmbulances;
      }

      if (result.rejectedByOperator?.length) {
        if (!rejectedByType.has(result.ambulanceType)) {
          rejectedByType.set(result.ambulanceType, new Map());
        }
        const map = rejectedByType.get(result.ambulanceType);
        for (const rejected of result.rejectedByOperator)
          map.set(rejected.id, rejected);
      }

      for (const ambulance of result.remainingAmbulances ?? []) {
        if (seen.has(ambulance.id)) continue; // deduplicar
        seen.add(ambulance.id);
        remainingAmbulances.push(ambulance);
      }
    }

    if (
      Object.keys(missingByType).length === 0 ||
      remainingAmbulances.length === 0
    ) {
      break;
    }

    redistribute(missingByType, remainingAmbulances, types, rejectedByType);
  }

  // cuando revisen para enviar las rechazadas al algorithm, recaben las ambulancias de la
  //types y las que quedaron en rejectedByType al final del while considerenlas como rechazadas.

  /*

  console.log(
    "----------------------Results----------------------------------",
  );

  console.log("matchesResults");

  console.log(matchesResults);

  console.log(
    "----------------------filteredResults----------------------------------",
  );

  console.log("missingByType");
  console.log(missingByType);
  console.log("remainingAmbulances");
  console.log(remainingAmbulances);

  redistribute(missingByType, remainingAmbulances, types, rejectedByType);

  */

  /*
  {
    typeAmbulance: missingAmbulances,
    typeAmbulance: missingAmbulances
  }
 */
  /* const operatorTask =
    Object.keys(alternativesByType).length > 0
      ? operatorResponse(idOperator, alternativesByType)
      : Promise.resolve(null);
 */

  console.dir(types, { depth: null, colors: true });

  clearPendingResponses();

  //handler.sendEmergency(matchesId, emergencyData);

  /*if (request.pending == candidates.pending) {
    socket.emit("server:algorithm-options", {
      emergencyId: request.emergencyId,
      message: "No se encontró una ambulancia disponible.",
      options: ["interval", "continuous"],
    });
  }
  */
}

async function processType(ambulanceType, data, emergencyData, idOperator) {
  let missingAmbulances = data.requested ?? 0;
  const matches = [...(data.matches ?? [])];
  const alternatives = [...(data.alternatives ?? [])];
  const assignments = data.assignments ?? [];
  const remainingAmbulances = [];
  const acceptedAmbulances = [];
  const rejectedAmbulances = [];
  const rejectedByOperator = [];

  for (let i = 0; i < matches.length; ) {
    if (missingAmbulances <= 0) {
      remainingAmbulances.push(...matches);
      matches.splice(i, matches.length);
      break;
    }

    const ambulanceReply = await ambulanceResponse(
      matches[i].id,
      emergencyData,
    );

    if (ambulanceReply.response === false) {
      rejectedAmbulances.push(matches[i]);
    } else {
      missingAmbulances -= 1;
      acceptedAmbulances.push(matches[i]);
      const currentAssignmentId = assignments.shift();
      handler.sendAmbulanceResponse(
        matches[i],
        currentAssignmentId,
        emergencyData.emergencyId,
        idOperator,
      );
    }
    matches.splice(i, 1);
  }

  while (missingAmbulances > 0 && alternatives.length > 0) {
    const typeAndAlternatives = {
      ambulanceType,
      key: `operator:${idOperator}:${ambulanceType}:${crypto.randomUUID()}`,
      alternatives,
      assignmentId: assignments[0] || null, 
    };

    const operatorReply = await operatorResponse(
      idOperator,
      typeAndAlternatives,
    );

    //consultar con alan,    //que hacer si operador excede timeout- caso no planteado
    if (!operatorReply.response) {
      if (operatorReply.timeout) {
        console.log(`[${ambulanceType}] operador timeout — política pendiente`);
        break;
      } else {
        rejectedByOperator.push(...alternatives);
        alternatives.length = 0;
        break;
      }
    }

    const ambulanceReply = await ambulanceResponse(
      operatorReply.response.id,
      emergencyData,
    );

    if (ambulanceReply.response === false) {
      rejectedAmbulances.push(operatorReply.response);
    } else {
      missingAmbulances -= 1;
      acceptedAmbulances.push(operatorReply.response);
      const currentAssignmentId = assignments.shift();
      handler.sendAmbulanceResponse(
        operatorReply.response,
        currentAssignmentId,
        emergencyData.emergencyId,
        idOperator,
      );
    }
    const idx = alternatives.findIndex(
      (a) => a.id === operatorReply.response.id,
    );
    if (idx !== -1) alternatives.splice(idx, 1);
    console.log("-----------------------------------------------");
    console.log(`alternatives:${alternatives}`);
  }

  if (alternatives.length > 0) {
    remainingAmbulances.push(...alternatives);
    alternatives.length = 0;
  }

  data.matches = matches;
  data.alternatives = alternatives;
  data.acceptedAmbulances = [
    ...(data.acceptedAmbulances ?? []),
    ...acceptedAmbulances,
  ];
  data.rejectedAmbulances = [
    ...(data.rejectedAmbulances ?? []),
    ...rejectedAmbulances,
  ];
  //si algo sale mal revisar esta linea de abajo
  data.requested = missingAmbulances;

  return {
    ambulanceType,
    missingAmbulances,
    remainingAmbulances,
    matches,
    alternatives,
    rejectedAmbulances,
    acceptedAmbulances,
    rejectedByOperator,
  };
}

async function operatorResponse(idOperator, typeAndAlternatives) {
  const registerRequest = waitForResponse(typeAndAlternatives.key);
  handler.sendAlternatives(idOperator, typeAndAlternatives);
  const getResponse = await registerRequest;
  return getResponse;
}

async function ambulanceResponse(ambulanceId, emergencyData) {
  const registerRequest = waitForResponse(ambulanceId);
  handler.sendEmergency(ambulanceId, emergencyData);
  const getResponse = await registerRequest;
  return getResponse;
}

function redistribute(
  missingByType,
  remainingAmbulances,
  types,
  rejectedByType,
) {
  const ambulanceTypesRank = {
    TRANSPORT: 1,
    BASIC: 2,
    ADVANCED: 3,
    INTENSIVE: 4,
  };

  // Tipos con necesidad (para match exacto y para elegir el más cercano en alternatives)
  const neededTypes = Object.keys(missingByType).filter(
    (t) => missingByType[t] > 0,
  );
  if (neededTypes.length === 0) return missingByType;

  // Orden determinista
  const ordered = [...remainingAmbulances].sort((a, b) => a.id - b.id);

  for (const amb of ordered) {
    const ambType = amb.ambulanceType;

    // 1) MATCH EXACTO: el tipo de la ambulancia está entre los neededTypes
    //    (y no fue rechazada por ese tipo)
    const exactType = neededTypes.find(
      (t) => t === ambType && !(rejectedByType.get(t)?.has(amb.id) ?? false),
    );

    if (exactType) {
      // va a matches y baja pending (como matchAmbulances)
      if (!types[exactType].matches) types[exactType].matches = [];
      types[exactType].matches.push(amb);
      missingByType[exactType] -= 1;
      continue;
    }

    // 2) ALTERNATIVE: no hay match exacto (o fue rechazada por su tipo)
    //    → va al tipo más cercano entre los neededTypes (que no la haya rechazado)
    const candidates = neededTypes.filter(
      (t) => !(rejectedByType.get(t)?.has(amb.id) ?? false),
    );
    if (candidates.length === 0) continue; // nadie la quiere

    const ambRank = ambulanceTypesRank[ambType] ?? Infinity;
    let target = candidates[0];
    let bestDiff = Math.abs(ambRank - (ambulanceTypesRank[target] ?? Infinity));

    for (let i = 1; i < candidates.length; i++) {
      const t = candidates[i];
      const diff = Math.abs(ambRank - (ambulanceTypesRank[t] ?? Infinity));
      if (
        diff < bestDiff ||
        (diff === bestDiff &&
          ambulanceTypesRank[t] < ambulanceTypesRank[target])
      ) {
        target = t;
        bestDiff = diff;
      }
    }

    // va a alternatives, SIN bajar pending (como matchAmbulances en alternatives)
    if (!types[target].alternatives) types[target].alternatives = [];
    types[target].alternatives.push(amb);
    // ⚠️ NO se baja missingByType[target] (igual que matchAmbulances en alternatives)
  }

  return missingByType;
}

function hasPendingWork(types) {
  return Object.values(types).some(
    (t) =>
      (t.requested ?? 0) > 0 &&
      ((t.matches?.length ?? 0) > 0 || (t.alternatives?.length ?? 0) > 0),
  );
}

const service = { algorithm, manager };

export default service;
