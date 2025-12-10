let productName = document.getElementById("productName");
console.log(productName);
let productPrice = document.getElementById("productPrice");
console.log(productPrice);
let productCategory = document.getElementById("productCat");
console.log(productCategory);
let productDescription = document.getElementById("productDesc");
console.log(productCategory);
let btn = document.getElementById("btn");
// validate
let productNameAlert = document.getElementById("productNameAlert");
let productAlertPrice = document.getElementById("productAlertPrice");
let productAlertCat = document.getElementById("productAlertCat");
let productAlerDesc = document.getElementById("productAlertDesc");
let productContainer = [];
let mood = "create";
let tmp;
if (localStorage.getItem("productData") != null) {
  productContainer = JSON.parse(localStorage.getItem("productData"));
  show();
} else {
  productContainer = [];
}
function addproduct() {
  if (
    ValidateproductName() == true &&
    ValidateproductPrice() == true &&
    validateProductCat() == true &&
    validtadaeProductDest() == true
  ) {
    let add = {
      name: productName.value,
      price: productPrice.value,
      cat: productCategory.value,
      desc: productDescription.value,
    };
    console.log(add);
    if (mood === "create") {
      productContainer.push(add);
    } else {
      productContainer[tmp] = add;
      mood = "create";
      btn.innerHTML = "addData";
    }

    show();
    localStorage.setItem("productData", JSON.stringify(productContainer));
    clearData();
  }
}
// clear
function clearData() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDescription.value = "";
}
// show data
function show() {
  let productData = "";
  for (let i = 0; i < productContainer.length; i++) {
    productData += `
      <tr>
        <td>${i + 1}</td>
        <td>${productContainer[i].name}</td>
        <td>${productContainer[i].price}</td>
        <td>${productContainer[i].cat}</td>
        <td>${productContainer[i].desc}</td>
        <td><button class="btn btn-outline-warning" onclick="Updatedata(${i})">Update</button></td>
        <td><button class="btn btn-outline-danger" onclick="deletProduct(${i})">Delete</button></td>
      </tr>
    `;
  }
  document.getElementById("rowData").innerHTML = productData;
}
// delete
function deletProduct(trim) {
  productContainer.splice(trim, 1);
  localStorage.setItem("productData", JSON.stringify(productContainer));
  show();
}

// up data
function Updatedata(i) {
  productName.value = productContainer[i].name;
  productPrice.value = productContainer[i].price;
  productCategory.value = productContainer[i].cat;
  productDescription.value = productContainer[i].desc;
  btn.innerHTML = "update";
  mood = "update";
  tmp = i;
}

// search
function searchProduct(trim) {
  let productData = "";
  for (let i = 0; i < productContainer.length; i++) {
    if (productContainer[i].name.toLowerCase().includes(trim.toLowerCase())) {
      productData += `
      
     <tr>
        <td>${i + 1}</td>
        <td>${productContainer[i].name}</td>
        <td>${productContainer[i].price}</td>
        <td>${productContainer[i].cat}</td>
        <td>${productContainer[i].desc}</td>
        <td><button class="btn btn-outline-warning" onclick="Updatedata(${i})">Update</button></td>
        <td><button class="btn btn-outline-danger" onclick="deletProduct(${i})">Delete</button></td>
      </tr>
    `;
    }
  }
  document.getElementById("rowData").innerHTML = productData;
}
// product name
function ValidateproductName() {
  let regex = /^[A-Z][a-z]{2,15}$/;
  if (regex.test(productName.value)) {
    productName.classList.add("is-valid");
    productName.classList.remove("is-invalid");
    productNameAlert.classList.add("d-none");
    productNameAlert.classList.remove("d-block");
    return true;
  } else {
    productName.classList.add("is-invalid");
    productName.classList.remove("is-valid");
    productNameAlert.classList.add("d-block");
  }
  return false;
}
productName.addEventListener("blur", ValidateproductName);
// price validate

function ValidateproductPrice() {
  let regex = /^(?:[1-9]\d{0,4}|100000)$/;
  if (regex.test(productPrice.value)) {
    productPrice.classList.add("is-valid");
    productPrice.classList.remove("is-invalid");
    productAlertPrice.classList.add("d-none");
    productAlertPrice.classList.remove("d-block");
    return true;
  } else {
    productPrice.classList.add("is-invalid");
    productPrice.classList.remove("is-invalid");
    productAlertPrice.classList.add("d-block");
  }
  return false;
}
productPrice.addEventListener("blur", ValidateproductPrice);
// cat validate
function validateProductCat() {
  let regex = /^[A-Z][a-z]{2,15}$/;
  if (regex.test(productCategory.value)) {
    productCategory.classList.add("is-valid");
    productCategory.classList.remove("is-invalid");
    productAlertCat.classList.add("d-none");
    productAlertCat.classList.remove("d-block");
    return true;
  } else {
    productCategory.classList.add("is-invalid");
    productCategory.classList.remove("is-invalid");
    productAlertCat.classList.add("d-block");
  }
  return false;
}
productCategory.addEventListener("blur", validateProductCat);

// desc validate
function validtadaeProductDest() {
  let regex = /^[A-Z][a-z]{2,15}$/;
  if (regex.test(productDescription.value)) {
    productDescription.classList.add("is-valid");
    productDescription.classList.remove("is-invalid");
    productAlerDesc.classList.add("d-none");
    productAlerDesc.classList.remove("d-block");
    return true;
  } else {
    productDescription.classList.add("is-invalid");
    productDescription.classList.remove("is-valid");
    productAlerDesc.classList.add("d-block");
  }
  return false;
}

productDescription.addEventListener("blur", validtadaeProductDest);
