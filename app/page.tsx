"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const availableDates = Array.from({ length: 12 }, (_, index) => {
  const day = index + 20;

  return {
    key: `2026-07-${String(day).padStart(2, "0")}`,
    label: `${day}/07/2026`,
  };
});

const stores = [
  { code: "0426", name: "สุขุมวิท 93" },
  { code: "0450", name: "ประชาอุทิศ 33" },
  { code: "0481", name: "ไทยรามัญ" },
  { code: "0783", name: "สุขุมวิท 101" },
  { code: "0784", name: "ตลาดนัดแยกโรงไม้" },
  { code: "0804", name: "ลาดพร้าว112" },
  { code: "0820", name: "ตลาดพุทธบูชา" },
  { code: "1139", name: "ประชาอุทิศ28" },
  { code: "1203", name: "พัฒนาการ 38" },
  { code: "1643", name: "สุขสวัสดิ์76" },
  { code: "1813", name: "เอกมัย30" },
  { code: "1847", name: "ซอยวัดตะเคียน" },
  { code: "1920", name: "บ้านไทรมา" },
];

function getTodayKey() {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

type DateStatus = {
  label: string;
  background: string;
  color: string;
  icon: string;
};

export default function Home() {
  const [todayKey, setTodayKey] = useState("");
  const [savedDates, setSavedDates] = useState<Record<string, boolean>>({});
  const [selectedStore, setSelectedStore] = useState("");

  useEffect(() => {
    setTodayKey(getTodayKey());

    const result: Record<string, boolean> = {};
    const savedStore = localStorage.getItem("selectedStore");

    if (savedStore) {
      setSelectedStore(savedStore);
    }

    availableDates.forEach((date) => {
      const savedData = localStorage.getItem(`taskRecords:${date.key}`);
      result[date.key] = Boolean(savedData);
    });

    setSavedDates(result);
  }, []);

  function changeStore(value: string) {
    setSelectedStore(value);
    localStorage.setItem("selectedStore", value);
  }

  function getStatus(dateKey: string): DateStatus {
    if (!todayKey) {
      return {
        label: "กำลังตรวจสอบ",
        background: "#f3f4f6",
        color: "#6b7280",
        icon: "…",
      };
    }

    if (dateKey > todayKey) {
      return {
        label: "ยังไม่ถึงวันบันทึก",
        background: "#f3f4f6",
        color: "#6b7280",
        icon: "○",
      };
    }

    if (savedDates[dateKey]) {
      return {
        label: "มีการบันทึกแล้ว",
        background: "#dcfce7",
        color: "#166534",
        icon: "✓",
      };
    }

    if (dateKey === todayKey) {
      return {
        label: "พร้อมบันทึก",
        background: "#fef3c7",
        color: "#92400e",
        icon: "!",
      };
    }

    return {
      label: "ยังไม่มีการบันทึก",
      background: "#fee2e2",
      color: "#991b1b",
      icon: "×",
    };
  }

  const savedCount = availableDates.filter(
    (date) => savedDates[date.key],
  ).length;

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
          padding: "24px 20px",
          background: "#2fb132",
          color: "white",
        }}
      >
        <div
          style={{
            maxWidth: "760px",
            margin: "auto",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "26px",
            }}
          >
            Store Task Tracking
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              opacity: 0.92,
              fontSize: "16px",
            }}
          >
            เลือกวันที่เพื่อบันทึกงานหรือดูผลย้อนหลัง
          </p>
        </div>
      </header>

      <section
        style={{
          maxWidth: "760px",
          margin: "auto",
          padding: "18px",
        }}
      >
        <div
  style={{
    padding: "18px",
    marginBottom: "18px",
    background: "white",
    borderRadius: "16px",
    border: "1px solid #dfe3e8",
  }}
>
  <label
    style={{
      display: "block",
      marginBottom: "8px",
      fontWeight: 700,
    }}
  >
    สาขาที่กำลังบันทึก
  </label>

  <select
    value={selectedStore}
    onChange={(event) => changeStore(event.target.value)}
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      border: "1px solid #cbd5e1",
      fontSize: "16px",
    }}
  >
    <option value="">เลือกสาขา</option>

    {stores.map((store) => (
      <option
        key={store.code}
        value={`${store.code}-${store.name}`}
      >
        {store.code} - {store.name}
      </option>
    ))}
  </select>

  {selectedStore && (
    <div
      style={{
        marginTop: "10px",
        color: "#239b2e",
        fontWeight: 700,
      }}
    >
      สาขาปัจจุบัน: {selectedStore}
    </div>
  )}
</div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "10px",
            marginBottom: "18px",
          }}
        >
        
          <SummaryCard
            value={availableDates.length}
            label="วันทั้งหมด"
          />

          <SummaryCard
            value={savedCount}
            label="มีข้อมูลแล้ว"
          />

          <SummaryCard
            value={availableDates.length - savedCount}
            label="ยังไม่มีข้อมูล"
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "12px",
          }}
        >
          {availableDates.map((date) => {
            const status = getStatus(date.key);

            return (
              <Link
                key={date.key}
                href={`/day/${date.key}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  minHeight: "92px",
                  padding: "16px",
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
                    width: "48px",
                    height: "48px",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "13px",
                    background: status.background,
                    color: status.color,
                    fontSize: "24px",
                    fontWeight: 700,
                  }}
                >
                  {status.icon}
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: "19px",
                      fontWeight: 700,
                    }}
                  >
                    {date.label}
                  </div>

                  <div
                    style={{
                      display: "inline-block",
                      marginTop: "8px",
                      padding: "5px 10px",
                      borderRadius: "999px",
                      background: status.background,
                      color: status.color,
                      fontSize: "13px",
                      fontWeight: 600,
                    }}
                  >
                    {status.label}
                  </div>
                </div>

                <div
                  style={{
                    color: "#9ca3af",
                    fontSize: "22px",
                  }}
                >
                  ›
                </div>
              </Link>
            );
          })}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "12px",
            marginTop: "20px",
          }}
        >
          <Link
            href="/dashboard"
            style={menuButtonStyle}
          >
            ดู Dashboard
          </Link>

          <Link
            href="/export"
            style={menuButtonStyle}
          >
            Export CSV
          </Link>
        </div>

        <div
          style={{
            padding: "14px",
            marginTop: "14px",
            borderRadius: "12px",
            background: "#fef3c7",
            color: "#92400e",
            fontSize: "14px",
          }}
        >
          ข้อมูลในขณะนี้บันทึกเฉพาะใน Browser และอุปกรณ์เครื่องนี้
        </div>
      </section>
    </main>
  );
}

function SummaryCard({
  value,
  label,
}: {
  value: number;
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
        {value}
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

const menuButtonStyle: React.CSSProperties = {
  display: "block",
  padding: "15px",
  borderRadius: "12px",
  background: "#2fb132",
  color: "white",
  textAlign: "center",
  textDecoration: "none",
  fontWeight: 700,
};