export default [
	{
		ignores: ['coverage/**', 'node_modules/**', '.vercel/**'],
	},
	{
		files: ['**/*.js'],
		languageOptions: {
			ecmaVersion: 'latest',
			sourceType: 'commonjs',
			globals: {
				require: 'readonly',
				module: 'readonly',
				process: 'readonly',
				__dirname: 'readonly',
				__filename: 'readonly',
				console: 'readonly',
				describe: 'readonly',
				test: 'readonly',
				expect: 'readonly',
			},
		},
		rules: {
			semi: ['error', 'always'],
			quotes: ['error', 'single'],
		},
	},
];