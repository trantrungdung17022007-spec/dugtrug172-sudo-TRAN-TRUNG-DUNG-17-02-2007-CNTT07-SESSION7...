// ====== 1. Khai báo mảng ======
let players = [];

// ====== 2. Hàm chuyển số sang tên vị trí ======
function getPositionName(choice) {
    switch (choice) {
        case 1: return "Thủ môn";
        case 2: return "Hậu vệ";
        case 3: return "Tiền vệ";
        case 4: return "Tiền đạo";
        default: return "Không xác định";
    }
}

// ====== 3. Hàm kiểm tra mã trùng ======
function isDuplicateId(id) {
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        if (parts[0] === id) {
            return true;
        }
    }
    return false;
}

// ====== 4. Hàm thêm cầu thủ ======
function pushPlayer(id, name, position) {
    let playerString = `${id}-${name}-${position}`;
    players.push(playerString);
}

// ====== 5. Hàm in danh sách ======
function printTeamRoster() {
    console.log(`\n===== DANH SÁCH ĐỘI BÓNG (${players.length} cầu thủ) =====`);

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let id = parts[0];
        let name = parts[1];
        let position = parts[2];

        console.log(`${i + 1}. Mã: ${id} | Tên: ${name} | Vị trí: ${position}`);
    }
}

// ====== 6. Chương trình chính ======
let numberOfPlayers = parseInt(
    prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?")
);

for (let i = 0; i < numberOfPlayers; i++) {

    console.log(`\nNhập cầu thủ ${i + 1}:`);

    // Nhập mã (duy nhất)
    let id;
    do {
        id = prompt("Nhập mã cầu thủ:");
        if (isDuplicateId(id)) {
            alert("Mã đã tồn tại! Vui lòng nhập lại.");
        }
    } while (isDuplicateId(id));

    // Nhập tên (không để trống)
    let name;
    do {
        name = prompt("Nhập tên cầu thủ:");
        if (!name || name.trim() === "") {
            alert("Tên không được để trống!");
        }
    } while (!name || name.trim() === "");

    // Nhập vị trí
    let positionChoice = parseInt(
        prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):")
    );

    let positionName = getPositionName(positionChoice);

    // Thêm vào mảng bằng function
    pushPlayer(id, name, positionName);
}

// In danh sách sau khi nhập xong
printTeamRoster();