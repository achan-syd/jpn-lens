export default {
  extends: ['stylelint-config-standard'],
  rules: {
    // Tailwind's own at-rules
    'at-rule-no-unknown': [
      true,
      {ignoreAtRules: ['theme', 'utility', 'apply', 'source', 'variant']},
    ],
    'at-rule-prelude-no-invalid': [true, {ignoreAtRules: ['apply']}],
    'import-notation': 'string',
  },
};
