// ====== 1. Khai báo mảng ======
let players = [];

// ====== 2. Hàm chuyển số sang tên vị trí ======
function getPositionName(choice) {
    switch (choice) {
        case 1: return "Thủ môn";
        case 2: return "Hậu vệ";
        case 3: return "Tiền vệ";
        case 4: return "Tiền đạo";
        default: return null;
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
    players.push(`${id}-${name}-${position}`);
}

// ====== 5. Hàm in danh sách ======
function printTeamRoster() {
    console.log(`\n===== DANH SÁCH ĐỘI BÓNG (${players.length} cầu thủ) =====`);
    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        console.log(`${i + 1}. Mã: ${parts[0]} | Tên: ${parts[1]} | Vị trí: ${parts[2]}`);
    }
}

// ====== 6. Chương trình chính ======
let numberOfPlayers = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

for (let i = 0; i < numberOfPlayers; i++) {

    console.log(`\nNhập cầu thủ ${i + 1}:`);

    // Nhập mã duy nhất
    let id;
    while (true) {
        id = prompt("Nhập mã cầu thủ:");
        if (!id || id.trim() === "") {
            alert("Mã không được để trống!");
        } else if (isDuplicateId(id)) {
            alert("Mã đã tồn tại! Nhập lại.");
        } else {
            break;
        }
    }

    // Nhập tên
    let name;
    while (true) {
        name = prompt("Nhập tên cầu thủ:");
        if (!name || name.trim() === "") {
            alert("Tên không được để trống!");
        } else {
            break;
        }
    }

    // Nhập vị trí hợp lệ
    let positionName;
    while (true) {
        let choice = parseInt(prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):"));
        positionName = getPositionName(choice);

        if (positionName === null) {
            alert("Vui lòng nhập số từ 1 đến 4!");
        } else {
            break;
        }
    }

    pushPlayer(id, name, positionName);
}

// In danh sách
printTeamRoster();