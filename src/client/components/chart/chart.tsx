import { type ComponentProps, useId } from 'react'
import * as RechartsPrimitive from 'recharts'
import { mcn } from '#lib'
import { type ChartConfig, ChartContext, THEMES } from './chart-context'

const INITIAL_DIMENSION = { height: 200, width: 320 } as const

type ChartContainerProps = ComponentProps<'div'> & {
	config: ChartConfig
	children: ComponentProps<
		typeof RechartsPrimitive.ResponsiveContainer
	>['children']
	initialDimension?: {
		width: number
		height: number
	}
}

function ChartContainer({
	id,
	className,
	children,
	config,
	initialDimension = INITIAL_DIMENSION,
	...restProps
}: ChartContainerProps) {
	const uniqueId = useId()
	const chartId = `chart-${id ?? uniqueId.replace(/:/g, '')}`

	return (
		<ChartContext.Provider value={{ config }}>
			<div
				className={mcn(
					'flex aspect-video justify-center text-xs',
					'[&_.recharts-cartesian-axis-tick_text]:fill-nui-muted-foreground',
					"[&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-nui-border/50",
					'[&_.recharts-curve.recharts-tooltip-cursor]:stroke-nui-border',
					"[&_.recharts-dot[stroke='#fff']]:stroke-transparent",
					'[&_.recharts-layer]:outline-hidden',
					"[&_.recharts-polar-grid_[stroke='#ccc']]:stroke-nui-border",
					'[&_.recharts-radial-bar-background-sector]:fill-nui-muted',
					'[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-nui-muted',
					"[&_.recharts-reference-line_[stroke='#ccc']]:stroke-nui-border",
					'[&_.recharts-sector]:outline-hidden',
					"[&_.recharts-sector[stroke='#fff']]:stroke-transparent",
					'[&_.recharts-surface]:outline-hidden',
					className,
				)}
				data-chart={chartId}
				data-slot={'chart'}
				id={id}
				{...restProps}
			>
				<ChartStyle config={config} id={chartId} />
				<RechartsPrimitive.ResponsiveContainer
					initialDimension={initialDimension}
				>
					{children}
				</RechartsPrimitive.ResponsiveContainer>
			</div>
		</ChartContext.Provider>
	)
}

type ChartStyleProps = {
	id: string
	config: ChartConfig
}

const ChartStyle = ({ id, config }: ChartStyleProps) => {
	const colorConfig = Object.entries(config).filter(
		([, config]) => config.theme ?? config.color,
	)

	if (!colorConfig.length) {
		return null
	}

	const css = Object.entries(THEMES)
		.map(
			([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig
	.map(([key, itemConfig]) => {
		const color =
			itemConfig.theme?.[theme as keyof typeof itemConfig.theme] ??
			itemConfig.color
		return color ? `  --color-${key}: ${color};` : null
	})
	.join('\n')}
}
`,
		)
		.join('\n')

	return <style>{css}</style>
}

export {
	ChartContainer,
	type ChartContainerProps,
	ChartStyle,
	type ChartStyleProps,
}
