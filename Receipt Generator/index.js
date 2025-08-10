const addItemBtn = document.getElementById('addItemBtn');
const itemNameInput = document.getElementById('itemName');
const itemPriceInput = document.getElementById('itemPrice');
const itemsList = document.getElementById('itemsList');
const totalPriceEl = document.getElementById('totalPrice');

let items = [];

addItemBtn.addEventListener('click', () => {
  const name = itemNameInput.value.trim();
  const price = parseFloat(itemPriceInput.value);

  if (name === '' || isNaN(price) || price < 0) {
    alert('Please enter a valid item name and price.');
    return;
  }

  items.push({ name, price });

  itemNameInput.value = '';
  itemPriceInput.value = '';

  renderReceipt();
});

function renderReceipt() {
  itemsList.innerHTML = '';

  let total = 0;

  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = `${item.name} - $${item.price.toFixed(2)}`;
    itemsList.appendChild(li);
    total += item.price;
  });

  totalPriceEl.textContent = `Total: $${total.toFixed(2)}`;
}
