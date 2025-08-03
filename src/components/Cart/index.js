import Cookies from 'js-cookie'
import './index.css'

const Cart = props => {
  const {history} = props
  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken === undefined) {
    history.replace('/login')
  }

  return (
    <div className="container">
      <img
        className="image"
        alt="cart"
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-cart-img.png"
      />
    </div>
  )
}

export default Cart
