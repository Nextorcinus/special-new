export const RESOURCES = {
	// Resources
	Meat: {
		id: "meat",
		label: "Meat",
		icon: "/icons/meat.webp",
	},
	Wood: {
		id: "wood",
		label: "Wood",
		icon: "/icons/wood.webp",
	},
	Coal: {
		id: "coal",
		label: "Coal",
		icon: "/icons/coal.webp",
	},
	Iron: {
		id: "iron",
		label: "Iron",
		icon: "/icons/iron.webp",
	},
	Steel: {
		id: "steel",
		label: "Steel",
		icon: "/icons/steel.webp",
	},

	// Fire Crystal
	Crystal: {
		id: "fire-crystal",
		label: "Fire Crystal",
		icon: "/icons/crystal.webp",
	},
	Shard: {
		id: "shard",
		label: "Shard",
		icon: "/icons/fire_crystal_shard.webp",
	},
	RFC: {
		id: "refined",
		label: "Refined Fire Crystal",
		icon: "/icons/rfc.webp",
	},

	// Chief Gear
	Plans: {
		id: "design-plans",
		label: "Design Plans",
		icon: "/icons/design-plan.webp",
	},
	Polish: {
		id: "polishing",
		label: "Polishing Solution",
		icon: "/icons/polishing-solution.webp",
	},
	Alloy: {
		id: "hardened-alloy",
		label: "Hardened Alloy",
		icon: "/icons/hardened-alloy.webp",
	},
	Amber: {
		id: "lunar-amber",
		label: "Lunar Amber",
		icon: "/icons/amber.webp",
	},

	// Chief Charm
	Guide: {
		id: "guide",
		label: "Guide",
		icon: "/icons/charm-guide.webp",
	},
	Design: {
		id: "design",
		label: "Design",
		icon: "/icons/charm-design.webp",
	},
	Jewel: {
		id: "jewel",
		label: "Secret Charm",
		icon: "/icons/charm-secret.webp",
	},

	// Pets
	PetFood: {
		id: "pet-food",
		label: "Pet Food",
		icon: "/icons/pet-food.webp",
	},
	TamingManual: {
		id: "taming-manual",
		label: "Taming Manual",
		icon: "/icons/taming-manual.webp",
	},
	EnergizingPotion: {
		id: "energizing-potion",
		label: "Energizing Potion",
		icon: "/icons/energizing-potion.webp",
	},
	StrengtheningSerum: {
		id: "strengthening-serum",
		label: "Strengthening Serum",
		icon: "/icons/strengthening-serum.webp",
	},

	// Experts
	Compass: {
		id: "expert-compass",
		label: "Compass",
		icon: "/icons/compass.webp",
	},
	FieryHeart: {
		id: "expert-fiery-heart",
		label: "Fiery Heart",
		icon: "/icons/fiery-heart.webp",
	},
	SailOfConquest: {
		id: "expert-sail-of-conquest",
		label: "Sail of Conquest",
		icon: "/icons/sail-of-conquest.webp",
	},
	GeneralSigils: {
		id: "expert-general-sigils",
		label: "General Sigils",
		icon: "/icons/sigils.webp",
	},
	BooksOfKnowledge: {
		id: "expert-books-of-knowledge",
		label: "Books of Knowledge",
		icon: "/icons/books.webp",
	},
	LearningSpeedup: {
		id: "expert-learning-speedup",
		label: "Learning Speedup",
		icon: "/icons/learning_speedup.webp",
	},
} as const;

export type ResourceKey = keyof typeof RESOURCES;

export const RESOURCE_KEYS = Object.keys(RESOURCES) as ResourceKey[];
