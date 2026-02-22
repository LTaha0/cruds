let productName = document.getElementById('name')
let price = document.getElementById('price')
let cate = document.getElementById('cate')
let desc = document.getElementById('desc')
let search = document.getElementById('search')
let idI;

let productArr = []

if (localStorage.getItem("products") != null) {
    productArr = JSON.parse(localStorage.getItem("products"))
    displayProducts()
}

function addProduct() {
    let product = {
        name: productName.value,
        price: price.value,
        category: cate.value,
        description: desc.value,
    }

    productArr.push(product)
    localStorage.setItem('products', JSON.stringify(productArr))
    displayProducts()
    clearInput()
}

function displayProducts() {
    let productContainer = ""

    for (let index = 0; index < productArr.length; index++) {

    productContainer += `
    <tr>
        <th>${index + 1}</th>
        <td>${productArr[index].name}</td>
        <td>${productArr[index].price}</td>
        <td>${productArr[index].category}</td>
        <td>${productArr[index].description}</td>
        <td><button onclick="deleteProduct(${index})" class="btn btn-danger">Delete</button></td>
        <td><button onclick="updateProduct(${index})" class="btn btn-warning">Update</button></td>
    </tr>
    `
}

    document.getElementById('table').innerHTML = productContainer
}

function clearInput() {
    productName.value = ""
    price.value = ""
    cate.value = ""
    desc.value = ""
}

function deleteProduct(i) {
    productArr.splice(i, 1)
    localStorage.setItem('products', JSON.stringify(productArr))
    displayProducts()
}
function searchProduct(){
    let searched=search.value

    let productContainer = ""

     for (let i = 0; i < productArr.length; i++) {

        if (productArr[i].name.toLowerCase().includes(searched.toLowerCase())) {

            productContainer += `
            <tr>
                <th scope="row">${i + 1}</th>
                <td>${productArr[i].name}</td>
                <td>${productArr[i].price}</td>
                <td>${productArr[i].category}</td>
                <td>${productArr[i].description}</td>
                <td>
                    <button onclick="deleteProduct(${i})" class="btn btn-danger">
                        Delete
                    </button>
                </td>
                <td>
                    <button onclick="updateProduct(${i}) class="btn btn-warning">
                        Update
                    </button>
                </td>
            </tr>
            `;
        }
    }

    document.getElementById("table").innerHTML = productContainer;
}

function updateProduct(i){
    document.getElementById('add').classList.add('d-none')
    document.getElementById('update').classList.remove('d-none')

     productName.value = productArr[i].name
    price.value = productArr[i].price
    cate.value = productArr[i].category
    desc.value = productArr[i].description

    idI=i
}
function finialUpdate(){
     let product = {
        name: productName.value,
        price: price.value,
        category: cate.value,
        description: desc.value,
    }
    productArr[idI]=product
    localStorage.setItem('products', JSON.stringify(productArr))
    displayProducts()
     document.getElementById('add').classList.remove('d-none')
    document.getElementById('update').classList.add('d-none')
    clearInput()
}
