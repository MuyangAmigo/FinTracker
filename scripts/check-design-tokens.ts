import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export interface TokenSourceFile {
  path: string;
  content: string;
}

export interface TokenViolation {
  file: string;
  line: number;
  rule: string;
  detail: string;
}

const TOKEN_START = "/* @design-tokens-start */";
const TOKEN_END = "/* @design-tokens-end */";

const REQUIRED_TOKENS = [
  "--space-0",
  "--space-1",
  "--space-2",
  "--space-3",
  "--space-4",
  "--space-6",
  "--space-8",
  "--space-12",
  "--radius-xs",
  "--radius-sm",
  "--radius-md",
  "--radius-lg",
  "--radius-xl",
  "--radius-full",
  "--text-xs",
  "--text-sm",
  "--text-base",
  "--text-md",
  "--text-lg",
  "--text-2xl",
  "--text-3xl",
  "--text-4xl",
  "--touch-target-min",
  "--panel-padding",
  "--panel-radius",
  "--button-radius",
  "--input-radius",
] as const;

const ALLOWED_BREAKPOINTS = new Set(["600px", "850px", "851px", "1150px", "1500px"]);
const ALLOWED_ICON_SIZES = new Set([16, 18, 20, 24]);

function stripCssCommentsPreserveLines(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, (match) => match.replace(/[^\n]/g, " "));
}

function lineNumberAt(text: string, offset: number): number {
  let line = 1;
  for (let i = 0; i < offset; i++) {
    if (text.charCodeAt(i) === 10) line++;
  }
  return line;
}

function auditGlobalsCss(cssText: string, file: string): TokenViolation[] {
  const violations: TokenViolation[] = [];
  const startIndex = cssText.indexOf(TOKEN_START);
  const endIndex = cssText.indexOf(TOKEN_END);

  if (startIndex === -1 || endIndex === -1 || endIndex <= startIndex) {
    violations.push({
      file,
      line: 1,
      rule: "token-block",
      detail: `Missing ${TOKEN_START} ... ${TOKEN_END} section in ${file}`,
    });
    return violations;
  }

  const tokenBlock = cssText.slice(startIndex, endIndex);
  for (const token of REQUIRED_TOKENS) {
    if (!tokenBlock.includes(`${token}:`)) {
      violations.push({
        file,
        line: lineNumberAt(cssText, startIndex),
        rule: "required-token",
        detail: `Missing required token declaration ${token}`,
      });
    }
  }

  const componentCss =
    " "
      .repeat(endIndex + TOKEN_END.length)
      .replace(/./g, (_, idx) => (cssText.charCodeAt(idx) === 10 ? "\n" : " ")) +
    cssText.slice(endIndex + TOKEN_END.length);
  const cleanCss = stripCssCommentsPreserveLines(componentCss);

  // Rule 1: No raw color literals outside the design-token declaration block.
  const rawColorRegex = /#[0-9a-fA-F]{3,8}\b|\b(?:rgba?|hsla?|oklch)\s*\(/g;
  for (const match of cleanCss.matchAll(rawColorRegex)) {
    violations.push({
      file,
      line: lineNumberAt(cleanCss, match.index ?? 0),
      rule: "no-raw-color",
      detail: `Raw color literal "${match[0]}" outside token block; reference a semantic CSS variable.`,
    });
  }

  // Rule 2: Only canonical responsive width breakpoints are allowed.
  const mediaWidthRegex = /@media[^{]*\b(?:min|max)-width\s*:\s*([0-9.]+(?:px|rem|em))/g;
  for (const match of cleanCss.matchAll(mediaWidthRegex)) {
    const bp = match[1];
    if (!ALLOWED_BREAKPOINTS.has(bp)) {
      violations.push({
        file,
        line: lineNumberAt(cleanCss, match.index ?? 0),
        rule: "canonical-breakpoint",
        detail: `Non-canonical @media breakpoint "${bp}". Allowed: ${[...ALLOWED_BREAKPOINTS].join(", ")}.`,
      });
    }
  }

  // Audit individual CSS declarations outside the token block.
  const declRegex = /([a-z-]+)\s*:\s*([^;{}]+);/g;
  for (const match of cleanCss.matchAll(declRegex)) {
    const prop = match[1];
    const value = match[2].trim();
    const line = lineNumberAt(cleanCss, match.index ?? 0);

    // Rule 3: No raw spacing literals in padding/margin/gap.
    if (
      /^(?:padding|margin)(?:-(?:top|right|bottom|left|inline|block))?$|^gap$|^row-gap$|^column-gap$/.test(
        prop,
      )
    ) {
      const valueWithoutVars = value.replace(/var\([^)]*\)/g, "");
      const rawSpacing = valueWithoutVars.match(
        /(?:^|[\s,(])-?\d+(?:\.\d+)?(?:px|rem|em)\b/,
      );
      if (rawSpacing) {
        violations.push({
          file,
          line,
          rule: "no-raw-spacing",
          detail: `Raw spacing literal "${rawSpacing[0].trim()}" in "${prop}: ${value}"; use var(--space-*) or a semantic spacing token.`,
        });
      }
    }

    // Rule 4: No raw border-radius literals.
    if (/^border-(?:[a-z-]+-)?radius$/.test(prop)) {
      const valueWithoutVars = value.replace(/var\([^)]*\)/g, "");
      const rawRadius = valueWithoutVars.match(/\b\d+(?:\.\d+)?(?:px|rem|em|%)\b/);
      if (rawRadius) {
        violations.push({
          file,
          line,
          rule: "no-raw-radius",
          detail: `Raw border-radius "${rawRadius[0]}" in "${prop}: ${value}"; use var(--radius-*) or a component radius token.`,
        });
      }
    }

    // Rule 5: No raw font-size literals.
    if (prop === "font-size") {
      const valueWithoutVars = value.replace(/var\([^)]*\)/g, "");
      const rawFont = valueWithoutVars.match(/\b\d+(?:\.\d+)?(?:px|rem|em)\b/);
      if (rawFont) {
        violations.push({
          file,
          line,
          rule: "no-raw-font-size",
          detail: `Raw font-size "${rawFont[0]}" in "${prop}: ${value}"; use var(--text-*).`,
        });
      }
    }
  }

  return violations;
}

function auditTsxFile(source: TokenSourceFile): TokenViolation[] {
  const violations: TokenViolation[] = [];
  const { path: file, content } = source;

  // Rule 6: Approved UI icon sizes only (16, 18, 20, 24).
  const iconSizeRegex = /<Icon\b[^>]*\bsize=\{(\d+)\}/g;
  for (const match of content.matchAll(iconSizeRegex)) {
    const size = Number(match[1]);
    if (!ALLOWED_ICON_SIZES.has(size)) {
      violations.push({
        file,
        line: lineNumberAt(content, match.index ?? 0),
        rule: "approved-icon-size",
        detail: `Off-scale <Icon size={${size}}>; allowed sizes are ${[...ALLOWED_ICON_SIZES].join(", ")}.`,
      });
    }
  }

  const svgIconRegex = /<svg\b[^>]*\bclassName="[^"]*\bui-icon\b[^"]*"[^>]*>/g;
  for (const match of content.matchAll(svgIconRegex)) {
    const tag = match[0];
    for (const dim of tag.matchAll(/\b(?:width|height)=\{(\d+)\}/g)) {
      const size = Number(dim[1]);
      if (!ALLOWED_ICON_SIZES.has(size)) {
        violations.push({
          file,
          line: lineNumberAt(content, match.index ?? 0),
          rule: "approved-icon-size",
          detail: `Off-scale .ui-icon SVG dimension "${dim[0]}"; allowed sizes are ${[...ALLOWED_ICON_SIZES].join(", ")}.`,
        });
      }
    }
  }

  // Rule 7: Forbid Tailwind arbitrary spacing, radius, typography, or color classes.
  const arbitraryTwRegex =
    /\b(?:p|px|py|pt|pr|pb|pl|m|mx|my|mt|mr|mb|ml|gap|gap-x|gap-y|rounded(?:-[trblse]{1,2})?|text|bg|border|w|h|min-h|min-w)-\[[^\]]+\]/g;
  for (const match of content.matchAll(arbitraryTwRegex)) {
    violations.push({
      file,
      line: lineNumberAt(content, match.index ?? 0),
      rule: "no-arbitrary-tailwind",
      detail: `Arbitrary Tailwind utility "${match[0]}" bypasses DESIGN.md tokens.`,
    });
  }

  // Rule 8: Inline JSX styles must not hardcode raw hex colors or raw spacing/radius/font-size literals.
  const styleBlockRegex = /style=\{\{([\s\S]*?)\}\}/g;
  for (const match of content.matchAll(styleBlockRegex)) {
    const body = match[1];
    const baseOffset = match.index ?? 0;

    const hexMatch = body.match(/#[0-9a-fA-F]{3,8}\b/);
    if (hexMatch) {
      violations.push({
        file,
        line: lineNumberAt(content, baseOffset),
        rule: "no-inline-raw-color",
        detail: `Raw hex color "${hexMatch[0]}" in inline style; reference a CSS variable token.`,
      });
    }

    const inlineLayoutMatch = body.match(
      /\b(?:padding|margin|gap|borderRadius|fontSize)\s*:\s*(?:["'][^"']*\d+(?:px|rem|em)[^"']*["']|\d+)/,
    );
    if (inlineLayoutMatch) {
      violations.push({
        file,
        line: lineNumberAt(content, baseOffset),
        rule: "no-inline-raw-token",
        detail: `Raw inline style "${inlineLayoutMatch[0]}"; move to app/globals.css using design tokens.`,
      });
    }
  }

  return violations;
}

export function auditDesignTokens(
  cssText: string,
  tsxFiles: TokenSourceFile[],
  cssFile = "app/globals.css",
): TokenViolation[] {
  const violations = auditGlobalsCss(cssText, cssFile);
  for (const tsx of tsxFiles) {
    violations.push(...auditTsxFile(tsx));
  }
  return violations;
}

function collectTsxFiles(directory: string, root: string): TokenSourceFile[] {
  const files: TokenSourceFile[] = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectTsxFiles(fullPath, root));
      continue;
    }
    if (!entry.name.endsWith(".tsx") || entry.name.endsWith(".test.tsx")) continue;
    files.push({
      path: relative(root, fullPath).replaceAll("\\", "/"),
      content: readFileSync(fullPath, "utf8"),
    });
  }
  return files;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = process.cwd();
  const cssPath = join(root, "app", "globals.css");
  const cssText = readFileSync(cssPath, "utf8");
  const tsxFiles = [
    ...collectTsxFiles(join(root, "app"), root),
    ...collectTsxFiles(join(root, "components"), root),
  ];
  const violations = auditDesignTokens(cssText, tsxFiles);
  if (violations.length) {
    console.error(`Design token audit failed with ${violations.length} violation(s):`);
    for (const v of violations) {
      console.error(`  ${v.file}:${v.line} [${v.rule}] ${v.detail}`);
    }
    process.exit(1);
  }
  console.log(
    `Design token audit passed (${tsxFiles.length} TSX files and app/globals.css verified against DESIGN.md).`,
  );
}
