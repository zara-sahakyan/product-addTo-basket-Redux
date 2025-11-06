import {useSelector, useDispatch} from 'react-redux';
import img from '../../assets/images/basket.jpg';

function Navigation () {
  const dispatch = useDispatch ();
  const basketCount = useSelector (state => state.basket.length);

  return (
    <nav className="nav-menu">
      <h1>Shop</h1>
      <button
        onClick={() => dispatch ({type: 'TOGGLE_BASKET'})}
        className="btn-basket"
      >
        <img src={img} alt="basket" />
        <span>{basketCount}</span>
      </button>
    </nav>
  );
}

export default Navigation;
