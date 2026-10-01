import classNames from 'classnames';
import { ReactNode } from 'react';

type Variant = 'primary' | 'secondary';

type ButtonProps = {
	onClick: () => void;
	type?: 'submit' | 'button';
	disabled?: boolean;
	className?: string;
	variant?: Variant;
	children: ReactNode;
};

type LinkProps = {
	href: string;
	target?: '_blank' | '_self';
	className?: string;
	download?: boolean | string;
	variant?: Variant;
	children: ReactNode;
};

export type Props = ButtonProps | LinkProps;

const isLink = (props: Props): props is LinkProps =>
	(props as LinkProps).href !== undefined;

const variants: Record<Variant, string> = {
	primary:
		'bg-ink text-paper hover:bg-accent dark:hover:text-paper border border-ink hover:border-accent',
	secondary: 'border border-line text-ink hover:border-ink',
};

const Button = (props: Props) => {
	const classes = classNames(
		'inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-base font-bold leading-none transition-colors',
		variants[props.variant ?? 'secondary'],
		props.className
	);

	if (isLink(props)) {
		return (
			<a
				href={props.href}
				target={props.target}
				rel={props.target === '_blank' ? 'noopener noreferrer' : undefined}
				download={props.download}
				className={classes}
			>
				{props.children}
			</a>
		);
	}

	return (
		<button
			type={props.type ?? 'button'}
			onClick={props.onClick}
			disabled={props.disabled}
			className={classes}
		>
			{props.children}
		</button>
	);
};

export type { Props as ButtonProps };
export { Button };
