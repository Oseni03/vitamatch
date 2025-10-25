"use client";

import type React from "react";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ShoppingCart, Info, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

// Real product data from the provided JSON
const products = {
	multivitamins: [
		{
			id: "mv1",
			name: "MaryRuth's Liquid Multivitamin for Women",
			description:
				"Liquid multivitamin with Lustriva for hair growth, skin health, and overall wellness. Peach mango flavor.",
			price: 52.97,
			image: "/placeholder.svg?height=200&width=200",
			tags: [
				"female_under30",
				"female_30to50",
				"female_over50",
				"hair_growth",
				"skin_health",
			],
			score: 0,
			dosage: "As directed",
			benefits: [
				"Supports hair growth",
				"Improves skin texture",
				"Provides essential daily nutrients",
			],
			ingredients:
				"Vitamin C, B-complex vitamins, Vitamin D3, Chromium Picolinate, Biotin, Methylated Folate, Magnesium Biotinate, Lustriva",
		},
		{
			id: "mv2",
			name: "Nature's Bounty Multivitamin Supplement with Antioxidants",
			description:
				"Complete multivitamin with antioxidants like Vitamin C and E for overall health.",
			price: 18.49,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["general_wellness", "immune_support"],
			score: 0,
			dosage: "2 tablets daily",
			benefits: [
				"Supports immune health",
				"Provides antioxidant support",
				"Contributes to overall well-being",
			],
			ingredients:
				"Vitamin A, Vitamin C, Vitamin D, Vitamin E, B Vitamins, Zinc, Selenium, Manganese",
		},
		{
			id: "mv3",
			name: "Centrum Multivitamin Multimineral Supplement with Antioxidants",
			description:
				"Daily multivitamin for adults with key antioxidants and essential nutrients.",
			price: 28.49,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["general_wellness", "immune_support"],
			score: 0,
			dosage: "1 tablet daily",
			benefits: [
				"Supports immune function",
				"Provides essential vitamins and minerals",
				"With antioxidants",
			],
			ingredients:
				"Vitamin A, Vitamin C, Vitamin D3, Vitamin E, B Vitamins, Zinc, Selenium, Lutein",
		},
		{
			id: "mv4",
			name: "Centrum Multivitamin Multimineral Supplement",
			description:
				"Daily multivitamin for adults with essential vitamins and minerals.",
			price: 20.99,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["general_wellness"],
			score: 0,
			dosage: "1 tablet daily",
			benefits: [
				"Supports daily nutritional needs",
				"Provides essential vitamins and minerals",
			],
			ingredients:
				"Vitamin A, Vitamin C, Vitamin D3, Vitamin E, B Vitamins, Calcium, Iron, Zinc",
		},
		{
			id: "mv5",
			name: "Men's Health Formula Multivitamin",
			description:
				"Multivitamin specifically formulated for men's health needs.",
			price: 24.99,
			image: "/placeholder.svg?height=200&width=200",
			tags: [
				"male_under30",
				"male_30to50",
				"male_over50",
				"general_wellness",
			],
			score: 0,
			dosage: "As directed",
			benefits: [
				"Supports men's overall health",
				"Provides essential vitamins and minerals",
			],
			ingredients:
				"Vitamin A, Vitamin C, Vitamin D, Vitamin E, B Vitamins, Zinc, Selenium, Lycopene",
		},
	],
	vitaminD: [
		{
			id: "vd1",
			name: "NatureWise Vitamin D3 5000 IU",
			description:
				"Vitamin D3 supplement in cold-pressed organic olive oil for immune support and bone health.",
			price: 24.99,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["general_wellness", "immune_support", "bone_health"],
			score: 0,
			dosage: "1 mini softgel daily with food",
			benefits: [
				"Supports immune function",
				"Promotes healthy muscle function",
				"Aids in calcium absorption for bone health",
			],
			ingredients:
				"Vitamin D3 (as Cholecalciferol) 125 mcg (5000 IU), Organic Extra Virgin Olive Oil",
		},
		{
			id: "vd2",
			name: "Sports Research Vegan Vitamin D3 + K2",
			description:
				"Vegan certified D3 from lichen and K2 from fermented chickpeas with MCT oil for enhanced absorption. Supports bone and immune health.",
			price: 23.95,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["vegan", "bone_health", "immune_support"],
			score: 0,
			dosage: "1 veggie softgel daily with food",
			benefits: [
				"Supports calcium absorption",
				"Directs calcium to bones",
				"Promotes immune system health",
			],
			ingredients:
				"Vitamin D3 (as Vegan Cholecalciferol from Lichen) 5000 IU, Vitamin K2 (as MK-7 from fermented chickpeas) 100 mcg, Coconut MCT Oil",
		},
		{
			id: "vd3",
			name: "Nature Made Vitamin D3 1000 IU Softgels",
			description:
				"Vitamin D3 supplement to support bone, teeth, muscle, and immune health.",
			price: 14.99,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["bone_health", "immune_support", "muscle_health"],
			score: 0,
			dosage: "1 softgel daily with a meal",
			benefits: [
				"Helps support strong bones",
				"Supports a healthy immune system",
				"Aids in muscle function",
			],
			ingredients:
				"Vitamin D3 (as Cholecalciferol) 25 mcg (1000 IU), Soybean Oil, Gelatin, Glycerin",
		},
	],
	minerals: [
		{
			id: "min1",
			name: "Pure Encapsulations Magnesium Glycinate",
			description:
				"Highly bioavailable magnesium glycinate to support heart health, muscle contractions, and metabolism.",
			price: 43.0,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["heart_health", "muscle_function", "metabolism"],
			score: 0,
			dosage: "1-4 capsules daily with food",
			benefits: [
				"Supports cardiovascular health",
				"Aids in muscle relaxation",
				"Contributes to energy production",
			],
			ingredients: "Magnesium (as magnesium glycinate) 133 mg",
		},
		{
			id: "min2",
			name: "Nature's Bounty Magnesium Supplement",
			description:
				"Magnesium supplement to support nerve, muscle, heart health, and energy metabolism.",
			price: 10.49,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["muscle_health", "heart_health", "energy_levels"],
			score: 0,
			dosage: "1 tablet daily, preferably with a meal",
			benefits: [
				"Supports nerve and muscle function",
				"Helps maintain heart health",
				"Aids in energy metabolism",
			],
			ingredients:
				"Magnesium (as Magnesium Oxide) 250 mg, Vegetable Cellulose, Dicalcium Phosphate, Vegetable Stearic Acid",
		},
		{
			id: "min3",
			name: "Magnesium Breakthrough Supplement",
			description:
				"Full spectrum magnesium supplement with 7 forms of magnesium for stress, sleep, and muscle recovery.",
			price: 40.0,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["stress_management", "sleep_quality", "muscle_recovery"],
			score: 0,
			dosage: "2 capsules daily",
			benefits: [
				"Supports relaxation and sleep",
				"Aids in muscle recovery",
				"Provides multiple forms of magnesium",
			],
			ingredients:
				"Magnesium Chelate, Magnesium Citrate, Magnesium Bisglycinate, Magnesium Malate, Magnesium Sucrosomial, Magnesium Taurate, Magnesium Orotate",
		},
		{
			id: "min4",
			name: "Nature Made High Absorption Magnesium Citrate",
			description:
				"Magnesium citrate supplement for easy absorption to support muscle relaxation, nerve, heart, and bone health.",
			price: 19.99,
			image: "/placeholder.svg?height=200&width=200",
			tags: [
				"muscle_health",
				"nerve_health",
				"heart_health",
				"bone_health",
			],
			score: 0,
			dosage: "2 tablets daily with water and a meal",
			benefits: [
				"Supports muscle relaxation",
				"Helps nerve and heart function",
				"Aids in bone health",
			],
			ingredients:
				"Magnesium (as Magnesium Citrate) 200 mg, Microcrystalline Cellulose, Croscarmellose Sodium, Hypromellose",
		},
		{
			id: "min5",
			name: "Double Wood Supplements Magnesium L-Threonate",
			description:
				"Magnesium L-Threonate supplement to support cognitive function and memory.",
			price: 29.95,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["brain_health", "focus"],
			score: 0,
			dosage: "3 capsules daily",
			benefits: [
				"Supports cognitive function",
				"May improve memory",
				"Easily absorbed form of magnesium",
			],
			ingredients: "Magnesium L-Threonate 144 mg",
		},
	],
	specialtySupplements: [
		{
			id: "ss1",
			name: "Probiotics 60 Billion CFU",
			description:
				"Probiotic supplement with Lactobacillus Acidophilus for digestive health.",
			price: 25.99,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["digestive_health"],
			score: 0,
			dosage: "1 capsule daily",
			benefits: ["Supports gut health", "Aids digestion"],
			ingredients:
				"Lactobacillus Acidophilus and other probiotic strains (60 Billion CFU)",
		},
		{
			id: "ss2",
			name: "Nutricost Creatine Monohydrate Micronized Powder",
			description:
				"Micronized creatine monohydrate powder for strength and endurance. Unflavored.",
			price: 27.0,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["muscle_growth", "performance"],
			score: 0,
			dosage: "5 grams per serving, scoop included",
			benefits: [
				"Supports muscle strength",
				"Enhances athletic performance",
				"Micronized for easy mixing",
			],
			ingredients: "Creatine Monohydrate",
		},
		{
			id: "ss3",
			name: "Vital Proteins Collagen Peptides Unflavored",
			description:
				"Unflavored collagen peptides from grass-fed, pasture-raised bovine to support healthy hair, skin, nails, bones, and joints.",
			price: 44.0,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["hair_skin_nails", "bone_health", "joint_support"],
			score: 0,
			dosage: "1-2 scoops daily",
			benefits: [
				"Supports healthy skin",
				"Promotes strong nails",
				"Aids in joint health",
			],
			ingredients: "Bovine Hide Collagen Peptides",
		},
		{
			id: "ss4",
			name: "Vital Proteins Collagen Peptides Pasture-Raised",
			description:
				"Collagen peptides sourced from pasture-raised bovine hides to support joint health, energy, and healthy skin, hair, and nails. Unflavored.",
			price: 50.97,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["hair_skin_nails", "joint_support", "energy"],
			score: 0,
			dosage: "1 scoop daily",
			benefits: [
				"Aids in reducing joint pain",
				"Provides an energy boost",
				"Promotes healthy skin and hair",
			],
			ingredients:
				"Pasture-Raised, Grass-Fed Bovine Hide Collagen Peptides",
		},
		{
			id: "ss5",
			name: "Optimum Nutrition Micronized Creatine Monohydrate Powder",
			description:
				"100% pure micronized creatine monohydrate powder to support muscle strength and performance. Unflavored.",
			price: 27.99,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["muscle_strength", "performance"],
			score: 0,
			dosage: "1 rounded teaspoon (3g) daily",
			benefits: [
				"Increases physical performance during high-intensity exercise",
				"Supports muscle strength and power",
				"Micronized for easy mixing",
			],
			ingredients: "Creatine Monohydrate",
		},
		{
			id: "ss6",
			name: "Physicians Choice Probiotics for Women with Prebiotics",
			description:
				"Probiotics for women with 50 Billion CFU and 6 unique strains, plus organic prebiotics and cranberry extract for digestive, UT, and feminine health.",
			price: 21.57,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["female_health", "digestive_health", "uti_support"],
			score: 0,
			dosage: "1 capsule daily",
			benefits: [
				"Supports vaginal health",
				"Promotes digestive balance",
				"Aids urinary tract health",
			],
			ingredients:
				"Lactobacillus acidophilus, Lactobacillus rhamnosus, Lactobacillus reuteri, Lactobacillus fermentum, Bifidobacterium lactis, Bifidobacterium infantis, Organic Prebiotic Blend, Cranberry Extract, D-Mannose",
		},
		{
			id: "ss7",
			name: "NatureWise Vitamin D3 5000 IU Function Cold-Pressed Organic Olive Oil",
			description:
				"Vitamin D3 5000 IU in cold-pressed organic olive oil for immune support, healthy muscle function, and bone health.",
			price: 19.99,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["immune_support", "muscle_health", "bone_health"],
			score: 0,
			dosage: "1 softgel daily with food",
			benefits: [
				"Supports immune system health",
				"Maintains healthy muscle function",
				"Promotes bone health",
			],
			ingredients:
				"Vitamin D3 (as Cholecalciferol) 125 mcg (5000 IU), Organic Extra Virgin Olive Oil",
		},
		{
			id: "ss8",
			name: "Nordic Naturals Ultimate Omega SoftGels",
			description:
				"High-intensity omega-3 fish oil with lemon flavor to support heart, brain, and joint health.",
			price: 23.09,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["heart_health", "brain_health", "joint_health"],
			score: 0,
			dosage: "2 softgels daily with food",
			benefits: [
				"Supports a healthy heart",
				"Promotes brain and nervous system function",
				"Helps maintain joint mobility",
			],
			ingredients:
				"Purified Deep Sea Fish Oil (from anchovies and sardines), Softgel (gelatin, glycerin, water, natural lemon flavor), Natural Lemon Flavor, d-alpha Tocopherol (antioxidant)",
		},
		{
			id: "ss9",
			name: "WEEM Hair Skin Nails Gummies",
			description:
				"Vegan, plant-based gummies with Biotin, Vitamins A, C, E, B-complex, Zinc, and Folic Acid for hair, skin, and nail health. Raspberry flavor.",
			price: 29.95,
			image: "/placeholder.svg?height=200&width=200",
			tags: ["hair_skin_nails", "vegan"],
			score: 0,
			dosage: "One gummy twice per day",
			benefits: [
				"Promotes overall hair growth",
				"Strengthens nails",
				"Hydrates skin",
			],
			ingredients:
				"Vitamin A (Palmitate), Vitamin C (Ascorbic Acid), Vitamin E, Vitamin B6, Folic Acid, Vitamin B12, Biotin, Pantothenic acid, Zinc, Coconut Oil",
		},
		{
			id: "ss10",
			name: "Garden of Life Dr. Formulated Probiotics Once Daily Women's",
			description:
				"Once daily probiotic for women with 50 Billion CFU and 16 probiotic strains with organic prebiotics for digestive, vaginal, and immune health. Dairy-free and shelf-stable.",
			price: 29.74,
			image: "/placeholder.svg?height=200&width=200",
			tags: [
				"female_health",
				"digestive_health",
				"immune_support",
				"vegan",
			],
			score: 0,
			dosage: "1 capsule daily",
			benefits: [
				"Supports digestive health",
				"Helps maintain vaginal health and pH balance",
				"Promotes immune function",
			],
			ingredients:
				"Lactobacillus reuteri, Lactobacillus fermentum, and 14 other probiotic strains (50 Billion CFU), Organic Prebiotic Fiber Blend",
		},
	],
};

// Product bundles based on health profiles and the real products
const productBundles = [
	{
		id: "bundle1",
		name: "Immune Support Bundle",
		description:
			"Complete immune support package with multivitamin and vitamin D.",
		tags: ["immune_support", "general_wellness"],
		products: ["mv2", "vd1"],
		discount: 0.15, // 15% discount
	},
	{
		id: "bundle2",
		name: "Women's Health Bundle",
		description:
			"Comprehensive support for women's health needs including hair, skin, and overall wellness.",
		tags: [
			"female_under30",
			"female_30to50",
			"female_over50",
			"hair_growth",
			"skin_health",
		],
		products: ["mv1", "ss9", "ss6"],
		discount: 0.12, // 12% discount
	},
	{
		id: "bundle3",
		name: "Bone & Joint Health Bundle",
		description:
			"Support for bone health and joint comfort with vitamin D and collagen.",
		tags: ["bone_health", "joint_support", "muscle_health"],
		products: ["vd1", "ss3", "min4"],
		discount: 0.1, // 10% discount
	},
	{
		id: "bundle4",
		name: "Sleep & Stress Relief Bundle",
		description:
			"Nutritional support for better sleep quality and stress management.",
		tags: ["stress_management", "sleep_quality"],
		products: ["min3"],
		discount: 0.1, // 10% discount
	},
	{
		id: "bundle5",
		name: "Plant-Based Wellness Bundle",
		description:
			"Complete nutritional support for those following a vegan diet.",
		tags: ["vegan", "general_wellness"],
		products: ["vd2", "ss9"],
		discount: 0.15, // 15% discount
	},
	{
		id: "bundle6",
		name: "Active Lifestyle Bundle",
		description:
			"Nutritional support for physically active individuals to support recovery and performance.",
		tags: ["muscle_strength", "performance", "muscle_growth"],
		products: ["ss2", "ss5", "min2"],
		discount: 0.12, // 12% discount
	},
	{
		id: "bundle7",
		name: "Digestive Health Bundle",
		description:
			"Complete support for optimal digestive function and gut health.",
		tags: ["digestive_health"],
		products: ["ss1", "ss10"],
		discount: 0.1, // 10% discount
	},
	{
		id: "bundle8",
		name: "Heart & Brain Health Bundle",
		description: "Support for cardiovascular and cognitive health.",
		tags: ["heart_health", "brain_health"],
		products: ["min1", "ss8", "min5"],
		discount: 0.12, // 12% discount
	},
];

// Email capture state
type EmailCaptureState = "not_shown" | "showing" | "completed";

export default function ResultsPage() {
	const searchParams = useSearchParams();
	const [recommendations, setRecommendations] = useState({
		multivitamins: [...products.multivitamins],
		vitaminD: [...products.vitaminD],
		minerals: [...products.minerals],
		specialtySupplements: [...products.specialtySupplements],
		bundles: [] as any[],
	});
	const [cart, setCart] = useState<string[]>([]);
	const [emailCaptureState, setEmailCaptureState] =
		useState<EmailCaptureState>("showing");
	const [email, setEmail] = useState("");
	const [userProfile, setUserProfile] = useState<Record<string, any>>({});

	useEffect(() => {
		// Skip if we're still in email capture phase
		if (emailCaptureState !== "completed") return;

		// Parse answers from URL parameters
		const answers: Record<string, any> = {};

		// Convert searchParams to a stable object to avoid infinite loops
		const paramsEntries = Array.from(searchParams.entries());

		// Only process if we have parameters and haven't processed them yet
		if (paramsEntries.length > 0 && Object.keys(userProfile).length === 0) {
			for (const [key, value] of paramsEntries) {
				// Handle array values (from checkboxes)
				if (value.startsWith("[") && value.endsWith("]")) {
					try {
						answers[key] = JSON.parse(value);
					} catch {
						answers[key] = [value]; // Fallback if parsing fails
					}
				} else {
					// Regular string values
					answers[key] = value;
				}
			}

			// Save user profile for analytics and personalization
			setUserProfile(answers);

			// Track analytics event
			trackEvent("quiz_completed", { answers });

			// Map quiz answers to product tags for better matching
			const tagMappings: Record<string, string[]> = {
				// Health goals mappings
				general_wellness: ["general_wellness"],
				immune_support: ["immune_support"],
				bone_health: ["bone_health"],
				energy_levels: ["energy_levels", "energy"],
				stress_management: ["stress_management"],
				sleep_quality: ["sleep_quality"],

				// Age and gender mappings
				female_under30: ["female_under30", "female_health"],
				female_30to50: ["female_30to50", "female_health"],
				female_over50: ["female_over50", "female_health"],
				male_under30: ["male_under30"],
				male_30to50: ["male_30to50"],
				male_over50: ["male_over50"],

				// Diet type mappings
				vegan: ["vegan"],
				vegetarian: ["vegan"], // Vegetarians can use vegan products

				// Health conditions mappings
				bone_issues: ["bone_health", "joint_health", "joint_support"],
				immune_issues: ["immune_support"],
				fatigue: ["energy_levels", "energy"],
				digestive: ["digestive_health"],

				// Exercise mappings
				active: ["performance", "muscle_strength", "muscle_growth"],
				moderate: ["muscle_health", "performance"],

				// Sleep quality mappings
				poor: ["sleep_quality"],
				fair: ["sleep_quality"],

				// Additional tag mappings for new questions
				yes_hsn: ["hair_skin_nails", "hair_growth", "skin_health"],
				yes_muscle_joint: [
					"muscle_function",
					"muscle_strength",
					"joint_support",
					"joint_health",
				],
				yes_digestive: ["digestive_health"],
				yes_heart: ["heart_health"],
				yes_vegan: ["vegan"],
				no_vit_d: ["vd1", "vd2", "vd3"], // If not taking vitamin D, recommend it
				no_magnesium: ["min1", "min2", "min3", "min4", "min5"], // If not taking magnesium, recommend it
				no_omega3: ["ss8"], // If not taking omega-3, recommend it
				no_probiotics: ["ss1", "ss6", "ss10"], // If not taking probiotics, recommend it
				no_creatine: ["ss2", "ss5"], // If not taking creatine, recommend it
				moderately_active: ["muscle_health", "performance"],
				very_active: [
					"performance",
					"muscle_strength",
					"muscle_growth",
				],
			};

			// Score multivitamins
			const scoredMultivitamins = products.multivitamins
				.map((product) => {
					let score = 0;

					// Health goals matching (2 points each)
					if (
						answers.health_goals &&
						Array.isArray(answers.health_goals)
					) {
						answers.health_goals.forEach((goal: string) => {
							const mappedTags = tagMappings[goal] || [goal];
							mappedTags.forEach((tag) => {
								if (product.tags.includes(tag)) score += 2;
							});
						});
					}

					// Age and gender matching (3 points)
					if (answers.age_gender) {
						const mappedTags = tagMappings[answers.age_gender] || [
							answers.age_gender,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 3;
						});
					}

					// Diet type matching (2 points)
					if (answers.diet_type) {
						const mappedTags = tagMappings[answers.diet_type] || [
							answers.diet_type,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 2;
						});
					}

					// HSN matching (2 points)
					if (answers.hsn) {
						const mappedTags = tagMappings[answers.hsn] || [
							answers.hsn,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 2;
						});
					}

					// Muscle Joint matching (2 points)
					if (answers.muscle_joint) {
						const mappedTags = tagMappings[
							answers.muscle_joint
						] || [answers.muscle_joint];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 2;
						});
					}

					// Digestive matching (2 points)
					if (answers.digestive) {
						const mappedTags = tagMappings[answers.digestive] || [
							answers.digestive,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 2;
						});
					}

					// Heart matching (2 points)
					if (answers.heart) {
						const mappedTags = tagMappings[answers.heart] || [
							answers.heart,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 2;
						});
					}

					// Vegan matching (2 points)
					if (answers.vegan) {
						const mappedTags = tagMappings[answers.vegan] || [
							answers.vegan,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 2;
						});
					}

					// Health conditions matching (2 points each)
					if (
						answers.health_conditions &&
						Array.isArray(answers.health_conditions)
					) {
						answers.health_conditions.forEach(
							(condition: string) => {
								const mappedTags = tagMappings[condition] || [
									condition,
								];
								mappedTags.forEach((tag) => {
									if (product.tags.includes(tag)) score += 2;
								});
							}
						);
					}

					// Adjust scores based on specific focus areas
					if (answers.hair_skin_nails_focus === "yes_hsn") {
						if (
							product.tags.includes("hair_growth") ||
							product.tags.includes("skin_health")
						) {
							score += 3;
						}
					}

					if (
						answers.female_health === "yes_female" &&
						(product.tags.includes("female_under30") ||
							product.tags.includes("female_30to50") ||
							product.tags.includes("female_over50"))
					) {
						score += 3;
					}

					// Adjust for vegan preference
					if (
						answers.vegan_preference === "yes_vegan" &&
						!product.tags.includes("vegan")
					) {
						score -= 5; // Reduce score for non-vegan products if vegan is preferred
					}

					return { ...product, score };
				})
				.sort((a, b) => b.score - a.score);

			// Score vitamin D products
			const scoredVitaminD = products.vitaminD
				.map((product) => {
					let score = 0;

					// Sun exposure matching (key factor for Vitamin D - 3 points)
					if (answers.sun_exposure === "minimal") {
						score += 3; // Higher score for those with minimal sun exposure
					} else if (answers.sun_exposure === "moderate") {
						score += 2;
					} else if (answers.sun_exposure === "significant") {
						score += 1;
					}

					// Health goals matching (2 points each)
					if (
						answers.health_goals &&
						Array.isArray(answers.health_goals)
					) {
						answers.health_goals.forEach((goal: string) => {
							const mappedTags = tagMappings[goal] || [goal];
							mappedTags.forEach((tag) => {
								if (product.tags.includes(tag)) score += 2;
							});
						});
					}

					// Adjust scores based on current supplement usage
					if (answers.current_vitamin_d === "yes_vit_d") {
						score -= 10; // Significantly reduce score if already taking vitamin D
					}

					// Adjust for vegan preference
					if (
						answers.vegan_preference === "yes_vegan" &&
						!product.tags.includes("vegan")
					) {
						score -= 5; // Reduce score for non-vegan products if vegan is preferred
					}

					// Diet type matching (vegan option gets points for vegans)
					if (
						answers.diet_type === "vegan" &&
						product.tags.includes("vegan")
					) {
						score += 3;
					}

					// Health conditions matching (2 points each)
					if (
						answers.health_conditions &&
						Array.isArray(answers.health_conditions)
					) {
						answers.health_conditions.forEach(
							(condition: string) => {
								const mappedTags = tagMappings[condition] || [
									condition,
								];
								mappedTags.forEach((tag) => {
									if (product.tags.includes(tag)) score += 2;
								});
							}
						);
					}

					return { ...product, score };
				})
				.sort((a, b) => b.score - a.score);

			// Score minerals
			const scoredMinerals = products.minerals
				.map((product) => {
					let score = 0;

					// Health goals matching (2 points each)
					if (
						answers.health_goals &&
						Array.isArray(answers.health_goals)
					) {
						answers.health_goals.forEach((goal: string) => {
							const mappedTags = tagMappings[goal] || [goal];
							mappedTags.forEach((tag) => {
								if (product.tags.includes(tag)) score += 2;
							});
						});
					}

					// Health conditions matching (3 points each)
					if (
						answers.health_conditions &&
						Array.isArray(answers.health_conditions)
					) {
						answers.health_conditions.forEach(
							(condition: string) => {
								const mappedTags = tagMappings[condition] || [
									condition,
								];
								mappedTags.forEach((tag) => {
									if (product.tags.includes(tag)) score += 3;
								});
							}
						);
					}

					// Sleep quality matching (2 points)
					if (answers.sleep_quality) {
						const mappedTags = tagMappings[
							answers.sleep_quality
						] || [answers.sleep_quality];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 2;
						});
					}

					// Stress level matching (up to 3 points)
					if (
						answers.stress_level &&
						Number.parseInt(answers.stress_level) > 7 &&
						product.tags.includes("stress_management")
					) {
						score += 3;
					}

					// Adjust scores based on current supplement usage
					if (answers.current_magnesium === "yes_magnesium") {
						score -= 10; // Significantly reduce score if already taking magnesium
					}

					// Adjust for specific focus areas
					if (
						answers.heart_health_focus === "yes_heart" &&
						product.tags.includes("heart_health")
					) {
						score += 5;
					}

					if (
						answers.brain_health === "yes_brain" &&
						product.tags.includes("brain_health")
					) {
						score += 5;
					}

					// Adjust for vegan preference
					if (
						answers.vegan_preference === "yes_vegan" &&
						!product.tags.includes("vegan")
					) {
						score -= 5; // Reduce score for non-vegan products if vegan is preferred
					}

					return { ...product, score };
				})
				.sort((a, b) => b.score - a.score);

			// Score specialty supplements
			const scoredSpecialtySupplements = products.specialtySupplements
				.map((product) => {
					let score = 0;

					// Health goals matching (2 points each)
					if (
						answers.health_goals &&
						Array.isArray(answers.health_goals)
					) {
						answers.health_goals.forEach((goal: string) => {
							const mappedTags = tagMappings[goal] || [goal];
							mappedTags.forEach((tag) => {
								if (product.tags.includes(tag)) score += 2;
							});
						});
					}

					// Age and gender matching (3 points for gender-specific products)
					if (answers.age_gender) {
						const mappedTags = tagMappings[answers.age_gender] || [
							answers.age_gender,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 3;
							if (
								product.tags.includes("female_health") &&
								tag.includes("female")
							)
								score += 3;
						});
					}

					// Diet type matching (2 points)
					if (answers.diet_type) {
						const mappedTags = tagMappings[answers.diet_type] || [
							answers.diet_type,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 2;
						});
					}

					// Health conditions matching (3 points each)
					if (
						answers.health_conditions &&
						Array.isArray(answers.health_conditions)
					) {
						answers.health_conditions.forEach(
							(condition: string) => {
								const mappedTags = tagMappings[condition] || [
									condition,
								];
								mappedTags.forEach((tag) => {
									if (product.tags.includes(tag)) score += 3;
								});
							}
						);
					}

					// Exercise level matching (3 points for performance products if active)
					if (answers.exercise) {
						const mappedTags = tagMappings[answers.exercise] || [
							answers.exercise,
						];
						mappedTags.forEach((tag) => {
							if (product.tags.includes(tag)) score += 3;
						});
					}

					// Additional scoring for specific focus areas
					if (answers.hair_skin_nails_focus === "yes_hsn") {
						if (
							product.tags.includes("hair_skin_nails") ||
							product.tags.includes("hair_growth") ||
							product.tags.includes("skin_health")
						) {
							score += 5; // High priority for hair/skin/nail products if specifically requested
						}
					}

					if (answers.muscle_joint_support === "yes_muscle_joint") {
						if (
							product.tags.includes("muscle_function") ||
							product.tags.includes("muscle_strength") ||
							product.tags.includes("joint_support") ||
							product.tags.includes("joint_health")
						) {
							score += 5; // High priority for muscle/joint products if specifically requested
						}
					}

					if (
						answers.digestive_health_needs === "yes_digestive" &&
						product.tags.includes("digestive_health")
					) {
						score += 5; // High priority for digestive health products if specifically requested
					}

					if (
						answers.heart_health_focus === "yes_heart" &&
						product.tags.includes("heart_health")
					) {
						score += 5; // High priority for heart health products if specifically requested
					}

					// Adjust scores based on current supplement usage
					if (
						answers.current_vitamin_d === "yes_vit_d" &&
						(product.id === "vd1" ||
							product.id === "vd2" ||
							product.id === "vd3" ||
							product.id === "ss7")
					) {
						score -= 10; // Reduce score if already taking vitamin D
					}

					if (
						answers.current_magnesium === "yes_magnesium" &&
						(product.id === "min1" ||
							product.id === "min2" ||
							product.id === "min3" ||
							product.id === "min4" ||
							product.id === "min5")
					) {
						score -= 10; // Reduce score if already taking magnesium
					}

					if (
						answers.current_omega3 === "yes_omega3" &&
						product.id === "ss8"
					) {
						score -= 10; // Reduce score if already taking omega-3
					}

					if (
						answers.current_probiotics === "yes_probiotics" &&
						(product.id === "ss1" ||
							product.id === "ss6" ||
							product.id === "ss10")
					) {
						score -= 10; // Reduce score if already taking probiotics
					}

					if (
						answers.current_creatine === "yes_creatine" &&
						(product.id === "ss2" || product.id === "ss5")
					) {
						score -= 10; // Reduce score if already taking creatine
					}

					return { ...product, score };
				})
				.sort((a, b) => b.score - a.score);

			// Score bundles
			const scoredBundles = productBundles
				.map((bundle) => {
					let score = 0;
					let matchCount = 0;
					let totalTags = 0;

					// Count matching tags between user profile and bundle
					if (
						answers.health_goals &&
						Array.isArray(answers.health_goals)
					) {
						totalTags += answers.health_goals.length;
						answers.health_goals.forEach((goal: string) => {
							const mappedTags = tagMappings[goal] || [goal];
							mappedTags.forEach((tag) => {
								if (bundle.tags.includes(tag)) {
									score += 3;
									matchCount++;
								}
							});
						});
					}

					if (
						answers.health_conditions &&
						Array.isArray(answers.health_conditions)
					) {
						totalTags += answers.health_conditions.length;
						answers.health_conditions.forEach(
							(condition: string) => {
								const mappedTags = tagMappings[condition] || [
									condition,
								];
								mappedTags.forEach((tag) => {
									if (bundle.tags.includes(tag)) {
										score += 4;
										matchCount++;
									}
								});
							}
						);
					}

					if (answers.age_gender) {
						totalTags++;
						const mappedTags = tagMappings[answers.age_gender] || [
							answers.age_gender,
						];
						mappedTags.forEach((tag) => {
							if (bundle.tags.includes(tag)) {
								score += 3;
								matchCount++;
							}
							// Special case for female health
							if (
								bundle.tags.includes("female_health") &&
								tag.includes("female")
							) {
								score += 3;
								matchCount++;
							}
						});
					}

					if (answers.diet_type) {
						totalTags++;
						const mappedTags = tagMappings[answers.diet_type] || [
							answers.diet_type,
						];
						mappedTags.forEach((tag) => {
							if (bundle.tags.includes(tag)) {
								score += 3;
								matchCount++;
							}
						});
					}

					if (answers.sleep_quality) {
						totalTags++;
						const mappedTags = tagMappings[
							answers.sleep_quality
						] || [answers.sleep_quality];
						mappedTags.forEach((tag) => {
							if (bundle.tags.includes(tag)) {
								score += 2;
								matchCount++;
							}
						});
					}

					if (answers.exercise) {
						totalTags++;
						const mappedTags = tagMappings[answers.exercise] || [
							answers.exercise,
						];
						mappedTags.forEach((tag) => {
							if (bundle.tags.includes(tag)) {
								score += 2;
								matchCount++;
							}
						});
					}

					// Calculate match percentage
					const matchPercentage =
						totalTags > 0 ? (matchCount / totalTags) * 100 : 0;

					// Calculate bundle price and savings
					let bundlePrice = 0;
					let originalPrice = 0;
					const bundleProducts: any[] = [];

					bundle.products.forEach((productId) => {
						const product =
							products.multivitamins.find(
								(p) => p.id === productId
							) ||
							products.vitaminD.find((p) => p.id === productId) ||
							products.minerals.find((p) => p.id === productId) ||
							products.specialtySupplements.find(
								(p) => p.id === productId
							);

						if (product) {
							bundleProducts.push(product);
							originalPrice += product.price;
						}
					});

					bundlePrice = originalPrice * (1 - bundle.discount);
					const savings = originalPrice - bundlePrice;

					return {
						...bundle,
						score,
						matchPercentage: Math.round(matchPercentage),
						bundleProducts,
						originalPrice,
						bundlePrice,
						savings,
					};
				})
				.sort((a, b) => b.score - a.score)
				.filter((bundle) => bundle.score > 0); // Only show relevant bundles

			setRecommendations({
				multivitamins: scoredMultivitamins,
				vitaminD: scoredVitaminD,
				minerals: scoredMinerals,
				specialtySupplements: scoredSpecialtySupplements,
				bundles: scoredBundles,
			});
		}
	}, [searchParams, emailCaptureState, userProfile]);

	const handleAddToCart = (productId: string) => {
		setCart((prev) => [...prev, productId]);
		// Track analytics event
		trackEvent("add_to_cart", { productId });
	};

	const handleAddBundle = (bundleId: string) => {
		const bundle = recommendations.bundles.find((b) => b.id === bundleId);
		if (bundle) {
			setCart((prev) => [...prev, ...bundle.products]);
			// Track analytics event
			trackEvent("add_bundle_to_cart", { bundleId });
		}
	};

	const handleEmailSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		// In a real implementation, you would send this to your email marketing platform
		console.log("Email captured:", email);
		// Track analytics event
		trackEvent("email_captured", { email });
		// Show results
		setEmailCaptureState("completed");
	};

	// Simple analytics tracking function (placeholder)
	const trackEvent = (eventName: string, eventData: any) => {
		// In a real implementation, this would send data to your analytics platform
		console.log(`Analytics Event: ${eventName}`, eventData);
	};

	// If we're still in email capture phase, show the email form
	if (emailCaptureState === "showing") {
		return (
			<div className="container max-w-md py-16">
				<div className="text-center mb-8">
					<h1 className="text-2xl font-bold tracking-tight mb-2">
						Your Supplement Recommendations Are Ready!
					</h1>
					<p className="text-muted-foreground">
						Enter your email to receive your personalized vitamin,
						mineral, and supplement recommendations.
					</p>
				</div>

				<Card>
					<CardHeader>
						<CardTitle>Get Your Personalized Results</CardTitle>
						<CardDescription>
							We'll also send you a 10% discount code for your
							first purchase.
						</CardDescription>
					</CardHeader>
					<CardContent>
						<form onSubmit={handleEmailSubmit}>
							<div className="grid w-full items-center gap-4">
								<div className="flex flex-col space-y-1.5">
									<label
										htmlFor="email"
										className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
									>
										Email
									</label>
									<input
										id="email"
										type="email"
										required
										value={email}
										onChange={(e) =>
											setEmail(e.target.value)
										}
										className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
										placeholder="your.email@example.com"
									/>
								</div>
							</div>
							<Button type="submit" className="w-full mt-6">
								Show My Results
							</Button>
						</form>
					</CardContent>
					<CardFooter className="flex flex-col items-start text-xs text-muted-foreground">
						<p>
							By submitting, you agree to receive email marketing
							communications from us.
						</p>
						<p className="mt-2">
							We respect your privacy and will never share your
							information.
						</p>
					</CardFooter>
				</Card>
			</div>
		);
	}

	return (
		<div className="container max-w-4xl py-10">
			<div className="mb-8">
				<Link
					href="/quiz"
					className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary"
				>
					<ArrowLeft className="mr-1 h-4 w-4" />
					Back to Quiz
				</Link>
			</div>

			<div className="mb-8 text-center">
				<h1 className="text-3xl font-bold tracking-tight">
					Your Personalized Supplement Recommendations
				</h1>
				<p className="text-muted-foreground mt-2">
					Based on your answers, we've selected the best vitamins,
					minerals, and supplements for your unique needs.
				</p>
			</div>

			{/* Cart summary */}
			{cart.length > 0 && (
				<div className="mb-8">
					<Card className="bg-primary/5">
						<CardHeader className="pb-2">
							<div className="flex justify-between items-center">
								<CardTitle>Your Cart</CardTitle>
								<Badge variant="outline">
									{cart.length} items
								</Badge>
							</div>
						</CardHeader>
						<CardContent>
							<p className="text-sm">
								You've added {cart.length} items to your cart.
							</p>
						</CardContent>
						<CardFooter>
							<Button className="w-full">
								Proceed to Checkout
							</Button>
						</CardFooter>
					</Card>
				</div>
			)}

			{/* Recommended bundles section */}
			{recommendations.bundles.length > 0 && (
				<div className="mb-12">
					<h2 className="text-2xl font-bold mb-6">
						Recommended Supplement Bundles
					</h2>
					<div className="space-y-6">
						{recommendations.bundles.slice(0, 2).map((bundle) => (
							<Card
								key={bundle.id}
								className="overflow-hidden border-2 border-primary/20"
							>
								<CardHeader className="bg-primary/5 pb-2">
									<div className="flex justify-between items-center">
										<CardTitle>{bundle.name}</CardTitle>
										<Badge>
											{bundle.matchPercentage}% Match
										</Badge>
									</div>
									<CardDescription>
										{bundle.description}
									</CardDescription>
								</CardHeader>
								<CardContent className="pt-6">
									<div className="grid gap-4 md:grid-cols-3">
										{bundle.bundleProducts.map(
											(product: any) => (
												<div
													key={product.id}
													className="flex items-center space-x-2"
												>
													<div className="w-12 h-12 rounded bg-muted flex-shrink-0">
														<img
															src={
																product.image ||
																"/placeholder.svg"
															}
															alt={product.name}
															className="w-full h-full object-cover"
														/>
													</div>
													<div>
														<p className="text-sm font-medium">
															{product.name}
														</p>
														<p className="text-xs text-muted-foreground">
															$
															{product.price.toFixed(
																2
															)}
														</p>
													</div>
												</div>
											)
										)}
									</div>
									<div className="mt-6 bg-muted p-4 rounded-md">
										<div className="flex justify-between items-center">
											<div>
												<p className="text-sm font-medium">
													Bundle Price:
												</p>
												<p className="text-xs text-muted-foreground line-through">
													$
													{bundle.originalPrice.toFixed(
														2
													)}
												</p>
											</div>
											<div className="text-right">
												<p className="text-lg font-bold text-primary">
													$
													{bundle.bundlePrice.toFixed(
														2
													)}
												</p>
												<p className="text-xs text-primary">
													Save $
													{bundle.savings.toFixed(2)}{" "}
													(
													{Math.round(
														bundle.discount * 100
													)}
													% off)
												</p>
											</div>
										</div>
									</div>
								</CardContent>
								<CardFooter>
									<Button
										className="w-full"
										onClick={() =>
											handleAddBundle(bundle.id)
										}
										disabled={bundle.products.every(
											(id: any) => cart.includes(id)
										)}
									>
										{bundle.products.every((id: any) =>
											cart.includes(id)
										) ? (
											<>
												Added to Cart{" "}
												<Check className="ml-2 h-4 w-4" />
											</>
										) : (
											<>
												Add Bundle to Cart{" "}
												<ShoppingCart className="ml-2 h-4 w-4" />
											</>
										)}
									</Button>
								</CardFooter>
							</Card>
						))}
					</div>
				</div>
			)}

			<Tabs defaultValue="multivitamins" className="w-full">
				<TabsList className="grid w-full grid-cols-4">
					<TabsTrigger value="multivitamins">
						Multivitamins
					</TabsTrigger>
					<TabsTrigger value="vitaminD">Vitamin D</TabsTrigger>
					<TabsTrigger value="minerals">Minerals</TabsTrigger>
					<TabsTrigger value="specialty">Specialty</TabsTrigger>
				</TabsList>

				<TabsContent value="multivitamins" className="mt-6">
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{recommendations.multivitamins
							.slice(0, 3)
							.map((product) => (
								<Card
									key={product.id}
									className="overflow-hidden"
								>
									<div className="aspect-square w-full relative bg-muted">
										<img
											src={
												product.image ||
												"/placeholder.svg"
											}
											alt={product.name}
											className="object-cover w-full h-full"
										/>
										{product.score > 5 && (
											<Badge className="absolute top-2 right-2 bg-green-600">
												Best Match
											</Badge>
										)}
									</div>
									<CardHeader>
										<CardTitle>{product.name}</CardTitle>
										<CardDescription>
											${product.price.toFixed(2)}
										</CardDescription>
									</CardHeader>
									<CardContent>
										<p className="text-sm text-muted-foreground mb-4">
											{product.description}
										</p>

										<Accordion
											type="single"
											collapsible
											className="w-full"
										>
											<AccordionItem value="benefits">
												<AccordionTrigger className="text-sm">
													Benefits
												</AccordionTrigger>
												<AccordionContent>
													<ul className="list-disc pl-5 text-sm space-y-1">
														{product.benefits.map(
															(
																benefit,
																index
															) => (
																<li key={index}>
																	{benefit}
																</li>
															)
														)}
													</ul>
												</AccordionContent>
											</AccordionItem>
											<AccordionItem value="ingredients">
												<AccordionTrigger className="text-sm">
													Key Ingredients
												</AccordionTrigger>
												<AccordionContent>
													<p className="text-sm">
														{product.ingredients}
													</p>
												</AccordionContent>
											</AccordionItem>
											<AccordionItem value="dosage">
												<AccordionTrigger className="text-sm">
													Recommended Usage
												</AccordionTrigger>
												<AccordionContent>
													<p className="text-sm">
														{product.dosage}
													</p>
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									</CardContent>
									<CardFooter>
										<Button
											className="w-full"
											onClick={() =>
												handleAddToCart(product.id)
											}
											disabled={cart.includes(product.id)}
										>
											{cart.includes(product.id) ? (
												<>
													Added to Cart{" "}
													<Check className="ml-2 h-4 w-4" />
												</>
											) : (
												<>
													Add to Cart{" "}
													<ShoppingCart className="ml-2 h-4 w-4" />
												</>
											)}
										</Button>
									</CardFooter>
								</Card>
							))}
					</div>
				</TabsContent>

				<TabsContent value="vitaminD" className="mt-6">
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{recommendations.vitaminD.slice(0, 3).map((product) => (
							<Card key={product.id} className="overflow-hidden">
								<div className="aspect-square w-full relative bg-muted">
									<img
										src={
											product.image || "/placeholder.svg"
										}
										alt={product.name}
										className="object-cover w-full h-full"
									/>
									{product.score > 5 && (
										<Badge className="absolute top-2 right-2 bg-green-600">
											Best Match
										</Badge>
									)}
								</div>
								<CardHeader>
									<CardTitle>{product.name}</CardTitle>
									<CardDescription>
										${product.price.toFixed(2)}
									</CardDescription>
								</CardHeader>
								<CardContent>
									<p className="text-sm text-muted-foreground mb-4">
										{product.description}
									</p>

									<Accordion
										type="single"
										collapsible
										className="w-full"
									>
										<AccordionItem value="benefits">
											<AccordionTrigger className="text-sm">
												Benefits
											</AccordionTrigger>
											<AccordionContent>
												<ul className="list-disc pl-5 text-sm space-y-1">
													{product.benefits.map(
														(benefit, index) => (
															<li key={index}>
																{benefit}
															</li>
														)
													)}
												</ul>
											</AccordionContent>
										</AccordionItem>
										<AccordionItem value="ingredients">
											<AccordionTrigger className="text-sm">
												Key Ingredients
											</AccordionTrigger>
											<AccordionContent>
												<p className="text-sm">
													{product.ingredients}
												</p>
											</AccordionContent>
										</AccordionItem>
										<AccordionItem value="dosage">
											<AccordionTrigger className="text-sm">
												Recommended Usage
											</AccordionTrigger>
											<AccordionContent>
												<p className="text-sm">
													{product.dosage}
												</p>
											</AccordionContent>
										</AccordionItem>
									</Accordion>
								</CardContent>
								<CardFooter>
									<Button
										className="w-full"
										onClick={() =>
											handleAddToCart(product.id)
										}
										disabled={cart.includes(product.id)}
									>
										{cart.includes(product.id) ? (
											<>
												Added to Cart{" "}
												<Check className="ml-2 h-4 w-4" />
											</>
										) : (
											<>
												Add to Cart{" "}
												<ShoppingCart className="ml-2 h-4 w-4" />
											</>
										)}
									</Button>
								</CardFooter>
							</Card>
						))}
					</div>
				</TabsContent>

				<TabsContent value="minerals" className="mt-6">
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{recommendations.minerals.slice(0, 3).map((product) => (
							<Card key={product.id} className="overflow-hidden">
								<div className="aspect-square w-full relative bg-muted">
									<img
										src={
											product.image || "/placeholder.svg"
										}
										alt={product.name}
										className="object-cover w-full h-full"
									/>
									{product.score > 5 && (
										<Badge className="absolute top-2 right-2 bg-green-600">
											Best Match
										</Badge>
									)}
								</div>
								<CardHeader>
									<CardTitle>{product.name}</CardTitle>
									<CardDescription>
										${product.price.toFixed(2)}
									</CardDescription>
								</CardHeader>
								<CardContent>
									<p className="text-sm text-muted-foreground mb-4">
										{product.description}
									</p>

									<Accordion
										type="single"
										collapsible
										className="w-full"
									>
										<AccordionItem value="benefits">
											<AccordionTrigger className="text-sm">
												Benefits
											</AccordionTrigger>
											<AccordionContent>
												<ul className="list-disc pl-5 text-sm space-y-1">
													{product.benefits.map(
														(benefit, index) => (
															<li key={index}>
																{benefit}
															</li>
														)
													)}
												</ul>
											</AccordionContent>
										</AccordionItem>
										<AccordionItem value="ingredients">
											<AccordionTrigger className="text-sm">
												Key Ingredients
											</AccordionTrigger>
											<AccordionContent>
												<p className="text-sm">
													{product.ingredients}
												</p>
											</AccordionContent>
										</AccordionItem>
										<AccordionItem value="dosage">
											<AccordionTrigger className="text-sm">
												Recommended Usage
											</AccordionTrigger>
											<AccordionContent>
												<p className="text-sm">
													{product.dosage}
												</p>
											</AccordionContent>
										</AccordionItem>
									</Accordion>
								</CardContent>
								<CardFooter>
									<Button
										className="w-full"
										onClick={() =>
											handleAddToCart(product.id)
										}
										disabled={cart.includes(product.id)}
									>
										{cart.includes(product.id) ? (
											<>
												Added to Cart{" "}
												<Check className="ml-2 h-4 w-4" />
											</>
										) : (
											<>
												Add to Cart{" "}
												<ShoppingCart className="ml-2 h-4 w-4" />
											</>
										)}
									</Button>
								</CardFooter>
							</Card>
						))}
					</div>
				</TabsContent>

				<TabsContent value="specialty" className="mt-6">
					<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
						{recommendations.specialtySupplements
							.slice(0, 3)
							.map((product) => (
								<Card
									key={product.id}
									className="overflow-hidden"
								>
									<div className="aspect-square w-full relative bg-muted">
										<img
											src={
												product.image ||
												"/placeholder.svg"
											}
											alt={product.name}
											className="object-cover w-full h-full"
										/>
										{product.score > 5 && (
											<Badge className="absolute top-2 right-2 bg-green-600">
												Best Match
											</Badge>
										)}
									</div>
									<CardHeader>
										<CardTitle>{product.name}</CardTitle>
										<CardDescription>
											${product.price.toFixed(2)}
										</CardDescription>
									</CardHeader>
									<CardContent>
										<p className="text-sm text-muted-foreground mb-4">
											{product.description}
										</p>

										<Accordion
											type="single"
											collapsible
											className="w-full"
										>
											<AccordionItem value="benefits">
												<AccordionTrigger className="text-sm">
													Benefits
												</AccordionTrigger>
												<AccordionContent>
													<ul className="list-disc pl-5 text-sm space-y-1">
														{product.benefits.map(
															(
																benefit,
																index
															) => (
																<li key={index}>
																	{benefit}
																</li>
															)
														)}
													</ul>
												</AccordionContent>
											</AccordionItem>
											<AccordionItem value="ingredients">
												<AccordionTrigger className="text-sm">
													Key Ingredients
												</AccordionTrigger>
												<AccordionContent>
													<p className="text-sm">
														{product.ingredients}
													</p>
												</AccordionContent>
											</AccordionItem>
											<AccordionItem value="dosage">
												<AccordionTrigger className="text-sm">
													Recommended Usage
												</AccordionTrigger>
												<AccordionContent>
													<p className="text-sm">
														{product.dosage}
													</p>
												</AccordionContent>
											</AccordionItem>
										</Accordion>
									</CardContent>
									<CardFooter>
										<Button
											className="w-full"
											onClick={() =>
												handleAddToCart(product.id)
											}
											disabled={cart.includes(product.id)}
										>
											{cart.includes(product.id) ? (
												<>
													Added to Cart{" "}
													<Check className="ml-2 h-4 w-4" />
												</>
											) : (
												<>
													Add to Cart{" "}
													<ShoppingCart className="ml-2 h-4 w-4" />
												</>
											)}
										</Button>
									</CardFooter>
								</Card>
							))}
					</div>
				</TabsContent>
			</Tabs>

			<div className="mt-12 space-y-6">
				<Alert className="bg-muted border-muted-foreground/20">
					<Info className="h-4 w-4" />
					<AlertTitle>Health Disclaimer</AlertTitle>
					<AlertDescription>
						These recommendations are meant as a guide only and are
						not intended to diagnose, treat, cure, or prevent any
						disease. Always consult with a healthcare professional
						before starting any supplement regimen.
					</AlertDescription>
				</Alert>

				<div className="bg-muted p-6 rounded-lg">
					<h2 className="text-xl font-semibold mb-4">
						Why These Recommendations?
					</h2>
					<p className="mb-4">
						Our algorithm analyzed your responses to identify the
						supplements that best match your health profile. We
						considered factors like your health goals, age, gender,
						diet, sun exposure, and specific health conditions.
					</p>

					<Separator className="my-4" />

					<h3 className="font-medium mb-2">Supplement Guidelines</h3>
					<p className="text-sm mb-4">
						For Vitamin D, the recommended daily intake is typically
						400-800 IU for most adults, with higher doses (1000-5000
						IU) sometimes recommended for those with deficiency or
						limited sun exposure. Multivitamins typically contain a
						balanced mix of essential nutrients at appropriate daily
						values. Mineral supplements should be taken according to
						individual needs and potential deficiencies.
					</p>

					<p className="text-sm text-muted-foreground">
						Remember that these recommendations are meant as a
						guide. For personalized medical advice, please consult
						with a healthcare professional.
					</p>
				</div>
			</div>

			<div className="mt-8 text-center">
				<Link href="/">
					<Button variant="outline" size="lg">
						Return to Home
					</Button>
				</Link>
			</div>
		</div>
	);
}
