import Link from "next/link";
import { StatCard } from "../components/StatCard";
import { ModelComparisonChart, TargetDistributionChart } from "../components/Charts";
import { dashboardData } from "../lib/dashboardData";
import { modelArtifact } from "../lib/modelArtifact";

export default function HomePage() {
  const dataset = dashboardData.dataset;
  const logReg = dashboardData.modelComparison[0];

  return (
    <main>
      <section className="hero section-container">
        <div className="hero-content">
          <div className="eyebrow">Data Mining Project • Stroke Prediction</div>
          <h1>Dashboard modern untuk analisis dan prediksi risiko stroke.</h1>
          <p>
            Project ini mengubah notebook data mining menjadi aplikasi web yang lebih rapi, mudah digunakan,
            dan siap deploy ke Vercel. Model utama menggunakan Logistic Regression dengan class weight untuk
            mengatasi dataset yang sangat imbalance.
          </p>
          <div className="hero-actions">
            <Link href="/predict" className="btn primary">Coba Prediksi</Link>
            <Link href="/visualisasi" className="btn secondary">Lihat Visualisasi</Link>
          </div>
        </div>
        <div className="hero-panel">
          <span>Model Terpilih</span>
          <h2>{modelArtifact.modelName}</h2>
          <div className="metric-grid mini">
            <div><strong>{logReg.recall}%</strong><small>Recall</small></div>
            <div><strong>{logReg.f2}%</strong><small>F2 Score</small></div>
            <div><strong>{logReg.rocAuc}%</strong><small>ROC-AUC</small></div>
          </div>
          <p>
            Fokus evaluasi dibuat pada recall dan F2-score karena kasus stroke lebih berbahaya jika salah terdeteksi sebagai tidak stroke.
          </p>
        </div>
      </section>

      <section className="section-container stat-grid">
        <StatCard
          label="Total Data"
          value={dataset.totalRows}
          helper="Jumlah baris dataset"
        />

        <StatCard
          label="Data Stroke"
          value={dataset.strokeCount}
          helper={`${dataset.strokeRate}% dari total data`}
        />

        <StatCard
          label="Missing BMI"
          value={dataset.missingBmi}
          helper="Diatasi dengan median imputation"
        />

        <StatCard
          label="Rata-rata Usia"
          value={dataset.avgAge}
          suffix=" tahun"
          decimals={2}
          helper="Berdasarkan keseluruhan dataset"
        />
      </section>  

      <section className="section-container two-column">
        <TargetDistributionChart />
        <div className="info-card">
          <div className="section-heading compact">
            <span>Insight</span>
            <h2>Insight dari Hasil Analisis Dataset</h2>
          </div>

          <p>
            Dataset stroke memiliki distribusi kelas yang tidak seimbang, di mana jumlah data tidak stroke jauh lebih banyak dibandingkan data stroke. 
            Kondisi ini membuat evaluasi model tidak cukup hanya menggunakan accuracy, tetapi perlu melihat metrik lain seperti recall, precision, F2-score, dan ROC-AUC.
          </p>

          <ul className="clean-list">
            <li>
              Dataset memiliki class imbalance karena data stroke hanya sebagian kecil dari total data.
            </li>
            <li>
              Model Logistic Regression digunakan karena mampu memberikan probabilitas risiko stroke dan tidak stroke secara lebih jelas.
            </li>
            <li>
              Hasil aplikasi ditampilkan sebagai estimasi risiko, bukan diagnosis medis.
            </li>
          </ul>
        </div>
      </section>

      <section className="section-container">
        <ModelComparisonChart />
      </section>
    </main>
  );
}
