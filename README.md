# CampusLostAndFound

A React Native (Expo Router) mobile application connected to **Firebase Cloud Firestore** built as part of **Mobile Application Development — Practical Tutorial 09 (Cloud Databases in React Native)** at the Department of Statistics & Computer Science, University of Kelaniya[cite: 1].

## Overview

`CampusLostAndFound` allows campus users to post, view, filter, update, and delete **Lost** and **Found** item notices with real-time cloud synchronization across devices using the Firebase Modular Web SDK (`onSnapshot`)[cite: 1, 2, 10, 14].

## Key Features

* **Real-Time Cloud Sync:** Automatically listens to updates in the `lost_items` Firestore collection ordered by `createdAt` (descending)[cite: 11].
* **Create & Edit Notices:** Slide-up modal to publish new Lost/Found items or edit existing item details (`title`, `location`, `contact`, `status`)[cite: 10, 14, 18].
* **Quick Status Toggle:** One-tap action to switch an item's status between `Lost` and `Found`[cite: 10, 13, 14].
* **Delete Confirmation:** Confirmation dialog displaying the item's title before permanently removing the document from Firestore[cite: 14, 17, 21].
* **Summary Counters & Filtering:** Live counts for Lost and Found items along with `All`, `Lost`, and `Found` filter chips[cite: 14].

## Project Structure

* `src/app/_layout.tsx` — Root Expo Router stack layout configuration[cite: 9].
* `src/app/index.tsx` — Main screen UI including fixed header, stats, filters, real-time `FlatList`, and create/edit modal[cite: 9, 14].
* `src/app/config/firebaseConfig.ts` — Firebase Web SDK initialization and Firestore (`db`) export[cite: 9].
* `src/app/services/itemService.ts` — Firestore CRUD operations (`addItem`, `subscribeToItems`, `updateItem`, `toggleItemStatus`, `deleteItem`)[cite: 9, 10].
* `Output_Screens/` — Application and Firestore console output screenshots[cite: 21, 22].

## Tech Stack

* React Native & Expo (Expo Router, Expo Go)[cite: 2, 9]
* TypeScript[cite: 10]
* Firebase JS Web SDK (Cloud Firestore)[cite: 2, 9]
* `@expo/vector-icons` (Ionicons)[cite: 9, 15]