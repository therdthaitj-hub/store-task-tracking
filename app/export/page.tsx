"use client";

import Link from "next/link";
import { useEffect, useState } from "react";


type TaskRecord = {
  date?: string;
  taskId?: string;
  taskName?: string;
  performed?: string;
  workMethod?: string;
  delegatedTo?: string;
  peopleCount?: string;
  workedWith?: string;
  workedWithCount?: string;
  success?: string;
  failureReason?: string;
  kissflowOnTime?: string;
  note?: string;
  savedAt?: string;
};

const dates = Array.from({ length: 12 }, (_, index) => {
  const day = index + 20;
  return `2026-07-${String(day).padStart(2, "0")}`;
});

export default function ExportPage() {
  const [records, setRecords] = useState<TaskRecord[]>([]);
  const [selectedStore, setSelectedStore] = useState("");

  useEffect(() => {
    const allRecords: TaskRecord[] = [];

    const savedStore = localStorage.getItem("selectedStore");

      if (savedStore) {
        setSelectedStore(savedStore);
      }

    dates.forEach((date) => {
      const savedData = localStorage.getItem(`taskRecords:${date}`);

      if (!savedData) return;

      try {
        const parsed = JSON.parse(savedData) as Record<
          string,
          TaskRecord
        >;

        Object.values(parsed).forEach((record) => {
          allRecords.push({
            ...record,
            date,
          });
        });
      } catch {
        console.error(`อ่านข้อมูลวันที่ ${date} ไม่สำเร็จ`);
      }
    });

    setRecords(allRecords);
  }, []);

  function escapeCsv(value: unknown) {
    const text = String(value ?? "");

    return `"${text.replace(/"/g, '""')}"`;
  }

  function translateYesNo(value?: string) {
    if (value === "yes") return "ใช่";
    if (value === "no") return "ไม่ใช่";
    return "";
  }

  function exportCsv() {
    if (!selectedStore) {
      alert("กรุณาเลือกสาขาที่หน้าแรกก่อน Export");
      return;
    }

    if (records.length === 0) {
      alert("ยังไม่มีข้อมูลสำหรับ Export");
      return;
    }

    const headers = [
      "สาขา",
      "วันที่",
      "รหัสงาน",
      "ชื่องาน",
      "ได้ดำเนินการ",
      "วิธีดำเนินงาน",
      "ทำร่วมกับ",
      "จำนวนผู้ร่วมงาน",
      "มอบหมายให้",
      "จำนวนผู้รับมอบหมาย",
      "ผลสำเร็จ",
      "สาเหตุไม่สำเร็จ",
      "ตอบ Kissflow ทันเวลา",
      "หมายเหตุ",
      "เวลาบันทึก",
    ];

    const rows = records.map((record) => [
      selectedStore,
      record.date,
      record.taskId,
      record.taskName,
      translateYesNo(record.performed),
      record.workMethod,
      record.workedWith,
      record.workedWithCount,
      record.delegatedTo,
      record.peopleCount,
      translateYesNo(record.success),
      record.failureReason,
      translateYesNo(record.kissflowOnTime),
      record.note,
      record.savedAt,
    ]);

    const csvContent = [
      headers.map(escapeCsv).join(","),
      ...rows.map((row) =>
        row.map(escapeCsv).join(","),
      ),
    ].join("\r\n");

    // BOM ช่วยให้ Excel อ่านภาษาไทยได้ถูกต้อง
    const blob = new Blob(
      ["\uFEFF" + csvContent],
      {
        type: "text/csv;charset=utf-8;",
      },
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    const safeStoreName = selectedStore.replace(
      /[\\/:*?"<>|]/g,
      "-",
    );

    link.href = url;
    link.download =
      `${safeStoreName}-task2hr-tracking-20260720-to-20260731.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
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
          ← กลับหน้าแรก
        </Link>

        <h1 style={{ margin: "18px 0 4px" }}>
          Export ข้อมูล
        </h1>

        <div>20–31 กรกฎาคม 2026</div>
      </header>

      <section
        style={{
          maxWidth: "700px",
          margin: "auto",
          padding: "20px",
        }}
      >
        <div
          style={{
            padding: "22px",
            background: "white",
            borderRadius: "16px",
            border: "1px solid #dfe3e8",
          }}
        >
          <div
            style={{
              fontSize: "32px",
              fontWeight: 700,
              color: "#239b2e",
            }}
          >
            {records.length}
          </div>

          <div style={{ color: "#6b7280" }}>
            รายการที่พบใน Browser เครื่องนี้
          </div>

          <button
            type="button"
            onClick={exportCsv}
            style={{
              width: "100%",
              padding: "16px",
              marginTop: "22px",
              border: "none",
              borderRadius: "12px",
              background: "#2fb132",
              color: "white",
              fontSize: "17px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Export CSV
          </button>
        </div>

        <div
          style={{
            padding: "14px",
            marginTop: "14px",
            borderRadius: "12px",
            background: "#fef3c7",
            color: "#92400e",
          }}
        >
          Export ได้เฉพาะข้อมูลใน Browser และอุปกรณ์เครื่องนี้
        </div>
      </section>
    </main>
  );
}