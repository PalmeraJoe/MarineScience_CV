declare module "three/webgpu";
declare module "../../../vendor/aurelia/src/app.js" {
  export default class App {
    constructor(renderer: unknown);
    init(progressCallback: (frac: number, delay?: number) => Promise<void> | void): Promise<void>;
    update(delta: number, elapsed: number): Promise<void>;
    resize(width: number, height: number): void;
    dispose(): void;
  }
}
