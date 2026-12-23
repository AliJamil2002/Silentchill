import { useState } from "react";
import {
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  RotateCcw,
  Thermometer,
  AlertTriangle,
} from "lucide-react";

import {
  Badge,
  Button,
  Card,
  Input,
  Select,
  cx,
} from "../components/ui.jsx";

/* ---------- API CONFIGURATION ---------- */

const API_URL = "http://127.0.0.1:8000/ml/predict";
const MODEL_THRESHOLD = 0.30;

/* ---------- FORM SCHEMA ---------- */

const sections = [
  {
    title: "Shipment Info",
    fields: [
      { name: "transitDays", label: "Transit Days", unit: "days" },
      { name: "doorOpens", label: "Door Opens", unit: "count" },
      { name: "legCount", label: "Leg Count" },
      { name: "sensorGapHours", label: "Sensor Gap Hours", unit: "hrs" },
    ],
  },
  {
    title: "Temperature",
    fields: [
      { name: "tempMean", label: "Temperature Mean", unit: "°C" },
      { name: "tempMax", label: "Temperature Maximum", unit: "°C" },
      { name: "tempMin", label: "Temperature Minimum", unit: "°C" },
      { name: "tempStd", label: "Temperature Std Dev", unit: "°C" },
      { name: "tempRecovery", label: "Temperature Recovery Rate" },
    ],
  },
  {
    title: "Humidity & Vibration",
    fields: [
      { name: "humMean", label: "Humidity Mean", unit: "%" },
      { name: "humStd", label: "Humidity Std Dev", unit: "%" },
      { name: "humMax", label: "Humidity Maximum", unit: "%" },
      { name: "vibration", label: "Vibration Index" },
    ],
  },
  {
    title: "Product & Packaging",
    fields: [
      { name: "volume", label: "Product Volume" },
      { name: "fillRatio", label: "Fill Ratio" },
      {
        name: "packageType",
        label: "Package Type",
        options: [
          "Vacuum Insulated Panel",
          "Phase Change Container",
          "EPS Cooler Box",
          "Active Reefer Unit",
        ],
      },
    ],
  },
  {
    title: "Logistics",
    fields: [
      {
        name: "carrier",
        label: "Carrier ID",
        options: [
          "SC-001 · ArcticFreight",
          "SC-004 · NorthStar",
          "SC-007 · BluePeak Cargo",
        ],
      },
      {
        name: "origin",
        label: "Origin Zone",
        options: [
          "EU West",
          "EU Central",
          "North America East",
          "APAC South",
        ],
      },
      {
        name: "destination",
        label: "Destination Zone",
        options: [
          "North America East",
          "EU West",
          "APAC South",
          "Middle East",
        ],
      },
    ],
  },
];

/* ---------- INITIAL FORM ---------- */

const emptyForm = Object.fromEntries(
  sections.flatMap((section) =>
    section.fields.map((field) => [field.name, ""])
  )
);

/* ---------- SAMPLE DATA ---------- */

const sampleHigh = {
  transitDays: "5",
  doorOpens: "3",
  legCount: "3",
  sensorGapHours: "1.5",
  tempMean: "5.8",
  tempMax: "11.2",
  tempMin: "2.1",
  tempStd: "2.4",
  tempRecovery: "0.72",
  humMean: "61",
  humStd: "6.2",
  humMax: "74",
  vibration: "0.46",
  volume: "28",
  fillRatio: "0.78",
  packageType: "Vacuum Insulated Panel",
  carrier: "SC-004 · NorthStar",
  origin: "EU West",
  destination: "North America East",
};

const sampleLow = {
  ...sampleHigh,
  doorOpens: "1",
  sensorGapHours: "0.2",
  tempMean: "4.9",
  tempMax: "6.1",
  tempMin: "3.8",
  tempStd: "0.6",
  tempRecovery: "0.95",
  humStd: "2.1",
  humMax: "58",
  vibration: "0.12",
  fillRatio: "0.92",
};

/* ---------- API PAYLOAD ---------- */

function createPayload(v) {
  return {
    transit_days: Number(v.transitDays),
    door_opens: Number(v.doorOpens),

    temp_mean_c: Number(v.tempMean),
    temp_max_c: Number(v.tempMax),
    temp_min_c: Number(v.tempMin),
    temp_std_c: Number(v.tempStd),
    temp_recovery_rate: Number(v.tempRecovery),

    rh_mean: Number(v.humMean),
    rh_std: Number(v.humStd),
    rh_max: Number(v.humMax),

    product_volume_l: Number(v.volume),
    fill_ratio: Number(v.fillRatio),

    leg_count: Number(v.legCount),
    sensor_gap_hours: Number(v.sensorGapHours),
    vibration_index: Number(v.vibration),

    package_type: v.packageType,
    carrier_id: v.carrier,
    origin_zone: v.origin,
    dest_zone: v.destination,
  };
}

/* ---------- GAUGE ---------- */

function Gauge({ value }) {
  const hue = 142 - (142 * value) / 100;
  const color = `hsl(${hue} 72% 42%)`;
  const angle = -90 + (value / 100) * 180;

  return (
    <div className="relative mx-auto w-full max-w-[260px]">
      <svg
        viewBox="0 0 200 120"
        className="w-full"
        role="img"
        aria-label={`Failure probability ${value}%`}
      >
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#476fa3"
          strokeWidth="16"
          strokeLinecap="round"
          pathLength="100"
        />

        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${value} 100`}
          style={{
            transition: "stroke-dasharray .8s ease, stroke .8s ease",
          }}
        />

        <g
          style={{
            transform: `rotate(${angle}deg)`,
            transformOrigin: "100px 100px",
          }}
        >
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="38"
            stroke="#0F172A"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        <circle cx="100" cy="100" r="7" fill="#0F172A" />
      </svg>

      <div className="absolute inset-x-0 bottom-0 text-center">
        <span className="text-4xl font-semibold tracking-tight">
          {value.toFixed(2)}
        </span>
        <span className="text-xl font-semibold text-muted">%</span>
      </div>
    </div>
  );
}

/* ---------- RESULT VIEW ---------- */

function ResultView({ probability, prediction }) {
  const high = prediction === 1;

  return (
    <div className="animate-fadeIn space-y-5">
      <div>
        <p className="mb-2 text-center text-sm font-medium text-muted">
          Failure Probability
        </p>

        <Gauge value={probability} />
      </div>

      <div className="flex justify-center">
        <span
          className={cx(
            "rounded-full px-6 py-2 text-lg font-bold tracking-wide text-white",
            high ? "bg-danger" : "bg-success"
          )}
        >
          {high ? "HIGH RISK" : "LOW RISK"}
        </span>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-line px-4 py-3">
        <span className="text-sm font-medium text-slate-600">
          Silent Failure
        </span>

        <span
          className={cx(
            "inline-flex items-center gap-1.5 text-sm font-semibold",
            high ? "text-danger" : "text-success"
          )}
        >
          {high ? (
            <ShieldAlert className="h-4 w-4" />
          ) : (
            <CheckCircle2 className="h-4 w-4" />
          )}

          {high ? "Detected" : "Not Detected"}
        </span>
      </div>

      <div
        className={cx(
          "flex gap-3 rounded-xl border p-4",
          high
            ? "border-red-200 bg-red-50"
            : "border-green-200 bg-green-50"
        )}
      >
        {high ? (
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" />
        ) : (
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-success" />
        )}

        <div>
          <p
            className={cx(
              "text-sm font-semibold",
              high ? "text-red-800" : "text-green-800"
            )}
          >
            Prediction message
          </p>

          <p
            className={cx(
              "mt-1 text-sm leading-relaxed",
              high ? "text-red-700" : "text-green-700"
            )}
          >
            {high
              ? "The model has detected a potential silent failure pattern. Initiate a QA review before product release."
              : "The model has not detected a silent failure pattern. Continue with standard quality assurance procedures."}
          </p>
        </div>
      </div>

      <div className="rounded-lg bg-slate-50 p-3 text-xs text-muted">
        Classification threshold: {(MODEL_THRESHOLD * 100).toFixed(0)}%
      </div>
    </div>
  );
}

/* ---------- LOADING ---------- */

function Skeleton() {
  return (
    <div
      className="space-y-5"
      aria-busy="true"
      aria-label="Calculating risk"
    >
      <div className="shimmer mx-auto h-4 w-32" />
      <div className="shimmer mx-auto h-28 w-56 !rounded-t-full" />
      <div className="shimmer mx-auto h-10 w-40 !rounded-full" />
      <div className="shimmer h-12 w-full" />
      <div className="shimmer h-24 w-full" />
    </div>
  );
}

/* ---------- EMPTY STATE ---------- */

function EmptyState() {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-blue-50 text-primary">
        <Thermometer className="h-8 w-8" />
      </div>

      <p className="max-w-[240px] text-sm text-muted">
        Fill in shipment details and click Predict Risk
      </p>
    </div>
  );
}

/* ---------- MAIN PAGE ---------- */

export default function RiskPrediction() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("empty");
  const [probability, setProbability] = useState(null);
  const [prediction, setPrediction] = useState(null);

  /* FORM UPDATE */

  const set = (name) => (e) => {
    setForm((f) => ({
      ...f,
      [name]: e.target.value,
    }));

    setErrors((er) => ({
      ...er,
      [name]: undefined,
    }));
  };

  /* API REQUEST */

  const run = async (values) => {
    setStatus("loading");

    try {
      const payload = createPayload(values);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          typeof data.detail === "string"
            ? data.detail
            : JSON.stringify(data.detail || "Prediction failed")
        );
      }

      console.log("ML API Response:", data);

      // Backend returns probability between 0 and 100.
      const failureProbability = Number(data.failure_probability);

      if (
        !Number.isFinite(failureProbability) ||
        failureProbability < 0 ||
        failureProbability > 100
      ) {
        throw new Error("Invalid failure probability");
      }

      // Backend returns silent_failure (0 or 1).
      const predictedClass = Number(data.silent_failure);

      if (![0, 1].includes(predictedClass)) {
        throw new Error("Invalid silent_failure value");
      }

      setProbability(Number(failureProbability.toFixed(2)));
      setPrediction(predictedClass);
      setStatus("result");

    } catch (error) {
      console.error("Prediction Error:", error);

      setStatus("empty");
      setProbability(null);
      setPrediction(null);

      alert(error.message);
    }
  };

  /* FORM SUBMISSION */

  const submit = (e) => {
    e.preventDefault();

    const er = {};

    sections.forEach((section) =>
      section.fields.forEach((field) => {
        if (!form[field.name].trim()) {
          er[field.name] = "Required";
        }
      })
    );

    setErrors(er);

    if (Object.keys(er).length > 0) return;

    run(form);
  };

  /* RESET */

  const reset = () => {
    setForm(emptyForm);
    setErrors({});
    setStatus("empty");
    setProbability(null);
    setPrediction(null);
  };

  /* SAMPLE DATA */

  const loadSample = (values) => {
    setForm(values);
    setErrors({});
    run(values);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-8 sm:py-8">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Assess shipment integrity
          </h1>

          <p className="mt-1 max-w-2xl text-muted">
            Enter telemetry and shipment attributes to detect potential
            silent cold-chain failures before product release.
          </p>
        </div>

        <Badge tone="green">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          XGBoost model online
        </Badge>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-5">
        {/* FORM */}

        <form onSubmit={submit} noValidate className="lg:col-span-3">
          <Card>
            <div className="divide-y divide-line">
              {sections.map((section) => (
                <section key={section.title} className="p-5 sm:p-6">
                  <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
                    {section.title}
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {section.fields.map((field) =>
                      field.options ? (
                        <Select
                          key={field.name}
                          name={field.name}
                          label={field.label}
                          placeholder="Select…"
                          options={field.options}
                          value={form[field.name]}
                          onChange={set(field.name)}
                          error={errors[field.name]}
                        />
                      ) : (
                        <Input
                          key={field.name}
                          name={field.name}
                          label={field.label}
                          unit={field.unit}
                          type="number"
                          step="any"
                          inputMode="decimal"
                          placeholder="0"
                          value={form[field.name]}
                          onChange={set(field.name)}
                          error={errors[field.name]}
                        />
                      )
                    )}
                  </div>
                </section>
              ))}
            </div>

            <div className="flex flex-col-reverse gap-3 rounded-b-card border-t border-line bg-slate-50/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <Button
                type="button"
                variant="ghost"
                icon={RotateCcw}
                onClick={reset}
              >
                Reset
              </Button>

              <Button
                type="submit"
                icon={Sparkles}
                loading={status === "loading"}
              >
                Predict Risk
              </Button>
            </div>
          </Card>
        </form>

        {/* RESULTS */}

        <aside className="lg:sticky lg:top-6 lg:col-span-2">
          <Card className="p-5 sm:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Prediction result
            </p>

            <h3 className="mb-5 text-lg font-semibold">
              Risk intelligence
            </h3>

            {status === "empty" && <EmptyState />}

            {status === "loading" && <Skeleton />}

            {status === "result" && (
              <ResultView
                probability={probability}
                prediction={prediction}
              />
            )}
          </Card>

          {/* DEMO HELPERS */}

          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-line bg-white/60 p-3 text-xs text-muted">
            <span className="font-medium">Preview:</span>

            <Button
              type="button"
              variant="secondary"
              className="!h-8 !px-3 !text-xs"
              onClick={() => loadSample(sampleHigh)}
              loading={status === "loading"}
            >
              High-risk sample
            </Button>

            <Button
              type="button"
              variant="secondary"
              className="!h-8 !px-3 !text-xs"
              onClick={() => loadSample(sampleLow)}
              loading={status === "loading"}
            >
              Low-risk sample
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}