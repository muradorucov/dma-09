let baseUrl = "https://dummyjson.com";
let datas = []

function getAllData(path) {
  return fetch(`${baseUrl}/${path}`)
    .then((res) => {
      return res.json()
    })
    .then(data => {
      return data[path];
    })
}

// getAllData("products");
// getAllData("users");
// getAllData("carts");



const btns = document.querySelectorAll("#btns button");
const contents = document.querySelectorAll("#contents>div");


btns.forEach((btn, btni) => {
  btn.addEventListener("click", () => {
    btns.forEach(_ => _.classList.remove("active"))
    btn.classList.add("active")
    getAllData(btn.id).then(data => {
      data.forEach(elem => {
        if (btni === 0) {
          contents[btni].firstElementChild.innerHTML += `

    <div class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">

          <img src="${elem.thumbnail}"
            alt="${elem.title}" class="w-full h-48 object-contain bg-gray-50 rounded-lg" />

          <div class="flex flex-col gap-2">
            <h2 class="text-lg font-bold">
        ${elem.title}
            </h2>

            <p class="text-sm text-gray-600 line-clamp-3">
              ${elem.description}
            </p>
          </div>

          <div class="flex justify-between items-center">
            <span class="text-xl font-bold text-green-600">
              $${elem.price}
            </span>

            <span class="text-sm text-red-500 font-medium">
              -${elem.discountPercentage}%
            </span>
          </div>

          <div class="flex flex-wrap gap-2 text-xs">${generateTag(elem.tags)}</div>

          <div class="text-sm text-gray-500">
            Brand: <span class="font-medium text-gray-700">${elem.brand}</span>
          </div>

          <div class="flex justify-between text-sm">
            <span>⭐ Rating: <b>${elem.rating}</b></span>
            <span>📦 Stock: <b>${elem.stock}</b></span>
          </div>

          <div class="text-xs text-gray-400 border-t pt-3">
            ${elem.shippingInformation} · ${elem.returnPolicy}
          </div>

        </div>
`
        }
        else if (btni === 1) {
          contents[btni].firstElementChild.innerHTML += `
           <div class="bg-white rounded-xl shadow p-6 flex flex-col gap-4">

          <!-- Header -->
          <div class="flex items-center gap-4">
            <img src="${elem.image}" class="w-16 h-16 rounded-full border" alt="User Avatar" />

            <div>
              <h2 class="text-lg font-bold">
                ${elem.firstName} ${elem.lastName}
              </h2>
              <p class="text-sm text-gray-500">
                @emilys · admin
              </p>
            </div>
          </div>

          <!-- Personal Info -->
          <div class="text-sm space-y-1">
            <p><b>Email:</b> emily.johnson@x.dummyjson.com</p>
            <p><b>Phone:</b> +81 965-431-3024</p>
            <p><b>Age:</b> 29 · <b>Gender:</b> female</p>
            <p><b>Blood:</b> O- · <b>Eye:</b> Green</p>
          </div>

          <!-- Physical -->
          <div class="flex justify-between text-sm bg-gray-50 rounded-lg p-3">
            <span>Height: <b>193.24 cm</b></span>
            <span>Weight: <b>63.16 kg</b></span>
          </div>

          <!-- Address -->
          <div class="text-sm text-gray-600">
            <b>Address:</b><br />
            626 Main Street, Phoenix<br />
            Mississippi, United States
          </div>

          <!-- Company -->
          <div class="border-t pt-3 text-sm">
            <p class="font-semibold">Company</p>
            <p>Dooley, Kozey and Cronin</p>
            <p class="text-gray-500">Engineering · Sales Manager</p>
          </div>

        </div>
          `
        }
        else if (btni === 2) {
          contents[btni].innerHTML += `
          <div class="bg-white rounded-xl shadow p-6 space-y-6">

        <!-- Cart Header -->
        <div class="flex justify-between items-center">
          <h2 class="text-xl font-bold">
            Cart #1
          </h2>
          <span class="text-sm text-gray-500">
            User ID: 33
          </span>
        </div>

        <!-- Products -->
        <div class="space-y-4">${generateProductForCart(elem.products)}</div>

        <!-- Summary -->
        <div class="border-t pt-4 grid grid-cols-2 gap-4 text-sm">
          <p>Total Products: <b>4</b></p>
          <p>Total Quantity: <b>15</b></p>
          <p class="col-span-2 text-lg font-bold text-green-600">
            Total: $89686.65
          </p>
        </div>

      </div>
          `
        }
      })

      contents.forEach(item => item.classList.add("hidden"))
      contents[btni].classList.remove("hidden");

    })
  })
})


function generateTag(list) {
  let result = ""
  list.forEach(item => {
    result += `
    <span class="px-2 py-1 bg-blue-100 text-blue-700 rounded">
              ${item}
            </span>
    `
  })

  return result
}

function generateProductForCart(list) {
  let result = ""
  list.forEach(item => {
    result += `
          <div class="flex items-center gap-4 border rounded-lg p-4">
            <img src="${item.thumbnail}"
              class="w-20 h-20 object-contain bg-gray-50 rounded" />

            <div class="flex-1">
              <p class="font-semibold">Charger SXT RWD</p>
              <p class="text-sm text-gray-500">
                Qty: 3 · Price: $32999.99
              </p>
            </div>

            <div class="text-right text-sm">
              <p class="line-through text-gray-400">
                $98999.97
              </p>
              <p class="font-bold text-green-600">
                $85743.87
              </p>
            </div>
          </div>
    `
  })

  return result
}