// cucumber.ts
import type { IConfiguration } from '@cucumber/cucumber/api';

const config: Partial<IConfiguration> = { // <--- On ajoute Partial ici
  paths: ['src/tests/features/**/*.feature'],
  import: [
    'src/hooks/**/*.ts',
    'src/tests/steps/**/*.ts',
    'src/support/**/*.ts',],
  loader: ['ts-node/esm'],
  format: [
    "pretty",
    "progress",
    'html:reports/cucumber-report.html',

  ],
  parallel: 2,
  tags: process.env.TAGS
};

export default config;