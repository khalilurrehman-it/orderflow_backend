// src/temporal/TemporalClient.js
import { Connection, Client } from "@temporalio/client";

let temporalClient;

async function getTemporalClient() {
    if (!temporalClient) {
        const connection = await Connection.connect();
        temporalClient = new Client({ connection });
    }
    return temporalClient;
}


export { getTemporalClient };