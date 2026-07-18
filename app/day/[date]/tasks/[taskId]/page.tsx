"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type YesNo = "" | "yes" | "no";

type WorkMethod =
  | ""
  | "ทำเองคนเดียว"
  | "ทำร่วมกัน"
  | "มอบหมาย";

const taskDetails: Record<
  string,
  { name: string; start: string; end: string }
> = {
  T001: {
    name: "ตรวจกำลังพลกะเช้า",
    start: "05:45",
    end: "06:00",
  },
  T003: {
    name: "ตรวจความพร้อมร้านช่วงเช้า",
    start: "05:45",
    end: "06:00",
  },
  T004: {
    name: "ตรวจงานคงค้างเมื่อวาน",
    start: "05:45",
    end: "06:00",
  },
  T005: {
    name: "ตรวจป้ายราคา-ป้ายโปร",
    start: "06:00",
    end: "08:00",
  },
  T006: {
    name: "ตรวจสินค้าหมดอายุตู้แช่รอบเช้า",
    start: "06:00",
    end: "08:00",
  },
  T007: {
    name: "ตรวจหมดอายุตามกอน",
    start: "08:00",
    end: "10:00",
  },
  T008: {
    name: "ยืนยันการขอส่วนลดและทำลาย",
    start: "08:00",
    end: "10:00",
  },
  T009: {
    name: "ตรวจตามการเติมสินค้ารอบเช้า",
    start: "10:00",
    end: "12:00",
  },
  T010: {
    name: "ตรวจสอบส่งงานกะเช้า",
    start: "13:00",
    end: "14:01",
  },
  T011: {
    name: "ตรวจกำลังพลกะบ่าย",
    start: "14:15",
    end: "14:30",
  },
  T013: {
    name: "ตรวจรับงานคงค้างจากกะเช้า",
    start: "14:15",
    end: "14:32",
  },
  T014: {
    name: "ตรวจการเติมสินค้ารอบบ่าย",
    start: "14:30",
    end: "17:01",
  },
  T015: {
    name: "เติมสินค้าตั้งกอง",
    start: "14:30",
    end: "17:00",
  },
  T016: {
    name: "พิมพ์และตัดป้ายโปรสำหรับวันพรุ่งนี้",
    start: "14:30",
    end: "17:01",
  },
  T017: {
    name: "ตรวจสอบสินค้าหมดอายุตู้แช่ประจำวัน",
    start: "20:00",
    end: "22:00",
  },
  T019: {
    name: "ปิด OOB",
    start: "20:00",
    end: "22:00",
  },
  T020: {
    name: "เก็บป้ายโปรเก่าและเปลี่ยนสื่อประจำสัปดาห์",
    start: "22:00",
    end: "23:01",
  },
  T021: {
    name: "เตรียมปิดกะ",
    start: "22:00",
    end: "23:01",
  },
  T023: {
    name: "สรุปงานส่งกะบ่าย",
    start: "23:05",
    end: "23:15",
  },
};

const failureReasons = [
  "ผู้รับมอบหมายไม่ทำ",
  "ผู้รับมอบหมายทำไม่เป็น",
  "ทำไม่ทัน",
  "เวลาที่กำหนดน้อยเกินไป",
  "มีงานอื่นรบกวน",
  "กำลังพลไม่เพียงพอ",
  "ระบบหรืออุปกรณ์มีปัญหา",
  "อื่นๆ",
];

export default function TaskRecordPage() {
  const params = useParams<{
    date: string;
    taskId: string;
  }>();

  const selectedDate = params.date;
  const taskId = params.taskId;
  const task = taskDetails[taskId];

  const [performed, setPerformed] = useState<YesNo>("");
  const [workMethod, setWorkMethod] = useState<WorkMethod>("");
  const [delegatedTo, setDelegatedTo] = useState("");
  const [peopleCount, setPeopleCount] = useState("");
  const [workedWith, setWorkedWith] = useState("");
  const [workedWithCount, setWorkedWithCount] = useState("");
  const [success, setSuccess] = useState<YesNo>("");
  const [failureReason, setFailureReason] = useState("");
  const [kissflowOnTime, setKissflowOnTime] = useState<YesNo>("");
  const [note, setNote] = useState("");
  const [savedAt, setSavedAt] = useState("");

  const storageKey = `taskRecord:${selectedDate}:${taskId}`;

  useEffect(() => {
    const savedData = localStorage.getItem(storageKey);

    if (!savedData) {
      return;
    }

    try {
      const record = JSON.parse(savedData);

      setPerformed(record.performed || "");
      setWorkMethod(record.workMethod || "");
      setWorkedWith(record.workedWith || "");
      setWorkedWithCount(record.workedWithCount || "");
      setDelegatedTo(record.delegatedTo || "");
      setPeopleCount(record.peopleCount || "");
      setSuccess(record.success || "");
      setFailureReason(record.failureReason || "");
      setKissflowOnTime(record.kissflowOnTime || "");
      setNote(record.note || "");
      setSavedAt(record.savedAt || "");
    } catch {
      console.error("ไม่สามารถอ่านข้อมูลเดิมได้");
    }
  }, [storageKey]);

  function changePerformed(value: YesNo) {
    setPerformed(value);

    if (value === "no") {
      setWorkMethod("");
      setDelegatedTo("");
      setPeopleCount("");
      setSuccess("no");
    } else {
      setSuccess("");
    }
  }

  function changeWorkMethod(value: WorkMethod) {
    setWorkMethod(value);
    

    if (value !== "มอบหมาย") {
      setDelegatedTo("");
      setPeopleCount("");
    }
  
    if (value !== "ทำร่วมกัน") {
      setWorkedWith("");
      setWorkedWithCount("");
    }
  }

  function saveRecord() {
    if (!performed) {
      alert("กรุณาระบุว่าได้ดำเนินการหรือไม่");
      return;
    }

    if (performed === "yes" && !workMethod) {
      alert("กรุณาระบุวิธีดำเนินงาน");
      return;
    }

    if (
      workMethod === "ทำร่วมกัน" &&
      (!workedWith.trim() ||
        !workedWithCount ||
        Number(workedWithCount) < 1)
    ) {
      alert("กรุณาระบุผู้ที่ทำร่วมกันและจำนวนคน");
      return;
    }

    if (
      workMethod === "มอบหมาย" &&
      (!delegatedTo.trim() ||
        !peopleCount ||
        Number(peopleCount) < 1)
    ) {
      alert("กรุณาระบุผู้รับมอบหมายและจำนวนคน");
      return;
    }

    if (!success) {
      alert("กรุณาระบุผลลัพธ์");
      return;
    }

    if (success === "no" && !failureReason) {
      alert("กรุณาระบุสาเหตุที่ไม่สำเร็จ");
      return;
    }

    if (!kissflowOnTime) {
      alert("กรุณาระบุว่าตอบ Kissflow ทันเวลาหรือไม่");
      return;
    }

    const currentSavedAt = new Date().toISOString();

    const record = {
      date: selectedDate,
      taskId,
      taskName: task?.name || taskId,
      performed,
      workMethod,
      workedWith:
        workMethod === "ทำร่วมกัน" ? workedWith : "",
      workedWithCount:
        workMethod === "ทำร่วมกัน" ? workedWithCount : "",
      delegatedTo:
        workMethod === "มอบหมาย" ? delegatedTo : "",
      peopleCount:
        workMethod === "มอบหมาย" ? peopleCount : "",
      success,
      failureReason:
        success === "no" ? failureReason : "",
      kissflowOnTime,
      note,
      savedAt: currentSavedAt,
    };

    localStorage.setItem(
      storageKey,
      JSON.stringify(record),
    );

    const dayStorageKey = `taskRecords:${selectedDate}`;
    const existingDayData =
      localStorage.getItem(dayStorageKey);

    let dayRecords: Record<string, unknown> = {};

    if (existingDayData) {
      try {
        dayRecords = JSON.parse(existingDayData);
      } catch {
        dayRecords = {};
      }
    }

    dayRecords[taskId] = record;

    localStorage.setItem(
      dayStorageKey,
      JSON.stringify(dayRecords),
    );

    setSavedAt(currentSavedAt);
    alert("บันทึกข้อมูลเรียบร้อย");
  }

  if (!task) {
    return (
      <main style={{ padding: "20px" }}>
        ไม่พบข้อมูลงาน {taskId}
      </main>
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
          padding: "20px",
          background: "#2fb132",
          color: "white",
        }}
      >
        <Link
          href={`/day/${selectedDate}/tasks`}
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          ← กลับรายการงาน
        </Link>

        <h1
          style={{
            margin: "18px 0 4px",
            fontSize: "22px",
          }}
        >
          {taskId} - {task.name}
        </h1>

        <div style={{ opacity: 0.9 }}>
          วันที่ {selectedDate} | เวลา {task.start}–{task.end}
        </div>
      </header>

      <section
        style={{
          maxWidth: "760px",
          margin: "auto",
          padding: "18px",
        }}
      >
        {savedAt && (
          <div
            style={{
              padding: "12px",
              marginBottom: "14px",
              borderRadius: "10px",
              background: "#dcfce7",
              border: "1px solid #86efac",
              color: "#166534",
            }}
          >
            มีข้อมูลเดิม สามารถแก้ไขและบันทึกทับได้
          </div>
        )}

        <FormCard title="1. ได้ดำเนินการหรือไม่">
          <ChoiceButtons
            value={performed}
            onChange={changePerformed}
            positiveLabel="ดำเนินการแล้ว"
            negativeLabel="ไม่ได้ดำเนินการ"
          />
        </FormCard>

        {performed === "yes" && (
          <FormCard title="2. วิธีดำเนินงาน">
            <div
              style={{
                display: "grid",
                gap: "10px",
              }}
            >
              <MethodButton
                label="ทำเองคนเดียว"
                selected={workMethod === "ทำเองคนเดียว"}
                onClick={() =>
                  changeWorkMethod("ทำเองคนเดียว")
                }
              />

              <MethodButton
                label="ทำร่วมกัน"
                selected={workMethod === "ทำร่วมกัน"}
                onClick={() =>
                  changeWorkMethod("ทำร่วมกัน")
                }
              />

              <MethodButton
                label="มอบหมายผู้อื่น"
                selected={workMethod === "มอบหมาย"}
                onClick={() =>
                  changeWorkMethod("มอบหมาย")
                }
              />
            </div>

            {workMethod === "ทำร่วมกัน" && (
              <div style={{ marginTop: "18px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}
                >
               ทำร่วมกับใคร
              </label>

    <input
      value={workedWith}
      onChange={(event) => setWorkedWith(event.target.value)}
      placeholder="เช่น สมชาย, สมหญิง"
      style={inputStyle}
    />

    <label
      style={{
        display: "block",
        margin: "14px 0 6px",
        fontWeight: 600,
      }}
    >
      จำนวนผู้ร่วมดำเนินงาน
    </label>

    <input
      type="number"
      min="1"
      value={workedWithCount}
      onChange={(event) => setWorkedWithCount(event.target.value)}
      style={inputStyle}
    />
  </div>
)}
            {workMethod === "มอบหมาย" && (
              <div style={{ marginTop: "18px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}
                >
                  มอบหมายให้ใคร
                </label>

                <input
                  value={delegatedTo}
                  onChange={(event) =>
                    setDelegatedTo(event.target.value)
                  }
                  placeholder="เช่น สมชาย, สมหญิง"
                  style={inputStyle}
                />

                <label
                  style={{
                    display: "block",
                    margin: "14px 0 6px",
                    fontWeight: 600,
                  }}
                >
                  จำนวนผู้รับมอบหมาย
                </label>

                <input
                  type="number"
                  min="1"
                  value={peopleCount}
                  onChange={(event) =>
                    setPeopleCount(event.target.value)
                  }
                  style={inputStyle}
                />
              </div>
            )}
          </FormCard>
        )}

        <FormCard title="3. ผลลัพธ์สำเร็จหรือไม่">
          <ChoiceButtons
            value={success}
            onChange={setSuccess}
            positiveLabel="สำเร็จ"
            negativeLabel="ไม่สำเร็จ"
          />

          {success === "no" && (
            <div style={{ marginTop: "18px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: 600,
                }}
              >
                สาเหตุที่ไม่สำเร็จ
              </label>

              <select
                value={failureReason}
                onChange={(event) =>
                  setFailureReason(event.target.value)
                }
                style={inputStyle}
              >
                <option value="">เลือกสาเหตุ</option>

                {failureReasons.map((reason) => (
                  <option
                    key={reason}
                    value={reason}
                  >
                    {reason}
                  </option>
                ))}
              </select>
            </div>
          )}
        </FormCard>

        <FormCard title="4. ตอบกลับใน Kissflow ทันหรือไม่">
          <ChoiceButtons
            value={kissflowOnTime}
            onChange={setKissflowOnTime}
            positiveLabel="ทันเวลา"
            negativeLabel="ไม่ทันเวลา"
          />
        </FormCard>

        <FormCard title="หมายเหตุเพิ่มเติม">
          <textarea
            value={note}
            onChange={(event) =>
              setNote(event.target.value)
            }
            rows={4}
            placeholder="ระบุรายละเอียดเพิ่มเติม"
            style={{
              ...inputStyle,
              resize: "vertical",
            }}
          />
        </FormCard>

        <button
          onClick={saveRecord}
          style={{
            width: "100%",
            padding: "16px",
            marginTop: "6px",
            border: "none",
            borderRadius: "12px",
            background: "#2fb132",
            color: "white",
            fontSize: "17px",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          บันทึก ✓
        </button>
      </section>
    </main>
  );
}

function FormCard({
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
        marginBottom: "14px",
        borderRadius: "14px",
        background: "white",
        border: "1px solid #dfe3e8",
        boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
      }}
    >
      <h2
        style={{
          margin: "0 0 14px",
          fontSize: "18px",
        }}
      >
        {title}
      </h2>

      {children}
    </section>
  );
}

function ChoiceButtons({
  value,
  onChange,
  positiveLabel,
  negativeLabel,
}: {
  value: YesNo;
  onChange: (value: YesNo) => void;
  positiveLabel: string;
  negativeLabel: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
      }}
    >
      <button
        type="button"
        onClick={() => onChange("yes")}
        style={{
          flex: 1,
          padding: "14px",
          borderRadius: "10px",
          border:
            value === "yes"
              ? "2px solid #2fb132"
              : "1px solid #cbd5e1",
          background:
            value === "yes"
              ? "#2fb132"
              : "white",
          color:
            value === "yes"
              ? "white"
              : "#64748b",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {positiveLabel}
      </button>

      <button
        type="button"
        onClick={() => onChange("no")}
        style={{
          flex: 1,
          padding: "14px",
          borderRadius: "10px",
          border:
            value === "no"
              ? "2px solid #dc2626"
              : "1px solid #cbd5e1",
          background:
            value === "no"
              ? "#dc2626"
              : "white",
          color:
            value === "no"
              ? "white"
              : "#64748b",
          fontSize: "16px",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {negativeLabel}
      </button>
    </div>
  );
}

function MethodButton({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: "100%",
        padding: "14px",
        textAlign: "left",
        borderRadius: "10px",
        border: selected
          ? "2px solid #2fb132"
          : "1px solid #cbd5e1",
        background: selected
          ? "#ecfdf3"
          : "white",
        color: selected
          ? "#166534"
          : "#334155",
        fontSize: "16px",
        fontWeight: 600,
        cursor: "pointer",
      }}
    >
      {selected ? "✓ " : ""}
      {label}
    </button>
  );
}

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  padding: "12px",
  border: "1px solid #cbd5e1",
  borderRadius: "10px",
  fontSize: "16px",
  boxSizing: "border-box",
};