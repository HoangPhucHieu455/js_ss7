let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Thị B-Hậu vệ",
    "P003-Lê Văn C-Hậu vệ",
    "P004-Phạm Văn D-Tiền vệ",
    "P005-Hoàng Thị E-Tiền đạo",
    "P006-Vũ Minh F-Tiền đạo",
    "P007-Đặng Văn G-Thủ môn",
];

function getShortestPlayerName() {
    let shortest = null;
    for (let player of players) {
        let parts = player.split("-");
        let name = parts[1];
        if (shortest === null || name.length < shortest.length) {
            shortest = name;
        }
    }
    return shortest;
}

function countPlayersWithPositionLengthGreaterThan(length) {
    let count = 0;
    for (let player of players) {
        let parts = player.split("-");
        let position = parts[2];
        if (position.length > length) {
            count++;
        }
    }
    return count;
}

console.log("Tên cầu thủ ngắn nhất:", getShortestPlayerName());
console.log("Số cầu thủ có tên vị trí dài hơn 6 ký tự:", countPlayersWithPositionLengthGreaterThan(6));
