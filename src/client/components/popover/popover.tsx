import { Popover as PopoverPrimitive } from '@base-ui/react/popover'
import type { ComponentProps } from 'react'
import { ccn, mcn } from '#lib'

type PopoverProps = PopoverPrimitive.Root.Props

type PopoverModal = NonNullable<PopoverProps['modal']>

const POPOVER_MODAL_MODES = Object.freeze([
	true,
	false,
	'trap-focus',
] as const satisfies readonly PopoverModal[])

function Popover({ ...props }: PopoverProps) {
	return <PopoverPrimitive.Root data-slot={'popover'} {...props} />
}

type PopoverTriggerProps = PopoverPrimitive.Trigger.Props

function PopoverTrigger({
	className,
	render,
	...restProps
}: PopoverTriggerProps) {
	return (
		<PopoverPrimitive.Trigger
			className={(state) =>
				mcn(
					render == null && 'outline-nui-ring/50',
					render == null && !state.disabled && 'cursor-pointer',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'popover-trigger'}
			render={render}
			{...restProps}
		/>
	)
}

type PopoverHeaderProps = ComponentProps<'div'>

function PopoverHeader({ className, ...restProps }: PopoverHeaderProps) {
	return (
		<div
			className={mcn('flex flex-col gap-0.5 text-sm', className)}
			data-slot={'popover-header'}
			{...restProps}
		/>
	)
}

type PopoverTitleProps = PopoverPrimitive.Title.Props

function PopoverTitle({ className, ...restProps }: PopoverTitleProps) {
	return (
		<PopoverPrimitive.Title
			className={ccn(className, 'font-medium')}
			data-slot={'popover-title'}
			{...restProps}
		/>
	)
}

type PopoverDescriptionProps = PopoverPrimitive.Description.Props

function PopoverDescription({
	className,
	...restProps
}: PopoverDescriptionProps) {
	return (
		<PopoverPrimitive.Description
			className={ccn(className, 'text-nui-muted-foreground')}
			data-slot={'popover-description'}
			{...restProps}
		/>
	)
}

export {
	POPOVER_MODAL_MODES,
	Popover,
	PopoverDescription,
	type PopoverDescriptionProps,
	PopoverHeader,
	type PopoverHeaderProps,
	type PopoverModal,
	type PopoverProps,
	PopoverTitle,
	type PopoverTitleProps,
	PopoverTrigger,
	type PopoverTriggerProps,
}
