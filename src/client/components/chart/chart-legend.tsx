import type { ComponentProps, Key } from 'react'
import * as RechartsPrimitive from 'recharts'
import { mcn } from '#lib'
import { getPayloadConfigFromPayload, useChart } from './chart-context'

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

type ChartLegendContentProps = Pick<
	ComponentProps<'div'>,
	'className' | 'ref' | 'style'
> &
	Pick<RechartsPrimitive.DefaultLegendContentProps, 'layout' | 'payload'> &
	Pick<ChartLegendProps, 'position'> & {
		getItemKey?: (item: RechartsPrimitive.LegendPayload) => Key
		hideIcon?: boolean
		nameKey?: string
	}

function ChartLegendContent({
	className,
	getItemKey,
	hideIcon = false,
	payload,
	layout = 'horizontal',
	position = 'bottom',
	nameKey,
	ref,
	style,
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
			ref={ref}
			style={style}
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

export {
	CHART_LEGEND_LAYOUTS,
	CHART_LEGEND_POSITIONS,
	ChartLegend,
	ChartLegendContent,
	type ChartLegendContentProps,
	type ChartLegendLayout,
	type ChartLegendPosition,
	type ChartLegendProps,
}
