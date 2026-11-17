import {
	type ComponentProps,
	type ComponentType,
	type CSSProperties,
	createContext,
	type Key,
	type ReactNode,
	useContext,
	useId,
	useMemo,
} from 'react'
import type { TooltipValueType } from 'recharts'
import * as RechartsPrimitive from 'recharts'
import { mcn } from '#lib'

// Format: { THEME_NAME: CSS_SELECTOR }
const THEMES = { dark: '.dark', light: '' } as const

const INITIAL_DIMENSION = { height: 200, width: 320 } as const

type TooltipNameType = number | string

type ChartConfig = Record<
	string,
	{
		label?: ReactNode
		icon?: ComponentType
	} & (
		| { color?: string; theme?: never }
		| { color?: never; theme: Record<keyof typeof THEMES, string> }
	)
>

type ChartContextProps = {
	config: ChartConfig
}

const ChartContext = createContext<ChartContextProps | null>(null)

function useChart() {
	const context = useContext(ChartContext)

	if (!context) {
		throw new Error('useChart must be used within a <ChartContainer />')
	}

	return context
}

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

type ChartTooltipProps = ComponentProps<typeof RechartsPrimitive.Tooltip>

const ChartTooltip = RechartsPrimitive.Tooltip

const CHART_TOOLTIP_INDICATORS = Object.freeze([
	'line',
	'dot',
	'dashed',
] as const)

type ChartTooltipIndicator = (typeof CHART_TOOLTIP_INDICATORS)[number]

type ChartTooltipContentProps = ChartTooltipProps &
	ComponentProps<'div'> & {
		getItemKey?: (
			item: RechartsPrimitive.TooltipPayloadEntry<
				TooltipValueType,
				TooltipNameType
			>,
		) => Key
		hideLabel?: boolean
		hideIndicator?: boolean
		indicator?: ChartTooltipIndicator
		nameKey?: string
		labelKey?: string
	} & Omit<
		RechartsPrimitive.DefaultTooltipContentProps<
			TooltipValueType,
			TooltipNameType
		>,
		'accessibilityLayer'
	>

function ChartTooltipContent({
	active,
	payload,
	className,
	indicator = 'dot',
	hideLabel = false,
	hideIndicator = false,
	label,
	labelFormatter,
	labelClassName,
	formatter,
	getItemKey,
	color,
	nameKey,
	labelKey,
}: ChartTooltipContentProps) {
	const { config } = useChart()

	// noinspection com.intellij.reactbuddy.ExhaustiveDepsInspection: All referenced reactive values are included
	const tooltipLabel = useMemo(() => {
		if (hideLabel || !payload?.length) {
			return null
		}

		const [item] = payload
		const key = `${labelKey ?? item?.dataKey ?? item?.name ?? 'value'}`
		const itemConfig = getPayloadConfigFromPayload(config, item, key)

		const value =
			!labelKey && typeof label === 'string'
				? (config[label]?.label ?? label)
				: itemConfig?.label

		if (labelFormatter) {
			return (
				<div className={mcn('font-medium', labelClassName)}>
					{labelFormatter(value, payload)}
				</div>
			)
		}

		if (!value) {
			return null
		}

		return <div className={mcn('font-medium', labelClassName)}>{value}</div>
	}, [
		label,
		labelFormatter,
		payload,
		hideLabel,
		labelClassName,
		config,
		labelKey,
	])

	if (!active || !payload?.length) {
		return null
	}

	const shouldNestLabel = payload.length === 1 && indicator !== 'dot'

	return (
		<div
			className={mcn(
				'grid min-w-32 items-start',
				'gap-1.5 px-2.5 py-1.5 text-xs',
				'rounded-nui-lg border border-nui-border/50',
				'bg-nui-background shadow-xl',
				className,
			)}
		>
			{!shouldNestLabel ? tooltipLabel : null}
			<div className={'grid gap-1.5'}>
				{payload
					.filter((item) => item.type !== 'none')
					.map((item, index) => {
						const key = `${nameKey ?? item.name ?? item.dataKey ?? 'value'}`
						const itemConfig = getPayloadConfigFromPayload(config, item, key)
						const indicatorColor = color ?? item.payload?.fill ?? item.color

						return (
							<div
								className={mcn(
									'flex w-full flex-wrap items-stretch gap-2',
									'[&>svg]:size-2.5 [&>svg]:text-nui-muted-foreground',
									indicator === 'dot' && 'items-center',
								)}
								key={getItemKey?.(item) ?? index}
							>
								{formatter && item?.value !== undefined && item.name ? (
									formatter(item.value, item.name, item, index, item.payload)
								) : (
									<>
										{itemConfig?.icon ? (
											<itemConfig.icon />
										) : (
											!hideIndicator && (
												<div
													className={mcn(
														'shrink-0 rounded-xs border-(--color-border) bg-(--color-bg)',
														{
															'my-0.5':
																shouldNestLabel && indicator === 'dashed',
															'size-2.5': indicator === 'dot',
															'w-0 border-[1.5px] border-dashed bg-transparent':
																indicator === 'dashed',
															'w-1': indicator === 'line',
														},
													)}
													style={
														{
															'--color-bg': indicatorColor,
															'--color-border': indicatorColor,
														} as CSSProperties
													}
												/>
											)
										)}
										<div
											className={mcn(
												'flex flex-1 justify-between leading-none',
												shouldNestLabel ? 'items-end' : 'items-center',
											)}
										>
											<div className={'grid gap-1.5'}>
												{shouldNestLabel ? tooltipLabel : null}
												<span className={'text-nui-muted-foreground'}>
													{itemConfig?.label ?? item.name}
												</span>
											</div>
											{item.value != null && (
												<span
													className={
														'font-mono font-medium text-nui-foreground tabular-nums'
													}
												>
													{typeof item.value === 'number'
														? item.value.toLocaleString()
														: String(item.value)}
												</span>
											)}
										</div>
									</>
								)}
							</div>
						)
					})}
			</div>
		</div>
	)
}

type ChartLegendProps = RechartsPrimitive.LegendProps

type ChartLegendLayout = NonNullable<ChartLegendProps['layout']>

const CHART_LEGEND_LAYOUTS = Object.freeze([
	'horizontal',
	'vertical',
	'auto',
] as const satisfies readonly ChartLegendLayout[])

type ChartLegendPosition = NonNullable<ChartLegendProps['position']>

const CHART_LEGEND_POSITIONS = Object.freeze([
	'top',
	'bottom',
	'left',
	'right',
	'center',
	'insideLeft',
	'insideRight',
	'insideTop',
	'insideBottom',
	'insideTopLeft',
	'insideBottomLeft',
	'insideTopRight',
	'insideBottomRight',
] as const satisfies readonly ChartLegendPosition[])

const ChartLegend = RechartsPrimitive.Legend

type ChartLegendContentProps = ComponentProps<'div'> & {
	getItemKey?: (item: RechartsPrimitive.LegendPayload) => Key
	hideIcon?: boolean
	nameKey?: string
} & Omit<
		RechartsPrimitive.DefaultLegendContentProps,
		'align' | 'verticalAlign'
	> &
	Pick<ChartLegendProps, 'position'>

function ChartLegendContent({
	className,
	getItemKey,
	hideIcon = false,
	payload,
	layout = 'horizontal',
	position = 'bottom',
	nameKey,
}: ChartLegendContentProps) {
	const { config } = useChart()

	if (!payload?.length) {
		return null
	}

	return (
		<div
			className={mcn(
				'flex items-center justify-center gap-4',
				layout === 'vertical' && 'flex-col',
				position === 'top' && 'pb-3',
				position === 'bottom' && 'pt-3',
				className,
			)}
		>
			{payload
				.filter((item) => item.type !== 'none')
				.map((item, index) => {
					const key = `${nameKey ?? item.dataKey ?? 'value'}`
					const itemConfig = getPayloadConfigFromPayload(config, item, key)

					return (
						<div
							className={mcn(
								'flex items-center gap-1.5',
								'[&>svg]:size-3 [&>svg]:text-nui-muted-foreground',
							)}
							key={getItemKey?.(item) ?? index}
						>
							{itemConfig?.icon && !hideIcon ? (
								<itemConfig.icon />
							) : (
								<div
									className={'size-2 shrink-0 rounded-xs'}
									style={{
										backgroundColor: item.color,
									}}
								/>
							)}
							{itemConfig?.label}
						</div>
					)
				})}
		</div>
	)
}

function getPayloadConfigFromPayload(
	config: ChartConfig,
	payload: unknown,
	key: string,
) {
	if (typeof payload !== 'object' || payload === null) {
		return undefined
	}

	const payloadPayload =
		'payload' in payload &&
		typeof payload.payload === 'object' &&
		payload.payload !== null
			? payload.payload
			: undefined

	let configLabelKey: string = key

	if (
		key in payload &&
		typeof payload[key as keyof typeof payload] === 'string'
	) {
		configLabelKey = payload[key as keyof typeof payload] as string
	} else if (
		payloadPayload &&
		key in payloadPayload &&
		typeof payloadPayload[key as keyof typeof payloadPayload] === 'string'
	) {
		configLabelKey = payloadPayload[
			key as keyof typeof payloadPayload
		] as string
	}

	return configLabelKey in config ? config[configLabelKey] : config[key]
}

export {
	CHART_LEGEND_LAYOUTS,
	CHART_LEGEND_POSITIONS,
	CHART_TOOLTIP_INDICATORS,
	type ChartConfig,
	ChartContainer,
	type ChartContainerProps,
	ChartLegend,
	ChartLegendContent,
	type ChartLegendContentProps,
	type ChartLegendLayout,
	type ChartLegendPosition,
	type ChartLegendProps,
	ChartStyle,
	type ChartStyleProps,
	ChartTooltip,
	ChartTooltipContent,
	type ChartTooltipContentProps,
	type ChartTooltipIndicator,
	type ChartTooltipProps,
}
