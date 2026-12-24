export function absorbedGwhPerKm2(albedo, insolationKwhM2 = 6) {
  return insolationKwhM2 * Math.max(0, 1 - albedo);
}
export function heatSavedGwh(areaKm2, oldAlbedo, newAlbedo, insolationKwhM2 = 6) {
  return areaKm2 * insolationKwhM2 * Math.max(0, newAlbedo - oldAlbedo);
}
