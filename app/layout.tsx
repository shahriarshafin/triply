import Navbar from '@/components/navbar';
import ScrollToTop from '@/components/scroll-to-top';
import Footer from '@/components/sections/footer';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
	subsets: ['latin'],
	weight: ['100', '200', '300', '400', '500', '600', '700'],
	display: 'swap',
});

export const metadata: Metadata = {
	title: 'Triply',
	description: 'Travel the world with Triply.',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body className={poppins.className}>
				<Navbar />
				{children}
				<Footer />
				<ScrollToTop />
			</body>
		</html>
	);
}
