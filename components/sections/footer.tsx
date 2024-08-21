import Shell from '@/components/shell';
import Image from 'next/image';
import Link from 'next/link';
const footerData = [
	{
		title: 'Top Destinations',
		items: [
			'Europe',
			'Middle East',
			'Africa',
			'South America',
			'Central America',
		],
	},
	{
		title: 'Popular Cities',
		items: ['Las Vegas', 'New York City', 'San Francisco', 'Hawaii', 'Boston'],
	},
	{
		title: 'Popular Attractions',
		items: [
			'Antelope Canyon',
			'British Museum',
			'Safari Park',
			'Stonehenge',
			'Historic District',
		],
	},
	{
		title: 'Company',
		items: [
			'About Us',
			'Contact Us',
			'Travel Guides',
			'Data Policy',
			'Cookie Policy',
		],
	},
	{
		title: 'Quick Links',
		items: ['Become Affiliate Partner', 'Become Host', 'Associations', 'Press'],
	},
];

const Footer = () => {
	return (
		<footer className='bg-white pt-8 pb-[300px] bg-footer bg-bottom bg-no-repeat'>
			<Shell>
				<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 pb-10'>
					{footerData.map((section, index) => (
						<div key={index}>
							<h3 className='font-bold text-[14px] text-black mb-4'>
								{section.title}
							</h3>
							<ul>
								{section.items.map((item, idx) => (
									<li
										key={idx}
										className='text-[#666666] text-sm font-medium hover:text-[#db834e] mb-2'
									>
										<Link href='#'>{item}</Link>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
				<div className='flex flex-col lg:flex-row justify-between items-center border-t py-10'>
					<p className='text-sm font-medium'>
						Copyright © 2024 <span className='text-[#db834e]'>Triply.</span> All
						Rights Reserved.
					</p>
					<Image
						src='/images/payment-methods.png'
						width={304}
						height={25}
						alt=''
					/>
				</div>
			</Shell>
		</footer>
	);
};

export default Footer;
