import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type { ComponentProps } from 'react'
import { ChevronRightIcon, EllipsisIcon } from '#core/icons'
import { mcn } from '#lib'

function Breadcrumb({ className, ...restProps }: ComponentProps<'nav'>) {
	return (
		<nav
			aria-label={'breadcrumb'}
			className={mcn(className)}
			data-slot={'breadcrumb'}
			{...restProps}
		/>
	)
}

function BreadcrumbList({ className, ...restProps }: ComponentProps<'ol'>) {
	return (
		<ol
			className={mcn(
				'flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-nui-muted-foreground',
				className,
			)}
			data-slot={'breadcrumb-list'}
			{...restProps}
		/>
	)
}

function BreadcrumbItem({ className, ...restProps }: ComponentProps<'li'>) {
	return (
		<li
			className={mcn('inline-flex items-center gap-1', className)}
			data-slot={'breadcrumb-item'}
			{...restProps}
		/>
	)
}

function BreadcrumbLink({
	className,
	render,
	...restProps
}: useRender.ComponentProps<'a'>) {
	return useRender({
		defaultTagName: 'a',
		props: mergeProps<'a'>(
			{
				className: mcn(
					'outline-nui-ring/50 transition-colors hover:text-nui-foreground',
					className,
				),
			},
			restProps,
		),
		render,
		state: {
			slot: 'breadcrumb-link',
		},
	})
}

function BreadcrumbPage({ className, ...restProps }: ComponentProps<'span'>) {
	return (
		<span
			aria-current={'page'}
			className={mcn('font-normal text-nui-foreground', className)}
			data-slot={'breadcrumb-page'}
			{...restProps}
		/>
	)
}

function BreadcrumbSeparator({
	children,
	className,
	...restProps
}: ComponentProps<'li'>) {
	return (
		<li
			aria-hidden={'true'}
			className={mcn('[&>svg]:size-3.5', className)}
			data-slot={'breadcrumb-separator'}
			role={'presentation'}
			{...restProps}
		>
			{children ?? <ChevronRightIcon className={'rtl:rotate-180'} />}
		</li>
	)
}

function BreadcrumbEllipsis({
	className,
	...restProps
}: ComponentProps<'span'>) {
	return (
		<span
			aria-hidden={'true'}
			className={mcn(
				'flex size-5 items-center justify-center [&>svg]:size-4',
				className,
			)}
			data-slot={'breadcrumb-ellipsis'}
			role={'presentation'}
			{...restProps}
		>
			<EllipsisIcon />
			<span className={'sr-only'}>More</span>
		</span>
	)
}

export {
	Breadcrumb,
	BreadcrumbEllipsis,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
}
