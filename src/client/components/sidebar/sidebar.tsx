import type { ComponentProps, CSSProperties } from 'react'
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
import { PanelLeftIcon } from '#core/icons'
import { ccn, mcn } from '#lib'
import { useSidebar } from './sidebar-context'

const SIDEBAR_WIDTH_MOBILE = '18rem'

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
						? 'group-data-[collapsible=icon]:w-[calc(var(--nui-sidebar-width-icon)+(--spacing(4))+2px)] p-2'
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

export {
	SIDEBAR_COLLAPSIBLE_MODES,
	SIDEBAR_SIDES,
	SIDEBAR_VARIANTS,
	SIDEBAR_WIDTH_MOBILE,
	Sidebar,
	type SidebarCollapsible,
	SidebarContent,
	type SidebarContentProps,
	SidebarFooter,
	type SidebarFooterProps,
	SidebarHeader,
	type SidebarHeaderProps,
	SidebarInput,
	type SidebarInputProps,
	SidebarInset,
	type SidebarInsetProps,
	type SidebarProps,
	SidebarRail,
	type SidebarRailProps,
	SidebarSeparator,
	type SidebarSeparatorProps,
	type SidebarSide,
	SidebarTrigger,
	type SidebarTriggerProps,
	type SidebarVariant,
}
