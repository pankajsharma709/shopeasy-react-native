# ShopEasy

React Native (Expo) shopping app with login, products, and cart.

## Setup

```bash
npm install
npx expo start -c
```

Run on:
- `w` Web
- `a` Android
- `i` iOS (macOS)


## Demo Login

- Username: `emilys`
- Password: `emilyspass`

## Tech Stack

- React Native + Expo
- React Navigation (bottom tabs)
- Axios (service layer)
- Context + `useReducer` (Auth + Cart)
- AsyncStorage (token + cart persistence)
- `react-native-toast-message`

## State Management

- `AuthContext` handles session state:
  - `RESTORE_SESSION`, `LOGIN_SUCCESS`, `LOGOUT`
- `CartContext` handles cart state:
  - `ADD`, `REMOVE`, `INCREASE_QTY`, `DECREASE_QTY`, `SET`, `CLEAR`
  - selectors: `getCartTotal`, `getCartItemsCount`

## App Flow

1. Restore token from storage
2. If token exists -> show tabs (`Products`, `Cart`)
3. If no token -> show login
4. On logout -> clear token + clear cart

## Architecture

Uses a **unidirectional state flow with Context + Reducer** and a **service-layer API pattern**.
