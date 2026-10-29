import type { IconProps } from '../../icon-types'

const SvgCoinsIcon = (props: IconProps) => (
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
		<path d='M13.744 17.736a6 6 0 1 1-7.48-7.48M15 6h1v4' />
		<path d='m6.134 14.768.866-.5 2 3.464' />
		<circle cx={16} cy={8} r={6} />
	</svg>
)
export default SvgCoinsIcon
