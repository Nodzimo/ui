import { Tabs as TabsPrimitive } from '@base-ui/react/tabs'
import { ccn } from '#lib'

type TabsTriggerProps = TabsPrimitive.Tab.Props

function TabsTrigger({ className, ...restProps }: TabsTriggerProps) {
	return (
		<TabsPrimitive.Tab
			className={ccn(
				className,
				'relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center',
				'gap-1.5 px-1.5 py-0.5',
				'text-sm font-medium whitespace-nowrap text-nui-foreground/60',
				'rounded-nui-md border border-transparent',
				'transition-all',
				'hover:text-nui-foreground',
				'focus-visible:border-nui-ring focus-visible:ring-[3px] focus-visible:ring-nui-ring/50 focus-visible:outline-1 focus-visible:outline-nui-ring',
				'disabled:pointer-events-none disabled:opacity-50',
				'aria-disabled:pointer-events-none aria-disabled:opacity-50',
				'data-active:bg-nui-background data-active:text-nui-foreground',
				'has-data-[icon=inline-end]:pe-1 has-data-[icon=inline-start]:ps-1',
				'dark:text-nui-muted-foreground dark:hover:text-nui-foreground',
				'dark:data-active:border-nui-input dark:data-active:bg-nui-input/30 dark:data-active:text-nui-foreground',
				'dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent',
				'after:absolute after:bg-nui-foreground after:opacity-0 after:transition-opacity',
				'group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start',
				'group-data-[variant=default]/tabs-list:data-active:shadow-sm',
				'group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent group-data-[variant=line]/tabs-list:data-active:shadow-none',
				'group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:-bottom-1.25 group-data-horizontal/tabs:after:h-0.5',
				'group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-inset-e-1 group-data-vertical/tabs:after:w-0.5',
				'group-data-[variant=line]/tabs-list:data-active:after:opacity-100',
				"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
			)}
			data-slot={'tabs-trigger'}
			{...restProps}
		/>
	)
}

export { TabsTrigger, type TabsTriggerProps }
