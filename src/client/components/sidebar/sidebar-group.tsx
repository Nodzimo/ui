import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type { ComponentProps } from 'react'
import { mcn } from '#lib'

type SidebarGroupProps = ComponentProps<'div'>

function SidebarGroup({ className, ...restProps }: SidebarGroupProps) {
	return (
		<div
			className={mcn('relative flex w-full min-w-0 flex-col p-2', className)}
			data-sidebar={'group'}
			data-slot={'sidebar-group'}
			{...restProps}
		/>
	)
}

type SidebarGroupLabelProps = useRender.ComponentProps<'div'>

function SidebarGroupLabel({
	className,
	render,
	...restProps
}: SidebarGroupLabelProps) {
	return useRender({
		defaultTagName: 'div',
		props: mergeProps<'div'>(
			{
				className: mcn(
					'flex h-8 shrink-0 items-center',
					'px-2',
					'text-xs font-medium text-nui-sidebar-foreground/70',
					'rounded-nui-md ring-nui-sidebar-ring outline-hidden',
					'transition-[margin,opacity] duration-200 ease-linear',
					'focus-visible:ring-2',
					'group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0',
					'[&>svg]:size-4 [&>svg]:shrink-0',
					className,
				),
			},
			restProps,
		),
		render,
		state: {
			sidebar: 'group-label',
			slot: 'sidebar-group-label',
		},
	})
}

type SidebarGroupActionProps = useRender.ComponentProps<'button'>

function SidebarGroupAction({
	className,
	render,
	...restProps
}: SidebarGroupActionProps) {
	return useRender({
		defaultTagName: 'button',
		props: mergeProps<'button'>(
			{
				className: mcn(
					'absolute inset-e-3 top-3.5 flex aspect-square w-5 items-center justify-center',
					'cursor-pointer',
					'p-0',
					'text-nui-sidebar-foreground',
					'rounded-nui-md ring-nui-sidebar-ring outline-hidden',
					'transition-transform',
					'after:absolute after:-inset-2',
					'focus-visible:ring-2',
					'hover:bg-nui-sidebar-accent hover:text-nui-sidebar-accent-foreground',
					'md:after:hidden',
					'group-data-[collapsible=icon]:hidden',
					'[&>svg]:size-4 [&>svg]:shrink-0',
					className,
				),
			},
			restProps,
		),
		render,
		state: {
			sidebar: 'group-action',
			slot: 'sidebar-group-action',
		},
	})
}

type SidebarGroupContentProps = ComponentProps<'div'>

function SidebarGroupContent({
	className,
	...restProps
}: SidebarGroupContentProps) {
	return (
		<div
			className={mcn('w-full text-sm', className)}
			data-sidebar={'group-content'}
			data-slot={'sidebar-group-content'}
			{...restProps}
		/>
	)
}

export {
	SidebarGroup,
	SidebarGroupAction,
	type SidebarGroupActionProps,
	SidebarGroupContent,
	type SidebarGroupContentProps,
	SidebarGroupLabel,
	type SidebarGroupLabelProps,
	type SidebarGroupProps,
}
