import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { MdOutlineKeyboardArrowRight } from 'react-icons/md';
import { RiMenu3Line } from 'react-icons/ri';

export default function Sidebar() {
	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button
					variant='outline'
					className='bg-transparent hover:bg-transparent p-4 '
				>
					<RiMenu3Line size={20} className='text-white' />
				</Button>
			</SheetTrigger>
			<SheetContent side={'left'}>
				<SheetHeader>
					<SheetTitle className='pb-6'>
						<Link href='/' className=''>
							<Image
								src='/images/logo.svg'
								width={130}
								height={200}
								alt='Wander Woman'
							/>
							<span className='sr-only'>Home</span>
						</Link>
					</SheetTitle>

					<Link href='/' className='font-medium text-left mt-5'>
						Home
					</Link>
					<Accordion type='single' collapsible className='w-full'>
						<AccordionItem value='item-2'>
							<AccordionTrigger>Tour</AccordionTrigger>
							<AccordionContent className='text-left space-y-4'>
								<Link href='/destinations' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>Destinations</p>
								</Link>
								<Link href='/guides' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>Travel Guides</p>
								</Link>
								<Link href='/tips' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>Travel Tips</p>
								</Link>
							</AccordionContent>
						</AccordionItem>

						<AccordionItem value='item-3'>
							<AccordionTrigger>Destination</AccordionTrigger>
							<AccordionContent className='text-left space-y-4'>
								<Link href='/top-spots' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>Top Spots</p>
								</Link>
								<Link href='/hidden-gems' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>Hidden Gems</p>
								</Link>
								<Link href='/city-breaks' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>City Breaks</p>
								</Link>
							</AccordionContent>
						</AccordionItem>

						<AccordionItem value='item-4'>
							<AccordionTrigger>Blog</AccordionTrigger>
							<AccordionContent className='text-left space-y-4'>
								<Link href='/stories' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} />{' '}
									<p>Community Stories</p>
								</Link>
								<Link href='/gear' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>Travel Gear</p>
								</Link>
								<Link href='/retreats' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} />{' '}
									<p>Wellness Retreats</p>
								</Link>
							</AccordionContent>
						</AccordionItem>

						<AccordionItem value='item-5'>
							<AccordionTrigger>Page</AccordionTrigger>
							<AccordionContent className='text-left space-y-4'>
								<Link href='/about' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>About Us</p>
								</Link>
								<Link href='/faqs' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} /> <p>FAQs</p>
								</Link>
								<Link href='/terms' className='flex items-center'>
									<MdOutlineKeyboardArrowRight size={20} />{' '}
									<p>Terms of Service</p>
								</Link>
							</AccordionContent>
						</AccordionItem>
					</Accordion>

					<Link href='/contact' className='font-medium text-left'>
						Contact
					</Link>
				</SheetHeader>
			</SheetContent>
		</Sheet>
	);
}
