/** @format */

import { createStore } from "redux";

const initialState = {
	products: [],
	basket: [],
	showBasket: false,
};

function appReducer(state = initialState, action) {
	switch (action.type) {
		case "SET_PRODUCTS":
			return { ...state, products: action.payload };

		case "ADD_TO_BASKET":
			return { ...state, basket: [...state.basket, action.payload] };

		case "REMOVE_FROM_BASKET":
			return {
				...state,
				basket: state.basket.filter((_, i) => i !== action.payload),
			};

		case "TOGGLE_BASKET":
			return { ...state, showBasket: !state.showBasket };

		default:
			return state;
	}
}

export const store = createStore(appReducer);
