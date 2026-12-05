# C346 CA1 – GPA Calculator App

A React Native mobile application built with Expo for managing academic modules and calculating a credit-weighted GPA.

## Features
- **Grouped Module List (`SectionList`):** Displays modules grouped into **Core Modules** and **General / Electives**, showing module code, module name, year, semester, letter grade, and credit units.
- **Full CRUD & Multi-Screen Navigation:** Uses React Navigation (`NativeStackNavigator`) across **Home**, **Add**, and **Edit** screens to add new modules, update existing modules (including moving between sections), or delete modules with an `Alert` confirmation.
- **Credit-Weighted GPA Summary:** Computes overall GPA using the 4.0 grade-point scale weighted by credit units (`totalPoints / totalCredits`) and displays total modules, total credits, and weighted GPA in an `Alert`.
- **Year & Semester Filtering:** Allows filtering displayed modules by Year (`Year 1`–`Year 3`) and Semester (`Sem 1`–`Sem 2`) while preserving accurate item indexing for edits and deletions.
- **Local Persistence (`AsyncStorage`):** Automatically saves and loads module data locally under the `gpadata` key using `JSON.stringify` and `JSON.parse`.

## Project Structure
- `App.js` – Entry point rendering the navigation container.
- `Navigation.js` – Stack navigator configuration (`Home`, `Add`, `Edit`).
- `Data.js` – Initial module dataset (`datasource`) and grade-to-point conversion helper (`getGradePoints`).
- `Home.js` – Main screen with `SectionList`, Year/Semester filters, GPA calculator, and `AsyncStorage` data loading.
- `Add.js` – Screen for creating and saving new modules.
- `Edit.js` – Screen for editing or deleting existing modules.

## How to Run
1. Install dependencies:
   ```bash
   npm install
