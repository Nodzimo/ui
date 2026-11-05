import { Dialog as SheetPrimitive } from '@base-ui/react/dialog'
import type { ComponentProps } from 'react'
import { Button } from '#client/components/button'
import { XIcon } from '#core/icons'
import { ccn, mcn } from '#lib'

type SheetProps = SheetPrimitive.Root.Props

type SheetModal = NonNullable<SheetProps['modal']>

const SHEET_MODAL_MODES = Object.freeze([
	true,
	false,
	'trap-focus',
] as const satisfies readonly SheetModal[])

function Sheet({ ...props }: SheetProps) {
	return <SheetPrimitive.Root data-slot={'sheet'} {...props} />
}

type SheetTriggerProps = SheetPrimitive.Trigger.Props

function SheetTrigger({ className, render, ...restProps }: SheetTriggerProps) {
	return (
		<SheetPrimitive.Trigger
			className={(state) =>
				mcn(
					render == null && 'outline-nui-ring/50',
					render == null && !state.disabled && 'cursor-pointer',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'sheet-trigger'}
			render={render}
			{...restProps}
		/>
	)
}

type SheetCloseProps = SheetPrimitive.Close.Props

function SheetClose({ className, render, ...restProps }: SheetCloseProps) {
	return (
		<SheetPrimitive.Close
			className={(state) =>
				mcn(
					render == null && 'outline-nui-ring/50',
					render == null && !state.disabled && 'cursor-pointer',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'sheet-close'}
			render={render}
			{...restProps}
		/>
	)
}

function SheetPortal({ ...props }: SheetPrimitive.Portal.Props) {
	return <SheetPrimitive.Portal data-slot={'sheet-portal'} {...props} />
}

function SheetOverlay({
	className,
	...restProps
}: SheetPrimitive.Backdrop.Props) {
	return (
		<SheetPrimitive.Backdrop
			className={ccn(
				className,
				'fixed inset-0 z-50',
				'bg-black/10',
				'transition-opacity duration-150',
				'data-ending-style:opacity-0 data-starting-style:opacity-0',
				'supports-backdrop-filter:backdrop-blur-xs',
			)}
			data-slot={'sheet-overlay'}
			{...restProps}
		/>
	)
}

const SHEET_CONTENT_SIDES = Object.freeze([
	'top',
	'right',
	'bottom',
	'left',
] as const)

type SheetContentSide = (typeof SHEET_CONTENT_SIDES)[number]

type SheetContentProps = SheetPrimitive.Popup.Props & {
	side?: SheetContentSide
	showCloseButton?: boolean
}

function SheetContent({
	className,
	children,
	side = 'right',
	showCloseButton = true,
	...restProps
}: SheetContentProps) {
	return (
		<SheetPortal>
			<SheetOverlay />
			<SheetPrimitive.Popup
				className={ccn(
					className,
					'fixed z-50 flex flex-col',
					'gap-4',
					'text-sm text-nui-popover-foreground',
					'border-nui-border outline-nui-ring/50',
					'bg-nui-popover bg-clip-padding shadow-lg',
					'transition duration-200 ease-in-out',
					'data-ending-style:opacity-0 data-starting-style:opacity-0',
					'data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:h-auto data-[side=bottom]:border-t',
					'data-[side=bottom]:data-ending-style:translate-y-10 data-[side=bottom]:data-starting-style:translate-y-10',
					'data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-full data-[side=left]:w-3/4 data-[side=left]:border-r',
					'data-[side=left]:data-ending-style:-translate-x-10 data-[side=left]:data-starting-style:-translate-x-10',
					'data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:h-full data-[side=right]:w-3/4 data-[side=right]:border-l',
					'data-[side=right]:data-ending-style:translate-x-10 data-[side=right]:data-starting-style:translate-x-10',
					'data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:h-auto data-[side=top]:border-b',
					'data-[side=top]:data-ending-style:-translate-y-10 data-[side=top]:data-starting-style:-translate-y-10',
					'data-[side=left]:sm:max-w-sm data-[side=right]:sm:max-w-sm',
				)}
				data-side={side}
				data-slot={'sheet-content'}
				{...restProps}
			>
				{children}
				{showCloseButton && (
					<SheetPrimitive.Close
						data-slot={'sheet-close'}
						render={
							<Button
								className={'absolute inset-e-3 top-3'}
								size={'icon-sm'}
								variant={'ghost'}
							>
								<XIcon />
								<span className={'sr-only'}>Close</span>
							</Button>
						}
					/>
				)}
			</SheetPrimitive.Popup>
		</SheetPortal>
	)
}

type SheetHeaderProps = ComponentProps<'div'>

function SheetHeader({ className, ...restProps }: SheetHeaderProps) {
	return (
		<div
			className={mcn('flex flex-col gap-0.5 p-4', className)}
			data-slot={'sheet-header'}
			{...restProps}
		/>
	)
}

type SheetFooterProps = ComponentProps<'div'>

function SheetFooter({ className, ...restProps }: SheetFooterProps) {
	return (
		<div
			className={mcn('mt-auto flex flex-col gap-2 p-4', className)}
			data-slot={'sheet-footer'}
			{...restProps}
		/>
	)
}

type SheetTitleProps = SheetPrimitive.Title.Props

function SheetTitle({ className, ...restProps }: SheetTitleProps) {
	return (
		<SheetPrimitive.Title
			className={ccn(
				className,
				'font-nui-heading text-base font-medium text-nui-foreground',
			)}
			data-slot={'sheet-title'}
			{...restProps}
		/>
	)
}

type SheetDescriptionProps = SheetPrimitive.Description.Props

function SheetDescription({ className, ...restProps }: SheetDescriptionProps) {
	return (
		<SheetPrimitive.Description
			className={ccn(className, 'text-sm text-nui-muted-foreground')}
			data-slot={'sheet-description'}
			{...restProps}
		/>
	)
}

export {
	SHEET_CONTENT_SIDES,
	SHEET_MODAL_MODES,
	Sheet,
	SheetClose,
	type SheetCloseProps,
	SheetContent,
	type SheetContentProps,
	type SheetContentSide,
	SheetDescription,
	type SheetDescriptionProps,
	SheetFooter,
	type SheetFooterProps,
	SheetHeader,
	type SheetHeaderProps,
	type SheetModal,
	type SheetProps,
	SheetTitle,
	type SheetTitleProps,
	SheetTrigger,
	type SheetTriggerProps,
}
