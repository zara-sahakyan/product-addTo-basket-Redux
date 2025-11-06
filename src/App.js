/** @format */
import "./App.css";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import ProductsPage from "./components/ProductsPage/ProductsPage";
import BasketPage from "./components/BasketPage/BasketPage";
import Navigation from "./components/Navigation/Navigation";

function App() {
	const dispatch = useDispatch();
	useEffect(() => {
		fetch("https://dummyjson.com/products")
			.then((res) => res.json())
			.then((data) =>
				dispatch({ type: "SET_PRODUCTS", payload: data.products })
			);
	}, [dispatch]);

	return (
		<div className="App">
			<Navigation />
			<ProductsPage />
			<BasketPage />
		</div>
	);
}

export default App;
