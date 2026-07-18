"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function DayMenuPage() {
  const params = useParams<{ date: string }>();
  const selectedDate = params.date;
  const [dayStatus, setDayStatus] = useState("");
  const [statusReason, setStatusReason] = useState("");

  useEffect(() => {
    const savedStatus = localStorage.getItem(
      `dayStatus:${selectedDate}`,
    );
  
    if (!savedStatus) return;
  
    try {
      const parsed = JSON.parse(savedStatus);
      setDayStatus(parsed.status || "");
      setStatusReason(parsed.reason || "");
    } catch {
      console.error("อ่านสถานะประจำวันไม่สำเร็จ");
    }
  }, [selectedDate]);

  function saveDayStatus() {
    if (!dayStatus) {
      alert("กรุณาเลือกสถานะของวันนี้");
      return;
    }
  
    if (
      dayStatus === "not_observed" &&
      !statusReason
    ) {
      alert("กรุณาระบุเหตุผลที่ไม่ได้เข้าสังเกตการณ์");
      return;
    }
  
    localStorage.setItem(
      `dayStatus:${selectedDate}`,
      JSON.stringify({
        status: dayStatus,
        reason:
          dayStatus === "not_observed"
            ? statusReason
            : "",
      }),
    );
  
    alert("บันทึกสถานะประจำวันแล้ว");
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
        <Link
          href="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          ← กลับหน้าเลือกวัน
        </Link>

        <h1 style={{ margin: "18px 0 4px" }}>
          เมนูประจำวัน
        </h1>

        <div>วันที่ {selectedDate}</div>
      </header>

      <section
        style={{
          maxWidth: "700px",
          margin: "auto",
          padding: "20px",
        }}
      >
        <Link
          href={`/day/${selectedDate}/tasks`}
          style={{
            display: "block",
            padding: "22px",
            marginBottom: "14px",
            background: "white",
            border: "1px solid #dfe3e8",
            borderRadius: "16px",
            color: "#1f2937",
            textDecoration: "none",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <div
  style={{
    padding: "20px",
    marginBottom: "16px",
    background: "white",
    borderRadius: "16px",
    border: "1px solid #dfe3e8",
  }}
>
  <h2 style={{ marginTop: 0 }}>
    สถานะการเข้าสังเกตการณ์
  </h2>

  <div
    style={{
      display: "grid",
      gap: "10px",
    }}
  >
    <button
      type="button"
      onClick={() => {
        setDayStatus("observed");
        setStatusReason("");
      }}
      style={{
        padding: "14px",
        borderRadius: "10px",
        border:
          dayStatus === "observed"
            ? "2px solid #2fb132"
            : "1px solid #cbd5e1",
        background:
          dayStatus === "observed"
            ? "#dcfce7"
            : "white",
        color:
          dayStatus === "observed"
            ? "#166534"
            : "#334155",
        fontWeight: 700,
      }}
    >
      เข้าสังเกตการณ์
    </button>

    <button
      type="button"
      onClick={() =>
        setDayStatus("not_observed")
      }
      style={{
        padding: "14px",
        borderRadius: "10px",
        border:
          dayStatus === "not_observed"
            ? "2px solid #dc2626"
            : "1px solid #cbd5e1",
        background:
          dayStatus === "not_observed"
            ? "#fee2e2"
            : "white",
        color:
          dayStatus === "not_observed"
            ? "#991b1b"
            : "#334155",
        fontWeight: 700,
      }}
    >
      ไม่ได้เข้าสังเกตการณ์
    </button>
  </div>

  {dayStatus === "not_observed" && (
    <select
      value={statusReason}
      onChange={(event) =>
        setStatusReason(event.target.value)
      }
      style={{
        width: "100%",
        padding: "12px",
        marginTop: "14px",
        borderRadius: "10px",
        border: "1px solid #cbd5e1",
        fontSize: "16px",
      }}
    >
      <option value="">เลือกเหตุผล</option>
      <option value="วันหยุด">วันหยุด</option>
      <option value="เข้า HQ">เข้า HQ / ประชุม</option>
      <option value="ลาป่วย">ลาป่วย</option>
      <option value="ภารกิจอื่น">ภารกิจอื่น</option>
    </select>
  )}

  <button
    type="button"
    onClick={saveDayStatus}
    style={{
      width: "100%",
      padding: "13px",
      marginTop: "14px",
      border: "none",
      borderRadius: "10px",
      background: "#2fb132",
      color: "white",
      fontWeight: 700,
    }}
  >
    บันทึกสถานะวันนี้
  </button>
</div>
          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#239b2e",
            }}
          >
            บันทึกงานประจำวัน
          </div>

          <div
            style={{
              marginTop: "8px",
              color: "#6b7280",
            }}
          >
            เลือกงาน T001–T023 และบันทึกผลการดำเนินงาน
          </div>
        </Link>

        <Link
          href={`/day/${selectedDate}/results`}
          style={{
            display: "block",
            padding: "22px",
            background: "white",
            border: "1px solid #dfe3e8",
            borderRadius: "16px",
            color: "#1f2937",
            textDecoration: "none",
            boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#2563eb",
            }}
          >
            ดูผลการบันทึก
          </div>

          <div
            style={{
              marginTop: "8px",
              color: "#6b7280",
            }}
          >
            ดูสรุปงานสำเร็จ ไม่สำเร็จ และการตอบ Kissflow
          </div>
        </Link>
      </section>
    </main>
  );
}