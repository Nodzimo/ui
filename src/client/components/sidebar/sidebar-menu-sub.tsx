import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type { ComponentProps } from 'react'
import { mcn } from '#lib'

type SidebarMenuSubProps = ComponentProps<'ul'>

function SidebarMenuSub({ className, ...restProps }: SidebarMenuSubProps) {
	return (
		<ul
			className={mcn(
				'flex min-w-0 flex-col',
				'mx-3.5 gap-1 px-2.5 py-0.5',
				'border-s border-nui-sidebar-border',
				'translate-x-px',
				'rtl:-translate-x-px',
				'group-data-[collapsible=icon]:hidden',
				className,
			)}
			data-sidebar={'menu-sub'}
			data-slot={'sidebar-menu-sub'}
			{...restProps}
		/>
	)
}

type SidebarMenuSubItemProps = ComponentProps<'li'>

function SidebarMenuSubItem({
	className,
	...restProps
}: SidebarMenuSubItemProps) {
	return (
		<li
			className={mcn('group/menu-sub-item relative', className)}
			data-sidebar={'menu-sub-item'}
			data-slot={'sidebar-menu-sub-item'}
			{...restProps}
		/>
	)
}

const SIDEBAR_MENU_SUB_BUTTON_SIZES = Object.freeze(['sm', 'md'] as const)

type SidebarMenuSubButtonSize = (typeof SIDEBAR_MENU_SUB_BUTTON_SIZES)[number]

type SidebarMenuSubButtonProps = useRender.ComponentProps<'a'> & {
	size?: SidebarMenuSubButtonSize
	isActive?: boolean
}

function SidebarMenuSubButton({
	render,
	size = 'md',
	isActive = false,
	className,
	...restProps
}: SidebarMenuSubButtonProps) {
	return useRender({
		defaultTagName: 'a',
		props: mergeProps<'a'>(
			{
				className: mcn(
					'flex h-7 min-w-0 items-center overflow-hidden',
					'gap-2 px-2',
					'text-nui-sidebar-foreground',
					'rounded-nui-md ring-nui-sidebar-ring outline-hidden',
					'-translate-x-px',
					'rtl:translate-x-px',
					'active:bg-nui-sidebar-accent active:text-nui-sidebar-accent-foreground',
					'disabled:pointer-events-none disabled:opacity-50',
					'focus-visible:ring-2',
					'hover:bg-nui-sidebar-accent hover:text-nui-sidebar-accent-foreground',
					'aria-disabled:pointer-events-none aria-disabled:opacity-50',
					'data-[size=md]:text-sm',
					'data-[size=sm]:text-xs',
					'data-active:bg-nui-sidebar-accent data-active:text-nui-sidebar-accent-foreground',
					'group-data-[collapsible=icon]:hidden',
					'[&>span:last-child]:truncate',
					'[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-nui-sidebar-accent-foreground',
					className,
				),
			},
			restProps,
		),
		render,
		state: {
			active: isActive,
			sidebar: 'menu-sub-button',
			size,
			slot: 'sidebar-menu-sub-button',
		},
	})
}

export {
	SIDEBAR_MENU_SUB_BUTTON_SIZES,
	SidebarMenuSub,
	SidebarMenuSubButton,
	type SidebarMenuSubButtonProps,
	type SidebarMenuSubButtonSize,
	SidebarMenuSubItem,
	type SidebarMenuSubItemProps,
	type SidebarMenuSubProps,
}
