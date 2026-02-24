// ====== 1. Khai báo mảng ======
let playerIds = [];
let playerPositions = [];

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

// ====== 3. Hàm kiểm tra mã cầu thủ có trùng không ======
function isDuplicateId(id) {
    for (let i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === id) {
            return true;
        }
    }
    return false;
}

// ====== 4. Hàm in danh sách đội bóng ======
function printTeamRoster() {
    console.log(`\nĐội bóng hiện tại (${playerIds.length} cầu thủ):`);
    for (let i = 0; i < playerIds.length; i++) {
        console.log(`${i + 1}. ${playerIds[i]} - ${playerPositions[i]}`);
    }
}

// ====== 5. Hàm tìm cầu thủ theo vị trí ======
function findPlayersByPosition(position) {
    let indexes = [];
    let positionName = getPositionName(position);

    for (let i = 0; i < playerPositions.length; i++) {
        if (playerPositions[i] === positionName) {
            indexes.push(i);
        }
    }

    return indexes;
}

// ====== 6. Chương trình chính ======
let numberOfPlayers = parseInt(prompt("Có bao nhiêu cầu thủ cần nhập vào đội bóng?"));

for (let i = 0; i < numberOfPlayers; i++) {
    console.log(`\nNhập cầu thủ ${i + 1}:`);

    let id;

    // Kiểm tra mã duy nhất
    do {
        id = prompt("Mã cầu thủ:");
        if (isDuplicateId(id)) {
            alert("Mã cầu thủ đã tồn tại! Vui lòng nhập lại.");
        }
    } while (isDuplicateId(id));

    let positionChoice = parseInt(
        prompt("Vị trí (1: Thủ môn 2: Hậu vệ 3: Tiền vệ 4: Tiền đạo):")
    );

    playerIds.push(id);
    playerPositions.push(getPositionName(positionChoice));
}

// Nhập vị trí cần tìm
let searchPosition = parseInt(
    prompt("Nhập vị trí cầu thủ muốn đếm số lượng (1: Thủ môn, 2: Hậu vệ, 3: Tiền vệ, 4: Tiền đạo):")
);

// Xuất kết quả
printTeamRoster();

let resultIndexes = findPlayersByPosition(searchPosition);
let positionName = getPositionName(searchPosition);

console.log(`\nSố cầu thủ ở vị trí ${positionName}: ${resultIndexes.length}`);
console.log(`Các chỉ số cầu thủ ở vị trí ${positionName}: ${resultIndexes.join(", ")}`);