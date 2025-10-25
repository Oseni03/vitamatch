"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, HelpCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from "@/components/ui/tooltip";

// Define the quiz questions with conditional logic
const quizQuestions = [
	{
		id: "health_goals",
		question: "What are your primary health goals?",
		description: "Select all that apply to you.",
		tooltip:
			"Your health goals help us determine which nutrients are most important for your specific needs.",
		type: "checkbox",
		options: [
			{
				id: "general_wellness",
				label: "General wellness and prevention",
			},
			{ id: "immune_support", label: "Immune system support" },
			{ id: "bone_health", label: "Bone health and strength" },
			{ id: "energy_levels", label: "Improved energy levels" },
			{ id: "stress_management", label: "Stress management" },
			{ id: "sleep_quality", label: "Better sleep quality" },
			{ id: "hair_growth", label: "Support hair growth" },
			{ id: "skin_health", label: "Support skin health" },
			{ id: "muscle_function", label: "Support muscle function" },
			{ id: "heart_health", label: "Support heart health" },
			{ id: "digestive_health", label: "Support digestive health" },
			{ id: "female_health", label: "Support women's health" },
			{ id: "uti_support", label: "Support urinary tract health" },
			{ id: "muscle_strength", label: "Increase muscle strength" },
			{ id: "performance", label: "Improve athletic performance" },
			{
				id: "brain_health",
				label: "Support brain health and cognitive function",
			},
			{ id: "joint_support", label: "Support joint health and mobility" },
		],
	},
	{
		id: "age_gender",
		question: "What is your age and gender?",
		description: "This helps us determine your specific nutritional needs.",
		tooltip:
			"Nutritional needs vary significantly based on age and biological sex.",
		type: "radio",
		options: [
			{ id: "female_under30", label: "Female, under 30" },
			{ id: "female_30to50", label: "Female, 30-50" },
			{ id: "female_over50", label: "Female, over 50" },
			{ id: "male_under30", label: "Male, under 30" },
			{ id: "male_30to50", label: "Male, 30-50" },
			{ id: "male_over50", label: "Male, over 50" },
			{ id: "other", label: "Other/Prefer not to say" },
		],
	},
	{
		id: "diet_type",
		question: "Which diet do you follow?",
		description:
			"Your diet affects which nutrients you might need to supplement.",
		tooltip:
			"Different diets can lead to different nutritional gaps that supplements can help address.",
		type: "radio",
		options: [
			{ id: "omnivore", label: "Omnivore (meat and plants)" },
			{ id: "vegetarian", label: "Vegetarian (no meat)" },
			{ id: "vegan", label: "Vegan (no animal products)" },
			{
				id: "pescatarian",
				label: "Pescatarian (fish but no other meat)",
			},
		],
	},
	{
		id: "sun_exposure",
		question:
			"How much time do you typically spend outdoors in direct sunlight?",
		description:
			"Sun exposure is important for natural Vitamin D production.",
		tooltip:
			"Your skin produces Vitamin D when exposed to sunlight. Limited sun exposure may indicate a need for Vitamin D supplementation.",
		type: "radio",
		options: [
			{ id: "minimal", label: "Minimal (less than 15 minutes daily)" },
			{ id: "moderate", label: "Moderate (15-30 minutes daily)" },
			{
				id: "significant",
				label: "Significant (more than 30 minutes daily)",
			},
		],
	},
	{
		id: "exercise_level",
		question: "How would you describe your typical exercise level?",
		description:
			"Your activity level can influence your need for certain nutrients.",
		tooltip:
			"Active individuals may have different nutritional needs compared to those with sedentary lifestyles.",
		type: "radio",
		options: [
			{ id: "sedentary", label: "Sedentary (little to no exercise)" },
			{
				id: "light",
				label: "Lightly active (occasional light exercise)",
			},
			{
				id: "moderately_active",
				label: "Moderately active (regular moderate exercise)",
			},
			{
				id: "very_active",
				label: "Very active (frequent and intense exercise)",
			},
		],
	},
	{
		id: "stress_level",
		question: "How would you rate your stress level on a typical day?",
		description:
			"Stress can impact your body's nutrient needs and absorption.",
		tooltip:
			"Chronic stress can deplete certain nutrients and affect your body's ability to absorb others.",
		type: "slider",
		min: 1,
		max: 10,
		step: 1,
		defaultValue: 5,
		labels: ["Very Low", "Moderate", "Very High"],
	},
	{
		id: "sleep_quality",
		question: "How would you rate your sleep quality?",
		description: "Sleep affects your overall health and nutrient needs.",
		tooltip:
			"Poor sleep can affect hormone balance and increase the need for certain nutrients.",
		type: "radio",
		options: [
			{
				id: "poor",
				label: "Poor (less than 5 hours or frequently interrupted)",
			},
			{ id: "fair", label: "Fair (5-6 hours, sometimes interrupted)" },
			{ id: "good", label: "Good (7-8 hours, rarely interrupted)" },
			{ id: "excellent", label: "Excellent (8+ hours of quality sleep)" },
		],
	},
	{
		id: "hair_skin_nails_focus",
		question:
			"Are you specifically looking to support the health of your hair, skin, or nails?",
		description:
			"Certain supplements are formulated to support these areas.",
		tooltip:
			"Specific nutrients can contribute to the health and appearance of your hair, skin, and nails.",
		type: "radio",
		options: [
			{ id: "yes_hsn", label: "Yes" },
			{ id: "no_hsn", label: "No" },
		],
	},
	{
		id: "muscle_joint_support",
		question:
			"Are you interested in supplements to support muscle function or joint health?",
		description:
			"These supplements can be beneficial for active individuals or those with joint concerns.",
		tooltip:
			"Specific ingredients can aid in muscle recovery, strength, and joint comfort.",
		type: "radio",
		options: [
			{ id: "yes_muscle_joint", label: "Yes" },
			{ id: "no_muscle_joint", label: "No" },
		],
	},
	{
		id: "digestive_health_needs",
		question:
			"Do you experience any digestive issues or are you looking to support your gut health?",
		description:
			"Probiotics and other supplements can aid in digestive wellness.",
		tooltip:
			"A healthy gut microbiome is important for overall health and digestion.",
		type: "radio",
		options: [
			{ id: "yes_digestive", label: "Yes" },
			{ id: "no_digestive", label: "No" },
		],
	},
	{
		id: "heart_health_focus",
		question:
			"Are you particularly interested in supporting your heart health?",
		description:
			"Certain supplements can contribute to cardiovascular wellness.",
		tooltip:
			"Omega-3 fatty acids and other nutrients are known for their heart-supporting benefits.",
		type: "radio",
		options: [
			{ id: "yes_heart", label: "Yes" },
			{ id: "no_heart", label: "No" },
		],
	},
	{
		id: "vegan_preference",
		question: "Do you prefer vegan supplements?",
		description: "We offer a range of plant-based options.",
		tooltip:
			"For those following a vegan lifestyle, it's important to choose supplements that are free from animal-derived ingredients.",
		type: "radio",
		options: [
			{ id: "yes_vegan", label: "Yes" },
			{ id: "no_vegan", label: "No preference" },
		],
	},
	{
		id: "current_vitamin_d",
		question: "Are you currently taking a Vitamin D supplement?",
		description:
			"This helps us avoid recommending too much of the same nutrient.",
		tooltip:
			"It's important to consider your current supplement intake to maintain a balanced regimen.",
		type: "radio",
		options: [
			{ id: "yes_vit_d", label: "Yes" },
			{ id: "no_vit_d", label: "No" },
		],
	},
	{
		id: "current_magnesium",
		question: "Are you currently taking a Magnesium supplement?",
		description:
			"This helps us avoid recommending too much of the same nutrient.",
		tooltip:
			"It's important to consider your current supplement intake to maintain a balanced regimen.",
		type: "radio",
		options: [
			{ id: "yes_magnesium", label: "Yes" },
			{ id: "no_magnesium", label: "No" },
		],
	},
	{
		id: "current_omega3",
		question: "Are you currently taking an Omega-3 or Fish Oil supplement?",
		description:
			"This helps us avoid recommending too much of the same nutrient.",
		tooltip:
			"It's important to consider your current supplement intake to maintain a balanced regimen.",
		type: "radio",
		options: [
			{ id: "yes_omega3", label: "Yes" },
			{ id: "no_omega3", label: "No" },
		],
	},
	{
		id: "current_probiotics",
		question: "Are you currently taking a Probiotic supplement?",
		description:
			"This helps us avoid recommending too much of the same type of supplement.",
		tooltip:
			"It's important to consider your current supplement intake to maintain a balanced regimen.",
		type: "radio",
		options: [
			{ id: "yes_probiotics", label: "Yes" },
			{ id: "no_probiotics", label: "No" },
		],
	},
	{
		id: "current_creatine",
		question: "Are you currently taking a Creatine supplement?",
		description:
			"This helps us avoid recommending too much of the same supplement.",
		tooltip:
			"It's important to consider your current supplement intake to maintain a balanced regimen.",
		type: "radio",
		options: [
			{ id: "yes_creatine", label: "Yes" },
			{ id: "no_creatine", label: "No" },
		],
	},
];

export default function QuizPage() {
	const router = useRouter();
	const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
	const [answers, setAnswers] = useState<Record<string, any>>({});
	const [progress, setProgress] = useState(0);
	const [quizStartTime] = useState(new Date());

	const currentQuestion = quizQuestions[currentQuestionIndex];

	const handleNext = () => {
		// Track question answer
		trackEvent("question_answered", {
			question_id: currentQuestion.id,
			answer: answers[currentQuestion.id],
		});

		if (currentQuestionIndex < quizQuestions.length - 1) {
			setCurrentQuestionIndex(currentQuestionIndex + 1);
			setProgress(
				((currentQuestionIndex + 1) / (quizQuestions.length - 1)) * 100
			);
		} else {
			// Calculate quiz completion time
			const completionTime = Math.round(
				(new Date().getTime() - quizStartTime.getTime()) / 1000
			);

			// Track quiz completion
			trackEvent("quiz_completed", {
				completion_time_seconds: completionTime,
				question_count: quizQuestions.length,
			});

			// Quiz completed, navigate to results
			// Convert answers object to URL parameters
			const params = new URLSearchParams();

			// Process each answer for the URL
			Object.entries(answers).forEach(([key, value]) => {
				// For arrays (checkbox answers), stringify them
				if (Array.isArray(value)) {
					params.append(key, JSON.stringify(value));
				} else {
					params.append(key, String(value));
				}
			});

			router.push(`/quiz/results?${params.toString()}`);
		}
	};

	const handlePrevious = () => {
		if (currentQuestionIndex > 0) {
			setCurrentQuestionIndex(currentQuestionIndex - 1);
			setProgress(
				((currentQuestionIndex - 1) / (quizQuestions.length - 1)) * 100
			);
		}
	};

	const handleRadioChange = (value: string) => {
		setAnswers({
			...answers,
			[currentQuestion.id]: value,
		});
	};

	const handleCheckboxChange = (optionId: string, checked: boolean) => {
		const currentValues = answers[currentQuestion.id] || [];
		let newValues;

		if (checked) {
			// If "none" option is selected, clear other selections
			if (
				optionId === "none" ||
				optionId === "none_supplements" ||
				optionId === "none_conditions"
			) {
				newValues = [optionId];
			} else {
				// If other option selected, remove "none" if present
				newValues = [
					...currentValues.filter(
						(id: string) =>
							id !== "none" &&
							id !== "none_supplements" &&
							id !== "none_conditions"
					),
					optionId,
				];
			}
		} else {
			newValues = currentValues.filter((id: string) => id !== optionId);
		}

		setAnswers({
			...answers,
			[currentQuestion.id]: newValues,
		});
	};

	const handleSliderChange = (value: number[]) => {
		setAnswers({
			...answers,
			[currentQuestion.id]: value[0],
		});
	};

	const isNextDisabled = () => {
		const currentAnswer = answers[currentQuestion.id];

		if (!currentAnswer) return true;

		if (currentQuestion.type === "checkbox") {
			return currentAnswer.length === 0;
		}

		return false;
	};

	// Simple analytics tracking function (placeholder)
	const trackEvent = (eventName: string, eventData: any) => {
		// In a real implementation, this would send data to your analytics platform
		console.log(`Analytics Event: ${eventName}`, eventData);
	};

	const renderQuestionContent = () => {
		switch (currentQuestion.type) {
			case "radio":
				return (
					<RadioGroup
						value={answers[currentQuestion.id] || ""}
						onValueChange={handleRadioChange}
						className="space-y-3"
					>
						{currentQuestion.options?.map((option) => (
							<div
								key={option.id}
								className="flex items-center space-x-2 rounded-md border p-3 hover:bg-muted"
							>
								<RadioGroupItem
									value={option.id}
									id={option.id}
								/>
								<Label
									htmlFor={option.id}
									className="flex-grow cursor-pointer"
								>
									{option.label}
								</Label>
							</div>
						))}
					</RadioGroup>
				);

			case "checkbox":
				return (
					<div className="space-y-3">
						{currentQuestion.options?.map((option) => {
							const currentValues =
								answers[currentQuestion.id] || [];
							const isChecked = currentValues.includes(option.id);

							return (
								<div
									key={option.id}
									className="flex items-center space-x-2 rounded-md border p-3 hover:bg-muted"
								>
									<Checkbox
										id={option.id}
										checked={isChecked}
										onCheckedChange={(checked) =>
											handleCheckboxChange(
												option.id,
												checked as boolean
											)
										}
									/>
									<Label
										htmlFor={option.id}
										className="flex-grow cursor-pointer"
									>
										{option.label}
									</Label>
								</div>
							);
						})}
					</div>
				);

			case "slider":
				return (
					<div className="space-y-8 pt-4">
						<Slider
							defaultValue={[
								answers[currentQuestion.id] ||
									currentQuestion.defaultValue,
							]}
							max={currentQuestion.max}
							min={currentQuestion.min}
							step={currentQuestion.step}
							onValueChange={handleSliderChange}
							className="py-4"
						/>
						<div className="flex justify-between">
							{currentQuestion.labels?.map((label, index) => (
								<span
									key={index}
									className="text-sm text-muted-foreground"
								>
									{label}
								</span>
							))}
						</div>
						<div className="text-center text-lg font-medium">
							Selected:{" "}
							{answers[currentQuestion.id] ||
								currentQuestion.defaultValue}
						</div>
					</div>
				);

			default:
				return null;
		}
	};

	return (
		<div className="container max-w-3xl py-10">
			<div className="mb-8">
				<Link
					href="/"
					className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary"
				>
					<ArrowLeft className="mr-1 h-4 w-4" />
					Back to Home
				</Link>
			</div>

			<div className="mb-8">
				<h1 className="text-3xl font-bold tracking-tight">
					Vitamin Recommendation Quiz
				</h1>
				<p className="text-muted-foreground">
					Answer a few questions to get personalized vitamin
					recommendations.
				</p>
			</div>

			<div className="mb-4">
				<Progress value={progress} className="h-2" />
				<p className="mt-2 text-sm text-muted-foreground text-right">
					Question {currentQuestionIndex + 1} of{" "}
					{quizQuestions.length}
				</p>
			</div>

			<Card>
				<CardHeader>
					<div className="flex items-center justify-between">
						<CardTitle>{currentQuestion.question}</CardTitle>
						<TooltipProvider>
							<Tooltip>
								<TooltipTrigger asChild>
									<Button
										variant="ghost"
										size="icon"
										className="h-8 w-8"
									>
										<HelpCircle className="h-4 w-4" />
										<span className="sr-only">
											Why we ask
										</span>
									</Button>
								</TooltipTrigger>
								<TooltipContent>
									<p className="max-w-xs">
										{currentQuestion.tooltip}
									</p>
								</TooltipContent>
							</Tooltip>
						</TooltipProvider>
					</div>
					<CardDescription>
						{currentQuestion.description}
					</CardDescription>
				</CardHeader>
				<CardContent>{renderQuestionContent()}</CardContent>
				<CardFooter className="flex justify-between">
					<Button
						variant="outline"
						onClick={handlePrevious}
						disabled={currentQuestionIndex === 0}
					>
						<ArrowLeft className="mr-2 h-4 w-4" /> Previous
					</Button>
					<Button onClick={handleNext} disabled={isNextDisabled()}>
						{currentQuestionIndex === quizQuestions.length - 1 ? (
							<>
								Get Results <Check className="ml-2 h-4 w-4" />
							</>
						) : (
							<>
								Next <ArrowRight className="ml-2 h-4 w-4" />
							</>
						)}
					</Button>
				</CardFooter>
			</Card>
		</div>
	);
}
