import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip'
import { ccn, mcn } from '#lib'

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

type TooltipContentSide = NonNullable<TooltipPrimitive.Positioner.Props['side']>

const TOOLTIP_CONTENT_SIDES = Object.freeze([
	'top',
	'bottom',
	'left',
	'right',
	'inline-end',
	'inline-start',
] as const satisfies readonly TooltipContentSide[])

type TooltipContentAlign = NonNullable<
	TooltipPrimitive.Positioner.Props['align']
>

const TOOLTIP_CONTENT_ALIGNS = Object.freeze([
	'start',
	'center',
	'end',
] as const satisfies readonly TooltipContentAlign[])

type TooltipContentProps = TooltipPrimitive.Popup.Props &
	Pick<
		TooltipPrimitive.Positioner.Props,
		'align' | 'alignOffset' | 'side' | 'sideOffset'
	>

function TooltipContent({
	className,
	side = 'top',
	sideOffset = 4,
	align = 'center',
	alignOffset = 0,
	children,
	...restProps
}: TooltipContentProps) {
	return (
		<TooltipPrimitive.Portal>
			<TooltipPrimitive.Positioner
				align={align}
				alignOffset={alignOffset}
				className={'isolate z-50'}
				side={side}
				sideOffset={sideOffset}
			>
				<TooltipPrimitive.Popup
					className={ccn(
						className,
						'z-50 inline-flex w-fit max-w-xs items-center',
						'gap-1.5 px-3 py-1.5',
						'text-xs text-nui-background',
						'rounded-nui-md outline-nui-ring/50',
						'origin-(--transform-origin) bg-nui-foreground',
						'has-data-[slot=kbd]:pe-1.5',
						'data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-start-2 data-[side=inline-start]:slide-in-from-end-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2',
						'data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95',
						'data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95',
						'data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95',
						'**:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-nui-sm',
					)}
					data-slot={'tooltip-content'}
					{...restProps}
				>
					{children}
					<TooltipPrimitive.Arrow
						className={mcn(
							'z-50 size-2.5',
							'rounded-xs',
							'bg-nui-foreground fill-nui-foreground',
							'translate-y-[calc(-50%-2px)] rotate-45',
							'data-[side=bottom]:top-1',
							'data-[side=inline-end]:-inset-s-1 data-[side=inline-end]:top-1/2! data-[side=inline-end]:-translate-y-1/2',
							'data-[side=inline-start]:-inset-e-1 data-[side=inline-start]:top-1/2! data-[side=inline-start]:-translate-y-1/2',
							'data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2',
							'data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2',
							'data-[side=top]:-bottom-2.5',
						)}
					/>
				</TooltipPrimitive.Popup>
			</TooltipPrimitive.Positioner>
		</TooltipPrimitive.Portal>
	)
}

export {
	TOOLTIP_CONTENT_ALIGNS,
	TOOLTIP_CONTENT_SIDES,
	TOOLTIP_TRACK_CURSOR_AXES,
	Tooltip,
	TooltipContent,
	type TooltipContentAlign,
	type TooltipContentProps,
	type TooltipContentSide,
	type TooltipProps,
	TooltipProvider,
	type TooltipProviderProps,
	type TooltipTrackCursorAxis,
	TooltipTrigger,
	type TooltipTriggerProps,
}
