import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible'
import { mcn } from '#lib'

function Collapsible({ ...props }: CollapsiblePrimitive.Root.Props) {
	return <CollapsiblePrimitive.Root data-slot={'collapsible'} {...props} />
}

function CollapsibleTrigger({
	className,
	render,
	...restProps
}: CollapsiblePrimitive.Trigger.Props) {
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

function CollapsibleContent({ ...props }: CollapsiblePrimitive.Panel.Props) {
	return (
		<CollapsiblePrimitive.Panel data-slot={'collapsible-content'} {...props} />
	)
}

export { Collapsible, CollapsibleContent, CollapsibleTrigger }
