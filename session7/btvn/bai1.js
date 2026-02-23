let players = [];

function positionLabel(code) {
    const positions = {
        1: "Thủ môn",
        2: "Hậu vệ",
        3: "Tiền vệ",
        4: "Tiền đạo"
    };
    return positions[code] || "Không xác định";
}

function hasDuplicate(id) {
    return players.some(p => p.id === id);
}

let n = Number(prompt("Nhập số lượng cầu thủ:"));

for (let i = 0; i < n; i++) {
    alert(`Nhập thông tin cho cầu thủ thứ ${i + 1}`);
    let id;
    do {
        id = prompt("Nhập mã cầu thủ:");
        if (hasDuplicate(id)) {
            alert("Mã đã tồn tại, vui lòng nhập lại!");
        }
    } while (hasDuplicate(id));

    let pos;
    do {
        pos = Number(prompt("Chọn vị trí (1-Thủ môn, 2-Hậu vệ, 3-Tiền vệ, 4-Tiền đạo):"));
    } while (![1, 2, 3, 4].includes(pos));

    players.push({ id, position: positionLabel(pos) });
}

function printTeam() {
    console.log("Danh sách đội bóng:");
    players.forEach((p, idx) => {
        console.log(`${idx + 1}. ${p.id} - ${p.position}`);
    });
}

function countPosition(name) {
    let filtered = players
        .map((p, idx) => ({ ...p, index: idx }))
        .filter(p => p.position === name);

    return {
        count: filtered.length,
        indexes: filtered.map(p => p.index)
    };
}

printTeam();

let choice = Number(prompt("Đếm vị trí (1-Thủ môn, 2-Hậu vệ, 3-Tiền vệ, 4-Tiền đạo):"));
let posName = positionLabel(choice);
let result = countPosition(posName);

console.log("Số lượng:", result.count);
console.log("Các index:", result.indexes);
