import './ProductsPage.css';
import {useSelector, useDispatch} from 'react-redux';

function ProductsPage () {
  const dispatch = useDispatch ();
  const products = useSelector (state => state.products);

  return (
    <div className="product-wrapper">
      {products.map (p => (
        <div key={p.id} className="product">
          <img src={p.thumbnail} alt={p.title} className="product-img" />
          <h3 className="title-txt">{p.title}</h3>
          <p className="txt">${p.price}</p>
          <button
            className="btn-pr"
            onClick={() => dispatch ({type: 'ADD_TO_BASKET', payload: p})}
          >
            Add to Basket
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductsPage;
