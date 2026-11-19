import type { IconProps } from '../../icon-types'

const SvgEllipsisIcon = (props: IconProps) => (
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
		<circle cx={12} cy={12} r={1} />
		<circle cx={19} cy={12} r={1} />
		<circle cx={5} cy={12} r={1} />
	</svg>
)
export default SvgEllipsisIcon
