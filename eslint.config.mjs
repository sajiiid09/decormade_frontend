import nextVitals from "eslint-config-next/core-web-vitals"
import nextTypeScript from "eslint-config-next/typescript"

const config = [
	...nextVitals,
	...nextTypeScript,
	{
		rules: {
			"@typescript-eslint/no-explicit-any": "off",
			"react-hooks/set-state-in-effect": "off",
			"react-hooks/purity": "off",
			"react/no-unescaped-entities": "off",
		},
	},
]

export default config
