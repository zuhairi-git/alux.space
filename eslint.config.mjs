import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import noHardcodedColors from "./eslint-rules/no-hardcoded-colors.js";
import noRawHtmlElements from "./eslint-rules/no-raw-html-elements.js";
import noArbitraryType from "./eslint-rules/no-arbitrary-type.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    ignores: [
      "src/scripts/**/*",
      "src/script-fix-nav.js"
    ]
  },
  {
    files: ["src/components/**/*.{ts,tsx}", "src/app/**/*.{ts,tsx}"],
    plugins: {
      "design-system": {
        rules: {
          "no-hardcoded-colors": noHardcodedColors,
          "no-raw-html-elements": noRawHtmlElements,
          "no-arbitrary-type": noArbitraryType,
        },
      },
    },
    rules: {
      "design-system/no-hardcoded-colors": "error",
      "design-system/no-raw-html-elements": "error",
      // Sizes, weights and families are enforced now. Hand-picked tracking and
      // line height are switched on per surface as each adopts the type scale.
      "design-system/no-arbitrary-type": "error",
    },
  },
  {
    // Mobile prototype has its own MobileTheme system — exempt from DS rules
    files: ["src/components/mobile/**/*.{ts,tsx}", "src/app/mobile/**/*.{ts,tsx}"],
    rules: {
      "design-system/no-hardcoded-colors": "off",
      "design-system/no-raw-html-elements": "off",
      // Device prototypes use the platform type scales (iOS / Material),
      // which are defined with the prototype apps.
      "design-system/no-arbitrary-type": "off",
    },
  },
  {
    // The device kit and the apps rebuilt on it set type through the platform
    // roles in kit/device.css (dt-*). A hand-picked size here is an error
    // again; the remaining apps join this list as they move to the kit.
    files: ["src/app/mobile/kit/**/*.{ts,tsx}", "src/app/mobile/workflow/**/*.{ts,tsx}"],
    rules: {
      "design-system/no-arbitrary-type": "error",
    },
  },
];

export default eslintConfig;
