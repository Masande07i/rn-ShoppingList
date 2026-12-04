# React Native Shopping List App

## Project image

<img src="https://socialify.git.ci/Masande07i/rn-ShoppingList/image?language=1&owner=1&name=1&stargazers=1&theme=Light" alt="rn-ShoppingList" width="640" height="320" />

## 1. Project Overview

The Shopping List App is a mobile application developed using React Native and Expo. It allows users to manage their shopping lists by adding, editing, deleting and marking items as purchased.

The application uses Redux Toolkit for state management and AsyncStorage to save shopping list data locally on the device. This ensures that shopping items remain available when the application is closed and reopened.

## 2. Features

- Add new shopping items.
- Specify the quantity of each item.
- Edit existing item names and quantities.
- Delete items from the shopping list.
- Mark items as purchased or unpurchased using checkboxes.
- Automatically save shopping list data using AsyncStorage.
- Load previously saved items when the application starts.
- Display success and error messages.
- Validate item names and quantities.
- Dark-themed user interface with a mustard/gold accent colour.

## 3. Technologies Used

 Technology-- Purpose 

 React Native - Building the mobile application 
 Expo - Developing and running the application 
 TypeScript - Providing type safety 
 Expo Router - Managing application navigation 
 Redux Toolkit - Managing shopping list state 
 React Redux - Connecting React components to Redux 
 AsyncStorage - Persisting shopping list data locally 
 Jest - Running automated tests 
 jest-expo - Configuring Jest for Expo 
 React Native Testing Library - Supporting component testing 

## 4. Application Structure

The project is organised into reusable components and separate sections to make the code easier to maintain.

- **app:** Contains the application screens and Expo Router layout.
- **components:** Contains reusable interface components, including buttons, inputs, shopping item cards and forms.
- **features:** Contains the Redux shopping list slice and state management logic.
- **hooks:** Contains reusable shopping list hooks.
- **services:** Contains AsyncStorage operations for saving and retrieving shopping items.
- **store:** Contains the Redux store configuration and typed hooks.
- **styles:** Contains global styles, colours and spacing.
- **types:** Contains TypeScript type definitions.
- **utils:** Contains validation and ID generation functions.
- **src/_tests_:** Contains automated Redux tests.

## 5. Installation and Setup

### Prerequisites

Before running the application, make sure you have installed:

- Node.js
- npm
- Expo-compatible development environment
- Android Studio or a physical mobile device with Expo Go

### Clone the Repository

```bash
git clone https://github.com/Masande07i/rn-ShoppingList.git
```

Navigate into the project directory:

```bash
cd rn-ShoppingList
```

### Install Dependencies

```bash
npm install
```

## 6. Running the Application

Start the Expo development server:

```bash
npx expo start
```

You can then:

- Scan the QR code using Expo Go on your mobile device.
- Press `a` to open the application on an Android emulator.
- Press `i` to open the application on an iOS simulator, where supported.

## 7. Running Tests

The application uses Jest to test Redux state management.

Run the automated tests using:

```bash
npx jest
```

The tests verify:

- Initial shopping list state.
- Adding a shopping item.
- Editing a shopping item.
- Deleting a shopping item.
- Toggling the purchased status of an item.

## 8. User Guide

### Adding an Item

1. Open the application.
2. Enter the shopping item name.
3. Enter the quantity.
4. Press the **Add Item** button.
5. The new item will appear in your shopping list.

### Editing an Item

1. Find the item you want to update.
2. Press its edit icon.
3. Change the item name or quantity.
4. Press **Save Changes**.

### Deleting an Item

1. Find the item you want to remove.
2. Press its delete icon.
3. The item will be removed from the shopping list.

### Marking an Item as Purchased

1. Find the item in your shopping list.
2. Press its checkbox.
3. The item will be marked as purchased.
4. Press the checkbox again to mark it as unpurchased.

### Saving Shopping List Data

Shopping list data is automatically saved using AsyncStorage. Previously saved items are loaded when the application is reopened.

## 9. Error Handling and Validation

The application validates user input before adding or editing items.

- Item names cannot be empty.
- Item names must contain at least two characters.
- Quantities must be entered.
- Quantities must be positive whole numbers.

Success and error messages are displayed to provide feedback when users perform actions.

## 10. Developer Notes

The application uses Redux Toolkit to manage the shopping list state. Asynchronous actions handle loading, adding, editing, deleting and updating purchased items.

AsyncStorage is used as local storage, while reusable components and hooks help keep the application organised and maintainable.

---

**Project:** React Native Shopping List App  
**Task:** Task 4 – React Native Shopping List App  
**State Management:** Redux Toolkit  
**Storage:** AsyncStorage


```
npm install @reduxjs/toolkit react-redux
npx expo install @react-native-async-storage/async-storage
npx expo install @expo/vector-icons
npx expo install jest-expo jest @testing-library/react-native
npm install --save-dev @types/jest
styles/theme.ts → colors and spacing
styles/globalStyles.ts → reusable screen/layout styles
components/common/ → reusable UI components
features/ → Redux/state logic
services/ → AsyncStorage/database logic
hooks/ → logic that screens can reuse
utils/ → small helper functions(validations)```