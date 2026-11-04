import { Progress as ProgressPrimitive } from '@base-ui/react/progress'
import { ccn } from '#lib'

function Progress({
	className,
	children,
	value,
	...restProps
}: ProgressPrimitive.Root.Props) {
	return (
		<ProgressPrimitive.Root
			className={ccn(className, 'flex flex-wrap gap-3')}
			data-slot={'progress'}
			value={value}
			{...restProps}
		>
			{children}
			<ProgressTrack>
				<ProgressIndicator />
			</ProgressTrack>
		</ProgressPrimitive.Root>
	)
}

function ProgressTrack({
	className,
	...restProps
}: ProgressPrimitive.Track.Props) {
	return (
		<ProgressPrimitive.Track
			className={ccn(
				className,
				'relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-nui-muted',
			)}
			data-slot={'progress-track'}
			{...restProps}
		/>
	)
}

function ProgressIndicator({
	className,
	...restProps
}: ProgressPrimitive.Indicator.Props) {
	return (
		<ProgressPrimitive.Indicator
			className={ccn(className, 'h-full bg-nui-primary transition-all')}
			data-slot={'progress-indicator'}
			{...restProps}
		/>
	)
}

function ProgressLabel({
	className,
	...restProps
}: ProgressPrimitive.Label.Props) {
	return (
		<ProgressPrimitive.Label
			className={ccn(className, 'text-sm font-medium')}
			data-slot={'progress-label'}
			{...restProps}
		/>
	)
}

function ProgressValue({
	className,
	...restProps
}: ProgressPrimitive.Value.Props) {
	return (
		<ProgressPrimitive.Value
			className={ccn(
				className,
				'ml-auto text-sm text-nui-muted-foreground tabular-nums',
			)}
			data-slot={'progress-value'}
			{...restProps}
		/>
	)
}

export {
	Progress,
	ProgressIndicator,
	ProgressLabel,
	ProgressTrack,
	ProgressValue,
}
