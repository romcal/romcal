import { UserConfig, RuleConfigSeverity } from '@commitlint/types';
import { CALENDAR_IDS } from '@internal/rite-roman1969/constants/calendars';
import { LOCALE_IDS } from '@internal/rite-roman1969/constants/locales';

const empty = [];
const scopes = [...CALENDAR_IDS, ...LOCALE_IDS, 'calendar', 'l10n', 'util', 'package'];
const styleScopes = ['commitlint', 'editorconfig', 'eslint', 'stylistic'];

const typesEnumScoped = {
  // Changes to build scripts
  build: empty,
  // Updates to the automation or release process
  ci: empty,
  // Documentation only changes
  docs: empty,
  // Enhancing existing functionality
  enh: scopes,
  // Features, new functionality
  feat: scopes,
  // Bug fixes
  fix: scopes,
  // Performance improvements
  perf: scopes,
  // Refactoring, no behavior changes
  refactor: scopes,
  // Changes that affect style, linting, formatting and grammar
  style: [...scopes, ...styleScopes],
  // Add or correct tests
  test: scopes,
};

export default {
  extends: ['@commitlint/config-conventional'],
  formatter: '@commitlint/format',
  helpUrl: 'https://github.com/romcal/romcal/blob/dev/docs/contribute-to-romcal.md#committing-changes',
  parserPreset: {
    parserOpts: {
      issuePrefixes: ['#'],
    },
  },
  plugins: ['selective-scope'],
  rules: {
    'body-max-line-length': [RuleConfigSeverity.Disabled] as const,
    'header-max-length': [RuleConfigSeverity.Disabled] as const,
    'scope-enum': [
      2,
      'always',
      // From `commitlint` point of view, allow all scopes regardless of the type
      [...scopes, ...styleScopes],
    ],
    // Use `selective-scope` to make sure that the scopes are only allowed when they are defined for a particular type
    'selective-scope': [2, 'always', typesEnumScoped],
    'type-enum': [2, 'always', Object.keys(typesEnumScoped)],
  },
} as UserConfig;
