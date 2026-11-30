export async function readBodyWithinLimit(req, maxBytes) {
  const reader = req.body?.getReader();
  if (!reader) return "";

  const chunks = [];
  let totalBytes = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    totalBytes += value.byteLength;
    if (totalBytes > maxBytes) {
      try {
        await reader.cancel("Request body exceeds the allowed size.");
      } catch {
        // The request may already be aborted; preserve the intended 413 response.
      }
      return null;
    }

    chunks.push(value);
  }

  const body = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder().decode(body);
}
