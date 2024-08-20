import Hero from '@/components/sections/hero';
import HolidayPlan from '@/components/sections/holiday-plan';
export default function Home() {
	return (
		<main>
			<Hero />
			<HolidayPlan />
			<div className='h-[990vh]'></div>
		</main>
	);
}
