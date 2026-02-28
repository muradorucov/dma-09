const delBtn = document.getElementById("btn");
const createBtn = document.getElementById("create")
const editBtn = document.getElementById("edit")
// All data
fetch("https://northwind.vercel.app/api/suppliers")
  .then(res => res.json())
  .then(data => console.log(data))

// SOAP xml
// RESTFULL APi
// Single Data
fetch("https://northwind.vercel.app/api/suppliers/29")
  .then(res => res.json())
  .then(data => console.log(data))

// Delete Data
delBtn.addEventListener("click", () => {
  fetch("https://northwind.vercel.app/api/suppliers/29", {
    method: "delete"
  })
    .then(res => res.json())
    .then(data => console.log(data))
})

// Create Data
createBtn.addEventListener("click", () => {

  const newData = {
    "companyName": "DMA-09",
    "contactName": "Zaur",
    "contactTitle": "Mehebbet",
    "address": {
      "street": "Jet Academy",
      "city": "Tokyo",
      "region": "NULL",
      "postalCode": 100,
      "country": "Japan",
      "phone": "(03) 3555-5011"
    }
  }

  fetch("https://northwind.vercel.app/api/suppliers", {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify(newData)
  })
    .then(res => res.json())
    .then(data => console.log(data))
})

// Update Data
editBtn.addEventListener("click", () => {

  const newData = {
    "companyName": "DMA-09 TEST1",
    "contactName": "Zaur",
    "contactTitle": "Mehebbet",
    "address": {
      "street": "Jet Academy",
      "city": "Tokyo",
      "region": "NULL",
      "postalCode": 100,
      "country": "Japan",
      "phone": "(03) 3555-5011"
    }
  }

  fetch("https://northwind.vercel.app/api/suppliers/4", {
    method: "PUT",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify(newData)
  })
    .then(res => res.json())
    .then(data => console.log(data))
})

// Edit Data
editBtn.addEventListener("click", () => {

  const newData = {
    "contactName": "Zaur"
  }

  fetch("https://northwind.vercel.app/api/suppliers/4", {
    method: "PATCH",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify(newData)
  })
    .then(res => res.json())
    .then(data => console.log(data))
})