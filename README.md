# MealMash

An app that turns whatever is left in your fridge into a tasty meal. Keep track of your pantry, make grocery lists, swipe through recipes, save the ones you like, and more. Made for beginners, people who need to know what to make in a hurry, and people trying to figure out what to do with leftovers!

<p align="center">
  <img src="docs/screenshots/home.jpg" width="200" alt="MealMash home page">
  <img src="docs/screenshots/recipe-card.jpg" width="200" alt="Generated recipe card with nutrition">
  <img src="docs/screenshots/recipe-details.jpg" width="200" alt="Recipe page with ingredient checklist">
  <img src="docs/screenshots/timers.jpg" width="200" alt="Step by step instructions with timers">
</p>

## Try it out! [linktr.ee/mealmash](https://linktr.ee/mealmash)

- **Android:** download [MealMash-1.0.2.apk](https://github.com/ashermemon/meal-mash/releases/download/v1.0.2-beta/MealMash-1.0.2.apk) from the [github release](https://github.com/ashermemon/meal-mash/releases/tag/v1.0.2-beta) and open it on your phone (you have to turn on "allow installing from unknown sources")
- **iOS:** join the [TestFlight beta](https://testflight.apple.com/join/gyUzY9ur)

Follow the tutorial when you first open the app. After that, set up your pantry (fridge tab) and add a few ingredients that you have at home. Then go to the meal generator (chef hat tab) and start swiping through recipes

## Why I made it

I started the project a while back as "Never Leftover". The goal of the project was to address the problem of food being thrown out as often people don't know what to make with the random stuff left in the fridge. Searching up recipes online is boring, tedious, and they often require ingredients you don't have. I wanted an app where you can tell it what you have at home, and swipe through recipes (high dopamine) until you find one you like.

## Features

- **Meal Generator:** make recipes using only your pantry, specific ingredients you pick, or let it use anything. You can also set difficulty, cook time, servings, meal type, cuisine and dietary restrictions
- **Swipe through recipes:** swipe right to save a recipe, swipe left to skip it. Suprise me on the home page gives random recipes (any ingredients)
- **Pantry:** search a big ingredient database and add stuff to your pantry, including leftovers
- **Follow Recipe:** ingredient checklist, nutrition breakdown, step by step instructions and timers
- **Saved Recipes:** auto sorted into categories like Tasty Meals, Sweet Treats, Quick Snacks and Under 15 Minutes
- **Grocery List:** items get added to your pantry when you check them off, and you can uncheck everything to reuse your list
- **Extras:** achievements you can unlock, light and dark mode, and more

<p align="center">
  <img src="docs/screenshots/home-explore.jpg" width="200" alt="Explore section and saved recipe categories">
  <img src="docs/screenshots/tutorial-swipe.jpg" width="200" alt="Tutorial showing swipe to save">
  <img src="docs/screenshots/tutorial-grocery.jpg" width="200" alt="Tutorial showing grocery list">
</p>

## Tech Stack

- **TypeScript**
- **React Native + Expo** (Expo Router for navigation)
- **Gemini** for recipe generation
- **Supabase** for the ingredient database and meal images
- **MMKV** for fast local storage
- **Reanimated + Gesture Handler** for the swiping and animations
- **Expo Notifications** for timers and reminders

## Running it locally

You need Node 20+ and Android Studio/Xcode(on Mac). Expo Go will not work as the app uses native modules (MMKV)

```bash
git clone https://github.com/ashermemon/meal-mash.git
cd meal-mash/client
npm install
```

Make a client/.env file with your Gemini API key (free at [Google AI Studio](https://aistudio.google.com/apikey)):

```
EXPO_PUBLIC_API_KEY=put-your-api-key-here
```

Android: you also need a google-services.json from Firebase (for notifications), put it in `client/`

Then run the app:

```bash
npx expo run:android   # or: npx expo run:ios
```

## Attribution

- [MingCute](https://www.mingcute.com/) (App Icons)
- [3D Food Icons](https://www.figma.com/community/file/1079333450202927329/3d-food-icons-free?q_id=5284c37d-cb3a-4738-af27-98574c4fe215&fuid=1651048570569828202)
- [More 3D Icons](https://www.figma.com/community/file/1306623419481612643/free-3d-icons?q_id=5284c37d-cb3a-4738-af27-98574c4fe215&fuid=1651048570569828202)
- [Even More 3D Icons](https://www.figma.com/community/file/1143371554048553733/icon-3d-set?q_id=01177be5-0d7d-40ea-8865-77a496afe01e)
- NO IMAGES OR ASSETS WERE AI GENERATED

## Feedback

If you find a bug or have an idea for the app, leave it [here](https://forms.gle/Uxzrkfzvk7tFAFRW9)

Made by Asher Memon
