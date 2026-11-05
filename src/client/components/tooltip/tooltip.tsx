import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import { mcn } from '#lib'

type TooltipProviderProps = TooltipPrimitive.Provider.Props

function TooltipProvider({ delay = 0, ...restProps }: TooltipProviderProps) {
	return (
		<TooltipPrimitive.Provider
			data-slot={'tooltip-provider'}
			delay={delay}
			{...restProps}
		/>
	)
}

type TooltipProps = TooltipPrimitive.Root.Props

type TooltipTrackCursorAxis = NonNullable<TooltipProps['trackCursorAxis']>

const TOOLTIP_TRACK_CURSOR_AXES = Object.freeze([
	'none',
	'x',
	'y',
	'both',
] as const satisfies readonly TooltipTrackCursorAxis[])

function Tooltip({ ...props }: TooltipProps) {
	return <TooltipPrimitive.Root data-slot={'tooltip'} {...props} />
}

type TooltipTriggerProps = TooltipPrimitive.Trigger.Props

function TooltipTrigger({
	className,
	render,
	...restProps
}: TooltipTriggerProps) {
	return (
		<TooltipPrimitive.Trigger
			className={(state) =>
				mcn(
					render == null && 'cursor-pointer outline-nui-ring/50',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'tooltip-trigger'}
			render={render}
			{...restProps}
		/>
	)
}

export {
	TOOLTIP_TRACK_CURSOR_AXES,
	Tooltip,
	type TooltipProps,
	TooltipProvider,
	type TooltipProviderProps,
	type TooltipTrackCursorAxis,
	TooltipTrigger,
	type TooltipTriggerProps,
}
