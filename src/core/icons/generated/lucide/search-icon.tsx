import type { IconProps } from '../../icon-types'

const SvgSearchIcon = (props: IconProps) => (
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
		<path d='m21 21-4.34-4.34' />
		<circle cx={11} cy={11} r={8} />
	</svg>
)
export default SvgSearchIcon
