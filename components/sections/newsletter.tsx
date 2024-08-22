const Newsletter = () => {
	return (
		<section className='px-[15px] flex flex-col justify-center items-center border-t bg-[#fff] py-[80px]'>
			<h3 className='font-poppins font-bold text-[40px]'>
				Sign up for our newsletter
			</h3>
			<p className='font-poppins font-normal text-[16px] text-[#666666]'>
				Save up to 50% on tours and trips. Get instant access to lower prices.
			</p>
			<form className='w-full lg:w-[600px] mt-7 shadow-[0_0_30px_rgba(0,_0,_0,_.05)]'>
				<div className='flex space-x-4'>
					<div className='flex rounded-md overflow-hidden w-full'>
						<input
							placeholder='Enter your email'
							type='email'
							className='px-4  w-full rounded-md rounded-r-none'
							required
						/>
						<button className='bg-[#db834e] text-white px-6 text-sm font-semibold py-4 rounded-r-md'>
							Subscribe
						</button>
					</div>
				</div>
			</form>
		</section>
	);
};

export default Newsletter;
