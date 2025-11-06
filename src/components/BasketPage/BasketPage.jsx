import { useSelector, useDispatch } from "react-redux"

function BasketPage() {
  const dispatch = useDispatch()
  const basket = useSelector((state) => state.basket)
  const showBasket = useSelector((state) => state.showBasket)

  if (!showBasket) return null

  const totalPrice = basket.reduce((sum, item) => sum + item.price, 0)

  const handleRemove = (index) => {
    dispatch({ type: "REMOVE_FROM_BASKET", payload: index })
  }

  return (
    <div className="basket-wrapper">
      <div className="top-basket">
        <h2>Selected Products</h2>
        <button onClick={() => dispatch({ type: "TOGGLE_BASKET" })}>✕</button>
      </div>
      {basket.length > 0 ? (
        <>
          <ul className="basket-list">
            {basket.map((item, i) => (
              <li key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <span>{item.title}</span> - <span>${item.price}</span>
                </div>
                <button onClick={() => handleRemove(i)}> X </button>
              </li>
            ))}
          </ul>
          <div className="basket-total">
            <strong>Total Price:</strong>
            <b>${totalPrice.toFixed(2)}</b>
          </div>
        </>
      ) : (
        <p>No selected Products</p>
      )}
    </div>
  )
}

export default BasketPage
