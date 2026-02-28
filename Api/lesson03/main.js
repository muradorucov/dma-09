const tbody = document.querySelector("table tbody");
const viewModal = document.getElementById("quick-view")
const spinner = document.getElementById("spinner")

getAllData()


function showViewModal(companyId) {
  showSpinner()
  fetch("https://northwind.vercel.app/api/suppliers/" + companyId)
    .then(res => res.json())
    .then(company => {
      viewModal.innerHTML = `
      
       <div class="w-full max-w-lg bg-white rounded-xl shadow-xl p-6 space-y-5">

      <!-- Header -->
      <div class="border-b pb-3">
        <h3 class="text-lg font-semibold text-gray-800">
         ${company.companyName}
        </h3>
        <p class="text-sm text-gray-500">Company ID:  ${company.id}</p>
      </div>

      <!-- Main Info -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <p class="text-gray-500">Contact Name</p>
          <p class="font-medium text-gray-800">${company.contactName}</p>
        </div>

        <div>
          <p class="text-gray-500">Contact Title</p>
          <p class="font-medium text-gray-800">${company.contactTitle}</p>
        </div>
      </div>

      <!-- Address -->
      <div class="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
        <p class="font-semibold text-gray-700">Address</p>

        <p class="text-gray-600">
          ${company.address.street} ${company.address.city}
        </p>

        <p class="text-gray-600">
          Country: <span class="font-medium text-gray-800">${company.address.country}</span>
        </p>

        <p class="text-gray-600">
          Phone: <span class="font-medium text-gray-800">${company.address.phone}</span>
        </p>
      </div>

      <!-- Footer -->
      <div class="flex justify-end pt-3 border-t">
        <button class="px-4 py-2 text-sm rounded-md bg-gray-800 text-white hover:bg-black transition" onclick="closeModal()"
          >
          Close
        </button>
      </div>

    </div>
      `
    })
    .finally(() => {
      hideSpinner()
      viewModal.classList.add("flex");
      viewModal.classList.remove("hidden");
    })
}

function closeModal() {
  viewModal.classList.add("hidden");
  viewModal.classList.remove("flex");
}
viewModal.addEventListener("click", (e) => {
  if (e.target === viewModal) {
    viewModal.classList.add("hidden");
    viewModal.classList.remove("flex");
  }
})


function showSpinner(params) {
  spinner.classList.remove("hidden")
  spinner.classList.add("flex")
}

function hideSpinner(params) {
  spinner.classList.add("hidden")
  spinner.classList.remove("flex")
}


function deleteCompany(companyId) {
  showSpinner()
  fetch("https://northwind.vercel.app/api/suppliers/" + companyId, {
    method: "delete"
  }).then(res => {
    if (res.ok) {
      getAllData()
    }
  }).finally(() => {
    hideSpinner()
  })
}


function getAllData(params) {
  fetch("https://northwind.vercel.app/api/suppliers")
    .then(res => res.json())
    .then(companies => {
      tbody.innerHTML = ""
      companies.forEach(company => {
        tbody.innerHTML += `
          <tr class="hover:bg-gray-50 transition">
              <td class="px-6 py-4 text-sm text-gray-700">${company.id}</td>
              <td class="px-6 py-4 font-medium text-gray-800">${company.companyName}</td>
              <td class="px-6 py-4 text-gray-700">${company.contactName}</td>
              <td class="px-6 py-4 text-gray-600">${company.contactTitle}</td>

              <!-- Actions -->
              <td class="px-6 py-4">
                <div class="flex justify-end gap-2">
                  <button class="px-3 py-1.5 text-sm rounded-md bg-blue-600 text-white hover:bg-blue-700 transition" onclick="showViewModal(${company.id})">
                    View
                  </button>

                  <button
                    class="px-3 py-1.5 text-sm rounded-md bg-yellow-500 text-white hover:bg-yellow-600 transition">
                    Edit
                  </button>

                  <button class="px-3 py-1.5 text-sm rounded-md bg-red-600 text-white hover:bg-red-700 transition" onclick="deleteCompany(${company.id})">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
`
      });
    })
}