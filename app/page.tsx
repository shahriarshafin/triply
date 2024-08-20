import Hero from '@/components/sections/hero';
import HolidayPlan from '@/components/sections/holiday-plan';
import LovingTrips from '@/components/sections/loving-trips';
export default function Home() {
	return (
		<main>
			<Hero />
			<HolidayPlan />
			<LovingTrips />
			<div className='h-[990vh]'></div>
		</main>
	);
}
