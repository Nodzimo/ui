import type { IconProps } from '../../icon-types'

const SvgLayoutGridIcon = (props: IconProps) => (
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
		<rect height={7} rx={1} width={7} x={3} y={3} />
		<rect height={7} rx={1} width={7} x={14} y={3} />
		<rect height={7} rx={1} width={7} x={14} y={14} />
		<rect height={7} rx={1} width={7} x={3} y={14} />
	</svg>
)
export default SvgLayoutGridIcon
