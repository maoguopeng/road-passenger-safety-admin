import React, { useState, useMemo, useEffect } from "react";

// API 地址：默认走相对路径 /api，可通过 Vite 代理或同源部署连接后端。
// 连不上后端时（如没启动 server），自动回退到下方内置的虚构数据。
const API_BASE = "/api";

// 以下全部为虚构演示数据，与任何真实企业、车辆、个人无关。
const VEHICLES = [{"id": 1, "plate": "浙AB62X4", "model": "金龙 XMQ6900", "seats": 45, "insuranceExpiry": "2026-12-08", "inspectionExpiry": "2026-01-24", "permitExpiry": "2026-05-17", "status": "在营"}, {"id": 2, "plate": "浙AK28W7", "model": "海格 KLQ6896", "seats": 49, "insuranceExpiry": "2026-11-16", "inspectionExpiry": "2026-02-06", "permitExpiry": "2026-04-01", "status": "在营"}, {"id": 3, "plate": "浙AK96Y7", "model": "海格 KLQ6896", "seats": 39, "insuranceExpiry": "2026-06-17", "inspectionExpiry": "2026-02-14", "permitExpiry": "2026-06-05", "status": "在营"}, {"id": 4, "plate": "浙AC27Q5", "model": "比亚迪 C8", "seats": 53, "insuranceExpiry": "2026-05-12", "inspectionExpiry": "2026-05-11", "permitExpiry": "2026-03-25", "status": "维保中"}, {"id": 5, "plate": "浙AJ70Y8", "model": "比亚迪 C8", "seats": 35, "insuranceExpiry": "2026-04-05", "inspectionExpiry": "2026-02-28", "permitExpiry": "2026-04-09", "status": "在营"}, {"id": 6, "plate": "浙AB81Y1", "model": "宇通 ZK6122", "seats": 45, "insuranceExpiry": "2026-09-11", "inspectionExpiry": "2026-03-14", "permitExpiry": "2026-01-09", "status": "在营"}, {"id": 7, "plate": "浙AJ80W4", "model": "宇通 ZK6122", "seats": 35, "insuranceExpiry": "2026-03-17", "inspectionExpiry": "2026-03-03", "permitExpiry": "2026-06-16", "status": "维保中"}, {"id": 8, "plate": "浙AC75W7", "model": "海格 KLQ6896", "seats": 49, "insuranceExpiry": "2026-02-22", "inspectionExpiry": "2026-01-03", "permitExpiry": "2026-05-27", "status": "在营"}, {"id": 9, "plate": "浙AJ72Y5", "model": "宇通 ZK6122", "seats": 53, "insuranceExpiry": "2026-01-07", "inspectionExpiry": "2026-06-19", "permitExpiry": "2026-09-21", "status": "维保中"}, {"id": 10, "plate": "浙AJ64W8", "model": "宇通 ZK6122", "seats": 35, "insuranceExpiry": "2026-06-20", "inspectionExpiry": "2026-09-27", "permitExpiry": "2026-01-25", "status": "维保中"}, {"id": 11, "plate": "浙AG20W6", "model": "比亚迪 C8", "seats": 39, "insuranceExpiry": "2026-02-22", "inspectionExpiry": "2026-02-22", "permitExpiry": "2026-03-08", "status": "维保中"}, {"id": 12, "plate": "浙AD89Z9", "model": "比亚迪 C8", "seats": 49, "insuranceExpiry": "2026-09-05", "inspectionExpiry": "2026-11-14", "permitExpiry": "2026-10-23", "status": "在营"}, {"id": 13, "plate": "浙AB83X1", "model": "宇通 ZK6122", "seats": 39, "insuranceExpiry": "2026-03-10", "inspectionExpiry": "2026-07-22", "permitExpiry": "2026-11-15", "status": "在营"}, {"id": 14, "plate": "浙AC70W9", "model": "比亚迪 C8", "seats": 35, "insuranceExpiry": "2026-07-24", "inspectionExpiry": "2026-10-07", "permitExpiry": "2026-05-05", "status": "维保中"}, {"id": 15, "plate": "浙AK29Y7", "model": "比亚迪 C8", "seats": 39, "insuranceExpiry": "2026-09-11", "inspectionExpiry": "2026-04-11", "permitExpiry": "2026-07-03", "status": "在营"}, {"id": 16, "plate": "浙AC87X5", "model": "宇通 ZK6122", "seats": 39, "insuranceExpiry": "2026-02-11", "inspectionExpiry": "2026-11-08", "permitExpiry": "2026-08-22", "status": "在营"}, {"id": 17, "plate": "浙AG72X8", "model": "海格 KLQ6896", "seats": 53, "insuranceExpiry": "2026-07-23", "inspectionExpiry": "2026-01-22", "permitExpiry": "2026-08-22", "status": "在营"}, {"id": 18, "plate": "浙AB26Z3", "model": "海格 KLQ6896", "seats": 35, "insuranceExpiry": "2026-09-28", "inspectionExpiry": "2026-09-10", "permitExpiry": "2026-05-22", "status": "在营"}, {"id": 19, "plate": "浙AG41W4", "model": "宇通 ZK6122", "seats": 49, "insuranceExpiry": "2026-11-06", "inspectionExpiry": "2026-07-02", "permitExpiry": "2026-12-08", "status": "维保中"}, {"id": 20, "plate": "浙AB59W9", "model": "比亚迪 C8", "seats": 39, "insuranceExpiry": "2026-12-05", "inspectionExpiry": "2026-01-01", "permitExpiry": "2026-03-10", "status": "在营"}, {"id": 21, "plate": "浙AF66W5", "model": "金龙 XMQ6900", "seats": 45, "insuranceExpiry": "2026-05-19", "inspectionExpiry": "2026-02-23", "permitExpiry": "2026-11-02", "status": "在营"}, {"id": 22, "plate": "浙AH68Q8", "model": "比亚迪 C8", "seats": 49, "insuranceExpiry": "2026-11-02", "inspectionExpiry": "2026-02-18", "permitExpiry": "2026-01-08", "status": "在营"}];
const DRIVERS = [{"id": 1, "name": "刘鹏涛", "idNumber": "33010019810516782X", "license": "B1", "qualCertExpiry": "2026-02-17", "phone": "13836889106"}, {"id": 2, "name": "周辉斌", "idNumber": "330100197112228217", "license": "A1", "qualCertExpiry": "2026-04-20", "phone": "13811824888"}, {"id": 3, "name": "马超", "idNumber": "330100198602041519", "license": "B1", "qualCertExpiry": "2026-07-26", "phone": "13864701840"}, {"id": 4, "name": "徐强亮", "idNumber": "330100198501274684", "license": "B1", "qualCertExpiry": "2026-06-14", "phone": "13875774448"}, {"id": 5, "name": "赵建", "idNumber": "330100198705184157", "license": "A1", "qualCertExpiry": "2026-07-17", "phone": "13846981042"}, {"id": 6, "name": "周辉建", "idNumber": "330100197404066001", "license": "B1", "qualCertExpiry": "2026-12-17", "phone": "13815117073"}, {"id": 7, "name": "徐建", "idNumber": "330100199803011312", "license": "A3", "qualCertExpiry": "2026-08-17", "phone": "13818572455"}, {"id": 8, "name": "杨超", "idNumber": "330100198011148363", "license": "A1", "qualCertExpiry": "2026-02-18", "phone": "13868167853"}, {"id": 9, "name": "刘鹏", "idNumber": "330100197001113773", "license": "A3", "qualCertExpiry": "2026-03-22", "phone": "13888819594"}, {"id": 10, "name": "吴勇", "idNumber": "330100199002078052", "license": "B1", "qualCertExpiry": "2026-10-02", "phone": "13888945684"}, {"id": 11, "name": "吴海", "idNumber": "330100197611113524", "license": "A1", "qualCertExpiry": "2026-02-27", "phone": "13890133535"}, {"id": 12, "name": "郭鹏刚", "idNumber": "330100199409232081", "license": "A3", "qualCertExpiry": "2026-01-04", "phone": "13884258320"}, {"id": 13, "name": "刘鹏志", "idNumber": "330100199005258953", "license": "A1", "qualCertExpiry": "2026-01-09", "phone": "13817039968"}, {"id": 14, "name": "赵建亮", "idNumber": "330100199404135263", "license": "B1", "qualCertExpiry": "2026-07-08", "phone": "13885623330"}, {"id": 15, "name": "孙涛强", "idNumber": "33010019960927904X", "license": "A3", "qualCertExpiry": "2026-04-25", "phone": "13841735879"}, {"id": 16, "name": "黄建", "idNumber": "330100199302134898", "license": "A3", "qualCertExpiry": "2026-03-16", "phone": "13816526617"}, {"id": 17, "name": "王建", "idNumber": "330100198301074721", "license": "A1", "qualCertExpiry": "2026-12-28", "phone": "13820339362"}, {"id": 18, "name": "张军明", "idNumber": "330100199108217181", "license": "A1", "qualCertExpiry": "2026-04-22", "phone": "13874054710"}, {"id": 19, "name": "陈勇飞", "idNumber": "330100197506082881", "license": "A1", "qualCertExpiry": "2026-02-05", "phone": "13812359217"}, {"id": 20, "name": "何超", "idNumber": "330100198909045638", "license": "A1", "qualCertExpiry": "2026-10-06", "phone": "13848968914"}, {"id": 21, "name": "吴强强", "idNumber": "330100198509246909", "license": "A1", "qualCertExpiry": "2026-08-11", "phone": "13826910488"}];

const TODAY = new Date("2026-06-01");

function ageFromId(id) {
  if (!id || id.length < 14) return "-";
  const y = parseInt(id.slice(6, 10), 10);
  const m = parseInt(id.slice(10, 12), 10);
  const d = parseInt(id.slice(12, 14), 10);
  if (!y) return "-";
  let age = TODAY.getFullYear() - y;
  if (TODAY.getMonth() + 1 < m || (TODAY.getMonth() + 1 === m && TODAY.getDate() < d)) age--;
  return age;
}

function maskId(id) {
  if (!id || id.length < 10) return id;
  return id.slice(0, 6) + "********" + id.slice(-4);
}

function expiryStatus(dateStr) {
  const d = new Date(dateStr);
  const diff = Math.ceil((d - TODAY) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { level: "expired", days: diff, label: "已过期" };
  if (diff <= 30) return { level: "warning", days: diff, label: diff + "天后到期" };
  return { level: "ok", days: diff, label: "正常" };
}

const C = {
  bg: "#0f1419", panel: "#1a2129", panel2: "#212b35", line: "#2d3a47",
  text: "#e6edf3", dim: "#8b9aa8", accent: "#2f9e6f",
  red: "#e5484d", yellow: "#e0a52a", green: "#2f9e6f",
};

function Badge({ status }) {
  const map = {
    expired: { bg: "rgba(229,72,77,0.15)", fg: C.red, dot: C.red },
    warning: { bg: "rgba(224,165,42,0.15)", fg: C.yellow, dot: C.yellow },
    ok: { bg: "rgba(47,158,111,0.15)", fg: C.green, dot: C.green },
  };
  const s = map[status.level];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: s.bg, color: s.fg, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot }} />
      {status.label}
    </span>
  );
}

function StatCard({ label, value, sub, color }) {
  return (
    <div style={{ background: C.panel, border: "1px solid " + C.line, borderRadius: 14, padding: "20px 22px", flex: 1, minWidth: 0 }}>
      <div style={{ color: C.dim, fontSize: 13, fontWeight: 500, marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 700, color: color || C.text, lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ color: C.dim, fontSize: 12, marginTop: 8 }}>{sub}</div>}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const [q, setQ] = useState("");
  const [vehicles, setVehicles] = useState(VEHICLES);
  const [drivers, setDrivers] = useState(DRIVERS);
  const [source, setSource] = useState("loading"); // loading | api | local

  // 尝试连接后端 API，失败则回退到内置虚构数据
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [vRes, dRes] = await Promise.all([
          fetch(`${API_BASE}/vehicles`),
          fetch(`${API_BASE}/drivers`),
        ]);
        if (!vRes.ok || !dRes.ok) throw new Error("api not ok");
        const v = await vRes.json();
        const d = await dRes.json();
        if (!cancelled) { setVehicles(v); setDrivers(d); setSource("api"); }
      } catch {
        if (!cancelled) setSource("local"); // 用内置数据
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const alerts = useMemo(() => {
    const list = [];
    vehicles.forEach((v) => {
      [["交强险/商业险", v.insuranceExpiry], ["年检", v.inspectionExpiry], ["营运证", v.permitExpiry]].forEach(([k, date]) => {
        const st = expiryStatus(date);
        if (st.level !== "ok") list.push({ type: "车辆", who: v.plate, item: k, date, st });
      });
    });
    drivers.forEach((d) => {
      const st = expiryStatus(d.qualCertExpiry);
      if (st.level !== "ok") list.push({ type: "司机", who: d.name, item: "从业资格证", date: d.qualCertExpiry, st });
    });
    return list.sort((a, b) => a.st.days - b.st.days);
  }, [vehicles, drivers]);

  const expiredCount = alerts.filter((a) => a.st.level === "expired").length;
  const warnCount = alerts.filter((a) => a.st.level === "warning").length;
  const activeVehicles = vehicles.filter((v) => v.status === "在营").length;

  const filteredV = vehicles.filter((v) => v.plate.includes(q) || v.model.includes(q));
  const filteredD = drivers.filter((d) => d.name.includes(q) || d.phone.includes(q));

  const Th = ({ children, w }) => <th style={{ textAlign: "left", padding: "12px 16px", color: C.dim, fontSize: 12, fontWeight: 600, borderBottom: "1px solid " + C.line, width: w }}>{children}</th>;
  const Td = ({ children }) => <td style={{ padding: "13px 16px", fontSize: 14, borderBottom: "1px solid " + C.line, color: C.text }}>{children}</td>;

  const tabs = [["dashboard", "安全总览"], ["vehicles", "车辆台账"], ["drivers", "驾驶员台账"]];

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: "'Microsoft YaHei', -apple-system, sans-serif" }}>
      <header style={{ borderBottom: "1px solid " + C.line, padding: "0 32px", display: "flex", alignItems: "center", height: 64, background: C.panel }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: C.accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 17 }}>安</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>道路客运安全管理系统</div>
            <div style={{ fontSize: 11, color: C.dim }}>开源演示版 · 数据均为虚构</div>
          </div>
        </div>
        <div style={{ marginLeft: "auto", fontSize: 12, color: C.dim }}>
          {source === "api" ? "● 已连接后端 API" : source === "local" ? "● 内置演示数据（后端未启动）" : "加载中…"}
          <span style={{ marginLeft: 16 }}>演示基准日：2026-06-01</span>
        </div>
      </header>

      <div style={{ display: "flex", maxWidth: 1240, margin: "0 auto" }}>
        <nav style={{ width: 200, padding: "24px 16px", borderRight: "1px solid " + C.line, minHeight: "calc(100vh - 64px)" }}>
          {tabs.map(([k, label]) => (
            <button key={k} onClick={() => setTab(k)} style={{
              display: "block", width: "100%", textAlign: "left", padding: "11px 14px", marginBottom: 4,
              borderRadius: 9, border: "none", cursor: "pointer", fontSize: 14, fontWeight: 600,
              background: tab === k ? C.accent : "transparent", color: tab === k ? "#fff" : C.dim,
              fontFamily: "inherit",
            }}>{label}</button>
          ))}
        </nav>

        <main style={{ flex: 1, padding: 32, minWidth: 0 }}>
          {tab === "dashboard" && (
            <div>
              <h2 style={{ margin: "0 0 20px", fontSize: 20 }}>安全总览</h2>
              <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
                <StatCard label="车辆总数" value={vehicles.length} sub={"在营 " + activeVehicles + " · 维保 " + (vehicles.length - activeVehicles)} />
                <StatCard label="驾驶员总数" value={drivers.length} sub="全部持证在岗" />
                <StatCard label="已过期证照" value={expiredCount} sub="需立即处理" color={expiredCount ? C.red : C.text} />
                <StatCard label="30天内到期" value={warnCount} sub="需提前安排" color={warnCount ? C.yellow : C.text} />
              </div>

              <div style={{ background: C.panel, border: "1px solid " + C.line, borderRadius: 14, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid " + C.line, fontWeight: 700, fontSize: 15 }}>
                  证照到期预警 <span style={{ color: C.dim, fontWeight: 400, fontSize: 13 }}>· 共 {alerts.length} 条</span>
                </div>
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead><tr><Th>类别</Th><Th>对象</Th><Th>证照项目</Th><Th>到期日</Th><Th>状态</Th></tr></thead>
                  <tbody>
                    {alerts.map((a, i) => (
                      <tr key={i}>
                        <Td>{a.type}</Td><Td>{a.who}</Td><Td>{a.item}</Td><Td>{a.date}</Td>
                        <Td><Badge status={a.st} /></Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(tab === "vehicles" || tab === "drivers") && (
            <div>
              <div style={{ display: "flex", alignItems: "center", marginBottom: 20, gap: 16 }}>
                <h2 style={{ margin: 0, fontSize: 20 }}>{tab === "vehicles" ? "车辆台账" : "驾驶员台账"}</h2>
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索…"
                  style={{ marginLeft: "auto", background: C.panel2, border: "1px solid " + C.line, borderRadius: 9, padding: "9px 14px", color: C.text, fontSize: 14, width: 220, fontFamily: "inherit" }} />
              </div>

              <div style={{ background: C.panel, border: "1px solid " + C.line, borderRadius: 14, overflow: "hidden" }}>
                {tab === "vehicles" ? (
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead><tr><Th>车牌号</Th><Th>车型</Th><Th>核载</Th><Th>保险</Th><Th>年检</Th><Th>营运证</Th><Th>状态</Th></tr></thead>
                    <tbody>
                      {filteredV.map((v) => (
                        <tr key={v.id}>
                          <Td><b>{v.plate}</b></Td><Td>{v.model}</Td><Td>{v.seats}座</Td>
                          <Td><Badge status={expiryStatus(v.insuranceExpiry)} /></Td>
                          <Td><Badge status={expiryStatus(v.inspectionExpiry)} /></Td>
                          <Td><Badge status={expiryStatus(v.permitExpiry)} /></Td>
                          <Td>{v.status}</Td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead><tr><Th>姓名</Th><Th>身份证（脱敏）</Th><Th>年龄</Th><Th>准驾</Th><Th>联系电话</Th><Th>从业资格证</Th></tr></thead>
                    <tbody>
                      {filteredD.map((d) => (
                        <tr key={d.id}>
                          <Td><b>{d.name}</b></Td>
                          <Td><span style={{ fontFamily: "monospace", color: C.dim }}>{d.idNumber.includes("*") ? d.idNumber : maskId(d.idNumber)}</span></Td>
                          <Td>{d.age != null ? d.age : ageFromId(d.idNumber)}</Td>
                          <Td>{d.license}</Td><Td>{d.phone}</Td>
                          <Td><Badge status={expiryStatus(d.qualCertExpiry)} /></Td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
              <p style={{ color: C.dim, fontSize: 12, marginTop: 16 }}>
                年龄由身份证号自动计算；证照剩余有效期 ≤30 天标黄、已过期标红。以上数据均为虚构演示数据。
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
