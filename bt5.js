// ====== 1. Dữ liệu mẫu ======
let players = [
    "P001-Nguyễn Văn A-Thủ môn",
    "P002-Trần Văn Bình-Hậu vệ",
    "P003-Lê Minh Hoàng-Tiền vệ",
    "P004-Phạm Anh Tuấn-Tiền đạo",
    "P005-Nguyễn Hoàng Nam-Hậu vệ"
];

// ====== 2. Hàm lấy tất cả vị trí duy nhất ======
function getAllPositions() {
    let positions = [];

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let position = parts[2];

        if (!positions.includes(position)) {
            positions.push(position);
        }
    }

    return positions;
}

// ====== 3. Hàm tìm cầu thủ có tên dài nhất ======
function findPlayersWithLongestName() {
    let longestName = "";
    let maxLength = 0;

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let name = parts[1];

        if (name.length > maxLength) {
            maxLength = name.length;
            longestName = name;
        }
    }

    return longestName;
}

// ====== 4. Hàm đếm cầu thủ bắt đầu bằng chữ cái ======
function countPlayersStartingWithLetter(letter) {
    let count = 0;
    let lowerLetter = letter.toLowerCase();

    for (let i = 0; i < players.length; i++) {
        let parts = players[i].split("-");
        let name = parts[1];

        if (name.toLowerCase().startsWith(lowerLetter)) {
            count++;
        }
    }

    return count;
}

// ====== 5. Chạy chương trình ======
console.log("===== DANH SÁCH ĐỘI BÓNG =====");
console.log(players);

console.log("\nCác vị trí trong đội:");
console.log(getAllPositions());

console.log("\nCầu thủ có tên dài nhất:");
console.log(findPlayersWithLongestName());

console.log("\nSố cầu thủ có tên bắt đầu bằng chữ 'N':");
console.log(countPlayersStartingWithLetter("N"));