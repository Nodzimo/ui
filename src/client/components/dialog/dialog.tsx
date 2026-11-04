import { Dialog as DialogPrimitive } from '@base-ui/react/dialog'
import type { ComponentProps } from 'react'
import { Button } from '#client/components/button'
import { ccn, mcn } from '#lib'

type DialogProps = DialogPrimitive.Root.Props

type DialogModal = NonNullable<DialogProps['modal']>

const DIALOG_MODAL_MODES = Object.freeze([
	true,
	false,
	'trap-focus',
] as const satisfies readonly DialogModal[])

function Dialog({ ...props }: DialogProps) {
	return <DialogPrimitive.Root data-slot={'dialog'} {...props} />
}

type DialogTriggerProps = DialogPrimitive.Trigger.Props

function DialogTrigger({
	className,
	render,
	...restProps
}: DialogTriggerProps) {
	return (
		<DialogPrimitive.Trigger
			className={(state) =>
				mcn(
					render == null && 'outline-nui-ring/50',
					render == null && !state.disabled && 'cursor-pointer',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'dialog-trigger'}
			render={render}
			{...restProps}
		/>
	)
}

type DialogCloseProps = DialogPrimitive.Close.Props

function DialogClose({ className, render, ...restProps }: DialogCloseProps) {
	return (
		<DialogPrimitive.Close
			className={(state) =>
				mcn(
					render == null && 'outline-nui-ring/50',
					render == null && !state.disabled && 'cursor-pointer',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'dialog-close'}
			render={render}
			{...restProps}
		/>
	)
}

type DialogHeaderProps = ComponentProps<'div'>

function DialogHeader({ className, ...restProps }: DialogHeaderProps) {
	return (
		<div
			className={mcn('flex flex-col gap-2', className)}
			data-slot={'dialog-header'}
			{...restProps}
		/>
	)
}

type DialogFooterProps = ComponentProps<'div'> & {
	showCloseButton?: boolean
}

function DialogFooter({
	className,
	showCloseButton = false,
	children,
	...restProps
}: DialogFooterProps) {
	return (
		<div
			className={mcn(
				'-mx-4 -mb-4 flex flex-col-reverse gap-2 p-4',
				'rounded-b-nui-xl border-t border-nui-border bg-nui-muted/50',
				'sm:flex-row sm:justify-end',
				className,
			)}
			data-slot={'dialog-footer'}
			{...restProps}
		>
			{children}
			{showCloseButton && (
				<DialogPrimitive.Close
					render={<Button variant={'outline'}>Close</Button>}
				/>
			)}
		</div>
	)
}

type DialogTitleProps = DialogPrimitive.Title.Props

function DialogTitle({ className, ...restProps }: DialogTitleProps) {
	return (
		<DialogPrimitive.Title
			className={ccn(
				className,
				'font-nui-heading text-base leading-none font-medium',
			)}
			data-slot={'dialog-title'}
			{...restProps}
		/>
	)
}

type DialogDescriptionProps = DialogPrimitive.Description.Props

function DialogDescription({
	className,
	...restProps
}: DialogDescriptionProps) {
	return (
		<DialogPrimitive.Description
			className={ccn(
				className,
				'text-sm text-nui-muted-foreground',
				'*:[a]:underline *:[a]:underline-offset-3 *:[a]:outline-nui-ring/50 *:[a]:hover:text-nui-foreground',
			)}
			data-slot={'dialog-description'}
			{...restProps}
		/>
	)
}

export {
	DIALOG_MODAL_MODES,
	Dialog,
	DialogClose,
	type DialogCloseProps,
	DialogDescription,
	type DialogDescriptionProps,
	DialogFooter,
	type DialogFooterProps,
	DialogHeader,
	type DialogHeaderProps,
	type DialogModal,
	type DialogProps,
	DialogTitle,
	type DialogTitleProps,
	DialogTrigger,
	type DialogTriggerProps,
}
