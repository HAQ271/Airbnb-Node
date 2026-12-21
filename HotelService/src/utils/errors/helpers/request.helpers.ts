import { AsyncLocalStorage } from "node:async_hooks";

type AsyncLocalStorageType = {
    correlationId : string;
}

export const asyncLocalStorage = new AsyncLocalStorage<AsyncLocalStorageType>(); // Create an Instance of AsyncLocalStorage

export const getCorrelationId = () =>{
    const asyncStore = asyncLocalStorage.getStore();
    return asyncStore?.correlationId || "Unknown error while creating correlation-id";
}