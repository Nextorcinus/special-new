export type NavigationGroup = "chief" | "heroes" | "development";

export type NavigationItem = {
	id: string;
	title: string;
	icon: string;
	href: string;
	group?: NavigationGroup;
};

export const NAVIGATION: NavigationItem[] = [
	// Chief
	{
		id: "charm",
		title: "Chief Charm",
		icon: "/category/chief-charm.webp",
		href: "/charm",
		group: "chief",
	},
	{
		id: "gear",
		title: "Chief Gear",
		icon: "/category/chief-gear.webp",
		href: "/gear",
		group: "chief",
	},

	// Heroes
	{
		id: "heroes",
		title: "Heroes List",
		icon: "/category/heroes.webp",
		href: "/heroes",
		group: "heroes",
	},
	{
		id: "experts",
		title: "Heroes Expert",
		icon: "/category/heroes-expert.webp",
		href: "/experts",
		group: "heroes",
	},

	// Development
	{
		id: "buildings",
		title: "Buildings",
		icon: "/category/building-upgrade.webp",
		href: "/buildings",
		group: "development",
	},
	{
		id: "research",
		title: "Research",
		icon: "/category/research.webp",
		href: "/research",
		group: "development",
	},
	{
		id: "pets",
		title: "Pets",
		icon: "/category/pet-building.webp",
		href: "/pets",
		group: "development",
	},

	// Other
	{
		id: "troops",
		title: "Troops",
		icon: "/category/troops-assistant.webp",
		href: "/troops",
	},
	{
		id: "war-academy",
		title: "War Academy",
		icon: "/category/war-academy.webp",
		href: "/war-academy",
	},
	{
		id: "rfc",
		title: "RFC",
		icon: "/icons/crystal-laboratory.webp",
		href: "/rfc",
	},
	{
		id: "widget",
		title: "Widget",
		icon: "/category/widget.webp",
		href: "/widget",
	},
	{
		id: "state",
		title: "State",
		icon: "/category/state-age.webp",
		href: "/state",
	},

	// Calculations
	{
		id: "calculations",
		title: "Calculations",
		icon: "/category/calc-points.webp",
		href: "/calculations",
	},
];
