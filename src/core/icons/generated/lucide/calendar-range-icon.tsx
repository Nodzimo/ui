import type { IconProps } from '../../icon-types'

const SvgCalendarRangeIcon = (props: IconProps) => (
	<svg
		aria-hidden='true'
		fill='none'
		height='1em'
		stroke='currentColor'
		strokeLinecap='round'
		strokeLinejoin='round'
		strokeWidth={2}
		viewBox='0 0 24 24'
		width='1em'
		xmlns='http://www.w3.org/2000/svg'
		{...props}
	>
		<rect height={18} rx={2} width={18} x={3} y={3} />
		<path d='M16 2v3M3 9h18M8 2v3M17 13h-6M13 17H7M7 13h.01M17 17h.01' />
	</svg>
)
export default SvgCalendarRangeIcon
