export async function requestedRides() {
  return (await fetch(`${process.env.RIDES_URL}/rides?status=requested`)).json();
}

export async function onlineDrivers() {
  return (await fetch(`${process.env.DRIVERS_URL}/drivers?status=online`)).json();
}

export async function assign(rideId: string, driverId: string) {
  const r = await fetch(`${process.env.RIDES_URL}/rides/${rideId}/assign`, {
    method: "POST",
    body: JSON.stringify({ driver_id: driverId }),
  });
  return r.json();
}
