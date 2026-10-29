import type { IconProps } from '../../icon-types'

const SvgChevronsUpDownIcon = (props: IconProps) => (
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
		<path d='m7 15 5 5 5-5M7 9l5-5 5 5' />
	</svg>
)
export default SvgChevronsUpDownIcon
