/** Load the one-pager in the background while the medusas swim up. */

function waitForLoadedSections(timeoutMs: number) {
  return new Promise<void>((resolve) => {
    const started = performance.now();
    const tick = () => {
      const trajectory = document.querySelector("section#trayectoria");
      const research = document.querySelector("#tfm-research");
      const researchText = research?.textContent ?? "";
      const researchPending =
        !research ||
        researchText.includes("Loading 3D chart") ||
        researchText.includes("Retrying 3D chart");
      if ((trajectory && !researchPending) || performance.now() - started > timeoutMs) {
        resolve();
        return;
      }
      window.setTimeout(tick, 80);
    };
    tick();
  });
}

export function loadPageContent() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const chunks = Promise.all([
    import("@/components/sections/TrajectorySection"),
    import("@/components/sections/TFMFindingsSection"),
    import("@/components/sections/TFMResearchSection"),
    import("@/components/charts/TFMTemporalCharts3D"),
  ]).catch(() => undefined);

  const data = fetch(`${base}/api/tfm-data`, { cache: "no-store" }).catch(
    () => undefined
  );
  const fonts = document.fonts?.ready ?? Promise.resolve();

  return Promise.all([chunks, data, fonts]).then(() => waitForLoadedSections(12000));
}
