"use client";

import { useState } from "react";

const employees = ["สมชาย", "สมหญิง", "มานะ", "วิชัย"];

const tasks = [
  "แคชเชียร์",
  "เติมสินค้า",
  "จัดเรียงสินค้า",
  "ทำความสะอาด",
  "ตรวจวันหมดอายุ",
  "งานคาเฟ่",
  "พัก",
  "ไม่พบตัว",
];

type SavedObservation = {
  id: number;
  employee: string;
  task: string;
  samplingTime: string;
};

function generateTimeSlots() {
  const slots: string[] = [];

  let currentMinutes = 5 * 60 + 45; // 05:45
  const endMinutes = 23 * 60 + 15; // 23:15

  while (currentMinutes <= endMinutes) {
    const hour = Math.floor(currentMinutes / 60);
    const minute = currentMinutes % 60;

    slots.push(
      `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    );

    currentMinutes += 20;
  }

  return slots;
}

const timeSlots = generateTimeSlots();

export default function ObservePage() {
  const [samplingTime, setSamplingTime] = useState("");
  const [selectedTasks, setSelectedTasks] = useState<Record<string, string>>(
    {},
  );
  const [savedObservations, setSavedObservations] = useState<
    SavedObservation[]
  >([]);

  function changeTask(employee: string, task: string) {
    setSelectedTasks({
      ...selectedTasks,
      [employee]: task,
    });
  }

  function saveAll() {
    if (!samplingTime) {
      alert("กรุณาเลือกเวลาสังเกต");
      return;
    }

    const incompleteEmployees = employees.filter(
      (employee) => !selectedTasks[employee],
    );

    if (incompleteEmployees.length > 0) {
      alert(`ยังไม่ได้เลือกงานของ: ${incompleteEmployees.join(", ")}`);
      return;
    }

    const newObservations = employees.map((employee, index) => ({
      id: Date.now() + index,
      employee,
      task: selectedTasks[employee],
      samplingTime,
    }));

    setSavedObservations([...savedObservations, ...newObservations]);
    setSelectedTasks({});

    alert("บันทึกข้อมูลครบทุกคนแล้ว");
  }

  return (
    <main
      style={{
        padding: "20px",
        fontFamily: "Arial",
        maxWidth: "700px",
        margin: "auto",
      }}
    >
      <h1>บันทึก Work Sampling</h1>

      <label>
        <strong>เวลาสังเกต</strong>
      </label>

      <select
        value={samplingTime}
        onChange={(event) => setSamplingTime(event.target.value)}
        style={{
          display: "block",
          width: "100%",
          padding: "12px",
          margin: "8px 0 24px",
          fontSize: "16px",
        }}
      >
        <option value="">เลือกเวลา</option>

        {timeSlots.map((time) => (
          <option key={time} value={time}>
            {time}
          </option>
        ))}
      </select>

      <h2>พนักงาน</h2>

      {employees.map((employee) => (
        <div
          key={employee}
          style={{
            padding: "14px",
            marginBottom: "10px",
            border: "1px solid #cccccc",
            borderRadius: "8px",
          }}
        >
          <label>
            <strong>{employee}</strong>
          </label>

          <select
            value={selectedTasks[employee] || ""}
            onChange={(event) => changeTask(employee, event.target.value)}
            style={{
              display: "block",
              width: "100%",
              padding: "10px",
              marginTop: "8px",
              fontSize: "16px",
            }}
          >
            <option value="">เลือกงานที่กำลังทำ</option>

            {tasks.map((task) => (
              <option key={task} value={task}>
                {task}
              </option>
            ))}
          </select>
        </div>
      ))}

      <button
        onClick={saveAll}
        style={{
          width: "100%",
          padding: "14px",
          marginTop: "12px",
          fontSize: "17px",
          cursor: "pointer",
        }}
      >
        บันทึกทั้งหมด
      </button>

      <h2 style={{ marginTop: "32px" }}>ข้อมูลที่บันทึก</h2>

      {savedObservations.length === 0 ? (
        <p>ยังไม่มีข้อมูล</p>
      ) : (
        savedObservations.map((item) => (
          <div
            key={item.id}
            style={{
              padding: "10px",
              borderBottom: "1px solid #dddddd",
            }}
          >
            <strong>{item.samplingTime}</strong> — {item.employee} — {item.task}
          </div>
        ))
      )}
    </main>
  );
}