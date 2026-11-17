import type { ComponentProps } from 'react'
import { mcn } from '#lib'

type TableProps = ComponentProps<'table'>

function Table({ className, ...restProps }: TableProps) {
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

type TableHeaderProps = ComponentProps<'thead'>

function TableHeader({ className, ...restProps }: TableHeaderProps) {
	return (
		<thead
			className={mcn('[&_tr]:border-b', className)}
			data-slot={'table-header'}
			{...restProps}
		/>
	)
}

type TableBodyProps = ComponentProps<'tbody'>

function TableBody({ className, ...restProps }: TableBodyProps) {
	return (
		<tbody
			className={mcn('[&_tr:last-child]:border-0', className)}
			data-slot={'table-body'}
			{...restProps}
		/>
	)
}

type TableFooterProps = ComponentProps<'tfoot'>

function TableFooter({ className, ...restProps }: TableFooterProps) {
	return (
		<tfoot
			className={mcn(
				'border-t border-nui-border bg-nui-muted/50 font-medium',
				'[&>tr]:last:border-b-0',
				className,
			)}
			data-slot={'table-footer'}
			{...restProps}
		/>
	)
}

type TableRowProps = ComponentProps<'tr'>

function TableRow({ className, ...restProps }: TableRowProps) {
	return (
		<tr
			className={mcn(
				'border-b border-nui-border transition-colors',
				'hover:bg-nui-muted/50',
				'has-aria-expanded:bg-nui-muted/50',
				'data-[state=selected]:bg-nui-muted',
				className,
			)}
			data-slot={'table-row'}
			{...restProps}
		/>
	)
}

type TableHeadProps = ComponentProps<'th'>

function TableHead({ className, ...restProps }: TableHeadProps) {
	return (
		<th
			className={mcn(
				'h-10 px-2',
				'text-start align-middle font-medium whitespace-nowrap text-nui-foreground',
				'has-[[role=checkbox]]:pe-0',
				className,
			)}
			data-slot={'table-head'}
			{...restProps}
		/>
	)
}

type TableCellProps = ComponentProps<'td'>

function TableCell({ className, ...restProps }: TableCellProps) {
	return (
		<td
			className={mcn(
				'p-2 align-middle whitespace-nowrap',
				'has-[[role=checkbox]]:pe-0',
				className,
			)}
			data-slot={'table-cell'}
			{...restProps}
		/>
	)
}

type TableCaptionProps = ComponentProps<'caption'>

function TableCaption({ className, ...restProps }: TableCaptionProps) {
	return (
		<caption
			className={mcn('mt-4 text-sm text-nui-muted-foreground', className)}
			data-slot={'table-caption'}
			{...restProps}
		/>
	)
}

export {
	Table,
	TableBody,
	type TableBodyProps,
	TableCaption,
	type TableCaptionProps,
	TableCell,
	type TableCellProps,
	TableFooter,
	type TableFooterProps,
	TableHead,
	TableHeader,
	type TableHeaderProps,
	type TableHeadProps,
	type TableProps,
	TableRow,
	type TableRowProps,
}
