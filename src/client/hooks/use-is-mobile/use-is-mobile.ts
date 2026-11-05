import { useSyncExternalStore } from 'react'

const MOBILE_BREAKPOINT = 768
const MOBILE_QUERY = `(width < ${MOBILE_BREAKPOINT}px)`

function subscribe(onStoreChange: () => void) {
	const mediaQueryList = window.matchMedia(MOBILE_QUERY)

	mediaQueryList.addEventListener('change', onStoreChange)

	return () => {
		mediaQueryList.removeEventListener('change', onStoreChange)
	}
}

function getSnapshot(): boolean {
	return window.matchMedia(MOBILE_QUERY).matches
}

function getServerSnapshot(): boolean {
	return false
}

export function useIsMobile(): boolean {
	return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
