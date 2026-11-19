import { Avatar as AvatarPrimitive } from '@base-ui/react/avatar'
import type { ComponentProps } from 'react'
import { ccn, mcn } from '#lib'

const AVATAR_SIZES = Object.freeze(['default', 'sm', 'lg'] as const)

type AvatarSize = (typeof AVATAR_SIZES)[number]

type AvatarProps = AvatarPrimitive.Root.Props & {
	size?: AvatarSize
}

function Avatar({ className, size = 'default', ...restProps }: AvatarProps) {
	return (
		<AvatarPrimitive.Root
			className={ccn(
				className,
				'group/avatar relative flex size-8 shrink-0 rounded-full select-none',
				'after:absolute after:inset-0',
				'after:rounded-full after:border after:border-nui-border after:mix-blend-darken',
				'data-[size=lg]:size-10 data-[size=sm]:size-6',
				'dark:after:mix-blend-lighten',
			)}
			data-size={size}
			data-slot={'avatar'}
			{...restProps}
		/>
	)
}

type AvatarImageProps = AvatarPrimitive.Image.Props

function AvatarImage({ className, ...restProps }: AvatarImageProps) {
	return (
		<AvatarPrimitive.Image
			className={ccn(
				className,
				'aspect-square size-full rounded-full object-cover',
			)}
			data-slot={'avatar-image'}
			{...restProps}
		/>
	)
}

type AvatarFallbackProps = AvatarPrimitive.Fallback.Props

function AvatarFallback({ className, ...restProps }: AvatarFallbackProps) {
	return (
		<AvatarPrimitive.Fallback
			className={ccn(
				className,
				'flex size-full items-center justify-center',
				'rounded-full bg-nui-muted text-sm text-nui-muted-foreground',
				'group-data-[size=sm]/avatar:text-xs',
			)}
			data-slot={'avatar-fallback'}
			{...restProps}
		/>
	)
}

type AvatarBadgeProps = ComponentProps<'span'>

function AvatarBadge({ className, ...restProps }: AvatarBadgeProps) {
	return (
		<span
			className={mcn(
				'absolute inset-e-0 bottom-0 z-10 inline-flex items-center justify-center',
				'rounded-full ring-2 ring-nui-background',
				'bg-nui-primary text-nui-primary-foreground bg-blend-color select-none',
				'group-data-[size=sm]/avatar:size-2 group-data-[size=sm]/avatar:[&>svg]:hidden',
				'group-data-[size=default]/avatar:size-2.5 group-data-[size=default]/avatar:[&>svg]:size-2',
				'group-data-[size=lg]/avatar:size-3 group-data-[size=lg]/avatar:[&>svg]:size-2',
				className,
			)}
			data-slot={'avatar-badge'}
			{...restProps}
		/>
	)
}

type AvatarGroupProps = ComponentProps<'div'>

function AvatarGroup({ className, ...restProps }: AvatarGroupProps) {
	return (
		<div
			className={mcn(
				'group/avatar-group flex -space-x-2',
				'*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-nui-background',
				className,
			)}
			data-slot={'avatar-group'}
			{...restProps}
		/>
	)
}

type AvatarGroupCountProps = ComponentProps<'div'>

function AvatarGroupCount({ className, ...restProps }: AvatarGroupCountProps) {
	return (
		<div
			className={mcn(
				'relative flex size-8 shrink-0 items-center justify-center',
				'rounded-full ring-2 ring-nui-background',
				'bg-nui-muted text-sm text-nui-muted-foreground',
				'group-has-data-[size=lg]/avatar-group:size-10 group-has-data-[size=sm]/avatar-group:size-6',
				'[&>svg]:size-4',
				'group-has-data-[size=lg]/avatar-group:[&>svg]:size-5',
				'group-has-data-[size=sm]/avatar-group:[&>svg]:size-3',
				className,
			)}
			data-slot={'avatar-group-count'}
			{...restProps}
		/>
	)
}

export {
	AVATAR_SIZES,
	Avatar,
	AvatarBadge,
	type AvatarBadgeProps,
	AvatarFallback,
	type AvatarFallbackProps,
	AvatarGroup,
	AvatarGroupCount,
	type AvatarGroupCountProps,
	type AvatarGroupProps,
	AvatarImage,
	type AvatarImageProps,
	type AvatarProps,
	type AvatarSize,
}
