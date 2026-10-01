import classNames from 'classnames';
import { ReactNode } from 'react';

interface ContainerProps {
	children: ReactNode;
	className?: string;
}

const Container = ({ children, className }: ContainerProps) => {
	return (
		<div
			className={classNames(
				'mx-auto w-full max-w-page px-4 sm:px-6 lg:px-10',
				className
			)}
		>
			{children}
		</div>
	);
};

export { Container };
