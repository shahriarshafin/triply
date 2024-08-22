'use client';
import React, { useEffect, useState } from 'react';
import { IoIosArrowUp } from 'react-icons/io';

const ScrollToTop = () => {
	const [isVisible, setIsVisible] = useState(false);

	const toggleVisibility = () => {
		if (window.scrollY > 300) {
			setIsVisible(true);
		} else {
			setIsVisible(false);
		}
	};

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: 'smooth',
		});
	};

	useEffect(() => {
		window.addEventListener('scroll', toggleVisibility);
		return () => window.removeEventListener('scroll', toggleVisibility);
	}, []);

	return (
		<div className='fixed bottom-4 right-4 hidden lg:block'>
			{isVisible && (
				<button
					onClick={scrollToTop}
					className='bg-[#db834e] flex justify-center items-center size-[46px] text-white p-2 rounded-full shadow-[0_0_15px_rgba(0,_0,_0,_.4)]  hover:bg-[#9e5d35] transition duration-300'
				>
					<IoIosArrowUp size={18} />
				</button>
			)}
		</div>
	);
};

export default ScrollToTop;
