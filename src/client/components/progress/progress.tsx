import { Progress as ProgressPrimitive } from '@base-ui/react/progress'
import { mcn } from '#lib'

function Progress({
	className,
	children,
	value,
	...restProps
}: ProgressPrimitive.Root.Props) {
	return (
		<ProgressPrimitive.Root
			className={mcn('flex flex-wrap gap-3', className)}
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
			className={mcn(
				'bg-muted relative flex h-1 w-full items-center overflow-x-hidden rounded-full',
				className,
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
			className={mcn('bg-primary h-full transition-all', className)}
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
			className={mcn('text-sm font-medium', className)}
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
			className={mcn(
				'text-muted-foreground ml-auto text-sm tabular-nums',
				className,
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
