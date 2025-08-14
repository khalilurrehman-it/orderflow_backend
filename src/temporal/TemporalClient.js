// import { Connection, Client } from "@temporalio/client";

// export async function getTemporalClient() {
//     // Connect to Temporal server (default address)
//     const connection = await Connection.connect({
//         address: process.env.TEMPORAL_ADDRESS || "localhost:7233"
//     });

//     return new Client({
//         connection,
//         namespace: "default"
//     });
// }


// src/temporal/client.js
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