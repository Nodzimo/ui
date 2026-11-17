import type { ComponentProps } from 'react'
import { mcn } from '#lib'

function Table({ className, ...restProps }: ComponentProps<'table'>) {
	return (
		<div
			className={'relative w-full overflow-x-auto'}
			data-slot={'table-container'}
		>
			<table
				className={mcn('w-full caption-bottom text-sm', className)}
				data-slot={'table'}
				{...restProps}
			/>
		</div>
	)
}

function TableHeader({ className, ...restProps }: ComponentProps<'thead'>) {
	return (
		<thead
			className={mcn('[&_tr]:border-b', className)}
			data-slot={'table-header'}
			{...restProps}
		/>
	)
}

function TableBody({ className, ...restProps }: ComponentProps<'tbody'>) {
	return (
		<tbody
			className={mcn('[&_tr:last-child]:border-0', className)}
			data-slot={'table-body'}
			{...restProps}
		/>
	)
}

function TableFooter({ className, ...restProps }: ComponentProps<'tfoot'>) {
	return (
		<tfoot
			className={mcn(
				'bg-muted/50 border-t font-medium',
				'[&>tr]:last:border-b-0',
				className,
			)}
			data-slot={'table-footer'}
			{...restProps}
		/>
	)
}

function TableRow({ className, ...restProps }: ComponentProps<'tr'>) {
	return (
		<tr
			className={mcn(
				'border-b transition-colors',
				'hover:bg-muted/50',
				'has-aria-expanded:bg-muted/50',
				'data-[state=selected]:bg-muted',
				className,
			)}
			data-slot={'table-row'}
			{...restProps}
		/>
	)
}

function TableHead({ className, ...restProps }: ComponentProps<'th'>) {
	return (
		<th
			className={mcn(
				'h-10 px-2',
				'text-foreground text-left align-middle font-medium whitespace-nowrap',
				'has-[[role=checkbox]]:pr-0',
				className,
			)}
			data-slot={'table-head'}
			{...restProps}
		/>
	)
}

function TableCell({ className, ...restProps }: ComponentProps<'td'>) {
	return (
		<td
			className={mcn(
				'p-2 align-middle whitespace-nowrap',
				'has-[[role=checkbox]]:pr-0',
				className,
			)}
			data-slot={'table-cell'}
			{...restProps}
		/>
	)
}

function TableCaption({ className, ...restProps }: ComponentProps<'caption'>) {
	return (
		<caption
			className={mcn('text-muted-foreground mt-4 text-sm', className)}
			data-slot={'table-caption'}
			{...restProps}
		/>
	)
}

export {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableRow,
}
