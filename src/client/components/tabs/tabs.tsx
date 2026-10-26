import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { mcn } from '#lib'

function Tabs({
	className,
	orientation = 'horizontal',
	...props
}: TabsPrimitive.Root.Props) {
	return (
		<TabsPrimitive.Root
			className={mcn(
				'group/tabs flex gap-2 data-horizontal:flex-col',
				className,
			)}
			data-orientation={orientation}
			data-slot={'tabs'}
			{...props}
		/>
	)
}

const tabsListVariants = cva(
	mcn(
		'group/tabs-list inline-flex w-fit items-center justify-center',
		'rounded-lg p-[3px] text-muted-foreground',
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
				default: 'bg-muted',
				line: 'gap-1 bg-transparent',
			},
		},
	},
)

function TabsList({
	className,
	variant = 'default',
	...props
}: TabsPrimitive.List.Props & VariantProps<typeof tabsListVariants>) {
	return (
		<TabsPrimitive.List
			className={mcn(tabsListVariants({ variant }), className)}
			data-slot={'tabs-list'}
			data-variant={variant}
			{...props}
		/>
	)
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
	return (
		<TabsPrimitive.Tab
			className={mcn(
				'relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center',
				'gap-1.5 px-1.5 py-0.5',
				'whitespace-nowrap font-medium text-foreground/60 text-sm',
				'rounded-md border border-transparent',
				'transition-all',
				'hover:text-foreground',
				'focus-visible:border-ring focus-visible:outline-1 focus-visible:outline-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
				'disabled:pointer-events-none disabled:opacity-50',
				'aria-disabled:pointer-events-none aria-disabled:opacity-50',
				'data-active:bg-background data-active:text-foreground',
				'has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1',
				'dark:text-muted-foreground dark:hover:text-foreground',
				'dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground',
				'dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent',
				'after:absolute after:bg-foreground after:opacity-0 after:transition-opacity',
				'group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start',
				'group-data-[variant=default]/tabs-list:data-active:shadow-sm',
				'group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent group-data-[variant=line]/tabs-list:data-active:shadow-none',
				'group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5',
				'group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5',
				'group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
				"[&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
				className,
			)}
			data-slot={'tabs-trigger'}
			{...props}
		/>
	)
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
	return (
		<TabsPrimitive.Panel
			className={mcn('flex-1 text-sm outline-none', className)}
			data-slot={'tabs-content'}
			{...props}
		/>
	)
}

export { Tabs, TabsContent, TabsList, TabsTrigger, tabsListVariants }
