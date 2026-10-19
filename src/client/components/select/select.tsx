import { Select as SelectPrimitive } from '@base-ui/react/select'
import type { ComponentProps, ReactNode } from 'react'
import { ccn } from '#lib'

type SelectOption<Value> = Readonly<{
	value: Value
	label: ReactNode
}>

type SelectOptions<Value> = readonly SelectOption<Value>[]

const Select = SelectPrimitive.Root

type SelectProps = ComponentProps<typeof Select>

type SelectGroupProps = SelectPrimitive.Group.Props

function SelectGroup({ className, ...restProps }: SelectGroupProps) {
	return (
		<SelectPrimitive.Group
			className={ccn(className, 'scroll-my-1 p-1')}
			data-slot={'select-group'}
			{...restProps}
		/>
	)
}

type SelectValueProps = SelectPrimitive.Value.Props

function SelectValue({ className, ...restProps }: SelectValueProps) {
	return (
		<SelectPrimitive.Value
			className={ccn(className, 'flex flex-1 text-start')}
			data-slot={'select-value'}
			{...restProps}
		/>
	)
}

type SelectLabelProps = SelectPrimitive.GroupLabel.Props

function SelectLabel({ className, ...restProps }: SelectLabelProps) {
	return (
		<SelectPrimitive.GroupLabel
			className={ccn(
				className,
				'px-1.5 py-1 text-nui-muted-foreground text-xs',
			)}
			data-slot={'select-label'}
			{...restProps}
		/>
	)
}

type SelectSeparatorProps = SelectPrimitive.Separator.Props

function SelectSeparator({ className, ...restProps }: SelectSeparatorProps) {
	return (
		<SelectPrimitive.Separator
			className={ccn(
				className,
				'pointer-events-none -mx-1 my-1 h-px bg-nui-border',
			)}
			data-slot={'select-separator'}
			{...restProps}
		/>
	)
}

export {
	Select,
	SelectGroup,
	type SelectGroupProps,
	SelectLabel,
	type SelectLabelProps,
	type SelectOption,
	type SelectOptions,
	type SelectProps,
	SelectSeparator,
	type SelectSeparatorProps,
	SelectValue,
	type SelectValueProps,
}
