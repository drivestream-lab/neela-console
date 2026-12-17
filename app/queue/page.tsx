import { onlineDrivers, requestedRides } from "../../lib/assign";

// The dispatcher reads both lists and assigns a nearby driver by hand (see lib/assign.ts).
export default async function Queue() {
  const [rides, drivers] = await Promise.all([requestedRides(), onlineDrivers()]);
  return (
    <main>
      <h1>Waiting rides ({rides.length})</h1>
      <ul>{rides.map((r: any) => <li key={r.id}>{r.id} — pickup {r.pickup}</li>)}</ul>
      <h2>Online drivers ({drivers.length})</h2>
      <ul>{drivers.map((d: any) => <li key={d.id}>{d.id} — {String(d.location)}</li>)}</ul>
    </main>
  );
}
