let squad = [
    "C001-Nguyễn Văn H-Thủ môn",
    "C002-Trần Thị I-Hậu vệ",
    "C003-Lê Văn J-Hậu vệ",
    "C004-Phạm Văn K-Tiền vệ",
    "C005-Hoàng Thị L-Tiền đạo",
    "C006-Vũ Minh M-Tiền đạo",
    "C007-Đặng Văn N-Thủ môn",
];

function showRoster() {
    console.log("Danh sách cầu thủ:");
    for (let i = 0; i < squad.length; i++) {
        let parts = squad[i].split("-");
        console.log(`${i + 1}. ${parts[0]} | ${parts[1]} | ${parts[2]}`);
    }
}

function countByRole() {
    let summary = {};
    for (let player of squad) {
        let parts = player.split("-");
        let role = parts[2];
        summary[role] = (summary[role] || 0) + 1;
    }
    return summary;
}

function checkGoalkeeper() {
    return squad.some(p => p.split("-")[2] === "Thủ môn");
}

showRoster();

console.log("Số lượng cầu thủ theo vị trí:");
console.log(countByRole());

console.log("Đội có thủ môn không?");
console.log(checkGoalkeeper());
