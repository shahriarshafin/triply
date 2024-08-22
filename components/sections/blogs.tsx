'use client';

import Shell from '@/components/shell';
import Subtitle from '@/components/subtitle';
import { MapPin } from 'lucide-react';
import Image from 'next/image';
import { Slide } from 'react-awesome-reveal';
import { FaRegUser, FaStar } from 'react-icons/fa';
import { FaArrowRightLong } from 'react-icons/fa6';
import { IoCalendarOutline } from 'react-icons/io5';

const Blogs = () => {
	return (
		<section className={`bg-[#fff] py-[80px] relative mx-auto w-full`}>
			<Shell>
				<div className='mb-10 text-center'>
					<Subtitle>Recent post</Subtitle>

					<Slide direction='up'>
						<h3 className='font-poppins my-5 leading-[50px] font-bold text-[32px] lg:text-[50px]'>
							Latest Travel Guides
						</h3>
					</Slide>
				</div>
				<div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
					{/* Blog Post 1 */}
					<div className='w-full rounded-[20px] relative group'>
						<div className='overflow-hidden bg-gray-900 rounded-[20px]'>
							<Image
								className='rounded-[20px] opacity-1 group-hover:opacity-45 transition-all ease-in group-hover:scale-110'
								src='/images/blog-1.jpg'
								alt='Top 10 Best Places to Visit in London'
								width={820}
								height={520}
							/>
						</div>

						<div className='space-y-3'>
							<div className='flex items-center w-full gap-5 mt-5'>
								<div className='bg-[#db834e] px-[10px] py-[2px] font-medium text-xs rounded-[3px] text-white'>
									COMPANY INSIGHT
								</div>
								<div className='flex items-center gap-5 text-sm'>
									<p className='flex items-center gap-1'>
										<IoCalendarOutline className='text-[#cccccc]' />
										<span className='text-[#db834e]'> 22 Aug, 2024</span>
									</p>
									<p className='flex items-center gap-1'>
										<FaRegUser className='text-[#cccccc]' />
										<span className='text-[#db834e]'> admin</span>
									</p>
								</div>
							</div>

							<h5 className='text-2xl tracking-tight group-hover:text-[#db834e] font-medium'>
								Top 10 Best Places to Visit in London
							</h5>

							<p className='text-[#999] font-normal text-md'>
								Discover the iconic landmarks and hidden gems of London. Explore
								the best of the city. London is a city that is rich in history
								and ...
							</p>

							<div className='flex items-center justify-between'>
								<div className='flex items-center gap-2 text-sm font-bold'>
									Read more <FaArrowRightLong className='text-[#db834e]' />
								</div>
							</div>
						</div>
					</div>

					{/* Blog Post 2 */}
					<div className='w-full rounded-[20px] relative group hidden lg:block'>
						<div className='overflow-hidden bg-gray-900 rounded-[20px]'>
							<Image
								className='rounded-[20px] opacity-1 group-hover:opacity-45 transition-all ease-in group-hover:scale-110'
								src='/images/blog-2.jpg'
								alt='Exploring the Wonders of Paris'
								width={820}
								height={520}
							/>
						</div>

						<div className='space-y-3'>
							<div className='flex items-center w-full gap-5 mt-5'>
								<div className='bg-[#db834e] px-[10px] py-[2px] font-medium text-xs rounded-[3px] text-white'>
									TRAVEL TIPS
								</div>
								<div className='flex items-center gap-5 text-sm'>
									<p className='flex items-center gap-1'>
										<IoCalendarOutline className='text-[#cccccc]' />
										<span className='text-[#db834e]'> 15 Aug, 2024</span>
									</p>
									<p className='flex items-center gap-1'>
										<FaRegUser className='text-[#cccccc]' />
										<span className='text-[#db834e]'> admin</span>
									</p>
								</div>
							</div>

							<h5 className='text-2xl tracking-tight group-hover:text-[#db834e] font-medium'>
								Exploring the Wonders of Paris - A Guide
							</h5>

							<p className='text-[#999] font-normal text-md'>
								A guide to the best experiences in the City of Lights. Discover
								the best of Paris. Paris is a city that is rich in history which
								is...
							</p>

							<div className='flex items-center justify-between'>
								<div className='flex items-center gap-2 text-sm font-bold'>
									Read more <FaArrowRightLong className='text-[#db834e]' />
								</div>
							</div>
						</div>
					</div>

					{/* Blog Post 3 */}
					<div className='w-full rounded-[20px] relative group hidden lg:block'>
						<div className='overflow-hidden bg-gray-900 rounded-[20px]'>
							<Image
								className='rounded-[20px] opacity-1 group-hover:opacity-45 transition-all ease-in group-hover:scale-110'
								src='/images/blog-3.jpg'
								alt='Adventure in the Alps'
								width={820}
								height={520}
							/>
						</div>

						<div className='space-y-3'>
							<div className='flex items-center w-full gap-5 mt-5'>
								<div className='bg-[#db834e] px-[10px] py-[2px] font-medium text-xs rounded-[3px] text-white'>
									ADVENTURE
								</div>
								<div className='flex items-center gap-5 text-sm'>
									<p className='flex items-center gap-1'>
										<IoCalendarOutline className='text-[#cccccc]' />
										<span className='text-[#db834e]'> 10 Aug, 2024</span>
									</p>
									<p className='flex items-center gap-1'>
										<FaRegUser className='text-[#cccccc]' />
										<span className='text-[#db834e]'> admin</span>
									</p>
								</div>
							</div>

							<h5 className='text-2xl tracking-tight group-hover:text-[#db834e] font-medium'>
								Adventure in the Alps - A Thrilling Experience
							</h5>

							<p className='text-[#999] font-normal text-md'>
								Thrilling adventures in the majestic Alps mountain range of
								Europe - a must-visit destination for adventure seekers.
							</p>

							<div className='flex items-center justify-between'>
								<div className='flex items-center gap-2 text-sm font-bold'>
									Read more <FaArrowRightLong className='text-[#db834e]' />
								</div>
							</div>
						</div>
					</div>
				</div>
			</Shell>
		</section>
	);
};

export default Blogs;
