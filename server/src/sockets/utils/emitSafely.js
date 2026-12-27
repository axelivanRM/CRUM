import { getIO } from "../index.js";

export default function emitSafely(
  recipientId,
  event,
  data,
  { onReceived, onTimeout } = {},
) {
  const io = getIO();

  const room = `user:${recipientId}`;
  const interval = 10_000; // Every 10 seconds
  const maxDuration = 1 * 60 * 1000; // For 1 minute

  const startTime = Date.now();
  let confirmed = false;
  let finished = false;
  let timer;

  async function send() {
    if (confirmed || finished) return;

    const elapsed = Date.now() - startTime;

    if (elapsed >= maxDuration) {
      finished = true;
      clearTimeout(timer);

      // MAXIMUM TIME REACHED, CALL ON TIMEOUT
      onTimeout?.();

      return;
    }

    const sockets = await io.in(room).fetchSockets();

    if (confirmed || finished) return;

    for (const socket of sockets) {
      socket.emit(event, data, (response) => {
        if (confirmed || finished) return;

        if (response?.received === true) {
          confirmed = true;
          clearTimeout(timer);

          // RECEIVED CONFIRMATION, CALL ON RECEIVED
          onReceived?.(socket.user.id, response);
        }
      });
    }

    if (!confirmed && !finished) {
      timer = setTimeout(send, interval);
    }
  }

  send();
}
