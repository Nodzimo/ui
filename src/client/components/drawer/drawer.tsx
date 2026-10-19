import { Drawer as DrawerPrimitive } from '@base-ui/react/drawer'
import { type ComponentProps, createContext, useContext, useMemo } from 'react'
import { ccn, mcn } from '#lib'

type DrawerProps = DrawerPrimitive.Root.Props & {
	showSwipeHandle?: boolean
}

type DrawerModal = NonNullable<DrawerProps['modal']>

const DRAWER_MODAL_MODES = Object.freeze([
	true,
	false,
	'trap-focus',
] as const satisfies readonly DrawerModal[])

type DrawerSwipeDirection = NonNullable<DrawerProps['swipeDirection']>

const DRAWER_SWIPE_DIRECTIONS = Object.freeze([
	'up',
	'right',
	'down',
	'left',
] as const satisfies readonly DrawerSwipeDirection[])

type DrawerContextProps = {
	hasSnapPoints: boolean
	modal: DrawerProps['modal']
	showSwipeHandle: boolean
	swipeDirection: DrawerSwipeDirection
}

const DrawerContext = createContext<DrawerContextProps | null>(null)

function useDrawer() {
	const context = useContext(DrawerContext)

	if (!context) {
		throw new Error('useDrawer must be used within a Drawer')
	}

	return context
}

function Drawer({
	modal = true,
	showSwipeHandle = false,
	snapPoints,
	swipeDirection = 'down',
	...restProps
}: DrawerProps) {
	const hasSnapPoints = snapPoints != null && snapPoints.length > 0

	// noinspection com.intellij.reactbuddy.ExhaustiveDepsInspection
	const contextValue = useMemo(
		() => ({ hasSnapPoints, modal, showSwipeHandle, swipeDirection }),
		[hasSnapPoints, modal, showSwipeHandle, swipeDirection],
	)

	return (
		<DrawerContext.Provider value={contextValue}>
			<DrawerPrimitive.Root
				data-slot={'drawer'}
				modal={modal}
				snapPoints={snapPoints}
				swipeDirection={swipeDirection}
				{...restProps}
			/>
		</DrawerContext.Provider>
	)
}

type DrawerTriggerProps = DrawerPrimitive.Trigger.Props

function DrawerTrigger({
	className,
	render,
	...restProps
}: DrawerTriggerProps) {
	return (
		<DrawerPrimitive.Trigger
			className={(state) =>
				mcn(
					render == null && 'outline-nui-ring/50',
					render == null && !state.disabled && 'cursor-pointer',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'drawer-trigger'}
			render={render}
			{...restProps}
		/>
	)
}

type DrawerPortalProps = DrawerPrimitive.Portal.Props

function DrawerPortal({ ...props }: DrawerPortalProps) {
	return <DrawerPrimitive.Portal data-slot={'drawer-portal'} {...props} />
}

type DrawerCloseProps = DrawerPrimitive.Close.Props

function DrawerClose({ className, render, ...restProps }: DrawerCloseProps) {
	return (
		<DrawerPrimitive.Close
			className={(state) =>
				mcn(
					render == null && 'outline-nui-ring/50',
					render == null && !state.disabled && 'cursor-pointer',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'drawer-close'}
			render={render}
			{...restProps}
		/>
	)
}

type DrawerOverlayProps = DrawerPrimitive.Backdrop.Props

function DrawerOverlay({ className, ...restProps }: DrawerOverlayProps) {
	return (
		<DrawerPrimitive.Backdrop
			className={ccn(
				className,
				'fixed inset-0 z-50 min-h-dvh select-none bg-black/30',
				'opacity-[max(var(--drawer-overlay-min-opacity,0),calc(1-var(--drawer-swipe-progress)))] transition-opacity duration-450 ease-[cubic-bezier(0.32,0.72,0,1)]',
				'data-ending-style:pointer-events-none data-ending-style:opacity-0 data-starting-style:opacity-0 data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-swiping:duration-0',
				'supports-[-webkit-touch-callout:none]:absolute supports-backdrop-filter:backdrop-blur-sm data-snap-points:[--drawer-overlay-min-opacity:0.5]',
			)}
			data-slot={'drawer-overlay'}
			{...restProps}
		/>
	)
}

type DrawerSwipeHandleProps = ComponentProps<'div'>

function DrawerSwipeHandle({
	className,
	...restProps
}: DrawerSwipeHandleProps) {
	return (
		<div
			aria-hidden={'true'}
			className={mcn(
				'relative z-10 flex shrink-0 cursor-grab transition-opacity duration-200',
				'after:block after:shrink-0 after:rounded-full after:bg-nui-muted active:cursor-grabbing',
				'group-data-[swipe-direction=left]/drawer-popup:order-last group-data-[swipe-direction=up]/drawer-popup:order-last',
				'group-data-[swipe-axis=x]/drawer-popup:h-full group-data-[swipe-axis=y]/drawer-popup:h-3 group-data-[swipe-axis=x]/drawer-popup:w-3 group-data-[swipe-axis=y]/drawer-popup:w-full',
				'group-data-[swipe-direction=up]/drawer-popup:items-start group-data-[swipe-direction=down]/drawer-popup:items-end group-data-[swipe-axis=x]/drawer-popup:items-center',
				'group-data-[swipe-direction=left]/drawer-popup:justify-start group-data-[swipe-direction=right]/drawer-popup:justify-end group-data-[swipe-axis=y]/drawer-popup:justify-center',
				'group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100',
				'group-data-[swipe-axis=x]/drawer-popup:after:h-25 group-data-[swipe-axis=y]/drawer-popup:after:h-1.5 group-data-[swipe-axis=x]/drawer-popup:after:w-1.5 group-data-[swipe-axis=y]/drawer-popup:after:w-25',
				className,
			)}
			data-slot={'drawer-swipe-handle'}
			{...restProps}
		/>
	)
}

type DrawerContentProps = DrawerPrimitive.Popup.Props

function DrawerContent({
	className,
	children,
	...restProps
}: DrawerContentProps) {
	const { hasSnapPoints, modal, showSwipeHandle, swipeDirection } = useDrawer()

	const swipeAxis =
		swipeDirection === 'down' || swipeDirection === 'up' ? 'y' : 'x'

	return (
		<DrawerPortal data-slot={'drawer-portal'}>
			{modal === true && (
				<DrawerOverlay data-snap-points={hasSnapPoints ? '' : undefined} />
			)}
			<DrawerPrimitive.Viewport
				className={
					'pointer-events-none fixed inset-0 z-50 select-none data-[modal=true]:pointer-events-auto'
				}
				data-modal={modal}
				data-slot={'drawer-viewport'}
			>
				<DrawerPrimitive.Popup
					className={ccn(
						className,
						// Base
						'group/drawer-popup transform-[translate3d(var(--translate-x,0px),var(--translate-y,0px),0)_scale(var(--stack-scale))] pointer-events-auto fixed z-50 m-(--drawer-inset,0px) flex h-(--drawer-content-height) max-h-(--drawer-content-max-height,none) min-h-0 w-(--drawer-content-width,auto) select-none flex-col',
						'rounded-[min(var(--radius-nui-4xl),24px)] border border-nui-popover bg-nui-popover text-nui-popover-foreground text-sm shadow-xl outline-none',
						'transition-[transform,height,opacity,filter] duration-450 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
						'[--drawer-bleed-background:transparent] [--drawer-inset:--spacing(2)] [--drawer-stacked-shadow:0_-20px_25px_-5px_rgb(0_0_0/0.1),0_-8px_10px_-6px_rgb(0_0_0/0.1)] [interpolate-size:allow-keywords]',
						'data-[swipe-direction=down]:data-nested-drawer-open:shadow-(--drawer-stacked-shadow) dark:border-nui-border',
						// Nested
						'data-nested-drawer-open:overflow-hidden data-nested-drawer-open:brightness-95',
						// Bleed
						'after:pointer-events-none after:absolute after:bg-(--drawer-bleed-background,var(--color-nui-popover))',
						'data-[swipe-axis=y]:after:inset-x-0 data-[swipe-axis=x]:after:inset-y-0',
						'data-[swipe-direction=down]:after:top-full data-[swipe-direction=left]:after:right-full data-[swipe-direction=up]:after:bottom-full data-[swipe-direction=right]:after:left-full',
						'data-[swipe-axis=y]:after:h-(--bleed) data-[swipe-axis=x]:after:w-(--bleed)',
						// Sizing
						'[--drawer-content-height:var(--drawer-height,auto)] data-[swipe-axis=y]:data-snap-points:[--drawer-content-height:100dvh] data-[swipe-axis=x]:[--drawer-content-width:75%] data-[swipe-axis=y]:[--drawer-content-max-height:calc(100dvh-6rem)] data-[swipe-axis=x]:sm:[--drawer-content-width:24rem]',
						// Stack
						'[--bleed:3rem] [--peek:1rem] [--stack-height:var(--drawer-frontmost-height,var(--drawer-height,0px))]',
						'[--stack-peek-offset:max(0px,calc((var(--nested-drawers)-var(--stack-progress))*var(--peek)))] [--stack-progress:clamp(0,var(--drawer-swipe-progress),1)]',
						'[--stack-scale-base:max(0,calc(1-(var(--nested-drawers)*var(--stack-step))))] [--stack-scale:clamp(0,calc(var(--stack-scale-base)+(var(--stack-step)*var(--stack-progress))),1)]',
						'[--stack-shrink:calc(1-var(--stack-scale))] [--stack-step:0.05]',
						// Transitions
						'data-ending-style:transform-(--closed-transform) data-starting-style:transform-(--closed-transform)',
						'data-ending-style:data-nested-drawer-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-ending-style:data-swiping:duration-[calc(var(--drawer-swipe-strength)*400ms)]',
						'data-ending-style:opacity-[0.9999] data-ending-style:duration-[calc(var(--drawer-swipe-strength)*400ms)] data-nested-drawer-swiping:duration-0 data-swiping:duration-0',
						// Axis: Y
						'data-[swipe-axis=y]:data-nested-drawer-open:h-(--stack-height) data-[swipe-axis=y]:inset-x-0',
						// Axis: X
						'data-[swipe-axis=x]:inset-y-0 data-[swipe-axis=x]:flex-row',
						// Direction: Down
						'data-[swipe-direction=down]:bottom-0 data-[swipe-direction=down]:origin-bottom',
						'data-[swipe-direction=down]:[--closed-transform:translate3d(0,calc(100%+var(--drawer-inset,0px)+2px),0)]',
						'data-[swipe-direction=down]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)-var(--stack-peek-offset)-(var(--stack-shrink)*var(--stack-height)))]',
						// Direction: Up
						'data-[swipe-direction=up]:top-0 data-[swipe-direction=up]:origin-top',
						'data-[swipe-direction=up]:[--closed-transform:translate3d(0,calc(-100%-var(--drawer-inset,0px)-2px),0)]',
						'data-[swipe-direction=up]:[--translate-y:calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y)+var(--stack-peek-offset)+(var(--stack-shrink)*var(--stack-height)))]',
						// Direction: Left
						'data-[swipe-direction=left]:left-0 data-[swipe-direction=left]:origin-left',
						'data-[swipe-direction=left]:[--closed-transform:translate3d(calc(-100%-var(--drawer-inset,0px)-2px),0,0)]',
						'data-[swipe-direction=left]:[--translate-x:calc(var(--drawer-swipe-movement-x)+var(--stack-peek-offset)+(var(--stack-shrink)*100%))]',
						// Direction: Right
						'data-[swipe-direction=right]:right-0 data-[swipe-direction=right]:origin-right',
						'data-[swipe-direction=right]:[--closed-transform:translate3d(calc(100%+var(--drawer-inset,0px)+2px),0,0)]',
						'data-[swipe-direction=right]:[--translate-x:calc(var(--drawer-swipe-movement-x)-var(--stack-peek-offset)-(var(--stack-shrink)*100%))]',
					)}
					data-slot={'drawer-popup'}
					data-snap-points={hasSnapPoints ? '' : undefined}
					data-swipe-axis={swipeAxis}
					{...restProps}
				>
					{showSwipeHandle && <DrawerSwipeHandle />}
					<DrawerPrimitive.Content
						className={mcn(
							'flex min-h-0 flex-1 select-text flex-col overflow-hidden overscroll-contain rounded-[inherit]',
							'transition-opacity duration-300 ease-[cubic-bezier(0.45,1.005,0,1.005)]',
							'group-data-swiping/drawer-popup:select-none group-data-nested-drawer-open/drawer-popup:opacity-0 group-data-nested-drawer-swiping/drawer-popup:opacity-100',
						)}
						data-slot={'drawer-content'}
					>
						{children}
					</DrawerPrimitive.Content>
				</DrawerPrimitive.Popup>
			</DrawerPrimitive.Viewport>
		</DrawerPortal>
	)
}

type DrawerHeaderProps = ComponentProps<'div'>

function DrawerHeader({ className, ...restProps }: DrawerHeaderProps) {
	return (
		<div
			className={mcn(
				'flex shrink-0 flex-col gap-0.5 p-4 pb-0 group-data-[swipe-axis=y]/drawer-popup:text-center md:gap-1.5 md:text-start',
				className,
			)}
			data-slot={'drawer-header'}
			{...restProps}
		/>
	)
}

type DrawerFooterProps = ComponentProps<'div'>

function DrawerFooter({ className, ...restProps }: DrawerFooterProps) {
	return (
		<div
			className={mcn(
				'mt-auto flex shrink-0 flex-col gap-2 p-4 pt-0',
				className,
			)}
			data-slot={'drawer-footer'}
			{...restProps}
		/>
	)
}

type DrawerTitleProps = DrawerPrimitive.Title.Props

function DrawerTitle({ className, ...restProps }: DrawerTitleProps) {
	return (
		<DrawerPrimitive.Title
			className={ccn(
				className,
				'font-medium font-nui-heading text-base text-nui-foreground',
			)}
			data-slot={'drawer-title'}
			{...restProps}
		/>
	)
}

type DrawerDescriptionProps = DrawerPrimitive.Description.Props

function DrawerDescription({
	className,
	...restProps
}: DrawerDescriptionProps) {
	return (
		<DrawerPrimitive.Description
			className={ccn(
				className,
				'text-balance text-nui-muted-foreground text-sm',
			)}
			data-slot={'drawer-description'}
			{...restProps}
		/>
	)
}

export {
	DRAWER_MODAL_MODES,
	DRAWER_SWIPE_DIRECTIONS,
	Drawer,
	DrawerClose,
	type DrawerCloseProps,
	DrawerContent,
	type DrawerContentProps,
	DrawerDescription,
	type DrawerDescriptionProps,
	DrawerFooter,
	type DrawerFooterProps,
	DrawerHeader,
	type DrawerHeaderProps,
	type DrawerModal,
	DrawerOverlay,
	type DrawerOverlayProps,
	DrawerPortal,
	type DrawerPortalProps,
	type DrawerProps,
	type DrawerSwipeDirection,
	DrawerSwipeHandle,
	type DrawerSwipeHandleProps,
	DrawerTitle,
	type DrawerTitleProps,
	DrawerTrigger,
	type DrawerTriggerProps,
}
