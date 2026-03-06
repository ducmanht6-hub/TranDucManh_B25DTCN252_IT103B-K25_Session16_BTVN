let cart = [];

function addToCart(name, price) {
  cart.push({ name, price });

  displayCart();
}

function displayCart() {
  let cartList = document.getElementById("cartList");
  let total = 0;

  if (cart.length == 0) {
    cartList.innerHTML = "<p>Giỏ hàng trống</p>";
    document.getElementById("total").innerText = 0;
    return;
  }

  cartList.innerHTML = "";

  cart.forEach((item) => {
    total += item.price;

    cartList.innerHTML += `
<div class="cart-item">
<span>${item.name}</span>
<span>${item.price.toLocaleString()}đ</span>
</div>
`;
  });

  document.getElementById("total").innerText = total.toLocaleString();
}

function checkout() {
  if (cart.length == 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }

  alert("Thanh toán thành công!");

  cart = [];
  displayCart();
}
