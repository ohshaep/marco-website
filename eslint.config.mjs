import antfu from '@antfu/eslint-config';

export default antfu({
  // 使用 Prettier 风格的格式规则
  stylistic: {
    indent: 2,
    quotes: 'single',
    semi: true,
    commaDangle: 'never'
  },
  formatters: {
    css: true
  },

  vue: {
    overrides: {
      'vue/html-closing-bracket-newline': [
        'error',
        {
          singleline: 'never',
          multiline: 'always'
        }
      ],

      'vue/max-attributes-per-line': [
        'error',
        {
          singleline: {
            max: 1
          },
          multiline: {
            max: 1
          }
        }
      ]
    }
  },

  rules: {
    'no-console': 'off',
    // 禁用 node/prefer-global/process
    'node/prefer-global/process': 'off',
    // 最大行宽
    'max-len': [
      'error',
      {
        code: 120,
        ignoreStrings: true,
        ignoreUrls: true,
        ignoreComments: true,
        // 忽略函数定义行
        ignorePattern: '^export function'
      }
    ],

    // 保留分号
    'style/semi': [
      'error',
      'always'
    ],

    // 单引号
    'style/quotes': [
      'error',
      'single',
      {
        avoidEscape: true
      }
    ],

    // 禁止尾逗号
    'style/comma-dangle': [
      'error',
      'never'
    ]
  }
});
