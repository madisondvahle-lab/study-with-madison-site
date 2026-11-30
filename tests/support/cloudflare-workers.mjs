export const env = new Proxy(
  {},
  {
    get(_target, property) {
      if (property === "then") return undefined;
      return undefined;
    },
  },
);

export class WorkerEntrypoint {}
export class DurableObject {}
export class RpcTarget {}
export const waitUntil = (promise) => promise;
