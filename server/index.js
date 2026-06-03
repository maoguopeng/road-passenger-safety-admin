// 道路客运安全管理系统 — 后端 API
// 演示用，数据均为虚构，内存数据库每次启动重置。
import express from "express";
import cors from "cors";
import db, { seed } from "./db.js";

seed(); // 启动时生成虚构种子数据

const app = express();
app.use(cors());
app.use(express.json());

const TODAY = new Date("2026-06-01");

// 计算证照到期状态
function expiryStatus(dateStr) {
  const diff = Math.ceil((new Date(dateStr) - TODAY) / 86400000);
  if (diff < 0) return { level: "expired", days: diff, label: "已过期" };
  if (diff <= 30) return { level: "warning", days: diff, label: `${diff}天后到期` };
  return { level: "ok", days: diff, label: "正常" };
}

function ageFromId(id) {
  if (!id || id.length < 14) return null;
  const y = +id.slice(6, 10), m = +id.slice(10, 12), d = +id.slice(12, 14);
  if (!y) return null;
  let age = TODAY.getFullYear() - y;
  if (TODAY.getMonth() + 1 < m || (TODAY.getMonth() + 1 === m && TODAY.getDate() < d)) age--;
  return age;
}

function maskId(id) {
  if (!id || id.length < 10) return id;
  return id.slice(0, 6) + "********" + id.slice(-4);
}

// 车辆列表
app.get("/api/vehicles", (req, res) => {
  const rows = db.prepare("SELECT * FROM vehicles ORDER BY id").all();
  res.json(rows);
});

// 驾驶员列表（身份证脱敏，附自动计算的年龄）
app.get("/api/drivers", (req, res) => {
  const rows = db.prepare("SELECT * FROM drivers ORDER BY id").all();
  res.json(rows.map((d) => ({
    ...d,
    age: ageFromId(d.idNumber),
    idNumber: maskId(d.idNumber), // 对外只返回脱敏后的号码
  })));
});

// 证照到期预警汇总
app.get("/api/alerts", (req, res) => {
  const list = [];
  for (const v of db.prepare("SELECT * FROM vehicles").all()) {
    for (const [item, date] of [
      ["交强险/商业险", v.insuranceExpiry],
      ["年检", v.inspectionExpiry],
      ["营运证", v.permitExpiry],
    ]) {
      const st = expiryStatus(date);
      if (st.level !== "ok") list.push({ type: "车辆", who: v.plate, item, date, ...st });
    }
  }
  for (const d of db.prepare("SELECT * FROM drivers").all()) {
    const st = expiryStatus(d.qualCertExpiry);
    if (st.level !== "ok")
      list.push({ type: "司机", who: d.name, item: "从业资格证", date: d.qualCertExpiry, ...st });
  }
  list.sort((a, b) => a.days - b.days);
  res.json(list);
});

// 汇总统计
app.get("/api/summary", (req, res) => {
  const vehicles = db.prepare("SELECT * FROM vehicles").all();
  const drivers = db.prepare("SELECT * FROM drivers").all();
  let expired = 0, warning = 0;
  const check = (date) => {
    const l = expiryStatus(date).level;
    if (l === "expired") expired++;
    else if (l === "warning") warning++;
  };
  vehicles.forEach((v) => { check(v.insuranceExpiry); check(v.inspectionExpiry); check(v.permitExpiry); });
  drivers.forEach((d) => check(d.qualCertExpiry));
  res.json({
    vehicleCount: vehicles.length,
    activeVehicles: vehicles.filter((v) => v.status === "在营").length,
    driverCount: drivers.length,
    expiredCount: expired,
    warningCount: warning,
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`安全管理系统 API 运行于 http://localhost:${PORT}`));
