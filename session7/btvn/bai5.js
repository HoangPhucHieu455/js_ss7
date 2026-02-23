let squad = [
    "C001-Nguyễn Văn A-Thủ môn",
    "C002-Trần Thị B-Hậu vệ",
    "C003-Lê Văn C-Hậu vệ",
    "C004-Phạm Văn D-Tiền vệ",
    "C005-Hoàng Thị E-Tiền đạo",
    "C006-Vũ Minh F-Tiền đạo",
    "C007-Đặng Văn G-Thủ môn",
];

function listPositions() {
    let roles = [];
    for (let player of squad) {
        let parts = player.split("-");
        let role = parts[2];
        if (!roles.includes(role)) {
            roles.push(role);
        }
    }
    return roles;
}

console.log("Các vị trí trong đội:", listPositions());

function longestNamePlayer() {
    let longest = "";
    for (let player of squad) {
        let parts = player.split("-");
        let name = parts[1];
        if (name.length > longest.length) {
            longest = name;
        }
    }
    return longest;
}

console.log("Cầu thủ có tên dài nhất:", longestNamePlayer());

function countNameStartsWith(letter) {
    let count = 0;
    let lowerLetter = letter.toLowerCase();
    for (let player of squad) {
        let parts = player.split("-");
        let name = parts[1].toLowerCase();
        if (name.startsWith(lowerLetter)) {
            count++;
        }
    }
    return count;
}

console.log("Số cầu thủ có tên bắt đầu bằng chữ 'N':", countNameStartsWith("N"));
