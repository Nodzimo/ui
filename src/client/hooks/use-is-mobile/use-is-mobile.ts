import { useSyncExternalStore } from 'react'

const MOBILE_BREAKPOINT = 768
const MOBILE_MEDIA_QUERY = `(width < ${MOBILE_BREAKPOINT}px)`

function subscribe(onStoreChange: () => void) {
	const mediaQueryList = window.matchMedia(MOBILE_MEDIA_QUERY)

	mediaQueryList.addEventListener('change', onStoreChange)

	return () => {
		mediaQueryList.removeEventListener('change', onStoreChange)
	}
}

function isMobile(): boolean {
	return window.matchMedia(MOBILE_MEDIA_QUERY).matches
}

function isMobileOnServer(): boolean {
	return false
}

function useIsMobile(): boolean {
	return useSyncExternalStore(subscribe, isMobile, isMobileOnServer)
}

export { MOBILE_BREAKPOINT, MOBILE_MEDIA_QUERY, useIsMobile }
