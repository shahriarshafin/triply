'use client';

import Shell from '@/components/shell';
import Subtitle from '@/components/subtitle';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Slide } from 'react-awesome-reveal';
import { FaCity, FaRegMoneyBill1, FaWineGlassEmpty } from 'react-icons/fa6';
import { PiHandArrowDownFill } from 'react-icons/pi';

const LovingTrips = () => {
	return (
		<section className='bg-[#fff] py-[80px] px-[15px] relative'>
			<div className='w-full max-w-[1300px] mx-auto'>
				<div className='grid grid-cols-1 lg:grid-cols-5'>
					<div className='col-span-3'>
						<Image
							src='/images/earth.png'
							width={737}
							height={740}
							alt='earth'
						/>
					</div>
					<div className='col-span-2'>
						<div className='mb-5'>
							<Subtitle>Make it memorable</Subtitle>

							<Slide direction='up'>
								<h3 className='font-poppins my-5 leading-[50px] font-bold text-[32px] lg:text-[50px] max-w-full lg:max-w-[440px] text-left'>
									We create the trips you love
								</h3>
							</Slide>

							<p className='text-[#666666] text-base font-poppins font-normal'>
								We take the best of what we’ve learned over our 25 years of
								experience as luxury travel agents and bring it all together to
								create bespoke luxury travel experiences.
							</p>
						</div>
						<div className='space-y-3'>
							<div className='bg-white rounded-[20px] flex-col lg:flex-row  shadow-[0_0_50px_10px_rgba(0_,0_,0_,.05)] hover:shadow-[0px_8px_24px_rgba(149,_157,_165,_0.2)] transition-all ease-in p-[35px] flex items-center gap-8'>
								<FaWineGlassEmpty
									size={50}
									className='text-[#db834e] flex-shrink-0'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Best Tours</h2>
									<p className='text-[#666666] text-sm font-normal'>
										A strict screening process ensures that we only offer the
										best tours and trip packages.
									</p>
								</div>
							</div>
							<div className='bg-white rounded-[20px] flex-col lg:flex-row  shadow-[0_0_50px_10px_rgba(0_,0_,0_,.05)] hover:shadow-[0px_8px_24px_rgba(149,_157,_165,_0.2)] transition-all ease-in p-[35px] flex items-center gap-8'>
								<FaRegMoneyBill1
									size={50}
									className='text-[#db834e] flex-shrink-0'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Best Price</h2>
									<p className='text-[#666666] text-sm font-normal'>
										We guarantee you the best price. Found a lower price? We
										will match it.
									</p>
								</div>
							</div>
							<div className='bg-white rounded-[20px] flex-col lg:flex-row  shadow-[0_0_50px_10px_rgba(0_,0_,0_,.05)] hover:shadow-[0px_8px_24px_rgba(149,_157,_165,_0.2)] transition-all ease-in p-[35px] flex items-center gap-8'>
								<PiHandArrowDownFill
									size={50}
									className='text-[#db834e] flex-shrink-0'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Free Cancellation</h2>
									<p className='text-[#666666] text-sm font-normal'>
										We understand how important flexibility is right now, just
										one click and its done!
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default LovingTrips;
