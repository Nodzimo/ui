import type { ClassValue } from 'clsx'
import { mcn } from '#lib/merge-class-names'

function composeClassNames<State>(
	base: ClassValue,
	className?: string | ((state: State) => string | undefined),
) {
	return (state: State) =>
		mcn(
			base,
			typeof className === 'function' ? className(state) : className,
		)
}

export { composeClassNames as ccn }
