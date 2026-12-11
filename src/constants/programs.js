import trainingImg from "../assets/photos/programs/brooke-hampton-fitness-training-program.jpg";
import nutritionImg from "../assets/photos/programs/brooke-hampton-fitness-nutrition-program.jpg";
import weekImg from "../assets/photos/programs/brooke-hampton-fitness-16-week-program.jpg";

// Optional: Define a shared SVG string if you want to pass it explicitly as a prop
export const checkIconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6"><circle cx="12" cy="12" r="10"/><path d="m8.5 12.5 2.5 2.5 5-5.5"/></svg>`;

export const programs = [
  {
    title: "Training",
    image: trainingImg,
    imageAlt: "Gym squat rack and dumbbell weights",
    icon: checkIconSvg,
    items: [
      "Combination of strength training, HIIT workouts, functional movements, band workouts, & stretching/mobility",
      "Video demos and written descriptions are delivered per each exercise",
      "All workouts can be done at home, outside in a park or at the gym"
    ]
  },
  {
    title: "Nutrition",
    image: nutritionImg,
    imageAlt: "nutrition program healthy food",
    icon: checkIconSvg,
    items: [
      "Customized plan based on individual needs and goalsemos and written descriptions are delivered per each exercise.",
      "Includes daily meals, and snacks with healthy recipes, and a grocery list.",
      "Realistic and sustainable nutrition style that can be easily learned and applied to your everyday routine."
    ]
  },
  {
    title: "16-week",
    image: weekImg,
    imageAlt: "16 Week program",
    icon: checkIconSvg,
    items: [
      "Customized plan based on individual needs and goals.",
      "Weekly training schedule, nutrition plan, mobility content, and mindset discussions through my customized App.",
      "1-on-1 coaching for education, motivation, & accountability."
    ]
  }
];
