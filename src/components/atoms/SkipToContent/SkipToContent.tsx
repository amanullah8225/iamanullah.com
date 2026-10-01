const SkipToContent = () => {
	return (
		<a
			href="#content"
			className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
		>
			Skip to content
		</a>
	);
};

export { SkipToContent };
