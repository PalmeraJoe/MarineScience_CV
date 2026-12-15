import * as THREE from "three";

/** Sun high above the water surface — slightly off-axis like Aurelia. */
export const SUN_POSITION = new THREE.Vector3(10, 28, 6);

/** Incoming light direction (from sun toward the scene). */
export const LIGHT_DIR = SUN_POSITION.clone().normalize();

/** Direction volumetric rays travel (sun → origin). */
export const LIGHT_TRAVEL = LIGHT_DIR.clone().negate();

export const SUN_COLOR = new THREE.Color("#ffc889");
export const FILL_COLOR = new THREE.Color("#16386e");
export const RAY_COLOR = "#ffb060";
