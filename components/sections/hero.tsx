'use client';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useEffect } from 'react';
import { Slide } from 'react-awesome-reveal';
import { FaArrowRightLong } from 'react-icons/fa6';

const Hero = () => {
	useEffect(() => {
		const handleScroll = () => {
			const scrollPosition = window.pageYOffset;
			const parallax1 = document.getElementById('parallax-1');
			const parallax2 = document.getElementById('parallax-2');
			const parallaxImage = document.getElementById('parallax-image');

			if (parallax1 && parallax2) {
				parallax1.style.transform = `translateX(${scrollPosition * 0.5}px)`;
				parallax2.style.transform = `translateX(-${scrollPosition * 0.5}px)`;
			}

			if (parallaxImage && window.innerWidth >= 768) {
				parallaxImage.style.transform = `translate(-50%, ${
					scrollPosition * 0.5
				}px)`;
			} else if (parallaxImage && window.innerWidth < 768) {
				parallaxImage.style.transform = `translate(-50%, 0)`;
			}
		};

		window.addEventListener('scroll', handleScroll);

		return () => {
			window.removeEventListener('scroll', handleScroll);
		};
	}, []);

	return (
		<section className='bg-hero-bg bg-black bg-center bg-cover w-full h-[calc(100vh+50px)] lg:h-[calc(100vh+380px)] pt-[210px] lg:pt-[150px] overflow-hidden'>
			<div className='max-w-[1370px] mx-auto relative'>
				<div id='parallax-1'>
					<Slide direction='left' triggerOnce={true}>
						<h1 className='text-white font-bold text-[45px] lg:text-[120px] mb-2 lg:mb-7'>
							Unforgettable
						</h1>
					</Slide>
					<p className='font-thea font-normal text-4xl lg:text-6xl text-[#db834e] ml-[100px]'>
						Travel
					</p>
				</div>

				<div
					id='parallax-image'
					className='z-10 absolute top-[30px] 2xl:top-[110px] left-1/2 transform -translate-x-1/2'
				>
					<Image
						src='/images/hero-overlay.png'
						width={408}
						height={698}
						alt='hero-overlay'
						className='scale-150 lg:scale-100'
					/>
				</div>

				<div
					id='parallax-2'
					className='absolute right-[0px] lg:right-[170px] top-[110px] lg:top-[150px]'
				>
					<Slide direction='right' triggerOnce={true}>
						<h1 className='text-white font-bold text-[45px] lg:text-[120px]'>
							Experiences
						</h1>
					</Slide>
				</div>

				<div className='w-[310px] right-[120px] absolute bottom-[-180px] hidden lg:block'>
					<h3 className='text-xl font-medium text-white mb-5'>
						Find amazing things to do.{' '}
						<span className='font-bold'>Anytime, anywhere.</span>
					</h3>
					<Button className='gap-3'>
						Explore Our Tours <FaArrowRightLong />
					</Button>
				</div>
			</div>
		</section>
	);
};

export default Hero;
