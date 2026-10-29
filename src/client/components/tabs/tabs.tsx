import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { ccn, mcn } from '#lib'

type TabsProps = TabsPrimitive.Root.Props

type TabsOrientation = NonNullable<TabsProps['orientation']>

const TABS_ORIENTATIONS = Object.freeze([
	'horizontal',
	'vertical',
] as const satisfies readonly TabsOrientation[])

function Tabs({
	className,
	orientation = 'horizontal',
	...restProps
}: TabsProps) {
	return (
		<TabsPrimitive.Root
			className={ccn(
				className,
				'group/tabs flex gap-2 data-horizontal:flex-col',
			)}
			data-orientation={orientation}
			data-slot={'tabs'}
			orientation={orientation}
			{...restProps}
		/>
	)
}

const tabsListVariants = cva(
	mcn(
		'group/tabs-list inline-flex w-fit items-center justify-center',
		'rounded-nui-lg p-[3px] text-nui-muted-foreground',
		'data-[variant=line]:rounded-none',
		'group-data-horizontal/tabs:h-8',
		'group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col',
	),
	{
		defaultVariants: {
			variant: 'default',
		},
		variants: {
			variant: {
				default: 'bg-nui-muted',
				line: 'gap-1 bg-transparent',
			},
		},
	},
)

type TabsListProps = TabsPrimitive.List.Props &
	VariantProps<typeof tabsListVariants>

type TabsListVariant = NonNullable<TabsListProps['variant']>

const TABS_LIST_VARIANTS = Object.freeze([
	'default',
	'line',
] as const satisfies readonly TabsListVariant[])

function TabsList({
	className,
	variant = 'default',
	...restProps
}: TabsListProps) {
	return (
		<TabsPrimitive.List
			className={ccn(className, tabsListVariants({ variant }))}
			data-slot={'tabs-list'}
			data-variant={variant}
			{...restProps}
		/>
	)
}

type TabsContentProps = TabsPrimitive.Panel.Props

function TabsContent({ className, ...restProps }: TabsContentProps) {
	return (
		<TabsPrimitive.Panel
			className={ccn(className, 'flex-1 text-sm outline-none')}
			data-slot={'tabs-content'}
			{...restProps}
		/>
	)
}

export {
	TABS_LIST_VARIANTS,
	TABS_ORIENTATIONS,
	Tabs,
	TabsContent,
	type TabsContentProps,
	TabsList,
	type TabsListProps,
	type TabsListVariant,
	type TabsOrientation,
	type TabsProps,
	tabsListVariants,
}
