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

type TabsTriggerProps = TabsPrimitive.Tab.Props

function TabsTrigger({ className, ...restProps }: TabsTriggerProps) {
	return (
		<TabsPrimitive.Tab
			className={ccn(
				className,
				'relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center',
				'gap-1.5 px-1.5 py-0.5',
				'whitespace-nowrap font-medium text-nui-foreground/60 text-sm',
				'rounded-nui-md border border-transparent',
				'transition-all',
				'hover:text-nui-foreground',
				'focus-visible:border-nui-ring focus-visible:outline-1 focus-visible:outline-nui-ring focus-visible:ring-[3px] focus-visible:ring-nui-ring/50',
				'disabled:pointer-events-none disabled:opacity-50',
				'aria-disabled:pointer-events-none aria-disabled:opacity-50',
				'data-active:bg-nui-background data-active:text-nui-foreground',
				'has-data-[icon=inline-start]:ps-1 has-data-[icon=inline-end]:pe-1',
				'dark:text-nui-muted-foreground dark:hover:text-nui-foreground',
				'dark:data-active:border-nui-input dark:data-active:bg-nui-input/30 dark:data-active:text-nui-foreground',
				'dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent',
				'after:absolute after:bg-nui-foreground after:opacity-0 after:transition-opacity',
				'group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start',
				'group-data-[variant=default]/tabs-list:data-active:shadow-sm',
				'group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent group-data-[variant=line]/tabs-list:data-active:shadow-none',
				'group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:-bottom-1.25 group-data-horizontal/tabs:after:h-0.5',
				'group-data-vertical/tabs:after:-inset-e-1 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:w-0.5',
				'group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
				"[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
			)}
			data-slot={'tabs-trigger'}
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
	TabsTrigger,
	type TabsTriggerProps,
	tabsListVariants,
}
