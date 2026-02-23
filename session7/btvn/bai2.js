let ids = ["C001", "C002", "C003", "C004", "C005"];
let names = ["Nguyễn Văn X", "Trần Thị Y", "Lê Văn Z", "Phạm Văn M", "Hoàng Thị N"];
let jerseys = [5, 12, 23, 34, 45];

function showPlayers() {
    console.log("Danh sách cầu thủ:");
    ids.forEach((id, i) => {
        console.log(`${i + 1}. ${id} - ${names[i]} - Số áo: ${jerseys[i]}`);
    });
}

function getIndexById(id) {
    return ids.findIndex(code => code === id);
}

function editPlayer(id, newName, newJersey) {
    let idx = getIndexById(id);
    if (idx === -1) return false;
    names[idx] = newName;
    jerseys[idx] = newJersey;
    return true;
}

showPlayers();

let idUpdate = prompt("Nhập mã cầu thủ muốn cập nhật (C001...)");
let idx = getIndexById(idUpdate);

if (idx === -1) {
    alert("Không tìm thấy cầu thủ!");
} else {
    let newName = prompt("Nhập tên mới:");
    let newJersey = Number(prompt("Nhập số áo mới (1-99):"));
    editPlayer(idUpdate, newName, newJersey);
    alert("Cập nhật thành công!");
    showPlayers();
}
