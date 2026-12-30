import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { auditDesignTokens } from "./check-design-tokens";

const minimalValidCss = `
/* @design-tokens-start */
:root {
  --space-0: 0px;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --radius-xs: 2px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-full: 9999px;
  --text-xs: 0.75rem;
  --text-sm: 0.8125rem;
  --text-base: 0.875rem;
  --text-md: 1rem;
  --text-lg: 1.125rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.75rem;
  --text-4xl: 2rem;
  --touch-target-min: 44px;
  --panel-padding: var(--space-6);
  --panel-radius: var(--radius-lg);
  --button-radius: var(--radius-md);
  --input-radius: var(--radius-md);
  --ink: #1c2a3a;
}
/* @design-tokens-end */
`;

describe("design token compliance checker", () => {
  it("passes on the repository's real app/globals.css", () => {
    const css = readFileSync(join(process.cwd(), "app", "globals.css"), "utf8");
    const financeApp = readFileSync(
      join(process.cwd(), "components", "finance-app.tsx"),
      "utf8",
    );
    const loadingState = readFileSync(
      join(process.cwd(), "components", "loading-state.tsx"),
      "utf8",
    );
    const violations = auditDesignTokens(css, [
      { path: "components/finance-app.tsx", content: financeApp },
      { path: "components/loading-state.tsx", content: loadingState },
    ]);
    expect(violations).toEqual([]);
  });

  it("rejects raw colors, spacing, radii, font sizes, and non-canonical breakpoints outside the token block", () => {
    const badCss = `${minimalValidCss}
.card {
  color: #123456;
  padding: 15px 22px;
  border-radius: 7px;
  font-size: 13px;
}
@media (max-width: 1000px) {
  .card { gap: 10px; }
}
`;
    const violations = auditDesignTokens(badCss, []);
    const rules = violations.map((v) => v.rule);
    expect(rules).toContain("no-raw-color");
    expect(rules).toContain("no-raw-spacing");
    expect(rules).toContain("no-raw-radius");
    expect(rules).toContain("no-raw-font-size");
    expect(rules).toContain("canonical-breakpoint");
  });

  it("rejects off-scale icon sizes, arbitrary Tailwind classes, and raw inline styles in TSX components", () => {
    const violations = auditDesignTokens(minimalValidCss, [
      {
        path: "components/sample.tsx",
        content: `
          export function Sample() {
            return (
              <div className="p-[13px] rounded-[7px]" style={{ color: "#ff0000", padding: "13px" }}>
                <Icon name="home" size={21} />
                <svg className="ui-icon" width={22} height={22} />
              </div>
            );
          }
        `,
      },
    ]);
    const rules = violations.map((v) => v.rule);
    expect(rules).toContain("approved-icon-size");
    expect(rules).toContain("no-arbitrary-tailwind");
    expect(rules).toContain("no-inline-raw-color");
    expect(rules).toContain("no-inline-raw-token");
  });
});
