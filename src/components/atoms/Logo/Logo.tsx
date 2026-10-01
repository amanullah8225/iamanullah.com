import Image from 'next/image';
import Link from 'next/link';

import Aman from './aman_ullah.jpg';

const Logo = () => {
	return (
		<Link href="/" className="flex items-center gap-3 text-lg font-bold">
			<Image
				src={Aman}
				width={40}
				height={40}
				alt=""
				className="h-10 w-10 rounded-full"
				priority
			/>
			<span>Aman Ullah</span>
		</Link>
	);
};

export { Logo };
