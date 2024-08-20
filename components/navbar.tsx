'use client';

import Link from 'next/link';
import * as React from 'react';

import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
	navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa6';
import Shell from './shell';
import Sidebar from './sidebar';

const tourComponents = [
	{
		title: 'Destinations',
		href: '/destinations',
		description: 'Explore women-friendly destinations across the globe.',
	},
	{
		title: 'Travel Guides',
		href: '/guides',
		description: 'Find guides for solo female travelers.',
	},
	{
		title: 'Travel Tips',
		href: '/tips',
		description: 'Tips for safe and fun travels.',
	},
	{
		title: 'Travel Stories',
		href: '/stories',
		description: 'Read inspiring travel stories.',
	},
	{
		title: 'Travel Gear',
		href: '/gear',
		description: 'Essential gear recommendations',
	},
];

const destinationComponents = [
	{
		title: 'Top Spots',
		href: '/top-spots',
		description: 'Explore our top picks for female-friendly destinations.',
	},
	{
		title: 'Hidden Gems',
		href: '/hidden-gems',
		description: 'Discover lesser-known yet beautiful places.',
	},
	{
		title: 'City Breaks',
		href: '/city-breaks',
		description: 'Perfect urban escapes for women.',
	},
];

const blogComponents = [
	{
		title: 'Community Stories',
		href: '/stories',
		description: 'Inspiring travel stories from women worldwide.',
	},
	{
		title: 'Travel Gear',
		href: '/gear',
		description: 'Essential gear recommendations for female travelers.',
	},
	{
		title: 'Wellness Retreats',
		href: '/retreats',
		description: 'Wellness retreats for relaxation and rejuvenation.',
	},
	{
		title: 'Travel Tips',
		href: '/tips',
		description: 'Tips for safe and fun travels.',
	},
	{
		title: 'Travel Guides',
		href: '/guides',
		description: 'Find guides',
	},
];

const pageComponents = [
	{
		title: 'About Us',
		href: '/about',
		description: 'Learn more about our mission.',
	},
	{
		title: 'FAQs',
		href: '/faqs',
		description: 'Frequently Asked Questions.',
	},
	{
		title: 'Terms of Service',
		href: '/terms',
		description: 'Our terms and conditions.',
	},
];

export default function Navbar() {
	return (
		<div className='w-full px-8 h-[130px] flex justify-center absolute'>
			<div className='gap-6 flex justify-between items-center w-full max-w-[1290px]'>
				<div className='flex items-center gap-16'>
					<Link href='/' className='items-center space-x-2 lg:flex'>
						<Image
							src='/images/logo.svg'
							width={130}
							height={200}
							alt='Wander Woman'
						/>
						<span className='sr-only'>Home</span>
					</Link>

					<NavigationMenu className='hidden lg:flex'>
						<NavigationMenuList className='gap-6'>
							<NavigationMenuItem>
								<Link href='/docs' legacyBehavior passHref>
									<NavigationMenuLink
										className={
											navigationMenuTriggerStyle() +
											` !bg-transparent text-white text-base hover:text-[#db834e]`
										}
									>
										<span className='text-base'>Home</span>
									</NavigationMenuLink>
								</Link>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger className='!bg-transparent text-white text-base hover:text-[#db834e]'>
									Tour
								</NavigationMenuTrigger>
								<NavigationMenuContent>
									<ul className='grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]'>
										{tourComponents.map((component) => (
											<ListItem
												key={component.title}
												title={component.title}
												href={component.href}
											>
												{component.description}
											</ListItem>
										))}
									</ul>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger className='!bg-transparent text-white text-base hover:text-[#db834e]'>
									Destination
								</NavigationMenuTrigger>
								<NavigationMenuContent>
									<ul className='grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]'>
										{destinationComponents.map((component) => (
											<ListItem
												key={component.title}
												title={component.title}
												href={component.href}
											>
												{component.description}
											</ListItem>
										))}
									</ul>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger className='!bg-transparent text-white text-base hover:text-[#db834e]'>
									Blog
								</NavigationMenuTrigger>
								<NavigationMenuContent>
									<ul className='grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]'>
										{blogComponents.map((component) => (
											<ListItem
												key={component.title}
												title={component.title}
												href={component.href}
											>
												{component.description}
											</ListItem>
										))}
									</ul>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<NavigationMenuTrigger className='!bg-transparent text-white text-base hover:text-[#db834e]'>
									Page
								</NavigationMenuTrigger>
								<NavigationMenuContent>
									<ul className='grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]'>
										{pageComponents.map((component) => (
											<ListItem
												key={component.title}
												title={component.title}
												href={component.href}
											>
												{component.description}
											</ListItem>
										))}
									</ul>
								</NavigationMenuContent>
							</NavigationMenuItem>

							<NavigationMenuItem>
								<Link href='/docs' legacyBehavior passHref>
									<NavigationMenuLink
										className={
											navigationMenuTriggerStyle() +
											` !bg-transparent text-white text-base hover:text-[#db834e]`
										}
									>
										<span className='text-base'>Contact</span>
									</NavigationMenuLink>
								</Link>
							</NavigationMenuItem>
						</NavigationMenuList>
					</NavigationMenu>
				</div>
				<div className=''>
					<div className='hidden lg:flex items-center gap-6'>
						<Link href={'#'}>
							<FaFacebook
								className='text-white hover:text-[#db834e] transition ease-in'
								size={18}
							/>
						</Link>
						<Link href={'#'}>
							<FaTwitter
								className='text-white hover:text-[#db834e] transition ease-in'
								size={18}
							/>
						</Link>
						<Link href={'#'}>
							<FaInstagram
								className='text-white hover:text-[#db834e] transition ease-in'
								size={18}
							/>
						</Link>
					</div>

					<div className='flex lg:hidden'>
						<Sidebar />
					</div>
				</div>
			</div>
		</div>
	);
}

const ListItem = React.forwardRef<
	React.ElementRef<'a'>,
	React.ComponentPropsWithoutRef<'a'>
>(({ className, title, children, ...props }, ref) => {
	return (
		<li>
			<NavigationMenuLink asChild>
				<a
					ref={ref}
					className={cn(
						'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
						className
					)}
					{...props}
				>
					<div className='text-sm font-medium leading-none'>{title}</div>
					<p className='line-clamp-2 text-sm leading-snug text-muted-foreground'>
						{children}
					</p>
				</a>
			</NavigationMenuLink>
		</li>
	);
});
ListItem.displayName = 'ListItem';
