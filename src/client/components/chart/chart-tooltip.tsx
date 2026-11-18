import {
	type ComponentProps,
	type CSSProperties,
	type Key,
	useMemo,
} from 'react'
import type { TooltipValueType } from 'recharts'
import * as RechartsPrimitive from 'recharts'
import { mcn } from '#lib'
import { getPayloadConfigFromPayload, useChart } from './chart-context'

type TooltipNameType = number | string

type ChartTooltipProps = ComponentProps<typeof RechartsPrimitive.Tooltip>

const ChartTooltip = RechartsPrimitive.Tooltip

const CHART_TOOLTIP_INDICATORS = Object.freeze([
	'line',
	'dot',
	'dashed',
] as const)

type ChartTooltipIndicator = (typeof CHART_TOOLTIP_INDICATORS)[number]

type ChartTooltipContentProps = Pick<
	ComponentProps<'div'>,
	'className' | 'ref' | 'style'
> &
	Pick<ChartTooltipProps, 'active' | 'formatter'> &
	Pick<
		RechartsPrimitive.DefaultTooltipContentProps<
			TooltipValueType,
			TooltipNameType
		>,
		| 'accessibilityLayer'
		| 'label'
		| 'labelClassName'
		| 'labelFormatter'
		| 'payload'
	> & {
		color?: string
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
	}

function ChartTooltipContent({
	accessibilityLayer,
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
	ref,
	style,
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
			!labelKey && (typeof label === 'string' || typeof label === 'number')
				? (config[label]?.label ?? label)
				: itemConfig?.label

		if (labelFormatter) {
			return (
				<div className={mcn('font-medium', labelClassName)}>
					{labelFormatter(value, payload)}
				</div>
			)
		}

		if (!value && value !== 0) {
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
			aria-live={accessibilityLayer ? 'assertive' : undefined}
			className={mcn(
				'grid min-w-32 items-start',
				'gap-1.5 px-2.5 py-1.5 text-xs',
				'rounded-nui-lg border border-nui-border/50',
				'bg-nui-background shadow-xl',
				className,
			)}
			ref={ref}
			role={accessibilityLayer ? 'status' : undefined}
			style={style}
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
									formatter(item.value, item.name, item, index, payload)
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

export {
	CHART_TOOLTIP_INDICATORS,
	ChartTooltip,
	ChartTooltipContent,
	type ChartTooltipContentProps,
	type ChartTooltipIndicator,
	type ChartTooltipProps,
}
