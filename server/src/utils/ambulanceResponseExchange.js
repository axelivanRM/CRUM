import params from "../config/params.config.js";

const responseManajer = new Map();

// this function works like a mailbox
function waitForResponse(idAmbulance) {
  //create a promise to wait for a response of the ambulance (accept or reject the emergency)
  return new Promise((resolve) => {
    const key = String(idAmbulance);
    // create a timer to handle them timeout
    const timer = setTimeout(() => {
      responseManajer.delete(key);
      resolve({ id: idAmbulance, response: false, timeout: true });
    }, params.timeOutAmbulanceResponse);

    // storaging the resolve and timer in map
    responseManajer.set(key, { resolve, timer });
  });
}

// this function resolve the promise with the amabulance response
function resolveResponse(id, data) {
  console.log("respuesta: ", id, data);
  
  const key = String(data.key ?? id);

  // Check if the map contains a round for the given ambulance ID
  const entry = responseManajer.get(key);

  if (!entry) return false;
  // delete the timer to avoid time out
  clearTimeout(entry.timer);
  // delte the round of the map before to resolve the promise to avoid that another ambulance with the
  // same id can response the resolve
  responseManajer.delete(key);

  entry.resolve({
    id: data.id,
    response: data.response,
    timeout: false,
  });

  return true;
}

function clearPendingResponses() {
  for (const [key, entry] of responseManajer.entries()) {
    if (entry.timeout) clearTimeout(entry.timeout);

    // Resolver la promesa para que nadie quede colgado esperando
    entry.resolve?.({ response: null, timeout: true });
  }
  responseManajer.clear();
}

export { waitForResponse, resolveResponse, clearPendingResponses };
