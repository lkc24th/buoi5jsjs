//Bài 1:
let diem = [12, 8, 15, 20, 5, 18, 22, 10, 7, 14];
let tong = 0;
for (let i = 0; i < 10; i++) {
  tong += diem[i];
}
console.log("Tổng điểm:", tong);
if (tong > 100) {
  console.log("Đội thắng!");
}
console.log("");

//Bài 2:
let i = 1;
while (i <= 10) {
  console.log("Siêu anh hùng đánh bại " + 7 + " x " + i + " kẻ xấu");
  i++;
}
console.log("");

//Bài 3:
let demNguoc = 10;
while (demNguoc >= 0) {
  if (demNguoc > 0) {
    console.log("Đếm ngược:", demNguoc);
  } else {
    console.log("Phóng!");
  }
  demNguoc = demNguoc - 1;
}
console.log("");

//Bài 4:
// for (let capDo = 1; capDo <= 20; capDo++) {
//   console.log("Bạn đang ở cấp độ:" + capDo);
//   if (capDo === 13) {
//     console.log("Đã tìm thấy kho báu ở cấp độ:" + capDo);
//     break;
//   }
// }
// console.log("");

//Bài 5:
let soTienVay;
do {
  soTienVay = Number(prompt("nhập số tiền vay(USD):"));
} while (soTienVay < 100 || soTienVay > 1000);
let laiSuat = 0.05;
let soNamCanTinh = 10;
let nam = 1;
let duNo = soTienVay;
do {
  if (duNo > 2 * soTienVay) break;
  duNo += duNo * laiSuat;
  console.log("Năm " + nam + ":" + duNo);
  nam++;
} while (nam <= soNamCanTinh);
console.log("Dư nợ sau " + soNamCanTinh + "năm là:" + duNo);
console.log("");

//Bài 6:
for (let hang = 1; hang <= 5; hang++) {
  let dong = "";
  for (let sao = 1; sao <= hang; sao++) {
    dong += "*";
  }
  console.log(dong);
}
console.log("");

//Bài 7:
function soNguyento() {
  let n;
  for (n = 2; n <= 100; n++) {
    let j;
    for (j = 2; j < n; j++) {
      if (n % j === 0) {
        break;
      }
    }
    if (j === n) {
      console.log("Số nguyên tố:" + n);
    }
  }
}
soNguyento();
console.log("");

//Bài 8:
let phieuBau = [
  { ungCuVien: "A", soPhieu: 5 },
  { ungCuVien: "B", soPhieu: 3 },
  { ungCuVien: "C", soPhieu: 10 },
];
let sum = 0;
for (let i of phieuBau) {
  sum = sum + i.soPhieu;
}
console.log("Tổng số phiếu là:" + sum);
for (let j in phieuBau) {
  console.log(
    "Chi tiết từng ứng cử viên:" + phieuBau[j].ungCuVien,
    phieuBau[j].soPhieu + " phiếu"
  );
}
