'use client';

import Autoplay from 'embla-carousel-autoplay';
import { MapPin } from 'lucide-react';
import Image from 'next/image';
import { Slide } from 'react-awesome-reveal';
import { FaRegUser, FaStar } from 'react-icons/fa';
import { FaArrowRightLong } from 'react-icons/fa6';
import { IoCalendarOutline } from 'react-icons/io5';

import Subtitle from '@/components/subtitle';
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from '@/components/ui/carousel';

const FeaturedTrips = () => {
	const trips = [
		{
			image: '/images/place-1.jpg',
			title: 'Mountain Adventure',
			location: 'Colorado, USA',
			days: 7,
			guests: 4,
			price: 1500,
		},
		{
			image: '/images/place-2.jpg',
			title: 'Beach Paradise Getaway',
			location: 'Maldives',
			days: 10,
			guests: 2,
			price: 3000,
		},
		{
			image: '/images/place-3.jpg',
			title: 'Cultural Escape Journey',
			location: 'Kyoto, Japan',
			days: 6,
			guests: 8,
			price: 2200,
		},
		{
			image: '/images/place-4.jpg',
			title: 'City Lights Tour',
			location: 'New York, USA',
			days: 3,
			guests: 6,
			price: 1800,
		},
		{
			image: '/images/place-5.jpg',
			title: 'Safari Adventure',
			location: 'Nairobi, Kenya',
			days: 8,
			guests: 5,
			price: 2500,
		},
		{
			image: '/images/place-6.jpg',
			title: 'Desert Expedition',
			location: 'Dubai, UAE',
			days: 5,
			guests: 3,
			price: 2000,
		},
		{
			image: '/images/place-7.jpg',
			title: 'Northern Lights Experience',
			location: 'Reykjavik, Iceland',
			days: 4,
			guests: 7,
			price: 2400,
		},
		{
			image: '/images/place-8.jpg',
			title: 'Rainforest Retreat Adventure',
			location: 'Amazon, Brazil',
			days: 9,
			guests: 5,
			price: 2700,
		},
	];

	return (
		<section className={`bg-[#fff] pb-[80px] relative mx-auto w-full`}>
			<div className='mb-10 text-center'>
				<Subtitle>Make it memorable</Subtitle>

				<Slide direction='up'>
					<h3 className='font-poppins my-5 leading-[50px] font-bold text-[32px] lg:text-[50px]'>
						Featured Trips
					</h3>
				</Slide>
			</div>

			<Carousel
				className='w-full'
				plugins={[
					Autoplay({
						delay: 3000,
						stopOnInteraction: false,
					}),
				]}
				opts={{
					align: 'center',
					loop: true,
				}}
			>
				<CarouselContent className=''>
					{trips.map((feat, index) => (
						<CarouselItem key={index} className='basis-3/4 lg:basis-[30%] '>
							<div className='max-w-sm bg-white border border-gray-200 rounded-[20px] shadow relative group'>
								<div className='overflow-hidden bg-[#db834e] rounded-[20px]'>
									<Image
										className='rounded-[20px] opacity-1 group-hover:opacity-45 transition-all ease-in group-hover:scale-110'
										src={feat.image}
										alt=''
										width={820}
										height={520}
									/>
								</div>

								<div className='absolute rounded-[5px] bg-white py-[13px] px-[19px] w-[calc(100%-40px)] shadow left-1/2 transform -translate-x-1/2 top-[220px]'>
									<div className='flex justify-between items-center w-full'>
										<div className='flex items-center gap-3 text-sm'>
											<p className='flex items-center gap-1'>
												<IoCalendarOutline />
												{feat.days} days
											</p>
											<p className='flex items-center gap-1'>
												<FaRegUser /> {feat.guests}
											</p>
										</div>
										<div className='flex text-[#db834e] group-hover:text-green-500'>
											<FaStar />
											<FaStar />
											<FaStar />
											<FaStar />
											<FaStar />
										</div>
									</div>
								</div>

								<div className='p-5 mt-5'>
									<a href='#'>
										<h5 className='mb-2 text-xl tracking-tight group-hover:text-[#db834e] font-medium'>
											{feat.title}
										</h5>
									</a>
									<p className='mb-3 text-[#999] flex items-center'>
										<MapPin size={15} />{' '}
										<span className='ms-1 font-medium text-sm'>
											{feat.location}
										</span>
									</p>
									<hr className='my-5' />
									<div className='flex items-center justify-between'>
										<p className='font-medium text-sm text-[#999]'>
											From
											<span className='block font-bold text-xl text-[#db834e]'>
												${feat.price}
											</span>
										</p>

										<div className='flex items-center gap-2 text-sm font-bold'>
											Explore <FaArrowRightLong className='text-[#db834e]' />
										</div>
									</div>
								</div>
							</div>
						</CarouselItem>
					))}
				</CarouselContent>
				{/* <CarouselPrevious />
				<CarouselNext /> */}
			</Carousel>
		</section>
	);
};

export default FeaturedTrips;
