import * as THREE from "three/webgpu";
import { pass, mrt, output, float, vec4, Fn, clamp, vec3 } from "three/tsl";
import { bloom } from 'three/addons/tsl/display/BloomNode.js';

import { Lights } from "./lights";
import { conf } from "./conf";
import { VerletPhysics } from "./physics/verletPhysics";
import { VertexVisualizer } from "./physics/vertexVisualizer";
import { SpringVisualizer } from "./physics/springVisualizer";
import { Medusa } from "./medusa";
import { MedusaVerletBridge } from "./medusaVerletBridge";
import { Background } from "./background";
import { Plankton } from "./plankton";
import { Godrays } from "./godrays";

class App {
  renderer = null;

  camera = null;

  scene = null;

  controls = null;

  lights = null;

  stats = null;

  physics = null;

  vertexVisualizer = null;

  springVisualizer = null;

  frameNum = 0;

  constructor(renderer) {
    console.time("firstFrame");
    this.renderer = renderer;
  }

  lookTarget = new THREE.Vector3(0, 0, 0);
  pointerNdc = new THREE.Vector2(0, 0);
  scroll = 0;

  async init(progressCallback) {
    conf.init();
    if (!this.renderer._initialized) {
      await this.renderer.init();
    }
    const width = this.renderer.domElement.clientWidth || window.innerWidth;
    const height = this.renderer.domElement.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(58, width / height, 0.01, 55);
    this.camera.position.set(0, 0, 16.5);
    this.camera.lookAt(0, 0, 0);
    this.camera.updateProjectionMatrix();

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000000);

    await progressCallback(0.1);

    this.physics = new VerletPhysics(this.renderer);

    await progressCallback(0.3);

    this.lights = new Lights();
    this.scene.add(this.lights.object);

    this.background = new Background(this.renderer);
    this.scene.environmentNode = Background.envFunction;
    this.scene.environmentIntensity = 0.3;
    this.scene.backgroundNode = Background.fogFunction;

    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.0;

    await progressCallback(0.4);

    await Medusa.initStatic(this.physics);

    await progressCallback(0.5);

    this.bridge = new MedusaVerletBridge(this.physics);

    // Keep a full flock even in narrow preview panes — the old "3 on mobile"
    // path left medusas mostly below the camera frustum.
    const saveData = Boolean(navigator.connection?.saveData);
    const count = saveData ? 4 : 6;
    for (let i = 0; i < count; i++) {
      const medusa = new Medusa(this.renderer, this.physics, this.bridge);
      this.scene.add(medusa.object);
      this.physics.addObject(medusa);
      // Report after each medusa so the boot waits for the full flock
      await progressCallback(0.5 + (0.1 * (i + 1)) / count);
    }
    this.medusaCount = this.bridge.medusae.length;
    this.physics.addObject(this.bridge);

    await progressCallback(0.6);

    await this.physics.bake();

    await progressCallback(0.7);

    this.vertexVisualizer = new VertexVisualizer(this.physics);
    this.springVisualizer = new SpringVisualizer(this.physics);

    await progressCallback(0.8);

    this.plankton = new Plankton();
    this.scene.add(this.plankton.object);

    await progressCallback(0.9);
    this.godrays = new Godrays(this.bridge);
    this.scene.add(this.godrays.object);

    const scenePass = pass(this.scene, this.camera);
    scenePass.setMRT(mrt({
      output,
      bloomIntensity: float(0) // default bloom intensity
    }));

    const outputPass = scenePass.getTextureNode();
    const bloomIntensityPass = scenePass.getTextureNode('bloomIntensity');

    const bloomPass = bloom(Fn(() => {
      const bloomIntensity = bloomIntensityPass.r;
      const charge = bloomIntensityPass.g;
      const colorMask = vec3(float(1.0).sub(charge.mul(0.5)), float(1.0).sub(charge), 1.0);

      return vec4(outputPass.rgb.mul(bloomIntensity).mul(colorMask), 1);
    })());

    const postProcessing = new THREE.PostProcessing(this.renderer);
    postProcessing.outputColorTransform = false;
    postProcessing.outputNode = Fn(() => {
      const bloomIntensity = bloomIntensityPass.r;
      const charge = bloomIntensityPass.g;

      const bloomMask = float(1.0).sub(clamp(bloomIntensity, 0, 1)).add(charge);
      const finalBloom = bloomPass.rgb.mul(clamp(bloomMask, 0, 1));
      return vec4(outputPass.rgb.add(finalBloom.rgb), 1.0).renderOutput();
    })();

    this.postProcessing = postProcessing;
    this.bloomPass = bloomPass;

    this.bloomPass.threshold.value = 0.001;
    this.bloomPass.strength.value = 0.55;
    this.bloomPass.radius.value = 0.9;

    this.raycaster = new THREE.Raycaster();
    this._onMouseMove = (event) => {this.onMouseMove(event);};
    this._onScroll = () => {
      const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
      this.scroll = window.scrollY / max;
    };
    window.addEventListener("mousemove", this._onMouseMove, { passive: true });
    window.addEventListener("scroll", this._onScroll, { passive: true });
    this._onScroll();


    await progressCallback(1.0, 100);
  }

  onMouseMove(event) {
    this.pointerNdc.x = event.clientX / window.innerWidth * 2 - 1;
    this.pointerNdc.y = -(event.clientY / window.innerHeight) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);
    this.physics.setMouseRay(this.raycaster.ray.origin, this.raycaster.ray.direction);
  }

  updateCamera(delta) {
    // Gentler parallax so medusas don't clip out of view on fast scroll
    const desiredY = -this.scroll * 4.2;
    const desiredX = this.pointerNdc.x * 0.18;
    const desiredZ = 16.5 - this.scroll * 0.35;
    const ease = Math.min(1, delta * 1.4);
    this.camera.position.x += (desiredX - this.camera.position.x) * ease;
    this.camera.position.y += (desiredY - this.camera.position.y) * ease;
    this.camera.position.z += (desiredZ - this.camera.position.z) * ease;
    this.lookTarget.set(this.pointerNdc.x * 0.06, desiredY * 0.1, 0);
    this.camera.lookAt(this.lookTarget);
  }

  dispose() {
    window.removeEventListener("mousemove", this._onMouseMove);
    window.removeEventListener("scroll", this._onScroll);
  }

  resize(width, height) {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  updatePointer() {
    this.bridge.medusae.forEach((medusa) => {
      medusa.updatePointerInteraction(this.raycaster.ray);
    });
  }

  sortMedusae() {
    this.bridge.medusae.forEach((medusa) => {
      medusa.distance = this.camera.position.distanceTo(medusa.transformationObject.position);
    });
    const sorted = [...this.bridge.medusae].sort((m1, m2) => m1.distance - m2.distance);
    let z = 10;
    for (let i = 0; i < sorted.length; i++) {
      const m = sorted[i];
      m.bell.geometryInside.object.renderOrder = z++;
      m.arms.object.renderOrder = z++;
      m.tentacles.object.renderOrder = z++;
      m.bell.geometryOutside.object.renderOrder = z++;
    }
  }

  async update(delta, elapsed) {
    conf.begin();
    const { runSimulation, showVerletSprings } = conf;
    this.springVisualizer.object.visible = showVerletSprings;

    conf.update();
    this.updateCamera(delta);
    Medusa.updateStatic();

    this.background.update(elapsed);
    this.lights.update(elapsed);

    this.updatePointer();

    if (runSimulation) {
      await this.physics.update(delta, elapsed);
    }
    this.sortMedusae();

    //this.renderer.render(this.scene, this.camera);

    await this.postProcessing.renderAsync();

    if (this.frameNum === 0) {
      console.timeEnd("firstFrame");
    }
    this.frameNum++;
    conf.end();
  }
}
export default App;