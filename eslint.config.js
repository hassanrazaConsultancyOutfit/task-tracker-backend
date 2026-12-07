import js from '@eslint/js'
import globals from 'globals'
import prettier from 'eslint-config-prettier'

export default [
    js.configs.recommended,
    prettier,
    {laguageOptions:{globals:golabls.node}},
];