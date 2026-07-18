"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Shift = "เช้า" | "กลาง" | "บ่าย" | "หยุด";

const employees = [
  { id: "E001", name: "สมชาย", position: "ผู้จัดการร้าน" },
  { id: "E002", name: "สมหญิง", position: "พนักงานปฏิบัติการ" },
  { id: "E003", name: "มานะ", position: "ผู้ช่วยผู้จัดการร้าน" },
  { id: "E004", name: "วิชัย", position: "พนักงานทดลองงาน" },
];

function getToday() {
  const date = new Date();

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
    2,
    "0",
  )}-${String(date.getDate()).padStart(2, "0")}`;
}

export default function RosterPage() {
  const router = useRouter();

  const [workDate, setWorkDate] = useState(getToday());
  const [employeeShifts, setEmployeeShifts] = useState<
    Record<string, Shift>
  >({});

  function changeShift(employeeId: string, shift: Shift) {
    setEmployeeShifts({
      ...employeeShifts,
      [employeeId]: shift,
    });
  }

  function confirmRoster() {
    const incomplete = employees.filter(
      (employee) => !employeeShifts[employee.id],
    );

    if (incomplete.length > 0) {
      alert(
        `ยังไม่ได้ระบุกะของ: ${incomplete
          .map((employee) => employee.name)
          .join(", ")}`,
      );
      return;
    }

    const roster = {
      workDate,
      employees: employees.map((employee) => ({
        ...employee,
        shift: employeeShifts[employee.id],
      })),
    };

    localStorage.setItem("dailyRoster", JSON.stringify(roster));

    router.push("/observe");
  }

  return (
    <main
      style={{
        padding: "20px",
        maxWidth: "700px",
        margin: "auto",
        fontFamily: "Arial",
      }}
    >
      <h1>จัดพนักงานประจำวัน</h1>

      <label>
        <strong>วันที่ทำงาน</strong>
      </label>

      <input
        type="date"
        value={workDate}
        onChange={(event) => setWorkDate(event.target.value)}
        style={{
          display: "block",
          width: "100%",
          padding: "12px",
          margin: "8px 0 24px",
        }}
      />

      {employees.map((employee) => (
        <div
          key={employee.id}
          style={{
            padding: "14px",
            marginBottom: "10px",
            border: "1px solid #cccccc",
            borderRadius: "8px",
          }}
        >
          <strong>{employee.name}</strong>
          <div>{employee.position}</div>

          <select
            value={employeeShifts[employee.id] || ""}
            onChange={(event) =>
              changeShift(employee.id, event.target.value as Shift)
            }
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "8px",
            }}
          >
            <option value="">เลือกกะ</option>
            <option value="เช้า">กะเช้า 05:45–14:45</option>
            <option value="กลาง">กะกลาง 09:00–18:00</option>
            <option value="บ่าย">กะบ่าย 14:15–23:15</option>
            <option value="หยุด">วันหยุด</option>
          </select>
        </div>
      ))}

      <button
        onClick={confirmRoster}
        style={{
          width: "100%",
          padding: "14px",
          fontSize: "17px",
        }}
      >
        ยืนยันและเริ่มบันทึกงาน
      </button>
    </main>
  );
}