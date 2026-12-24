// Official-logo resolution for credential marks in the resume PDF.
// Ships NO trademarked images; drop a licensed logo into
// `server/resume/assets/` named after the credential kind in lowercase
// (e.g. cpr.png). Renderer picks it up automatically; otherwise it draws
// a trademark-safe category badge. Explicit overrides below take precedence.
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import type { CredentialKind } from "@shared/schema";

const ASSETS_DIR = path.join(
  typeof __filename !== "undefined" ? path.dirname(__filename) : path.dirname(fileURLToPath(import.meta.url)),
  "assets",
);

/** Optional explicit overrides — keyed by CredentialKind, absolute path to a
 *  licensed image. Empty by default; the convention lookup covers most cases. */
export const CREDENTIAL_LOGO_PATH: Partial<Record<CredentialKind, string>> = {};

const LOGO_EXTS = [".png", ".jpg", ".jpeg"] as const;

/**
 * Resolve the official logo file for a credential kind, or null if none is
 * configured/present (→ the renderer falls back to the drawn badge).
 *
 * Precedence: explicit override → convention file `assets/<kind>.<ext>`.
 */
export function resolveCredentialLogo(kind: string): string | null {
  const override = CREDENTIAL_LOGO_PATH[kind as CredentialKind];
  if (override && existsSync(override)) return override;

  const base = kind.toLowerCase();
  for (const ext of LOGO_EXTS) {
    const candidate = path.join(ASSETS_DIR, `${base}${ext}`);
    if (existsSync(candidate)) return candidate;
  }
  return null;
}
