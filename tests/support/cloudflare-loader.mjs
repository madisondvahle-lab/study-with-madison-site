import { pathToFileURL } from "node:url";

const shim = pathToFileURL(new URL("./cloudflare-workers.mjs", import.meta.url).pathname).href;

export async function resolve(specifier, context, nextResolve) {
  if (specifier === "cloudflare:workers") {
    return { url: shim, format: "module", shortCircuit: true };
  }
  return nextResolve(specifier, context);
}
