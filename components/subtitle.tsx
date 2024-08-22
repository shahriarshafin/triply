'use client';
import { Fade } from 'react-awesome-reveal';

const Subtitle = ({ children }: any) => {
	return (
		<Fade
			delay={500}
			cascade
			damping={0.08}
			className='font-thea font-normal lg:text-3xl text-[22px] text-[#db834e]'
		>
			{children}
		</Fade>
	);
};

export default Subtitle;
