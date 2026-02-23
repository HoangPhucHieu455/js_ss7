let team = [];
let roles = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];

let total = Number(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng"));

for (let i = 0; i < total; i++) {
    alert("Nhập cầu thủ " + (i + 1));
    let id;
    let duplicate;

    do {
        id = prompt("Nhập mã cầu thủ:");
        duplicate = team.some(player => player.split("-")[0] === id);
        if (duplicate) {
            alert("Mã cầu thủ đã tồn tại, nhập lại!");
        }
    } while (duplicate);

    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
    } while (!name);

    let posChoice;
    do {
        posChoice = Number(prompt("Nhập vị trí (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):"));
    } while (posChoice < 1 || posChoice > 4);

    let posName = roles[posChoice - 1];
    team.push(id + "-" + name + "-" + posName);
}

function showRoster() {
    console.log("Danh sách cầu thủ:");
    team.forEach((player, i) => {
        let parts = player.split("-");
        console.log(`${i + 1}. Mã: ${parts[0]} | Tên: ${parts[1]} | Vị trí: ${parts[2]}`);
    });
}

function addPlayer(id, name, position) {
    team.push(id + "-" + name + "-" + position);
}

showRoster();

addPlayer("C999", "Nguyễn Văn K", "Tiền đạo");

console.log("Sau khi thêm:");
showRoster();
