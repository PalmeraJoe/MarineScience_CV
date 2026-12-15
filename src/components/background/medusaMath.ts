/** Bell + swim math aligned with holtsetio/aurelia (MIT). */

export function noise3(x: number, y: number, z: number) {
  return (
    Math.sin(x * 1.31 + y * 0.17 + z * 2.03) * 0.5 +
    Math.sin(x * 2.17 + y * 1.63 + z * 0.71) * 0.25 +
    Math.sin(x * 0.53 + y * 2.41 + z * 1.19) * 0.25
  );
}

export function bellPosition(
  phase: number,
  zenith: number,
  azimuth: number,
  target: { x: number; y: number; z: number }
) {
  const modifiedZenith = zenith * 0.9;
  const modifiedPhase =
    phase - modifiedZenith * 0.95 * modifiedZenith + Math.PI * 0.5;
  const riffles =
    zenith < 0.5
      ? 1
      : 1 + Math.sin(azimuth * 16 + Math.PI * 0.5) * 0.02 * ((zenith - 0.5) / 0.5);
  const xr = (Math.sin(modifiedPhase) * 0.3 + 1.3) * riffles;
  const polar =
    (Math.sin(modifiedPhase + 3) * 0.15 + 0.5) * modifiedZenith * Math.PI;
  const radial = Math.sin(polar) * xr;
  target.x = Math.sin(azimuth) * radial;
  target.y = Math.cos(polar);
  target.z = Math.cos(azimuth) * radial;
  return target;
}
