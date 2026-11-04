import { Select as SelectPrimitive } from '@base-ui/react/select'
import { CheckIcon } from '#core/icons'
import { ccn } from '#lib'

export type SelectItemProps = SelectPrimitive.Item.Props

export function SelectItem({
	className,
	children,
	...restProps
}: SelectItemProps) {
	return (
		<SelectPrimitive.Item
			className={ccn(
				className,
				'relative flex w-full items-center',
				'gap-1.5 py-1 ps-1.5 pe-8',
				'cursor-default text-sm select-none',
				'rounded-nui-md outline-hidden',
				'focus:bg-nui-accent focus:text-nui-accent-foreground',
				'not-data-[variant=destructive]:focus:**:text-nui-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50',
				'*:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2',
				"[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
			)}
			data-slot={'select-item'}
			{...restProps}
		>
			<SelectPrimitive.ItemText
				className={'flex flex-1 shrink-0 gap-2 whitespace-nowrap'}
			>
				{children}
			</SelectPrimitive.ItemText>
			<SelectPrimitive.ItemIndicator
				render={
					<span
						className={
							'pointer-events-none absolute inset-e-2 flex size-4 items-center justify-center'
						}
					>
						<CheckIcon className={'pointer-events-none'} />
					</span>
				}
			/>
		</SelectPrimitive.Item>
	)
}
