import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { cva, type VariantProps } from 'class-variance-authority'
import {
	type ComponentProps,
	type CSSProperties,
	createContext,
	useCallback,
	useContext,
	useEffect,
	useId,
	useMemo,
	useState,
} from 'react'
import { Button, type ButtonProps } from '#client/components/button'
import { Input, type InputProps } from '#client/components/input'
import { Separator, type SeparatorProps } from '#client/components/separator'
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from '#client/components/sheet'
import {
	Tooltip,
	TooltipContent,
	type TooltipContentProps,
	TooltipTrigger,
} from '#client/components/tooltip'
import { useIsMobile } from '#client/hooks/use-is-mobile'
import { Skeleton } from '#core/components/skeleton'
import { PanelLeftIcon } from '#core/icons'
import { ccn, mcn } from '#lib'

const SIDEBAR_COOKIE_NAME = 'sidebar_state'
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = '16rem'
const SIDEBAR_WIDTH_MOBILE = '18rem'
const SIDEBAR_WIDTH_ICON = '3rem'
const SIDEBAR_KEYBOARD_SHORTCUT = 'b'

const SIDEBAR_STATES = Object.freeze(['expanded', 'collapsed'] as const)

type SidebarState = (typeof SIDEBAR_STATES)[number]

type SidebarContextValue = {
	state: SidebarState
	open: boolean
	setOpen: (open: boolean) => void
	openMobile: boolean
	setOpenMobile: (open: boolean) => void
	isMobile: boolean
	toggleSidebar: () => void
}

const SidebarContext = createContext<SidebarContextValue | null>(null)

function useSidebar() {
	const context = useContext(SidebarContext)

	if (!context) {
		throw new Error('useSidebar must be used within a SidebarProvider')
	}

	return context
}

type SidebarProviderProps = ComponentProps<'div'> & {
	cookieName?: string | null
	defaultOpen?: boolean
	open?: boolean
	onOpenChange?: (open: boolean) => void
	shortcut?: string | null
}

function SidebarProvider({
	cookieName = SIDEBAR_COOKIE_NAME,
	defaultOpen = true,
	open: openProp,
	onOpenChange: setOpenProp,
	shortcut = SIDEBAR_KEYBOARD_SHORTCUT,
	className,
	style,
	children,
	...restProps
}: SidebarProviderProps) {
	const isMobile = useIsMobile()
	const [openMobile, setOpenMobile] = useState(false)

	// This is the internal state of the sidebar
	// We use openProp and setOpenProp for control from outside the component
	const [_open, _setOpen] = useState(defaultOpen)
	const open = openProp ?? _open

	// noinspection com.intellij.reactbuddy.ExhaustiveDepsInspection
	const setOpen = useCallback(
		(value: boolean | ((value: boolean) => boolean)) => {
			const openState = typeof value === 'function' ? value(open) : value

			if (openProp === undefined) {
				_setOpen(openState)
			}

			setOpenProp?.(openState)

			// This sets the cookie to keep the sidebar state
			if (cookieName !== null) {
				// biome-ignore lint/suspicious/noDocumentCookie: support persistence on HTTP origins where Cookie Store is unavailable
				document.cookie = `${cookieName}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
			}
		},
		[setOpenProp, open, openProp, cookieName],
	)

	// Helper to toggle the sidebar
	const toggleSidebar = useCallback(() => {
		return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open)
	}, [isMobile, setOpen])

	// Adds a keyboard shortcut to toggle the sidebar
	useEffect(() => {
		if (shortcut === null) {
			return
		}

		const handleKeyDown = (event: KeyboardEvent) => {
			if (
				event.defaultPrevented ||
				event.shiftKey ||
				event.altKey ||
				!(event.metaKey || event.ctrlKey) ||
				event.key.toLowerCase() !== shortcut.toLowerCase()
			) {
				return
			}

			const target = event.target

			if (
				target instanceof HTMLElement &&
				(target.tagName === 'INPUT' ||
					target.tagName === 'TEXTAREA' ||
					target.isContentEditable)
			) {
				return
			}

			event.preventDefault()
			toggleSidebar()
		}

		window.addEventListener('keydown', handleKeyDown)
		return () => window.removeEventListener('keydown', handleKeyDown)
	}, [toggleSidebar, shortcut])

	// We add a state so that we can do data-state="expanded" or "collapsed"
	// This makes it easier to style the sidebar with Tailwind classes
	const state = open ? 'expanded' : 'collapsed'

	// noinspection com.intellij.reactbuddy.ExhaustiveDepsInspection
	const contextValue = useMemo<SidebarContextValue>(
		() => ({
			isMobile,
			open,
			openMobile,
			setOpen,
			setOpenMobile,
			state,
			toggleSidebar,
		}),
		[state, open, setOpen, isMobile, openMobile, toggleSidebar],
	)

	return (
		<SidebarContext.Provider value={contextValue}>
			<div
				className={mcn(
					'group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-nui-sidebar',
					className,
				)}
				data-slot={'sidebar-wrapper'}
				style={
					{
						'--nui-sidebar-width': SIDEBAR_WIDTH,
						'--nui-sidebar-width-icon': SIDEBAR_WIDTH_ICON,
						...style,
					} as CSSProperties
				}
				{...restProps}
			>
				{children}
			</div>
		</SidebarContext.Provider>
	)
}

const SIDEBAR_SIDES = Object.freeze(['left', 'right'] as const)

type SidebarSide = (typeof SIDEBAR_SIDES)[number]

const SIDEBAR_VARIANTS = Object.freeze([
	'sidebar',
	'floating',
	'inset',
] as const)

type SidebarVariant = (typeof SIDEBAR_VARIANTS)[number]

const SIDEBAR_COLLAPSIBLE_MODES = Object.freeze([
	'offcanvas',
	'icon',
	'none',
] as const)

type SidebarCollapsible = (typeof SIDEBAR_COLLAPSIBLE_MODES)[number]

type SidebarProps = ComponentProps<'div'> & {
	side?: SidebarSide
	variant?: SidebarVariant
	collapsible?: SidebarCollapsible
}

function Sidebar({
	side = 'left',
	variant = 'sidebar',
	collapsible = 'offcanvas',
	className,
	children,
	dir,
	...restProps
}: SidebarProps) {
	const { isMobile, state, openMobile, setOpenMobile } = useSidebar()

	if (collapsible === 'none') {
		return (
			<div
				className={mcn(
					'flex h-full w-(--nui-sidebar-width) flex-col bg-nui-sidebar text-nui-sidebar-foreground',
					className,
				)}
				data-slot={'sidebar'}
				dir={dir}
				{...restProps}
			>
				{children}
			</div>
		)
	}

	if (isMobile) {
		return (
			<Sheet onOpenChange={setOpenMobile} open={openMobile} {...restProps}>
				<SheetContent
					className={
						'w-(--nui-sidebar-width) bg-nui-sidebar p-0 text-nui-sidebar-foreground [&>button]:hidden'
					}
					data-mobile={'true'}
					data-sidebar={'sidebar'}
					data-slot={'sidebar'}
					dir={dir}
					side={side}
					style={
						{
							'--nui-sidebar-width': SIDEBAR_WIDTH_MOBILE,
						} as CSSProperties
					}
				>
					<SheetHeader className={'sr-only'}>
						<SheetTitle>Sidebar</SheetTitle>
						<SheetDescription>Displays the mobile sidebar.</SheetDescription>
					</SheetHeader>
					<div className={'flex size-full flex-col'}>{children}</div>
				</SheetContent>
			</Sheet>
		)
	}

	return (
		<div
			className={'group peer hidden text-nui-sidebar-foreground md:block'}
			data-collapsible={state === 'collapsed' ? collapsible : ''}
			data-side={side}
			data-slot={'sidebar'}
			data-state={state}
			data-variant={variant}
			dir={dir}
		>
			{/* This is what handles the sidebar gap on desktop */}
			<div
				className={mcn(
					'relative w-(--nui-sidebar-width) bg-transparent transition-[width] duration-200 ease-linear',
					'group-data-[collapsible=offcanvas]:w-0',
					'group-data-[side=right]:rotate-180',
					variant === 'floating' || variant === 'inset'
						? 'group-data-[collapsible=icon]:w-[calc(var(--nui-sidebar-width-icon)+(--spacing(4)))]'
						: 'group-data-[collapsible=icon]:w-(--nui-sidebar-width-icon)',
				)}
				data-slot={'sidebar-gap'}
			/>
			<div
				className={mcn(
					'fixed inset-y-0 z-10 hidden h-svh w-(--nui-sidebar-width)',
					'transition-[left,right,width] duration-200 ease-linear',
					'data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:-left-(--nui-sidebar-width)',
					'data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:-right-(--nui-sidebar-width)',
					'md:flex',
					// Adjust the padding for floating and inset variants
					variant === 'floating' || variant === 'inset'
						? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--nui-sidebar-width-icon)+(--spacing(4))+2px)]'
						: [
								'group-data-[collapsible=icon]:w-(--nui-sidebar-width-icon)',
								'border-nui-border',
								'group-data-[side=left]:border-r',
								'group-data-[side=right]:border-l',
							],
					className,
				)}
				data-side={side}
				data-slot={'sidebar-container'}
				{...restProps}
			>
				<div
					className={mcn(
						'flex size-full flex-col',
						'bg-nui-sidebar',
						'group-data-[variant=floating]:rounded-nui-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-nui-sidebar-border',
					)}
					data-sidebar={'sidebar'}
					data-slot={'sidebar-inner'}
				>
					{children}
				</div>
			</div>
		</div>
	)
}

type SidebarTriggerProps = ButtonProps

function SidebarTrigger({
	className,
	onClick,
	...restProps
}: SidebarTriggerProps) {
	const { toggleSidebar } = useSidebar()

	return (
		<Button
			className={ccn(className)}
			data-sidebar={'trigger'}
			data-slot={'sidebar-trigger'}
			onClick={(event) => {
				onClick?.(event)
				toggleSidebar()
			}}
			size={'icon-sm'}
			variant={'ghost'}
			{...restProps}
		>
			<PanelLeftIcon className={'rtl:rotate-180'} />
			<span className={'sr-only'}>Toggle Sidebar</span>
		</Button>
	)
}

type SidebarRailProps = ComponentProps<'button'>

function SidebarRail({ className, ...restProps }: SidebarRailProps) {
	const { toggleSidebar } = useSidebar()

	return (
		<button
			aria-label={'Toggle Sidebar'}
			className={mcn(
				'absolute inset-y-0 z-20 hidden w-4',
				'outline-nui-ring/50',
				'transition-all ease-linear',
				'after:absolute after:inset-y-0 after:inset-s-1/2 after:w-0.5',
				'hover:after:bg-nui-sidebar-border',
				'ltr:-translate-x-1/2',
				'rtl:-translate-x-1/2',
				'sm:flex',
				'group-data-[side=left]:-right-4',
				'group-data-[side=right]:left-0',
				'in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize',
				'[[data-side=left][data-state=collapsed]_&]:cursor-e-resize',
				'[[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
				'hover:group-data-[collapsible=offcanvas]:bg-nui-sidebar',
				'group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full',
				'[[data-side=left][data-collapsible=offcanvas]_&]:-right-2',
				'[[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
				className,
			)}
			data-sidebar={'rail'}
			data-slot={'sidebar-rail'}
			onClick={toggleSidebar}
			tabIndex={-1}
			title={'Toggle Sidebar'}
			{...restProps}
		/>
	)
}

type SidebarInsetProps = ComponentProps<'main'>

function SidebarInset({ className, ...restProps }: SidebarInsetProps) {
	return (
		<main
			className={mcn(
				'relative flex w-full flex-1 flex-col',
				'bg-nui-background',
				'md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ms-0 md:peer-data-[variant=inset]:rounded-nui-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ms-2',
				className,
			)}
			data-slot={'sidebar-inset'}
			{...restProps}
		/>
	)
}

type SidebarInputProps = InputProps

function SidebarInput({ className, ...restProps }: SidebarInputProps) {
	return (
		<Input
			className={mcn('h-8 w-full bg-nui-background shadow-none', className)}
			data-sidebar={'input'}
			data-slot={'sidebar-input'}
			{...restProps}
		/>
	)
}

type SidebarHeaderProps = ComponentProps<'div'>

function SidebarHeader({ className, ...restProps }: SidebarHeaderProps) {
	return (
		<div
			className={mcn('flex flex-col gap-2 p-2', className)}
			data-sidebar={'header'}
			data-slot={'sidebar-header'}
			{...restProps}
		/>
	)
}

type SidebarFooterProps = ComponentProps<'div'>

function SidebarFooter({ className, ...restProps }: SidebarFooterProps) {
	return (
		<div
			className={mcn('flex flex-col gap-2 p-2', className)}
			data-sidebar={'footer'}
			data-slot={'sidebar-footer'}
			{...restProps}
		/>
	)
}

type SidebarSeparatorProps = SeparatorProps

function SidebarSeparator({ className, ...restProps }: SidebarSeparatorProps) {
	return (
		<Separator
			className={ccn(className, 'mx-2 w-auto bg-nui-sidebar-border')}
			data-sidebar={'separator'}
			data-slot={'sidebar-separator'}
			{...restProps}
		/>
	)
}

type SidebarContentProps = ComponentProps<'div'>

function SidebarContent({ className, ...restProps }: SidebarContentProps) {
	return (
		<div
			className={mcn(
				'flex min-h-0 flex-1 flex-col overflow-auto',
				'gap-0',
				'no-scrollbar',
				'group-data-[collapsible=icon]:overflow-hidden',
				className,
			)}
			data-sidebar={'content'}
			data-slot={'sidebar-content'}
			{...restProps}
		/>
	)
}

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
	SIDEBAR_COLLAPSIBLE_MODES,
	SIDEBAR_COOKIE_MAX_AGE,
	SIDEBAR_COOKIE_NAME,
	SIDEBAR_KEYBOARD_SHORTCUT,
	SIDEBAR_MENU_BUTTON_SIZES,
	SIDEBAR_MENU_BUTTON_VARIANTS,
	SIDEBAR_MENU_SUB_BUTTON_SIZES,
	SIDEBAR_SIDES,
	SIDEBAR_STATES,
	SIDEBAR_VARIANTS,
	SIDEBAR_WIDTH,
	SIDEBAR_WIDTH_ICON,
	SIDEBAR_WIDTH_MOBILE,
	Sidebar,
	type SidebarCollapsible,
	SidebarContent,
	type SidebarContentProps,
	type SidebarContextValue,
	SidebarFooter,
	type SidebarFooterProps,
	SidebarGroup,
	SidebarGroupAction,
	type SidebarGroupActionProps,
	SidebarGroupContent,
	type SidebarGroupContentProps,
	SidebarGroupLabel,
	type SidebarGroupLabelProps,
	type SidebarGroupProps,
	SidebarHeader,
	type SidebarHeaderProps,
	SidebarInput,
	type SidebarInputProps,
	SidebarInset,
	type SidebarInsetProps,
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
	SidebarMenuSub,
	SidebarMenuSubButton,
	type SidebarMenuSubButtonProps,
	type SidebarMenuSubButtonSize,
	SidebarMenuSubItem,
	type SidebarMenuSubItemProps,
	type SidebarMenuSubProps,
	type SidebarProps,
	SidebarProvider,
	type SidebarProviderProps,
	SidebarRail,
	type SidebarRailProps,
	SidebarSeparator,
	type SidebarSeparatorProps,
	type SidebarSide,
	type SidebarState,
	SidebarTrigger,
	type SidebarTriggerProps,
	type SidebarVariant,
	useSidebar,
}
