import Attractions from '@/components/sections/attractions';
import FeaturedTrips from '@/components/sections/featured-trips';
import Hero from '@/components/sections/hero';
import HolidayPlan from '@/components/sections/holiday-plan';
import LovingTrips from '@/components/sections/loving-trips';
import Testimonials from '@/components/sections/testimonials';
import Trending from '@/components/sections/trending';
export default function Home() {
	return (
		<main>
			<Hero />
			<HolidayPlan />
			<LovingTrips />
			<FeaturedTrips />
			<Attractions />
			<Trending />
			<Testimonials />
			<div className='h-[990vh]'></div>
		</main>
	);
}
