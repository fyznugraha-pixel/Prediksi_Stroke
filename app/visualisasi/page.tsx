import { StatCard } from "../../components/StatCard";
import {
  ClusterScatterChart,
  ConfusionMatrixChart,
  DemoPredictionChart,
  FactorBarChart,
  FeatureImportanceChart,
  KMeansScoreChart,
  ModelComparisonChart,
  StrokeByAgeChart,
  TargetDistributionChart,
} from "../../components/Charts";
import { dashboardData } from "../../lib/dashboardData";

export default function VisualisasiPage() {
  const dataset = dashboardData.dataset;
  const logistic = dashboardData.modelComparison.find(
    (item) => item.model === "Logistic Regression"
  );
  const naiveBayes = dashboardData.modelComparison.find(
    (item) => item.model === "Naive Bayes"
  );

  return (
    <main className="section-container page-space">
      <div className="section-heading">
        <span>Visualization</span>
        <h1>Visualisasi Hasil Analisis dari Notebook Colab</h1>
        <p>
          Halaman ini menampilkan ulang output utama dari IPYNB: EDA dataset,
          faktor risiko, hasil K-Means clustering, evaluasi model supervised
          learning, dan contoh output prediksi.
        </p>
      </div>

        <section className="stat-grid">
          <StatCard
            label="Total Data"
            value={dataset.totalRows}
            helper="Jumlah baris pada dataset"
          />

          <StatCard
            label="Stroke Rate"
            value={dataset.strokeRate}
            suffix="%"
            decimals={2}
            helper="Dataset sangat imbalance"
          />

          <StatCard
            label="Missing BMI"
            value={dataset.missingBmi}
            helper={`Diisi median ${dataset.medianBmi}`}
          />

          <StatCard
            label="K-Means"
            value={dashboardData.kmeans.nClusters}
            suffix=" Cluster"
            helper={`Silhouette ${dashboardData.kmeans.silhouetteScore}`}
          />
        </section>

      <section className="visual-insight-grid">
        <article className="info-card">
          <div className="section-heading compact">
            <span>Insight Dataset</span>
            <h2>Masalah utama: class imbalance</h2>
          </div>
          <p>
            Dari total {dataset.totalRows.toLocaleString("id-ID")} data, hanya{" "}
            {dataset.strokeCount} data yang termasuk stroke. Artinya, model
            biasa cenderung menebak “tidak stroke” karena kelas tersebut jauh
            lebih dominan.
          </p>
        </article>

        <article className="info-card">
          <div className="section-heading compact">
            <span>Best Model</span>
            <h2>Logistic Regression lebih stabil</h2>
          </div>
          <p>
            Logistic Regression dipilih karena recall-nya {logistic?.recall}%
            dan F2-score {logistic?.f2}%, sehingga lebih aman untuk kasus stroke
            yang membutuhkan deteksi kelas positif lebih baik dibanding model
            yang hanya mengejar accuracy.
          </p>
        </article>
      </section>

      <section className="chart-grid">
        <TargetDistributionChart />
        <FactorBarChart
          title="Stroke Rate Berdasarkan BMI"
          subtitle="Preprocessing"
          data={dashboardData.strokeByBmiGroup}
        />
        <StrokeByAgeChart />
        <FactorBarChart
          title="Stroke Rate Berdasarkan Hipertensi"
          subtitle="Risk Factor"
          data={dashboardData.strokeByHypertension}
        />
        <FactorBarChart
          title="Stroke Rate Berdasarkan Penyakit Jantung"
          subtitle="Risk Factor"
          data={dashboardData.strokeByHeartDisease}
        />
        <FactorBarChart
          title="Stroke Rate Berdasarkan Status Merokok"
          subtitle="Lifestyle"
          data={dashboardData.strokeBySmoking}
        />
        <FactorBarChart
          title="Stroke Rate Berdasarkan Tipe Pekerjaan"
          subtitle="Profile"
          data={dashboardData.strokeByWorkType}
        />
        <FactorBarChart
          title="Stroke Rate Berdasarkan Tempat Tinggal"
          subtitle="Residence"
          data={dashboardData.strokeByResidence}
        />
        <FactorBarChart
          title="Stroke Rate Berdasarkan Level Glukosa"
          subtitle="Medical"
          data={dashboardData.strokeByGlucoseGroup}
        />
      </section>

      <section className="visual-section-block">
        <div className="section-heading compact">
          <span>Unsupervised Learning</span>
          <h2>Hasil K-Means Clustering</h2>
        </div>

        <div className="chart-grid">
          <KMeansScoreChart />
          <ClusterScatterChart />
        </div>
      </section>

      <section className="table-card">
        <div className="section-heading compact">
          <span>Cluster Profile</span>
          <h2>Profil Cluster K-Means dari Output IPYNB</h2>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Cluster</th>
                <th>Jumlah Data</th>
                <th>Rata-rata Usia</th>
                <th>Rata-rata Glukosa</th>
                <th>Rata-rata BMI</th>
                <th>% Stroke</th>
                <th>% Hipertensi</th>
                <th>% Penyakit Jantung</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.kmeans.clusterProfile.map((item) => (
                <tr key={item.cluster}>
                  <td>{item.cluster}</td>
                  <td>{item.jumlahData.toLocaleString("id-ID")}</td>
                  <td>{item.rataRataUsia}</td>
                  <td>{item.rataRataGlukosa}</td>
                  <td>{item.rataRataBMI}</td>
                  <td>{item.persentaseStroke}%</td>
                  <td>{item.hipertensiRate}%</td>
                  <td>{item.heartDiseaseRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="visual-section-block">
        <div className="section-heading compact">
          <span>Supervised Learning</span>
          <h2>Evaluasi Model Classification</h2>
        </div>

        <div className="chart-grid">
          <ModelComparisonChart />
          <ConfusionMatrixChart />
          <DemoPredictionChart />
        </div>
      </section>

      <section className="table-card">
        <div className="section-heading compact">
          <span>Evaluation Table</span>
          <h2>Tabel Perbandingan Model dari IPYNB</h2>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Model</th>
                <th>Accuracy</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>F1</th>
                <th>F2</th>
                <th>ROC-AUC</th>
                <th>PR-AUC</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.modelComparison.map((item) => (
                <tr key={item.model}>
                  <td>{item.model}</td>
                  <td>{item.accuracy}%</td>
                  <td>{item.precision}%</td>
                  <td>{item.recall}%</td>
                  <td>{item.f1}%</td>
                  <td>{item.f2}%</td>
                  <td>{item.rocAuc}%</td>
                  <td>{item.prAuc}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="visual-section-block">
        <FeatureImportanceChart />
      </section>

      <section className="table-card">
        <div className="section-heading compact">
          <span>Conclusion</span>
          <h2>Kesimpulan Visualisasi</h2>
        </div>

        <ul className="clean-list">
          <li>
            Data stroke hanya {dataset.strokeRate}% dari total dataset, sehingga
            evaluasi tidak cukup hanya menggunakan accuracy.
          </li>
          <li>
            Stroke rate meningkat pada kelompok usia lebih tinggi, hipertensi,
            penyakit jantung, dan glukosa tinggi.
          </li>
          <li>
            K-Means membentuk cluster dengan profil berbeda. Cluster usia lebih
            tinggi memiliki persentase stroke lebih besar.
          </li>
          <li>
            Logistic Regression lebih layak digunakan untuk deployment karena
            recall {logistic?.recall}% lebih stabil dibanding baseline.
          </li>
          <li>
            Naive Bayes memiliki recall {naiveBayes?.recall}%, tetapi
            precision-nya rendah sehingga terlalu banyak false positive.
          </li>
        </ul>
      </section>
    </main>
  );
}