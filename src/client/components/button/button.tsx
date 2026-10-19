import { Button as ButtonPrimitive } from '@base-ui/react/button'
import type { VariantProps } from 'class-variance-authority'
import { ccn } from '#lib'
import { buttonVariants } from './button-variants'

export type ButtonProps = ButtonPrimitive.Props &
	VariantProps<typeof buttonVariants>

export function Button({
	className,
	variant = 'default',
	size = 'default',
	...restProps
}: ButtonProps) {
	return (
		<ButtonPrimitive
			className={ccn(className, buttonVariants({ size, variant }))}
			data-slot={'button'}
			{...restProps}
		/>
	)
}
