const form = document.getElementById("productForm");
const inputName = document.getElementById("productName");
const inputPrice = document.getElementById("productPrice");
const list = document.getElementById("productList");

let stt = 1;

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = inputName.value.trim();
    const price = inputPrice.value.trim();

    if (!name || !price) return;
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${stt}</td>
        <td>${name}</td>
        <td>${price}</td>
        <td>
            <button class="delete">Xóa</button>
        </td>
    `;
    const deleteBtn = tr.querySelector(".delete");
    deleteBtn.addEventListener("click", () => {
        tr.remove();
        capNhatSTT();
    });

    list.appendChild(tr);

    stt++;
    inputName.value = "";
    inputPrice.value = "";
    inputName.focus();
});
function capNhatSTT() {
    const rows = list.querySelectorAll("tr");
    stt = 1;
    rows.forEach((row) => {
        row.children[0].textContent = stt++;
    });
}
