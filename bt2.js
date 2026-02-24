// ====== 1. Dữ liệu ban đầu (khai báo cứng) ======
let playerIds = ["P001", "P002", "P003"];
let playerNames = ["Nguyễn Văn A", "Trần Văn B", "Lê Văn C"];
let playerJerseyNumbers = [10, 5, 9];

// ====== 2. Hàm in danh sách đội bóng ======
function printTeamRoster() {
    console.log("\n===== DANH SÁCH ĐỘI BÓNG =====");
    for (let i = 0; i < playerIds.length; i++) {
        console.log(
            `${i + 1}. ${playerIds[i]} - ${playerNames[i]} - Số áo: ${playerJerseyNumbers[i]}`
        );
    }
}

// ====== 3. Hàm cập nhật tên và số áo ======
function updatePlayerNameAndJersey(playerId, newName, newJerseyNumber) {
    for (let i = 0; i < playerIds.length; i++) {
        if (playerIds[i] === playerId) {

            playerNames[i] = newName;
            playerJerseyNumbers[i] = newJerseyNumber;

            return true; // cập nhật thành công
        }
    }
    return false; // không tìm thấy mã
}

// ====== 4. Chương trình chính ======

// In danh sách ban đầu
printTeamRoster();

// Nhập mã cần cập nhật
let idToUpdate = prompt("Nhập mã cầu thủ muốn cập nhật (ví dụ: P001):");

if (idToUpdate !== null) {

    let newName = prompt("Nhập tên mới cho cầu thủ:");
    let newJerseyNumber = parseInt(
        prompt("Nhập số áo mới (1–99):")
    );

    if (newJerseyNumber < 1 || newJerseyNumber > 99 || isNaN(newJerseyNumber)) {
        alert("Số áo không hợp lệ! Phải từ 1 đến 99.");
    } else {

        let result = updatePlayerNameAndJersey(
            idToUpdate,
            newName,
            newJerseyNumber
        );

        if (result) {
            console.log("\nCập nhật thành công!");
            printTeamRoster();
        } else {
            console.log("\nKhông tìm thấy cầu thủ với mã này!");
        }
    }
}