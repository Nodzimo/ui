import { Dialog as SheetPrimitive } from '@base-ui/react/dialog'
import type { ComponentProps } from 'react'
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
	SHEET_MODAL_MODES,
	Sheet,
	SheetClose,
	type SheetCloseProps,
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
