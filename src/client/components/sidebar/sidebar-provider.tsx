import {
	type ComponentProps,
	type CSSProperties,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from 'react'
import { useIsMobile } from '#client/hooks/use-is-mobile'
import { mcn } from '#lib'
import { SidebarContext, type SidebarContextValue } from './sidebar-context'

const SIDEBAR_COOKIE_NAME = 'sidebar_state'
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
const SIDEBAR_WIDTH = '16rem'
const SIDEBAR_WIDTH_ICON = '3rem'
const SIDEBAR_KEYBOARD_SHORTCUT = 'b'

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

export {
	SIDEBAR_COOKIE_MAX_AGE,
	SIDEBAR_COOKIE_NAME,
	SIDEBAR_KEYBOARD_SHORTCUT,
	SIDEBAR_WIDTH,
	SIDEBAR_WIDTH_ICON,
	SidebarProvider,
	type SidebarProviderProps,
}
