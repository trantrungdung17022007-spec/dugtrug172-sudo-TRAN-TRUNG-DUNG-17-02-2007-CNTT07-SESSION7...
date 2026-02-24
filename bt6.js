// ====== 1. Dữ liệu mẫu ======
let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Bình-Hậu vệ",
    "P003-Lê Hoàng-Tiền vệ",
    "P004-Anh-Tiền đạo",
    "P005-Nguyễn Nam-Hậu vệ"
];

// ====== 2. Hàm tìm tên cầu thủ ngắn nhất ======
function getShortestPlayerName() {
    if (players.length === 0) return null;

    let shortestName = players[0].split("-")[1];
    let minLength = shortestName.length;

    for (let i = 1; i < players.length; i++) {
        let parts = players[i].split("-");
        let name = parts[1];

        if (name.length < minLength) {
            minLength = name.length;
            shortestName = name;
        }
    }

    return shortestName;
}

// ====== 3. Hàm đếm cầu thủ có vị trí dài hơn độ dài truyền vào ======
function countPlayersWithPositionLengthGreaterThan(length) {
    let count = 0;

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let position = parts[2];

        if (position.length > length) {
            count++;
        }
    }

    return count;
}

// ====== 4. Chạy chương trình ======
console.log("===== DANH SÁCH ĐỘI BÓNG =====");
console.log(players);

console.log("\nTên cầu thủ ngắn nhất:");
console.log(getShortestPlayerName());

console.log("\nSố cầu thủ có vị trí dài hơn 6 ký tự:");
console.log(countPlayersWithPositionLengthGreaterThan(6));