# MealMash

An app that turns whatever is left in your fridge into a tasty meal. Keep track of your pantry, make grocery lists, swipe through recipes, save the ones you like, and more. Made for beginners, people who need to know what to make in a hurry, and people trying to figure out what to do with leftovers!

<p align="center">
  <img src="docs/screenshots/home.jpg" width="200">
  <img src="docs/screenshots/recipe-card.jpg" width="200">
  <img src="docs/screenshots/recipe-details.jpg" width="200">
  <img src="docs/screenshots/timers.jpg" width="200">
</p>

## Try it out: [linktr.ee/mealmash](https://linktr.ee/mealmash)

- **Android Download (APK)** [github release](https://github.com/ashermemon/meal-mash/releases/tag/v1.0.2-beta) (must turn on allow installing from unknown sources)
- **iOS (TestFlight)** try the beta with [TestFlight](https://testflight.apple.com/join/gyUzY9ur)

## Why I made it

I started the project with the name "Never Leftover", aiming to address the problem of leftovers getting thrown out. I noticed that searching up recipes online was boring and tedious and weren't custom to the ingredients you have at home. That's why I decided to let the user add any ingredients they have at home and find the best recipes easily, preventing them from having to thrown the food out.

## Features

Meal Generator (swiping through recipes), Pantry (add ingredients you have at home), Grocery List, Saved Recipes, Following Recipes (with detailed instructions and timers), and more

<p align="center">
  <img src="docs/screenshots/home-explore.jpg" width="200">
  <img src="docs/screenshots/tutorial-swipe.jpg" width="200">
  <img src="docs/screenshots/tutorial-grocery.jpg" width="200">
</p>

App built in React Native with Expo, database hosted on Supabase, MMKV for local storage, Reanimated for animations

## Locally run the app

Clone the repo and install dependencies

```
git clone https://github.com/ashermemon/meal-mash.git
cd meal-mash/client
npm install
```

Make a .env file in client with a Gemini API key

```
EXPO_PUBLIC_API_KEY=
```

Run the app:

Android:

```
npx expo run:android
```

iOS

```
npx expo run:ios
```


## Attribution

- [MingCute](https://www.mingcute.com/) (App Icons)
- [3D Food Icons](https://www.figma.com/community/file/1079333450202927329/3d-food-icons-free?q_id=5284c37d-cb3a-4738-af27-98574c4fe215&fuid=1651048570569828202)
- [More 3D Icons](https://www.figma.com/community/file/1306623419481612643/free-3d-icons?q_id=5284c37d-cb3a-4738-af27-98574c4fe215&fuid=1651048570569828202)
- [Even More 3D Icons](https://www.figma.com/community/file/1143371554048553733/icon-3d-set?q_id=01177be5-0d7d-40ea-8865-77a496afe01e)
- Meal images sourced from pexels (free to use images)
- NO IMAGES OR ASSETS WERE AI GENERATED

## Feedback

If you find a bug or have an idea for the app, leave it [here](https://forms.gle/Uxzrkfzvk7tFAFRW9)

Made by Asher Memon
