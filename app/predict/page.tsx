  "use client";

  import { useMemo, useState } from "react";
  import { CustomSelect } from "../../components/CustomSelect";
  import { RiskGauge } from "../../components/RiskGauge";
  import { AnimatedNumber } from "../../components/AnimatedNumber";
  import {
    StrokeInput,
    getDefaultInput,
    predictStrokeRisk,
  } from "../../lib/strokeModel";

  type FormState = {
    gender: StrokeInput["gender"] | "";
    age: string;
    hypertension: 0 | 1 | "";
    heart_disease: 0 | 1 | "";
    ever_married: StrokeInput["ever_married"] | "";
    work_type: StrokeInput["work_type"] | "";
    Residence_type: StrokeInput["Residence_type"] | "";
    avg_glucose_level: string;
    bmi: string;
    smoking_status: StrokeInput["smoking_status"] | "";
  };

  const emptyForm: FormState = {
    gender: "",
    age: "",
    hypertension: "",
    heart_disease: "",
    ever_married: "",
    work_type: "",
    Residence_type: "",
    avg_glucose_level: "",
    bmi: "",
    smoking_status: "",
  };

  export default function PredictPage() {
    const [form, setForm] = useState<FormState>(emptyForm);

    function update<K extends keyof FormState>(key: K, value: FormState[K]) {
      setForm((prev) => ({
        ...prev,
        [key]: value,
      }));
    }

    function updateNumber(key: "age" | "avg_glucose_level" | "bmi", value: string) {
      const cleanValue = value.replace(/^0+(?=\d)/, "");

      setForm((prev) => ({
        ...prev,
        [key]: cleanValue,
      }));
    }

    function fillExample() {
      const example = getDefaultInput();

      setForm({
        gender: example.gender,
        age: String(example.age),
        hypertension: example.hypertension,
        heart_disease: example.heart_disease,
        ever_married: example.ever_married,
        work_type: example.work_type,
        Residence_type: example.Residence_type,
        avg_glucose_level: String(example.avg_glucose_level),
        bmi: String(example.bmi),
        smoking_status: example.smoking_status,
      });
    }

    function resetForm() {
      setForm(emptyForm);
    }

    const isFormComplete =
      form.gender !== "" &&
      form.age !== "" &&
      form.hypertension !== "" &&
      form.heart_disease !== "" &&
      form.ever_married !== "" &&
      form.work_type !== "" &&
      form.Residence_type !== "" &&
      form.avg_glucose_level !== "" &&
      form.bmi !== "" &&
      form.smoking_status !== "";

    const prediction = useMemo(() => {
      if (!isFormComplete) return null;

      const input: StrokeInput = {
        gender: form.gender as StrokeInput["gender"],
        age: Number(form.age),
        hypertension: form.hypertension as 0 | 1,
        heart_disease: form.heart_disease as 0 | 1,
        ever_married: form.ever_married as StrokeInput["ever_married"],
        work_type: form.work_type as StrokeInput["work_type"],
        Residence_type: form.Residence_type as StrokeInput["Residence_type"],
        avg_glucose_level: Number(form.avg_glucose_level),
        bmi: Number(form.bmi),
        smoking_status: form.smoking_status as StrokeInput["smoking_status"],
      };

      return predictStrokeRisk(input);
    }, [form, isFormComplete]);

    return (
      <main className="section-container page-space predict-page-container">
        <div className="section-heading">
          <span>Prediction</span>
          <h1>Form Prediksi Risiko Stroke</h1>
          <p>
            Isi data pasien, lalu sistem akan menghitung estimasi probabilitas stroke dan tidak stroke menggunakan model Logistic Regression.
          </p>
        </div>

        <section className="predict-layout">
          <form className="form-card">
            <div className="form-header">
              <div>
                <span>Patient Input</span>
                <h2>Data Pasien</h2>
              </div>

              <div className="form-actions">
                <button type="button" className="ghost-btn" onClick={fillExample}>
                  Isi Contoh
                </button>
                <button type="button" className="reset-btn" onClick={resetForm}>
                  Reset
                </button>
              </div>
            </div>

            <div className="form-section-title">
              <span>01</span>
              <h3>Data Umum</h3>
            </div>

            <div className="form-grid">
              <CustomSelect
                label="Gender"
                value={form.gender}
                placeholder="Pilih gender"
                onChange={(value) => update("gender", value)}
                options={[
                  { label: "Wanita", value: "Female" },
                  { label: "Pria", value: "Male" },
                ]}
              />

              <label className="field-group">
                <span className="field-label">Usia</span>
                <input
                  type="number"
                  min="0"
                  max="120"
                  placeholder="Contoh: 45"
                  value={form.age}
                  onChange={(e) => updateNumber("age", e.target.value)}
                />
              </label>

              <CustomSelect
                label="Pernah Menikah"
                value={form.ever_married}
                placeholder="Pilih status"
                onChange={(value) => update("ever_married", value)}
                options={[
                  { label: "Ya", value: "Yes" },
                  { label: "Tidak", value: "No" },
                ]}
              />

              <CustomSelect
                label="Tipe Pekerjaan"
                value={form.work_type}
                placeholder="Pilih pekerjaan"
                onChange={(value) => update("work_type", value)}
                options={[
                  { label: "Karyawan Swasta", value: "Private" },
                  { label: "Wiraswasta / Bekerja Mandiri", value: "Self-employed" },
                  { label: "Pegawai Pemerintah", value: "Govt_job" },
                  { label: "Anak-anak / Belum Bekerja", value: "children" },
                  { label: "Belum Pernah Bekerja", value: "Never_worked" },
                ]}
              />

              <CustomSelect
                label="Tipe Tempat Tinggal"
                value={form.Residence_type}
                placeholder="Pilih tempat tinggal"
                onChange={(value) => update("Residence_type", value)}
                options={[
                  { label: "Perkotaan", value: "Urban" },
                  { label: "Perdesaan", value: "Rural" },
                ]}
              />

              <CustomSelect
                label="Status Merokok"
                value={form.smoking_status}
                placeholder="Pilih status merokok"
                onChange={(value) => update("smoking_status", value)}
                options={[
                  { label: "Tidak Pernah Merokok", value: "never smoked" },
                  { label: "Pernah Merokok", value: "formerly smoked" },
                  { label: "Masih Merokok", value: "smokes" },
                  { label: "Tidak Diketahui", value: "Unknown" },
                ]}
              />
            </div>

            <div className="form-section-title">
              <span>02</span>
              <h3>Riwayat Medis</h3>
            </div>

            <div className="form-grid">
              <CustomSelect
                label="Hipertensi"
                value={form.hypertension}
                placeholder="Pilih kondisi"
                onChange={(value) => update("hypertension", value)}
                options={[
                  { label: "Tidak", value: 0 },
                  { label: "Ya", value: 1 },
                ]}
              />

              <CustomSelect
                label="Penyakit Jantung"
                value={form.heart_disease}
                placeholder="Pilih kondisi"
                onChange={(value) => update("heart_disease", value)}
                options={[
                  { label: "Tidak", value: 0 },
                  { label: "Ya", value: 1 },
                ]}
              />

              <label className="field-group">
                <span className="field-label">Avg Glucose Level</span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="Contoh: 100"
                  value={form.avg_glucose_level}
                  onChange={(e) => updateNumber("avg_glucose_level", e.target.value)}
                />
              </label>

              <label className="field-group">
                <span className="field-label">BMI</span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="Contoh: 25"
                  value={form.bmi}
                  onChange={(e) => updateNumber("bmi", e.target.value)}
                />
              </label>
            </div>
          </form>

          <aside className="result-stack">
            {prediction ? (
              <>
                <RiskGauge
                  strokeProbability={prediction.strokeProbability}
                  label={prediction.label}
                />

                <div className="result-card">
                  <h2>Hasil Probabilitas</h2>

                  <div className="prob-row">
                    <span>Stroke</span>
                      <strong>
                        <AnimatedNumber
                          value={Number(prediction.strokePercentage.replace("%", ""))}
                          suffix="%"
                        />
                      </strong>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill danger"
                      style={{ width: prediction.strokePercentage }}
                    />
                  </div>

                  <div className="prob-row">
                    <span>Tidak Stroke</span>
                    <strong>
                      <AnimatedNumber
                        value={Number(prediction.noStrokePercentage.replace("%", ""))}
                        suffix="%"
                      />
                    </strong>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill safe"
                      style={{ width: prediction.noStrokePercentage }}
                    />
                  </div>
                </div>

                <div className="result-card">
                  <h2>Faktor yang Mempengaruhi</h2>

                  <ul className="clean-list">
                    {prediction.dominantFactors.map((factor) => (
                      <li key={factor}>{factor}</li>
                    ))}
                  </ul>

                  <p className="note">{prediction.explanation}</p>
                </div>
              </>
            ) : (
              <div className="empty-result-card">
                <div className="empty-icon">+</div>
                <h2>Lengkapi Data Pasien</h2>
                <p>
                  Hasil probabilitas stroke akan muncul setelah semua field pada form diisi.
                </p>
              </div>
            )}
          </aside>
        </section>
      </main>
    );
  }