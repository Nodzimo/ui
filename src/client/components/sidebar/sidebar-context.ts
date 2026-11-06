import { createContext, useContext } from 'react'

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

export {
	SIDEBAR_STATES,
	SidebarContext,
	type SidebarContextValue,
	type SidebarState,
	useSidebar,
}
