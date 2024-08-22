'use client';

import Shell from '@/components/shell';
import {
	Carousel,
	CarouselContent,
	CarouselDots,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import { Slide } from 'react-awesome-reveal';

import Subtitle from '@/components/subtitle';
import Image from 'next/image';
import { FaRegUser, FaStar } from 'react-icons/fa';

const Trending = () => {
	const places = [
		{
			name: 'University of Southern California',
			image: '/images/place-1.jpg',
			price: 500,
		},
		{
			name: 'Santorini Island Sunset View',
			image: '/images/place-2.jpg',
			price: 750,
		},
		{
			name: 'Mount Fuji Adventure Tour',
			image: '/images/place-3.jpg',
			price: 1200,
		},
		{
			name: 'Great Wall of China Trek',
			image: '/images/place-4.jpg',
			price: 900,
		},
		{
			name: 'Machu Picchu Exploration Journey',
			image: '/images/place-5.jpg',
			price: 1500,
		},
		{
			name: 'Paris Eiffel Tower Experience',
			image: '/images/place-6.jpg',
			price: 1100,
		},
		{
			name: 'Serengeti Safari Wildlife Adventure',
			image: '/images/place-7.jpg',
			price: 1300,
		},
		{
			name: 'Sydney Opera House Visit Tour',
			image: '/images/place-8.jpg',
			price: 950,
		},
	];

	return (
		<section className={`bg-[#fff] py-[80px] relative mx-auto w-full`}>
			<Shell>
				<div className='text-center -mb-6'>
					<Subtitle>Hot right now</Subtitle>

					<Slide direction='up'>
						<h3 className='font-poppins mt-5 leading-[50px] font-bold text-[32px] lg:text-[50px]'>
							Top Trending
						</h3>
					</Slide>
				</div>

				<Carousel
					className='w-full'
					opts={{
						align: 'center',
						loop: true,
					}}
				>
					<CarouselContent className=''>
						{places.map((feat, index) => (
							<CarouselItem key={index} className='md:basis-1/2 lg:basis-1/4'>
								<div className='relative isolate flex flex-col justify-end overflow-hidden rounded-2xl px-8 pb-8 pt-40 w-full h-[400px] mx-auto mt-24 group'>
									<Image
										width={820}
										height={520}
										src={feat.image}
										alt='University of Southern California'
										className='absolute inset-0 h-full w-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-110'
									/>
									<div className='absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 transition-all duration-500 ease-in-out group-hover:via-gray-900/60 group-hover:from-gray-900' />
									<div className='z-10 flex gap-1 text-green-500'>
										<FaStar size={15} />
										<FaStar size={15} />
										<FaStar size={15} />
										<FaStar size={15} />
										<FaStar size={15} />
									</div>
									<h3 className='z-10 my-3 text-xl font-medium text-white'>
										{feat.name}
									</h3>
									<p className='z-10 font-medium text-sm text-[#999]'>
										From
										<span className='block font-bold text-xl text-[#db834e]'>
											${feat.price}
										</span>
									</p>
								</div>
							</CarouselItem>
						))}
					</CarouselContent>
					<CarouselDots className='flex justify-center mt-8 items-center' />
				</Carousel>
			</Shell>
		</section>
	);
};

export default Trending;
