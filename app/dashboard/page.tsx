"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type TaskRecord = {
  date?: string;
  taskId?: string;
  taskName?: string;
  performed?: string;
  workMethod?: string;
  success?: string;
  failureReason?: string;
  kissflowOnTime?: string;
};

type DailySummary = {
  date: string;
  label: string;
  total: number;
  successOnTime: number;
  successLate: number;
  failed: number;
};

const TOTAL_TASKS_PER_DAY = 19;


const dates = Array.from({ length: 12 }, (_, index) => {
  const day = index + 20;
  return `2026-07-${String(day).padStart(2, "0")}`;
});

export default function DashboardPage() {
  const [records, setRecords] = useState<TaskRecord[]>([]);
  const [selectedStore, setSelectedStore] = useState("");
  const [dayStatuses, setDayStatuses] = useState<
  Record<string, { status: string; reason: string }>
>({});

  useEffect(() => {
    const savedStore = localStorage.getItem("selectedStore");

    const statusResult: Record<
  string,
  { status: string; reason: string }
> = {};

dates.forEach((date) => {
  const savedStatus = localStorage.getItem(`dayStatus:${date}`);

  if (!savedStatus) return;

  try {
    statusResult[date] = JSON.parse(savedStatus);
  } catch {
    console.error(`อ่านสถานะวันที่ ${date} ไม่สำเร็จ`);
  }
});

setDayStatuses(statusResult);

    if (savedStore) {
      setSelectedStore(savedStore);
    }

    const allRecords: TaskRecord[] = [];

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

  const totalRecords = records.length;

  const successCount = records.filter(
    (record) => record.success === "yes",
  ).length;

  const failedCount = records.filter(
    (record) => record.success === "no",
  ).length;

  const kissflowLateCount = records.filter(
    (record) =>
      record.success === "yes" &&
      record.kissflowOnTime === "no",
  ).length;

  const expectedRecords = dates.length * TOTAL_TASKS_PER_DAY;
  const missingCount = Math.max(expectedRecords - totalRecords, 0);

  const successPercent =
    totalRecords === 0
      ? 0
      : Math.round((successCount / totalRecords) * 100);

  const dailySummaries: DailySummary[] = dates.map((date) => {
    const dailyRecords = records.filter(
      (record) => record.date === date,
    );

    
    return {
      date,
      label: `${date.slice(-2)}/07`,
      total: dailyRecords.length,
    
      successOnTime: dailyRecords.filter(
        (record) =>
          record.success === "yes" &&
          record.kissflowOnTime === "yes",
      ).length,
    
      successLate: dailyRecords.filter(
        (record) =>
          record.success === "yes" &&
          record.kissflowOnTime === "no",
      ).length,
    
      failed: dailyRecords.filter(
        (record) => record.success === "no",
      ).length,
    };
  });

  const pieData = [
    {
      name: "สำเร็จ",
      value: successCount,
      color: "#16a34a",
    },
    {
      name: "ไม่สำเร็จ",
      value: failedCount,
      color: "#dc2626",
    },
    {
      name: "ยังไม่บันทึก",
      value: missingCount,
      color: "#d1d5db",
    },
  ];

  const failureReasonCounts = records
    .filter(
      (record) =>
        record.success === "no" &&
        record.failureReason,
    )
    .reduce<Record<string, number>>((result, record) => {
      const reason = record.failureReason || "ไม่ระบุ";

      result[reason] = (result[reason] || 0) + 1;

      return result;
    }, {});

  const failureReasons = Object.entries(failureReasonCounts).sort(
    (a, b) => b[1] - a[1],
  );

  const maxFailureCount = Math.max(
    ...failureReasons.map((item) => item[1]),
    1,
  );

  const notObservedDays = dates.filter(
    (date) => dayStatuses[date]?.status === "not_observed",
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
          padding: "22px 20px",
          background: "#2fb132",
          color: "white",
        }}
      >
        <div
          style={{
            maxWidth: "900px",
            margin: "auto",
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
            Local Dashboard
          </h1>

          <div>
            {selectedStore || "ยังไม่ได้เลือกสาขา"}
          </div>

          <div style={{ marginTop: "4px", opacity: 0.9 }}>
            วันที่ 20–31 กรกฎาคม 2026
          </div>
        </div>
      </header>

      <section
        style={{
          maxWidth: "900px",
          margin: "auto",
          padding: "18px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "10px",
          }}
        >
          <SummaryCard
            value={totalRecords}
            label="รายการที่บันทึก"
            color="#2563eb"
          />

          <SummaryCard
            value={successCount}
            label="งานสำเร็จ"
            color="#16a34a"
          />

          <SummaryCard
            value={failedCount}
            label="งานไม่สำเร็จ"
            color="#dc2626"
          />

          <SummaryCard
            value={kissflowLateCount}
            label="Kissflow ไม่ทัน"
            color="#ca8a04"
          />

          <SummaryCard
            value={`${successPercent}%`}
            label="อัตราสำเร็จ"
            color="#16a34a"
          />

          <SummaryCard
            value={notObservedDays}
            label="วันที่ไม่ได้เข้าสังเกต"
            color="#7c3aed"
          />
        </div>

        <DashboardCard title="ผลการสังเกตการณ์รายวัน">
          <div style={{ width: "100%", height: "340px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={dailySummaries}
                margin={{
                  top: 10,
                  right: 10,
                  left: -20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />

                <Bar
  dataKey="successOnTime"
  name="สำเร็จและตอบทัน"
  fill="#16a34a"
  stackId="a"
/>

<Bar
  dataKey="successLate"
  name="สำเร็จแต่ตอบไม่ทัน"
  fill="#eab308"
  stackId="a"
/>

<Bar
  dataKey="failed"
  name="ไม่สำเร็จ"
  fill="#dc2626"
  stackId="a"
/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>

        <DashboardCard title="ภาพรวมสถานะงาน">
          <div style={{ width: "100%", height: "320px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={2}
                  label={({ name, value }) =>
                    `${name} ${value}`
                  }
                >
                  {pieData.map((item) => (
                    <Cell
                      key={item.name}
                      fill={item.color}
                    />
                  ))}
                </Pie>

                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </DashboardCard>

        <DashboardCard title="รายละเอียดรายวัน">
          {dailySummaries.map((day) => (
            <div
              key={day.date}
              style={{
                padding: "14px 0",
                borderBottom: "1px solid #e5e7eb",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "10px",
                  marginBottom: "9px",
                }}
              >
                <strong>{day.label}/2026</strong>

                <span style={{ color: "#6b7280" }}>
                  บันทึก {day.total}/{TOTAL_TASKS_PER_DAY}
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                }}
              >
                <StatusBadge
                  label={`สำเร็จ ${day.success}`}
                  background="#dcfce7"
                  color="#166534"
                />

                <StatusBadge
                  label={`ไม่สำเร็จ ${day.failed}`}
                  background="#fee2e2"
                  color="#991b1b"
                />

                <StatusBadge
                  label={`Kissflow ไม่ทัน ${day.kissflowLate}`}
                  background="#fef3c7"
                  color="#92400e"
                />
              </div>
            </div>
          ))}
        </DashboardCard>

        <DashboardCard title="สาเหตุที่งานไม่สำเร็จ">
          {failureReasons.length === 0 ? (
            <p style={{ color: "#6b7280" }}>
              ยังไม่มีข้อมูลงานไม่สำเร็จ
            </p>
          ) : (
            failureReasons.map(([reason, count]) => (
              <div
                key={reason}
                style={{ marginBottom: "16px" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                    marginBottom: "6px",
                  }}
                >
                  <span>{reason}</span>
                  <strong>{count}</strong>
                </div>

                <div
                  style={{
                    height: "10px",
                    overflow: "hidden",
                    borderRadius: "999px",
                    background: "#e5e7eb",
                  }}
                >
                  <div
                    style={{
                      width: `${
                        (count / maxFailureCount) * 100
                      }%`,
                      height: "100%",
                      background: "#dc2626",
                    }}
                  />
                </div>
              </div>
            ))
          )}
        </DashboardCard>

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
          Dashboard นี้อ่านข้อมูลจาก Browser และอุปกรณ์เครื่องนี้เท่านั้น
        </div>
      </section>
    </main>
  );
}

function SummaryCard({
  value,
  label,
  color,
}: {
  value: string | number;
  label: string;
  color: string;
}) {
  return (
    <div
      style={{
        padding: "18px 10px",
        borderRadius: "15px",
        background: "white",
        border: "1px solid #dfe3e8",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: "27px",
          fontWeight: 700,
          color,
        }}
      >
        {value}
      </div>

      <div
        style={{
          marginTop: "6px",
          fontSize: "13px",
          color: "#6b7280",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function DashboardCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        padding: "18px",
        marginTop: "18px",
        borderRadius: "16px",
        background: "white",
        border: "1px solid #dfe3e8",
      }}
    >
      <h2
        style={{
          margin: "0 0 14px",
          fontSize: "20px",
        }}
      >
        {title}
      </h2>

      {children}
    </section>
  );
}

function StatusBadge({
  label,
  background,
  color,
}: {
  label: string;
  background: string;
  color: string;
}) {
  return (
    <span
      style={{
        padding: "6px 10px",
        borderRadius: "999px",
        background,
        color,
        fontSize: "13px",
        fontWeight: 600,
      }}
    >
      {label}
    </span>
  );
}