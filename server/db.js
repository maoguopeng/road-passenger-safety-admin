// 数据库初始化与虚构种子数据
// 注意：本文件生成的全部是随机虚构数据，与任何真实企业、车辆、个人无关。
import Database from "better-sqlite3";

const db = new Database(":memory:"); // 内存库，每次启动重新生成，纯演示

db.exec(`
  CREATE TABLE vehicles (
    id INTEGER PRIMARY KEY,
    plate TEXT, model TEXT, seats INTEGER,
    insuranceExpiry TEXT, inspectionExpiry TEXT, permitExpiry TEXT,
    status TEXT
  );
  CREATE TABLE drivers (
    id INTEGER PRIMARY KEY,
    name TEXT, idNumber TEXT, license TEXT,
    qualCertExpiry TEXT, phone TEXT
  );
`);

const rand = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = (arr) => arr[rand(0, arr.length - 1)];
const pad = (n) => String(n).padStart(2, "0");

// 生成虚构身份证号（仅用于演示年龄计算，非真实有效号码）
function fakeId(birthYear) {
  const region = "330100";
  const bdate = `${birthYear}${pad(rand(1, 12))}${pad(rand(1, 28))}`;
  const seq = String(rand(100, 999));
  const last = "0123456789X"[rand(0, 10)];
  return region + bdate + seq + last;
}

const surnames = "王李张刘陈杨黄赵周吴徐孙马朱胡林何郭".split("");
const given = "建国海明志强伟刚军勇涛斌磊鹏飞超亮辉强".split("");
const fakeName = () => pick(surnames) + pick(given) + (Math.random() > 0.5 ? pick(given) : "");
const futureDate = () => `2026-${pad(rand(1, 12))}-${pad(rand(1, 28))}`;

export function seed() {
  const insV = db.prepare(
    "INSERT INTO vehicles (plate,model,seats,insuranceExpiry,inspectionExpiry,permitExpiry,status) VALUES (?,?,?,?,?,?,?)"
  );
  for (let i = 0; i < 22; i++) {
    const plate = `浙A${pick("BCDFGHJK".split(""))}${rand(10, 99)}${pick("XYZWQ".split(""))}${rand(0, 9)}`;
    insV.run(
      plate, pick(["宇通 ZK6122", "金龙 XMQ6900", "海格 KLQ6896", "比亚迪 C8"]),
      pick([35, 39, 45, 49, 53]), futureDate(), futureDate(), futureDate(),
      pick(["在营", "在营", "在营", "维保中"])
    );
  }
  const insD = db.prepare(
    "INSERT INTO drivers (name,idNumber,license,qualCertExpiry,phone) VALUES (?,?,?,?,?)"
  );
  for (let i = 0; i < 21; i++) {
    insD.run(
      fakeName(), fakeId(rand(1970, 1998)), pick(["A1", "A1", "A3", "B1"]),
      futureDate(), `138${rand(10000000, 99999999)}`
    );
  }
}

export default db;
