import { db } from "./firebase.js";

import {
  collection,
  getDocs,
  addDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const table = document.getElementById("productTable");

window.addProduct = async function () {

  const name = document.getElementById("productName").value;
  const price = Number(document.getElementById("price").value);
  const quantity = Number(document.getElementById("quantity").value);

  if (!name || !price || !quantity) {
    alert("Fill all fields");
    return;
  }

  await addDoc(collection(db, "products"), {
    name,
    price,
    quantity
  });

  alert("Product Added!");

  location.reload();
};

async function loadProducts() {

  table.innerHTML = "";

  const snapshot = await getDocs(collection(db, "products"));

  let id = 1;

  snapshot.forEach((doc) => {

    const p = doc.data();

    table.innerHTML += `
      <tr>
        <td>${id++}</td>
        <td>${p.name}</td>
        <td>₹${p.price}</td>
        <td>${p.quantity} Kg</td>
        <td>-</td>
      </tr>
    `;
  });

}

loadProducts();

window.searchProduct = function () {

  let input = document.getElementById("search").value.toLowerCase();

  let rows = document.querySelectorAll("#productTable tr");

  rows.forEach(row => {

    let product = row.cells[1].innerText.toLowerCase();

    row.style.display = product.includes(input) ? "" : "none";

  });

};