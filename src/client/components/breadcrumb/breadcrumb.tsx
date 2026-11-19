import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type { ComponentProps } from 'react'
import { ChevronRightIcon, EllipsisIcon } from '#core/icons'
import { mcn } from '#lib'

type BreadcrumbProps = ComponentProps<'nav'>

function Breadcrumb({ className, ...restProps }: BreadcrumbProps) {
	return (
		<nav
			aria-label={'breadcrumb'}
			className={mcn(className)}
			data-slot={'breadcrumb'}
			{...restProps}
		/>
	)
}

type BreadcrumbListProps = ComponentProps<'ol'>

function BreadcrumbList({ className, ...restProps }: BreadcrumbListProps) {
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

type BreadcrumbItemProps = ComponentProps<'li'>

function BreadcrumbItem({ className, ...restProps }: BreadcrumbItemProps) {
	return (
		<li
			className={mcn('inline-flex items-center gap-1', className)}
			data-slot={'breadcrumb-item'}
			{...restProps}
		/>
	)
}

type BreadcrumbLinkProps = useRender.ComponentProps<'a'>

function BreadcrumbLink({
	className,
	render,
	...restProps
}: BreadcrumbLinkProps) {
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

type BreadcrumbPageProps = ComponentProps<'span'>

function BreadcrumbPage({ className, ...restProps }: BreadcrumbPageProps) {
	return (
		<span
			aria-current={'page'}
			className={mcn('font-normal text-nui-foreground', className)}
			data-slot={'breadcrumb-page'}
			{...restProps}
		/>
	)
}

type BreadcrumbSeparatorProps = ComponentProps<'li'>

function BreadcrumbSeparator({
	children,
	className,
	...restProps
}: BreadcrumbSeparatorProps) {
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

type BreadcrumbEllipsisProps = ComponentProps<'span'>

function BreadcrumbEllipsis({
	className,
	...restProps
}: BreadcrumbEllipsisProps) {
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
	type BreadcrumbEllipsisProps,
	BreadcrumbItem,
	type BreadcrumbItemProps,
	BreadcrumbLink,
	type BreadcrumbLinkProps,
	BreadcrumbList,
	type BreadcrumbListProps,
	BreadcrumbPage,
	type BreadcrumbPageProps,
	type BreadcrumbProps,
	BreadcrumbSeparator,
	type BreadcrumbSeparatorProps,
}
