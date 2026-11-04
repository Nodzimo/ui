import { Progress as ProgressPrimitive } from '@base-ui/react/progress'
import { ccn } from '#lib'

type ProgressProps = ProgressPrimitive.Root.Props

function Progress({
	className,
	children,
	value,
	...restProps
}: ProgressProps) {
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

type ProgressTrackProps = ProgressPrimitive.Track.Props

function ProgressTrack({ className, ...restProps }: ProgressTrackProps) {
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

type ProgressIndicatorProps = ProgressPrimitive.Indicator.Props

function ProgressIndicator({
	className,
	...restProps
}: ProgressIndicatorProps) {
	return (
		<ProgressPrimitive.Indicator
			className={ccn(className, 'h-full bg-nui-primary transition-all')}
			data-slot={'progress-indicator'}
			{...restProps}
		/>
	)
}

type ProgressLabelProps = ProgressPrimitive.Label.Props

function ProgressLabel({ className, ...restProps }: ProgressLabelProps) {
	return (
		<ProgressPrimitive.Label
			className={ccn(className, 'text-sm font-medium')}
			data-slot={'progress-label'}
			{...restProps}
		/>
	)
}

type ProgressValueProps = ProgressPrimitive.Value.Props

function ProgressValue({ className, ...restProps }: ProgressValueProps) {
	return (
		<ProgressPrimitive.Value
			className={ccn(
				className,
				'ms-auto text-sm text-nui-muted-foreground tabular-nums',
			)}
			data-slot={'progress-value'}
			{...restProps}
		/>
	)
}

export {
	Progress,
	ProgressIndicator,
	type ProgressIndicatorProps,
	ProgressLabel,
	type ProgressLabelProps,
	type ProgressProps,
	ProgressTrack,
	type ProgressTrackProps,
	ProgressValue,
	type ProgressValueProps,
}
