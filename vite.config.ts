import { defineConfig } from 'vite-plus';

const ignorePatterns = [
  'dist/**',
  '**/components/ui/**',
  '**/.astro/**',
  '**/routeTree.gen.ts',
];

export default defineConfig({
  lint: {
    ignorePatterns,
    options: {
      typeAware: true,
      typeCheck: true,
    },
    categories: {
      correctness: 'error',
    },
    plugins: ['typescript', 'unicorn', 'oxc', 'react', 'jsx-a11y'],
    rules: {
      curly: 'warn',
      'no-var': 'error',
      'object-shorthand': 'warn',
      'prefer-arrow-callback': 'error',
      'no-unused-vars': [
        'error',
        {
          varsIgnorePattern: '^_',
          argsIgnorePattern: '^_',
          fix: { imports: 'safe-fix' },
        },
      ],
      'typescript/array-type': ['error', { default: 'array' }],
      'typescript/explicit-member-accessibility': ['error', { accessibility: 'no-public' }],
      'typescript/no-inferrable-types': 'error',
      'typescript/no-namespace': 'error',
    },
  },
  fmt: {
    ignorePatterns,
    printWidth: 100,
    tabWidth: 2,
    useTabs: false,
    endOfLine: 'lf',
    singleQuote: true,
    jsxSingleQuote: false,
    quoteProps: 'as-needed',
    semi: true,
    trailingComma: 'all',
    sortTailwindcss: {
      functions: ['cn'],
    },
    overrides: [
      {
        files: ['**/*.json', '**/*.jsonc'],
        options: { trailingComma: 'none' },
      },
    ],
  },
});
