export const appName = "Rostra";
export const docsRoute = "/docs";
export const site =
  process.env.NEXT_PUBLIC_DOCS_URL?.replace(/\/+$/, "") || "http://localhost:3000";
export const gitConfig = {
  user: "fig0ut",
  repo: "rostra",
  branch: "dev/reality-hardening",
};

const revision = process.env.GITHUB_SHA?.slice(0, 12);

export function assetUrl(path: string) {
  return revision ? `${path}?v=${revision}` : path;
}
