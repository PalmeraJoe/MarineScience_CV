import * as THREE from "three/webgpu";
import {iridescenceIOR, uniform} from "three/tsl";

import {noise2D, noise3D} from "./common/noise";

import {MedusaTentacles} from "./medusaTentacles";
import {MedusaBell} from "./medusaBell";
import {conf} from "./conf";
import {MedusaOralArms} from "./medusaOralArms";
import {MedusaBellGeometry} from "./medusaBellGeometry";
import {MedusaBellPattern} from "./medusaBellPattern";

export class Medusa {
    renderer = null;
    physics = null;
    object = null;
    bridge = null;
    medusaId = -1;
    noiseSeed = 0;
    time = 0;
    phase = 0;
    needsPositionUpdate = true;
    charge = 0;
    static uniforms = {};

    constructor(renderer, physics, bridge){
        this.renderer = renderer;
        this.physics = physics;
        this.object = new THREE.Object3D();
        this.transformationObject = new THREE.Object3D();
        this.object.add(this.transformationObject);

        this.time = Math.random() * 5;
        this.noiseSeed = Math.random() * 100.0;
        this.bridge = bridge;
        this.medusaId = this.bridge.registerMedusa(this);

        // Spread around the hero camera (z≈16.5 looking at origin) so bells
        // read clearly in the first viewport — not clustered far below.
        this.spiralPhase = (this.medusaId / 6) * Math.PI * 2 + Math.random() * 0.35;
        this.spiralRadius = 6.4 + (this.medusaId % 3) * 0.95 + Math.random() * 0.4;
        this.spiralSpeed = 0.09 + (this.medusaId % 5) * 0.016;
        this.homeY = ((this.medusaId / 5) - 0.35) * 9 + (Math.random() - 0.5) * 1.4;
        this.bobAmp = 1.1 + (this.medusaId % 3) * 0.35;
        this.bobSpeed = 0.11 + (this.medusaId % 4) * 0.02;
        this.transformationObject.position.set(
            Math.cos(this.spiralPhase) * this.spiralRadius,
            this.homeY,
            Math.sin(this.spiralPhase) * this.spiralRadius
        );

        this.createBellGeometry();

        this.updatePosition(0,0);
    }

    createBellGeometry() {
        this.subdivisions = 40; //has to be even

        this.bell = new MedusaBell(this);
        this.tentacles = new MedusaTentacles(this);
        this.arms = new MedusaOralArms(this);

        this.bell.createGeometry();
        this.tentacles.createGeometry();
        this.arms.createGeometry();
        //this.gut.createGeometry();

        this.object.add(this.bell.object);
        this.object.add(this.tentacles.object);
        this.object.add(this.arms.object);
    }

    async bake() { }

    updatePosition(delta, elapsed) {
        const time = this.time * 0.1;
        const pulse = 1.0 + Math.sin(this.phase + 4.4) * 0.22 + this.charge * 0.35;
        this.spiralPhase += delta * this.spiralSpeed * pulse;

        // Continuous orbit + soft bob — no hard teleport (that caused pop-outs)
        const y =
            this.homeY +
            Math.sin(this.time * this.bobSpeed + this.noiseSeed) * this.bobAmp +
            Math.sin(this.phase + 4.4) * 0.25;

        this.transformationObject.position.set(
            Math.cos(this.spiralPhase) * this.spiralRadius,
            y,
            Math.sin(this.spiralPhase) * this.spiralRadius
        );

        const rotX = noise3D(this.noiseSeed, 13.37, time) * Math.PI * 0.08 - 0.16;
        const rotY = this.spiralPhase + Math.PI * 0.5;
        const rotZ = noise3D(this.noiseSeed, 11.37, time) * Math.PI * 0.08;
        this.transformationObject.rotation.set(rotX, rotY, rotZ, "XZY");

        this.transformationObject.updateMatrix();
    }

    updatePointerInteraction(ray) {
        const dist = ray.distanceToPoint(this.transformationObject.position);
        this.charge += (1 - Math.min(Math.max(0, dist - 0.5), 1)) * 0.05;
        this.charge = Math.min(this.charge, 1.00);
        this.charge *= 0.95;
    }

    async update(delta, elapsed) {
        this.time += delta * (1.0 + noise2D(this.noiseSeed, elapsed*0.1) * 0.1 + this.charge * 0.5);
        this.phase = ((this.time * 0.2) % 1.0) * Math.PI * 2;
        this.updatePosition(delta, elapsed);
        //return await this.bridge.update();
    }


    static async initStatic(physics) {
        Medusa.uniforms.matrix = uniform(new THREE.Matrix4());
        Medusa.uniforms.phase = uniform(0);
        Medusa.uniforms.charge = uniform(0);

        MedusaBellPattern.createColorNode();
        MedusaBellGeometry.createMaterial(physics);
        MedusaTentacles.createMaterial(physics);
        MedusaOralArms.createMaterial(physics);

    }

    static setMouseRay(ray) { }

    static updateStatic() {
        const { roughness } = conf;
        MedusaBellGeometry.materialInner.roughness = roughness;
        MedusaBellGeometry.materialOuter.roughness = roughness;

    }

}