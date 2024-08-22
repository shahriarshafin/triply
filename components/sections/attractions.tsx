'use client';

import Shell from '@/components/shell';
import Subtitle from '@/components/subtitle';
import Image from 'next/image';
import { Fade, Slide } from 'react-awesome-reveal';
import { FaArrowRightLong } from 'react-icons/fa6';
import { Button } from '../ui/button';

const Attractions = () => {
	return (
		<section className='bg-[#f9f4ef] py-[80px] mt-[200px] px-[15px] relative'>
			<Image
				src='/images/leaf.png'
				width={227}
				height={317}
				alt='leaf'
				className='absolute top-0 left-0 transform -scale-x-100'
			></Image>
			<Shell>
				<div className='relative z-10 bg-attractions -mt-[250px] px-24 py-8 rounded-[20px] bg-center bg-cover w-full lg:min-h-[350px] min-h-[450px] flex flex-col lg:flex-row lg:justify-between items-center'>
					<div className='mb-5'>
						<Fade
							className='font-thea font-normal lg:text-3xl text-[22px] text-[#ffde2e] mb-5'
							delay={500}
							cascade
							damping={0.08}
						>
							Explore the best of
						</Fade>

						<h3 className='text-white font-poppins mb-5 leading-[50px] font-bold text-[32px] lg:text-[50px] max-w-full lg:max-w-[440px] text-left'>
							Trekking Tour with Experts
						</h3>
					</div>
					<div className=''>
						<div className='relative size-44 bg-[#ffde2e] rounded-full text-center flex flex-col items-center justify-center'>
							<div className='-mt-9'>
								<p className='font-medium text-sm '>03 to 10 nights</p>
								<p className='font-bold font-poppins text-2xl'>PACKAGES</p>
							</div>
							<Button className='gap-3 mt-5 absolute bottom-[0px]'>
								Explore Our Tours <FaArrowRightLong />
							</Button>
						</div>
					</div>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-3 mt-20 gap-0 lg:gap-10'>
					<div className='flex flex-col lg:block justify-center items-center space-y-6 mb-10'>
						<Subtitle>Destination</Subtitle>
						<div className='max-w-full lg:max-w-[400px] text-center lg:text-left'>
							<Slide direction='up'>
								<h3 className='font-poppins font-bold text-[32px] lg:text-[50px] '>
									Top Attractions
								</h3>
							</Slide>
							<p className='text-[#999999] text-base font-poppins font-normal'>
								Book your trip when it is perfectly designed and customized,
								just for you.
							</p>
						</div>

						<Button className='gap-3'>
							All Destination <FaArrowRightLong />
						</Button>
					</div>
					<div className='flex gap-32 col-span-2'>
						<div className='space-y-8'>
							<div className='flex-col lg:flex-row flex items-center gap-5'>
								<Image
									src={'/images/attractions-1.jpg'}
									width={90}
									height={90}
									alt=''
									className='rounded-[10px]'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Eiffel Tower</h2>
									<p className='text-[#999999] text-sm font-normal'>
										8 Tours and Activities
									</p>
								</div>
							</div>
							<div className='flex-col lg:flex-row flex items-center gap-5'>
								<Image
									src={'/images/attractions-2.jpg'}
									width={90}
									height={90}
									alt=''
									className='rounded-[10px]'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Colosseum</h2>
									<p className='text-[#999999] text-sm font-normal'>
										6 Tours and Activities
									</p>
								</div>
							</div>
							<div className='flex-col lg:flex-row flex items-center gap-5'>
								<Image
									src={'/images/attractions-3.jpg'}
									width={90}
									height={90}
									alt=''
									className='rounded-[10px]'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Statue of Liberty</h2>
									<p className='text-[#999999] text-sm font-normal'>
										7 Tours and Activities
									</p>
								</div>
							</div>
						</div>
						<div className='space-y-8'>
							<div className='flex-col lg:flex-row flex items-center gap-5'>
								<Image
									src={'/images/attractions-4.jpg'}
									width={90}
									height={90}
									alt=''
									className='rounded-[10px]'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Niagara Falls</h2>
									<p className='text-[#999999] text-sm font-normal'>
										19 Tours and Activities
									</p>
								</div>
							</div>
							<div className='flex-col lg:flex-row flex items-center gap-5'>
								<Image
									src={'/images/attractions-5.jpg'}
									width={90}
									height={90}
									alt=''
									className='rounded-[10px]'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>National Park</h2>
									<p className='text-[#999999] text-sm font-normal'>
										16 Tours and Activities
									</p>
								</div>
							</div>
							<div className='flex-col lg:flex-row flex items-center gap-5'>
								<Image
									src={'/images/attractions-6.jpg'}
									width={90}
									height={90}
									alt=''
									className='rounded-[10px]'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Antelope Canyon</h2>
									<p className='text-[#999999] text-sm font-normal'>
										18 Tours and Activities
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</Shell>
		</section>
	);
};

export default Attractions;
