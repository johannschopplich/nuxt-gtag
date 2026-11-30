import antfu from '@antfu/eslint-config'

export default antfu(
  {
    vue: true,
    stylistic: false,
  },
  {
    rules: {
      // Ignore rules clashing with Oxfmt
      'unicorn/number-literal-case': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/html-indent': 'off',
      'vue/html-quotes': 'off',
      'vue/html-self-closing': 'off',
      'vue/multiline-html-element-content-newline': 'off',
      'vue/singleline-html-element-content-newline': 'off',
    },
  },
  {
    files: ['playground/**'],
    rules: {
      'no-console': 'off',
    },
  },
)
