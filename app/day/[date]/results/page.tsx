"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type TaskRecord = {
  taskId: string;
  taskName: string;
  performed: "yes" | "no";
  workMethod: string;
  delegatedTo: string;
  peopleCount: string;
  workedWith?: string;
  workedWithCount?: string;
  success: "yes" | "no";
  failureReason: string;
  kissflowOnTime: "yes" | "no";
  note: string;
  savedAt: string;
};

const allTasks = [
  "T001",
  "T003",
  "T004",
  "T005",
  "T006",
  "T007",
  "T008",
  "T009",
  "T010",
  "T011",
  "T013",
  "T014",
  "T015",
  "T016",
  "T017",
  "T019",
  "T020",
  "T021",
  "T023",
];

export default function ResultsPage() {
  const params = useParams<{ date: string }>();
  const selectedDate = params.date;

  const [records, setRecords] = useState<TaskRecord[]>([]);

  useEffect(() => {
    const savedData = localStorage.getItem(
      `taskRecords:${selectedDate}`,
    );

    if (!savedData) {
      setRecords([]);
      return;
    }

    try {
      const parsed = JSON.parse(savedData) as Record<
        string,
        TaskRecord
      >;

      setRecords(Object.values(parsed));
    } catch {
      setRecords([]);
    }
  }, [selectedDate]);

  const completedCount = records.length;
  const successCount = records.filter(
    (record) => record.success === "yes",
  ).length;
  const failedCount = records.filter(
    (record) => record.success === "no",
  ).length;
  const onTimeCount = records.filter(
    (record) => record.kissflowOnTime === "yes",
  ).length;

  const completionPercent = Math.round(
    (completedCount / allTasks.length) * 100,
  );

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
          href={`/day/${selectedDate}`}
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          ← กลับเมนูประจำวัน
        </Link>

        <h1 style={{ margin: "16px 0 4px" }}>
          ผลการบันทึกประจำวัน
        </h1>

        <div>วันที่ {selectedDate}</div>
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
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "10px",
          }}
        >
          <SummaryCard
            value={`${completedCount}/${allTasks.length}`}
            label="บันทึกแล้ว"
          />

          <SummaryCard
            value={`${completionPercent}%`}
            label="ความครบถ้วน"
          />

          <SummaryCard
            value={successCount}
            label="สำเร็จ"
          />

          <SummaryCard
            value={failedCount}
            label="ไม่สำเร็จ"
          />

          <SummaryCard
            value={onTimeCount}
            label="ตอบ Kissflow ทัน"
          />

          <SummaryCard
            value={completedCount - onTimeCount}
            label="ตอบไม่ทัน"
          />
        </div>

        <h2 style={{ marginTop: "28px" }}>
          รายละเอียดงาน
        </h2>

        {records.length === 0 ? (
          <div
            style={{
              padding: "24px",
              background: "white",
              borderRadius: "14px",
              textAlign: "center",
            }}
          >
            ยังไม่มีข้อมูลของวันนี้
          </div>
        ) : (
          records.map((record) => (
            <div
              key={record.taskId}
              style={{
                padding: "16px",
                marginBottom: "12px",
                background: "white",
                borderRadius: "14px",
                border: "1px solid #dfe3e8",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                }}
              >
                <div>
                  <strong>
                    {record.taskId} - {record.taskName}
                  </strong>
                </div>

                <StatusBadge
                  success={record.success === "yes"}
                />
              </div>

              <DetailRow
                label="ดำเนินการ"
                value={
                  record.performed === "yes"
                    ? "ดำเนินการแล้ว"
                    : "ไม่ได้ดำเนินการ"
                }
              />

              <DetailRow
                label="วิธีดำเนินงาน"
                value={record.workMethod || "-"}
              />

              {record.workMethod === "ทำร่วมกัน" && (
                <>
                  <DetailRow
                    label="ทำร่วมกับ"
                    value={record.workedWith || "-"}
                  />
                  <DetailRow
                    label="จำนวนผู้ร่วมงาน"
                    value={record.workedWithCount || "-"}
                  />
                </>
              )}

              {record.workMethod === "มอบหมาย" && (
                <>
                  <DetailRow
                    label="มอบหมายให้"
                    value={record.delegatedTo || "-"}
                  />
                  <DetailRow
                    label="จำนวนผู้รับมอบหมาย"
                    value={record.peopleCount || "-"}
                  />
                </>
              )}

              {record.success === "no" && (
                <DetailRow
                  label="สาเหตุไม่สำเร็จ"
                  value={record.failureReason || "-"}
                />
              )}

              <DetailRow
                label="ตอบ Kissflow"
                value={
                  record.kissflowOnTime === "yes"
                    ? "ทันเวลา"
                    : "ไม่ทันเวลา"
                }
              />

              {record.note && (
                <DetailRow
                  label="หมายเหตุ"
                  value={record.note}
                />
              )}

              <Link
                href={`/day/${selectedDate}/tasks/${record.taskId}`}
                style={{
                  display: "inline-block",
                  marginTop: "12px",
                  color: "#218b29",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                แก้ไขข้อมูล
              </Link>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

function SummaryCard({
  value,
  label,
}: {
  value: string | number;
  label: string;
}) {
  return (
    <div
      style={{
        padding: "18px",
        background: "white",
        borderRadius: "14px",
        textAlign: "center",
        border: "1px solid #dfe3e8",
      }}
    >
      <div
        style={{
          fontSize: "26px",
          fontWeight: 700,
          color: "#239b2e",
        }}
      >
        {value}
      </div>

      <div
        style={{
          marginTop: "5px",
          color: "#6b7280",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "140px 1fr",
        gap: "10px",
        marginTop: "10px",
        fontSize: "14px",
      }}
    >
      <div style={{ color: "#6b7280" }}>{label}</div>
      <div>{value}</div>
    </div>
  );
}

function StatusBadge({
  success,
}: {
  success: boolean;
}) {
  return (
    <span
      style={{
        padding: "6px 10px",
        borderRadius: "999px",
        background: success ? "#dcfce7" : "#fee2e2",
        color: success ? "#166534" : "#991b1b",
        fontSize: "13px",
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {success ? "สำเร็จ" : "ไม่สำเร็จ"}
    </span>
  );
}