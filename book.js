function addBook() {
    let name = document.getElementById("bookname").value;
    let author = document.getElementById("bookauthor").value;
    let date = document.getElementById("bookdate").value;

    if (!name || !author || !date) {
        alert("Please fill all fields!");
        return;
    }

    let table = document.getElementById("outputTable");

    // Create row
    let row = document.createElement("tr");

    // Book Name TD
    let tdName = document.createElement("td");
    tdName.textContent = name;
    row.appendChild(tdName);

    // Author Name TD
    let tdAuthor = document.createElement("td");
    tdAuthor.textContent = author;
    row.appendChild(tdAuthor);

    // Date TD
    let tdDate = document.createElement("td");
    tdDate.textContent = date;
    row.appendChild(tdDate);

    // EDIT BUTTON TD
    let tdEdit = document.createElement("td");
    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "editBtn";

    editBtn.onclick = function () {
        let newName = prompt("Edit Book Name:", tdName.textContent);
        let newAuthor = prompt("Edit Author:", tdAuthor.textContent);
        let newDate = prompt("Edit Date:", tdDate.textContent);

        if (newName) tdName.textContent = newName;
        if (newAuthor) tdAuthor.textContent = newAuthor;
        if (newDate) tdDate.textContent = newDate;
    };

    tdEdit.appendChild(editBtn);
    row.appendChild(tdEdit);

    // REMOVE BUTTON TD (❌)
    let tdRemove = document.createElement("td");
    let removeBtn = document.createElement("button");
    removeBtn.innerHTML = "❌";
    removeBtn.className = "removeBtn";

    removeBtn.onclick = function () {
        row.remove();
    };

    tdRemove.appendChild(removeBtn);
    row.appendChild(tdRemove);

    // Add row to table
    table.appendChild(row);
}
