import next from "eslint-config-next/core-web-vitals";

const config = [
  ...next,
  {
    // Newer React rules that much of the existing code predates.
    // Shown as warnings so they can be cleaned up gradually.
    rules: {
      "react-hooks/immutability": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/static-components": "warn",
      "react/no-unescaped-entities": "warn",
    },
  },
  { ignores: [".next/**", "public/**", "next-env.d.ts"] },
];

export default config;
