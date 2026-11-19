import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible'
import { mcn } from '#lib'

type CollapsibleProps = CollapsiblePrimitive.Root.Props

function Collapsible({ ...props }: CollapsibleProps) {
	return <CollapsiblePrimitive.Root data-slot={'collapsible'} {...props} />
}

type CollapsibleTriggerProps = CollapsiblePrimitive.Trigger.Props

function CollapsibleTrigger({
	className,
	render,
	...restProps
}: CollapsibleTriggerProps) {
	return (
		<CollapsiblePrimitive.Trigger
			className={(state) =>
				mcn(
					render == null && 'outline-nui-ring/50',
					render == null &&
						!(restProps.disabled ?? state.disabled) &&
						'cursor-pointer',
					typeof className === 'function' ? className(state) : className,
				)
			}
			data-slot={'collapsible-trigger'}
			render={render}
			{...restProps}
		/>
	)
}

type CollapsibleContentProps = CollapsiblePrimitive.Panel.Props

function CollapsibleContent({ ...props }: CollapsibleContentProps) {
	return (
		<CollapsiblePrimitive.Panel data-slot={'collapsible-content'} {...props} />
	)
}

export {
	Collapsible,
	CollapsibleContent,
	type CollapsibleContentProps,
	type CollapsibleProps,
	CollapsibleTrigger,
	type CollapsibleTriggerProps,
}
