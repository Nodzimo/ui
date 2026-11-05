import { Dialog as SheetPrimitive } from '@base-ui/react/dialog'
import type { ComponentProps } from 'react'
import { Button } from '#client/components/button'
import { XIcon } from '#core/icons'
import { ccn, mcn } from '#lib'

function Sheet({ ...props }: SheetPrimitive.Root.Props) {
	return <SheetPrimitive.Root data-slot={'sheet'} {...props} />
}

function SheetTrigger({
	className,
	render,
	...restProps
}: SheetPrimitive.Trigger.Props) {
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

function SheetClose({
	className,
	render,
	...restProps
}: SheetPrimitive.Close.Props) {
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

function SheetContent({
	className,
	children,
	side = 'right',
	showCloseButton = true,
	...restProps
}: SheetPrimitive.Popup.Props & {
	side?: 'top' | 'right' | 'bottom' | 'left'
	showCloseButton?: boolean
}) {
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

function SheetHeader({ className, ...restProps }: ComponentProps<'div'>) {
	return (
		<div
			className={mcn('flex flex-col gap-0.5 p-4', className)}
			data-slot={'sheet-header'}
			{...restProps}
		/>
	)
}

function SheetFooter({ className, ...restProps }: ComponentProps<'div'>) {
	return (
		<div
			className={mcn('mt-auto flex flex-col gap-2 p-4', className)}
			data-slot={'sheet-footer'}
			{...restProps}
		/>
	)
}

function SheetTitle({ className, ...restProps }: SheetPrimitive.Title.Props) {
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

function SheetDescription({
	className,
	...restProps
}: SheetPrimitive.Description.Props) {
	return (
		<SheetPrimitive.Description
			className={ccn(className, 'text-sm text-nui-muted-foreground')}
			data-slot={'sheet-description'}
			{...restProps}
		/>
	)
}

export {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
}
