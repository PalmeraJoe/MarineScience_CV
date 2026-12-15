import { cos, float, mix, sin, vec3, vec2, time, smoothstep, triNoise3D, Fn } from "three/tsl";

export const getBellPosition = Fn(([phase, zenith, azimuth, bottomFactor = 0]) => {
  const sinAzimuth = sin(azimuth).toVar();
  const cosAzimuth = cos(azimuth).toVar();
  const zenithNoise = triNoise3D(vec3(sinAzimuth.mul(0.02), cosAzimuth.mul(0.02), 12.69), 0.2, time).mul(6.0);
  const modifiedZenith = zenith.mul(zenithNoise.mul(0.03).add(0.9)).toVar();

  const modifiedPhase = phase.toVar();
  modifiedPhase.subAssign(mix(0.0, modifiedZenith.mul(0.95), modifiedZenith));
  modifiedPhase.addAssign(Math.PI * 0.5);
  const xr = sin(modifiedPhase).mul(0.3).add(1.3).toVar();

  const riffles = mix(1.0, sin(azimuth.mul(16.0).add(float(0.5).mul(Math.PI))).mul(0.02).add(1.0), smoothstep(0.5, 1.0, zenith));

  xr.mulAssign(riffles);
  const yr = float(1.0);
  const polarAngle = sin(modifiedPhase.add(3.0)).mul(0.15).add(0.5).mul(modifiedZenith).mul(Math.PI);
  const result = vec3(0).toVar();
  result.x.assign(sin(polarAngle).mul(xr));
  result.y.assign(cos(polarAngle).mul(yr)); //.add(yoffset));
  result.z.assign(cosAzimuth.mul(result.x));
  result.x.assign(sinAzimuth.mul(result.x));

  const bumpNoise = triNoise3D(vec3(sinAzimuth.mul(modifiedZenith).mul(0.02), cosAzimuth.mul(modifiedZenith).mul(0.02), 42.69), 0.2, time).mul(6.0);
  result.addAssign(bumpNoise.mul(0.02));

  const mixFactor = smoothstep(0, 0.95, float(1.0).sub(zenith)).mul(0.1).mul(bottomFactor);
  result.y.assign(mix(result.y, 0.0, mixFactor));

  return result;
});