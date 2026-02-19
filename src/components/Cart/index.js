import Header from '../Header'
import CartListView from '../CartListView'

import CartContext from '../../context/CartContext'
import EmptyCartView from '../EmptyCartView'

import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value
      const showEmptyView = cartList.length === 0
      // TODO: Update the functionality to remove all the items in the cart
      const removeAllItems = () => {
        removeAllCartItems()
      }
      const totalBill = () => {
        //acc is total value adding up starts with 0 and item is current item
        return cartList.reduce(
          (acc, item) => acc + item.quantity * item.price,
          0,
        )
      }
      return (
        <>
          <Header />
          <div className="cart-container">
            {showEmptyView ? (
              <EmptyCartView />
            ) : (
              <div className="cart-content-container">
                <h1 className="cart-heading">My Cart</h1>
                <div className="remove-container">
                  {' '}
                  <button className="remove-btn" onClick={removeAllItems}>
                    Remove all
                  </button>
                </div>

                <CartListView />
                {/* TODO: Add your code for Cart Summary here */}
                <div className="totalBill">
                  <div>
                    {' '}
                    <h1>Order Total:Rs {totalBill()} /-</h1>
                    <p>{cartList.length} Items in cart</p>
                    <button className="checkout">Checkout</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)
export default Cart
