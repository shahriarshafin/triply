import Shell from '@/components/shell';
import Image from 'next/image';
import { FaStar } from 'react-icons/fa';
const Testimonials = () => {
	return (
		<section
			className={`bg-[#f9f4ef] bg-testimonials bg-cover bg-left-bottom py-[80px] relative mx-auto w-full`}
		>
			<Shell>
				<div className='grid grid-cols-1 lg:grid-cols-3 '>
					<div className='space-y-2 mb-3'>
						<p className='font-thea font-normal lg:text-3xl text-[22px] text-[#db834e]'>
							Testimonials
						</p>

						<h3 className='font-poppins leading-[50px] font-bold text-[32px] lg:text-[50px] max-w-full lg:max-w-[440px] text-left'>
							What our Travelers are saying
						</h3>
					</div>
					<div className='col-span-2 flex justify-between items-center gap-8'>
						<div className='p-[50px] rounded-[20px] bg-white'>
							<div className='z-10 flex gap-1 mb-5  text-[#db834e]'>
								<FaStar size={13} />
								<FaStar size={13} />
								<FaStar size={13} />
								<FaStar size={13} />
								<FaStar size={13} />
							</div>
							<p className='font-poppins text-xl font-medium'>
								“Six days of cycling on and off road, tough but super enjoyable
								and interesting. Lucky to have a great group and tour guide,
								Alfonso.”{' '}
							</p>

							<hr className='my-5' />

							<div className='flex-col lg:flex-row flex items-center gap-5'>
								<Image
									src={'/images/people-2.jpg'}
									width={60}
									height={60}
									alt=''
									className='rounded-full'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Catherine bannatyne</h2>
									<p className='text-[#999999] text-sm font-normal'>
										NEW YORK, USA
									</p>
								</div>
							</div>
						</div>
						{/* .... */}
						<div className='p-[50px] rounded-[20px] bg-white hidden lg:block'>
							<div className='z-10 flex gap-1 mb-5  text-[#db834e]'>
								<FaStar size={13} />
								<FaStar size={13} />
								<FaStar size={13} />
								<FaStar size={13} />
								<FaStar size={13} />
							</div>
							<p className='font-poppins text-xl font-medium'>
								“My first visit to Croatia and I wasn’t disappointed. The
								coastline are beautiful, lovely blue clear waters and great
								weather.”
							</p>

							<hr className='my-5' />

							<div className='flex-col lg:flex-row flex items-center gap-5'>
								<Image
									src={'/images/people-1.jpg'}
									width={60}
									height={60}
									alt=''
									className='rounded-full'
								/>
								<div className='text-center lg:text-left'>
									<h2 className='font-medium text-lg'>Sean Pearson</h2>
									<p className='text-[#999999] text-sm font-normal'>
										PARIS, FRANCE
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

export default Testimonials;
