import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion'
import { ChevronDownIcon, ChevronUpIcon } from '#core/icons'
import { ccn, mcn } from '#lib'

type AccordionProps = AccordionPrimitive.Root.Props

function Accordion({ className, ...restProps }: AccordionProps) {
	return (
		<AccordionPrimitive.Root
			className={ccn(className, 'flex w-full flex-col')}
			data-slot={'accordion'}
			{...restProps}
		/>
	)
}

type AccordionItemProps = AccordionPrimitive.Item.Props

function AccordionItem({ className, ...restProps }: AccordionItemProps) {
	return (
		<AccordionPrimitive.Item
			className={ccn(className, 'border-nui-border not-last:border-b')}
			data-slot={'accordion-item'}
			{...restProps}
		/>
	)
}

type AccordionTriggerProps = AccordionPrimitive.Trigger.Props

function AccordionTrigger({
	className,
	children,
	...restProps
}: AccordionTriggerProps) {
	return (
		<AccordionPrimitive.Header className={'flex'}>
			<AccordionPrimitive.Trigger
				className={ccn(
					className,
					'group/accordion-trigger relative flex flex-1 items-start justify-between',
					'py-2.5 text-start text-sm font-medium',
					'rounded-nui-lg border border-transparent transition-all outline-none',
					'hover:underline',
					'focus-visible:border-nui-ring focus-visible:ring-3 focus-visible:ring-nui-ring/50 focus-visible:after:border-nui-ring',
					'aria-disabled:pointer-events-none aria-disabled:opacity-50',
					'**:data-[slot=accordion-trigger-icon]:ms-auto',
					'**:data-[slot=accordion-trigger-icon]:size-4',
					'**:data-[slot=accordion-trigger-icon]:text-nui-muted-foreground',
				)}
				data-slot={'accordion-trigger'}
				{...restProps}
			>
				{children}
				<ChevronDownIcon
					className={
						'pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden'
					}
					data-slot={'accordion-trigger-icon'}
				/>
				<ChevronUpIcon
					className={
						'pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline'
					}
					data-slot={'accordion-trigger-icon'}
				/>
			</AccordionPrimitive.Trigger>
		</AccordionPrimitive.Header>
	)
}

type AccordionContentProps = AccordionPrimitive.Panel.Props

function AccordionContent({
	className,
	children,
	...restProps
}: AccordionContentProps) {
	return (
		<AccordionPrimitive.Panel
			className={(state) =>
				mcn(
					'overflow-hidden text-sm',
					'data-open:animate-accordion-down data-closed:animate-accordion-up',
					typeof className === 'function' ? className(state) : undefined,
				)
			}
			data-slot={'accordion-content'}
			{...restProps}
		>
			<div
				className={mcn(
					'h-(--accordion-panel-height) pt-0 pb-2.5',
					'data-ending-style:h-0 data-starting-style:h-0',
					'[&_a]:underline [&_a]:underline-offset-3 [&_a]:outline-nui-ring/50 [&_a]:hover:text-nui-foreground',
					'[&_p:not(:last-child)]:mb-4',
					typeof className === 'function' ? undefined : className,
				)}
			>
				{children}
			</div>
		</AccordionPrimitive.Panel>
	)
}

export {
	Accordion,
	AccordionContent,
	type AccordionContentProps,
	AccordionItem,
	type AccordionItemProps,
	type AccordionProps,
	AccordionTrigger,
	type AccordionTriggerProps,
}
