import type { IconProps } from '../../icon-types'

const SvgLocateIcon = (props: IconProps) => (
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
		<path d='M2 12h3M19 12h3M12 2v3M12 19v3' />
		<circle cx={12} cy={12} r={7} />
	</svg>
)
export default SvgLocateIcon
