import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import dts from 'unplugin-dts/vite'
import { defineConfig } from 'vite'
import packageJson from './package.json' with { type: 'json' }

const clientCompilerIncludes = [/src[\\/]client\.ts$/, /src[\\/]client[\\/]/]

const libraryEntries = {
	charts: 'src/charts',
	client: 'src/client',
	ui: 'src/index',
}

const { dependencies, peerDependencies } = packageJson

const runtimePackageNames = [
	...Object.keys(dependencies),
	...Object.keys(peerDependencies),
]

const declarationPaths = Object.fromEntries<string[]>(
	Object.entries(packageJson.imports).map(([specifier, target]) => [
		specifier,
		[target],
	]),
)

function isExternalRuntimeImport(importId: string) {
	return runtimePackageNames.some((packageName) => {
		return importId === packageName || importId.startsWith(`${packageName}/`)
	})
}

// https://vite.dev/config/
export default defineConfig({
	build: {
		cssCodeSplit: true,
		cssMinify: false,
		lib: {
			entry: libraryEntries,
			formats: ['es'],
		},
		rolldownOptions: {
			external: isExternalRuntimeImport,
			input: {
				...libraryEntries,
				tailwind: 'src/tailwind.css',
			},
			output: {
				chunkFileNames: 'internal/[name]-[hash].js',
			},
		},
		target: 'esnext',
	},
	plugins: [
		react(),
		babel({
			include: clientCompilerIncludes,
			parallel: true,
			presets: [reactCompilerPreset()],
		}),
		dts({
			bundleTypes: true,
			compilerOptions: {
				paths: declarationPaths,
				rootDir: 'src',
			},
			exclude: '**/*.stories.*',
			tsconfigPath: 'tsconfig.app.json',
		}),
	],
})
