'use client';

import Shell from '@/components/shell';
import Subtitle from '@/components/subtitle';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Fade, Slide } from 'react-awesome-reveal';
import { FaHiking, FaUniversity } from 'react-icons/fa';
import {
	FaArrowRightLong,
	FaCity,
	FaShip,
	FaUmbrellaBeach,
} from 'react-icons/fa6';

const HolidayPlan = () => {
	const tourTypes = [
		{
			title: 'City Tours',
			description: '5 Tours From',
			price: '550$',
			image: '/images/tour-1.jpg',
			icon: FaCity,
		},
		{
			title: 'Museum Tours',
			description: '5 Tours From',
			price: '550$',
			image: '/images/tour-2.jpg',
			icon: FaUniversity,
		},
		{
			title: 'Beaches',
			description: '10 Tours From',
			price: '150$',
			image: '/images/tour-3.jpg',
			icon: FaUmbrellaBeach,
		},
		{
			title: 'Hiking',
			description: '4 Tours From',
			price: '250$',
			image: '/images/tour-5.jpg',
			icon: FaHiking,
		},
		{
			title: 'Cruises',
			description: '8 Tours From',
			price: '750$',
			image: '/images/tour-4.jpg',
			icon: FaShip,
		},
	];

	return (
		<section className='bg-[#f9f4ef] py-[80px] px-[15px] relative'>
			<Image
				src='/images/leaf.png'
				width={227}
				height={317}
				alt='leaf'
				className='absolute top-0 right-0'
			></Image>
			<Image
				src='/images/chair.png'
				width={232}
				height={221}
				alt='chair'
				className='absolute bottom-[130px] left-0 hidden lg:block'
			></Image>

			<Shell>
				<div className='mb-[60px] flex lg:block flex-col justify-center items-center'>
					<Subtitle>Plan your trip</Subtitle>
					<div className='flex flex-col lg:flex-row justify-between items-center lg:items-end'>
						<Slide direction='up'>
							<h3 className='mb-3 lg:mb-0 font-poppins font-bold text-[32px] lg:text-[50px] max-w-full lg:max-w-[455px] text-center lg:text-left'>
								Let us plan you a perfect Holiday
							</h3>
						</Slide>

						<Button className='z-10 gap-3 bg-transparent border border-[#db834e] text-black hover:bg-[#db834e] hover:text-[white]'>
							Explore Our Tours <FaArrowRightLong />
						</Button>
					</div>
				</div>
				<div className='grid grid-cols-2 lg:grid-cols-5 gap-5'>
					{tourTypes.map((item, idx) => (
						<div key={idx} className='group relative'>
							<div className='rounded-[150px] overflow-hidden p-1 flex flex-col justify-center items-center  transition-all ease-in'>
								<Image
									src={item.image}
									width={234}
									height={310}
									alt='tour'
									className='rounded-[150px] transition-transform duration-500 ease-in-out group-hover:scale-110 object-cover'
								/>
							</div>

							<div className='absolute w-[80px] h-[80px] bg-white rounded-full text-[#db834e] flex justify-center items-center bottom-[60px]  left-1/2 transform transition-all ease-in -translate-x-1/2 group-hover:bg-[#db834e] group-hover:text-white'>
								<item.icon size={30} />
							</div>

							<div className='flex flex-col justify-center items-center mt-11'>
								<h4 className='font-poppins font-medium text-xl tracking-wider'>
									{item.title}
								</h4>
								<p className='font-poppins font-normal text-sm text-[#999999] tracking-wider'>
									{item.description}
									<span className='font-bold text-[#db834e] ml-1'>
										{item.price}
									</span>
								</p>
							</div>
						</div>
					))}
				</div>
			</Shell>
		</section>
	);
};

export default HolidayPlan;
