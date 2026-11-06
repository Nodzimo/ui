import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'
import { type ComponentProps, type CSSProperties, useId } from 'react'
import {
	Tooltip,
	TooltipContent,
	type TooltipContentProps,
	TooltipTrigger,
} from '#client/components/tooltip'
import { Skeleton } from '#core/components/skeleton'
import { mcn } from '#lib'
import { useSidebar } from './sidebar-context'

type SidebarMenuProps = ComponentProps<'ul'>

function SidebarMenu({ className, ...restProps }: SidebarMenuProps) {
	return (
		<ul
			className={mcn('flex w-full min-w-0 flex-col gap-0', className)}
			data-sidebar={'menu'}
			data-slot={'sidebar-menu'}
			{...restProps}
		/>
	)
}

type SidebarMenuItemProps = ComponentProps<'li'>

function SidebarMenuItem({ className, ...restProps }: SidebarMenuItemProps) {
	return (
		<li
			className={mcn('group/menu-item relative', className)}
			data-sidebar={'menu-item'}
			data-slot={'sidebar-menu-item'}
			{...restProps}
		/>
	)
}

const sidebarMenuButtonVariants = cva(
	[
		'peer/menu-button group/menu-button flex w-full items-center overflow-hidden',
		'gap-2 p-2',
		'text-start text-sm',
		'cursor-pointer',
		'rounded-nui-md ring-nui-sidebar-ring outline-hidden',
		'transition-[width,height,padding]',
		'active:bg-nui-sidebar-accent active:text-nui-sidebar-accent-foreground',
		'disabled:pointer-events-none disabled:opacity-50',
		'focus-visible:ring-2',
		'hover:bg-nui-sidebar-accent hover:text-nui-sidebar-accent-foreground',
		'aria-disabled:pointer-events-none aria-disabled:opacity-50',
		'data-active:bg-nui-sidebar-accent data-active:font-medium data-active:text-nui-sidebar-accent-foreground',
		'data-open:hover:bg-nui-sidebar-accent data-open:hover:text-nui-sidebar-accent-foreground',
		'group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2!',
		'group-has-data-[sidebar=menu-action]/menu-item:pe-8',
		'[&_svg]:size-4 [&_svg]:shrink-0',
		'[&>span:last-child]:truncate',
	],
	{
		defaultVariants: {
			size: 'default',
			variant: 'default',
		},
		variants: {
			size: {
				default: 'h-8 text-sm',
				lg: 'h-12 text-sm group-data-[collapsible=icon]:p-0!',
				sm: 'h-7 text-xs',
			},
			variant: {
				default:
					'hover:bg-nui-sidebar-accent hover:text-nui-sidebar-accent-foreground',
				outline: [
					'bg-nui-background shadow-[0_0_0_1px_var(--nui-sidebar-border)]',
					'hover:bg-nui-sidebar-accent hover:text-nui-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--nui-sidebar-accent)]',
				],
			},
		},
	},
)

type SidebarMenuButtonVariant = NonNullable<
	VariantProps<typeof sidebarMenuButtonVariants>['variant']
>

const SIDEBAR_MENU_BUTTON_VARIANTS = Object.freeze([
	'default',
	'outline',
] as const satisfies readonly SidebarMenuButtonVariant[])

type SidebarMenuButtonSize = NonNullable<
	VariantProps<typeof sidebarMenuButtonVariants>['size']
>

const SIDEBAR_MENU_BUTTON_SIZES = Object.freeze([
	'default',
	'sm',
	'lg',
] as const satisfies readonly SidebarMenuButtonSize[])

type SidebarMenuButtonProps = useRender.ComponentProps<'button'> & {
	isActive?: boolean
	tooltip?: string | TooltipContentProps
} & VariantProps<typeof sidebarMenuButtonVariants>

function SidebarMenuButton({
	render,
	isActive = false,
	variant = 'default',
	size = 'default',
	tooltip,
	className,
	...restProps
}: SidebarMenuButtonProps) {
	const { isMobile, state } = useSidebar()

	const comp = useRender({
		defaultTagName: 'button',
		props: mergeProps<'button'>(
			{
				className: mcn(sidebarMenuButtonVariants({ size, variant }), className),
			},
			restProps,
		),
		render: !tooltip ? render : <TooltipTrigger render={render} />,
		state: {
			active: isActive,
			sidebar: 'menu-button',
			size,
			slot: 'sidebar-menu-button',
		},
	})

	if (!tooltip) {
		return comp
	}

	if (typeof tooltip === 'string') {
		tooltip = {
			children: tooltip,
		}
	}

	return (
		<Tooltip>
			{comp}
			<TooltipContent
				align={'center'}
				hidden={state !== 'collapsed' || isMobile}
				side={'right'}
				{...tooltip}
			/>
		</Tooltip>
	)
}

type SidebarMenuActionProps = useRender.ComponentProps<'button'> & {
	showOnHover?: boolean
}

function SidebarMenuAction({
	className,
	render,
	showOnHover = false,
	...restProps
}: SidebarMenuActionProps) {
	return useRender({
		defaultTagName: 'button',
		props: mergeProps<'button'>(
			{
				className: mcn(
					'absolute inset-e-1 top-1.5 flex aspect-square w-5 items-center justify-center',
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
					'peer-data-[size=default]/menu-button:top-1.5',
					'peer-data-[size=lg]/menu-button:top-2.5',
					'peer-data-[size=sm]/menu-button:top-1',
					'peer-hover/menu-button:text-nui-sidebar-accent-foreground',
					'[&>svg]:size-4 [&>svg]:shrink-0',
					showOnHover && [
						'aria-expanded:opacity-100',
						'md:opacity-0',
						'group-focus-within/menu-item:opacity-100',
						'group-hover/menu-item:opacity-100',
						'peer-data-active/menu-button:text-nui-sidebar-accent-foreground',
					],
					className,
				),
			},
			restProps,
		),
		render,
		state: {
			sidebar: 'menu-action',
			slot: 'sidebar-menu-action',
		},
	})
}

type SidebarMenuBadgeProps = ComponentProps<'div'>

function SidebarMenuBadge({ className, ...restProps }: SidebarMenuBadgeProps) {
	return (
		<div
			className={mcn(
				'pointer-events-none absolute inset-e-1 flex h-5 min-w-5 items-center justify-center',
				'px-1',
				'text-xs font-medium text-nui-sidebar-foreground select-none',
				'rounded-nui-md',
				'tabular-nums',
				'group-data-[collapsible=icon]:hidden',
				'peer-data-[size=default]/menu-button:top-1.5',
				'peer-data-[size=lg]/menu-button:top-2.5',
				'peer-data-[size=sm]/menu-button:top-1',
				'peer-data-active/menu-button:text-nui-sidebar-accent-foreground',
				'peer-hover/menu-button:text-nui-sidebar-accent-foreground',
				className,
			)}
			data-sidebar={'menu-badge'}
			data-slot={'sidebar-menu-badge'}
			{...restProps}
		/>
	)
}

type SidebarMenuSkeletonProps = ComponentProps<'div'> & {
	showIcon?: boolean
}

function SidebarMenuSkeleton({
	className,
	showIcon = false,
	...restProps
}: SidebarMenuSkeletonProps) {
	const skeletonId = useId()

	// FNV-1a derives varied widths from the same ID on the server and client
	let hash = 2166136261

	for (let index = 0; index < skeletonId.length; index++) {
		hash = Math.imul(hash ^ skeletonId.charCodeAt(index), 16777619)
	}

	const width = `${((hash >>> 0) % 40) + 50}%`

	return (
		<div
			className={mcn(
				'flex h-8 items-center gap-2 rounded-nui-md px-2',
				className,
			)}
			data-sidebar={'menu-skeleton'}
			data-slot={'sidebar-menu-skeleton'}
			{...restProps}
		>
			{showIcon && (
				<Skeleton
					className={'size-4 rounded-nui-md'}
					data-sidebar={'menu-skeleton-icon'}
				/>
			)}
			<Skeleton
				className={'h-4 max-w-(--nui-skeleton-width) flex-1'}
				data-sidebar={'menu-skeleton-text'}
				style={
					{
						'--nui-skeleton-width': width,
					} as CSSProperties
				}
			/>
		</div>
	)
}

export {
	SIDEBAR_MENU_BUTTON_SIZES,
	SIDEBAR_MENU_BUTTON_VARIANTS,
	SidebarMenu,
	SidebarMenuAction,
	type SidebarMenuActionProps,
	SidebarMenuBadge,
	type SidebarMenuBadgeProps,
	SidebarMenuButton,
	type SidebarMenuButtonProps,
	type SidebarMenuButtonSize,
	type SidebarMenuButtonVariant,
	SidebarMenuItem,
	type SidebarMenuItemProps,
	type SidebarMenuProps,
	SidebarMenuSkeleton,
	type SidebarMenuSkeletonProps,
}
