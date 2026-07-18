"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const tasks = [
  { id: "T001", name: "ตรวจกำลังพลกะเช้า", start: "05:45", end: "06:00", group: "เช้า" },
  { id: "T003", name: "ตรวจความพร้อมร้านช่วงเช้า", start: "05:45", end: "06:00", group: "เช้า" },
  { id: "T004", name: "ตรวจงานคงค้างเมื่อวาน", start: "05:45", end: "06:00", group: "เช้า" },
  { id: "T005", name: "ตรวจป้ายราคา-ป้ายโปร", start: "06:00", end: "08:00", group: "เช้า" },
  { id: "T006", name: "ตรวจสินค้าหมดอายุตู้แช่รอบเช้า", start: "06:00", end: "08:00", group: "เช้า" },
  { id: "T007", name: "ตรวจหมดอายุตามกอน", start: "08:00", end: "10:00", group: "เช้า" },
  { id: "T008", name: "ยืนยันการขอส่วนลดและทำลาย", start: "08:00", end: "10:00", group: "เช้า" },
  { id: "T009", name: "ตรวจตามการเติมสินค้ารอบเช้า", start: "10:00", end: "12:00", group: "เช้า" },
  { id: "T010", name: "ตรวจสอบส่งงานกะเช้า", start: "13:00", end: "14:01", group: "เช้า" },

  { id: "T011", name: "ตรวจกำลังพลกะบ่าย", start: "14:15", end: "14:30", group: "บ่าย" },
  { id: "T013", name: "ตรวจรับงานคงค้างจากกะเช้า", start: "14:15", end: "14:32", group: "บ่าย" },
  { id: "T014", name: "ตรวจการเติมสินค้ารอบบ่าย", start: "14:30", end: "17:01", group: "บ่าย" },
  { id: "T015", name: "เติมสินค้าตั้งกอง", start: "14:30", end: "17:00", group: "บ่าย" },
  { id: "T016", name: "พิมพ์และตัดป้ายโปรสำหรับวันพรุ่งนี้", start: "14:30", end: "17:01", group: "บ่าย" },
  { id: "T017", name: "ตรวจสอบสินค้าหมดอายุตู้แช่ประจำวัน", start: "20:00", end: "22:00", group: "บ่าย" },
  { id: "T019", name: "ปิด OOB", start: "20:00", end: "22:00", group: "บ่าย" },
  { id: "T020", name: "เก็บป้ายโปรเก่าและเปลี่ยนสื่อประจำสัปดาห์", start: "22:00", end: "23:01", group: "บ่าย" },
  { id: "T021", name: "เตรียมปิดกะ", start: "22:00", end: "23:01", group: "บ่าย" },
  { id: "T023", name: "สรุปงานส่งกะบ่าย", start: "23:05", end: "23:15", group: "บ่าย" },
];

export default function TasksPage() {
  const params = useParams<{ date: string }>();
  const router = useRouter();

  const selectedDate = params.date;

  type TaskStatus = {
    saved: boolean;
    success: "" | "yes" | "no";
    kissflowOnTime: "" | "yes" | "no";
  };
  
  const [taskStatuses, setTaskStatuses] = useState<
    Record<string, TaskStatus>
  >({});

  useEffect(() => {
    const result: Record<string, TaskStatus> = {};
  
    tasks.forEach((task) => {
      const storageKey = `taskRecord:${selectedDate}:${task.id}`;
      const savedData = localStorage.getItem(storageKey);
  
      if (!savedData) {
        result[task.id] = {
          saved: false,
          success: "",
          kissflowOnTime: "",
        };
  
        return;
      }
  
      try {
        const record = JSON.parse(savedData);
  
        result[task.id] = {
          saved: true,
          success: record.success || "",
          kissflowOnTime: record.kissflowOnTime || "",
        };
      } catch {
        result[task.id] = {
          saved: false,
          success: "",
          kissflowOnTime: "",
        };
      }
    });
  
    setTaskStatuses(result);
  }, [selectedDate]);

  const completedCount = tasks.filter(
    (task) => taskStatuses[task.id]?.saved,
  ).length;
  const remainingCount = tasks.length - completedCount;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  const morningTasks = tasks.filter((task) => task.group === "เช้า");
  const eveningTasks = tasks.filter((task) => task.group === "บ่าย");

  function getTaskVisual(taskId: string, index: number) {
    const status = taskStatuses[taskId];
  
    if (!status?.saved) {
      return {
        symbol: String(index + 1),
        iconBackground: "#65b300",
        badgeText: "รอบันทึก",
        badgeBackground: "#f3f4f6",
        badgeColor: "#6b7280",
      };
    }
  
    if (status.success === "no") {
      return {
        symbol: "✕",
        iconBackground: "#dc2626",
        badgeText: "ไม่สำเร็จ",
        badgeBackground: "#fee2e2",
        badgeColor: "#b91c1c",
      };
    }
  
    if (
      status.success === "yes" &&
      status.kissflowOnTime === "no"
    ) {
      return {
        symbol: "!",
        iconBackground: "#eab308",
        badgeText: "Kissflow ไม่ทัน",
        badgeBackground: "#fef3c7",
        badgeColor: "#a16207",
      };
    }
  
    return {
      symbol: "✓",
      iconBackground: "#18a84a",
      badgeText: "สำเร็จ",
      badgeBackground: "#dcfce7",
      badgeColor: "#166534",
    };
  }

  function renderTaskCard(
    task: (typeof tasks)[number],
    index: number,
  ) {
    const visual = getTaskVisual(task.id, index);

    return (
      <Link
        key={task.id}
        href={`/day/${selectedDate}/tasks/${task.id}`}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          padding: "16px",
          marginBottom: "12px",
          background: "white",
          border: "1px solid #dfe3e8",
          borderRadius: "16px",
          color: "#1f2937",
          textDecoration: "none",
          boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
        }}
      >
        <div
  style={{
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    background: visual.iconBackground,
    color: "white",
    fontWeight: 700,
    fontSize: "20px",
  }}
>
  {visual.symbol}
</div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: "18px", fontWeight: 700 }}>
            {task.id}
          </div>

          <div
            style={{
              marginTop: "3px",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            {task.name}
          </div>

          <div
            style={{
              marginTop: "5px",
              fontSize: "14px",
              color: "#6b7280",
            }}
          >
            เวลา {task.start}–{task.end}
          </div>
        </div>

        <div
  style={{
    padding: "6px 11px",
    borderRadius: "999px",
    background: visual.badgeBackground,
    color: visual.badgeColor,
    fontSize: "13px",
    fontWeight: 600,
    whiteSpace: "nowrap",
  }}
>
  {visual.badgeText}
</div>
      </Link>
    );
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f3f4f6",
        fontFamily: "Arial",
      }}
    >
      <header
        style={{
          padding: "22px 20px",
          background: "#2fb132",
          color: "white",
        }}
      >
        <button
  type="button"
  onClick={() => router.push(`/day/${selectedDate}`)}
  style={{
    padding: 0,
    border: "none",
    background: "transparent",
    color: "white",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
  }}
>
  ← กลับเมนูประจำวัน
</button>

        <h1 style={{ margin: "16px 0 4px", fontSize: "24px" }}>
          รายการงานประจำวัน
        </h1>

        <div style={{ opacity: 0.9 }}>วันที่ {selectedDate}</div>
      </header>

      <section
        style={{
          maxWidth: "800px",
          margin: "auto",
          padding: "18px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "10px",
            marginBottom: "12px",
          }}
        >
          <SummaryCard number={tasks.length} label="งานทั้งหมด" />
          <SummaryCard number={completedCount} label="บันทึกแล้ว" />
          <SummaryCard number={remainingCount} label="คงเหลือ" />
        </div>

        <div
          style={{
            height: "8px",
            borderRadius: "999px",
            background: "#d1d5db",
            overflow: "hidden",
            marginBottom: "8px",
          }}
        >
          <div
            style={{
              width: `${progressPercent}%`,
              height: "100%",
              background: "#2fb132",
              transition: "width 0.3s",
            }}
          />
        </div>

        <div
          style={{
            marginBottom: "22px",
            color: "#4b5563",
          }}
        >
          บันทึกแล้ว {completedCount}/{tasks.length} งาน ({progressPercent}%)
        </div>

        <TaskGroupTitle title="งานกะเช้า" />
        {morningTasks.map((task, index) =>
          renderTaskCard(task, index),
        )}

        <TaskGroupTitle title="งานกะบ่าย" />
        {eveningTasks.map((task, index) =>
          renderTaskCard(task, morningTasks.length + index),
        )}
      </section>
    </main>
  );
}

function SummaryCard({
  number,
  label,
}: {
  number: number;
  label: string;
}) {
  return (
    <div
      style={{
        padding: "16px 8px",
        background: "white",
        borderRadius: "14px",
        textAlign: "center",
        border: "1px solid #dfe3e8",
      }}
    >
      <div
        style={{
          fontSize: "25px",
          fontWeight: 700,
          color: "#239b2e",
        }}
      >
        {number}
      </div>

      <div
        style={{
          marginTop: "5px",
          fontSize: "13px",
          color: "#6b7280",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function TaskGroupTitle({ title }: { title: string }) {
  return (
    <h2
      style={{
        margin: "24px 0 12px",
        paddingLeft: "10px",
        borderLeft: "5px solid #2fb132",
        fontSize: "19px",
        color: "#218b29",
      }}
    >
      {title}
    </h2>
  );
}