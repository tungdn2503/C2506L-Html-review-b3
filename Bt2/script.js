const form = document.getElementById("userForm");
const inputName = document.getElementById("userName");
const inputEmail = document.getElementById("userEmail");
const list = document.getElementById("userList");

let stt = 1;

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = inputName.value.trim();
    const email = inputEmail.value.trim();

    if (!name || !email) return;
    const tr = document.createElement("tr");

    tr.innerHTML = `
        <td>${stt}</td>
        <td>${name}</td>
        <td>${email}</td>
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
    inputEmail.value = "";
    inputName.focus();
});
function capNhatSTT() {
    const rows = list.querySelectorAll("tr");
    stt = 1;
    rows.forEach((row) => {
        row.children[0].textContent = stt++;
    });
}
