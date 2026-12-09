import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "visibly-web-preview",
    entrypoint: "./preview-worker.mjs",
    compatibilityDate: "2026-12-09",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      VISIBLY_PREVIEW_KEY: bindings.secret(),
      VISIBLY_LEADS_API: bindings.worker({ worker: "visibly-web-inquiries-preview" }),
      VISIBLY_LEADS_WRITE_TOKEN: bindings.secret(),
      VISIBLY_LEADS_TRUST_CF_IP: bindings.text("1"),
    },
  }),
});
