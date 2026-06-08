"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from "recharts";
import { dashboardData } from "../lib/dashboardData";
import { AnimatedNumber } from "./AnimatedNumber";

const palette = [
  "#2563eb",
  "#06b6d4",
  "#8b5cf6",
  "#f97316",
  "#ef4444",
  "#14b8a6",
];

type FactorData = readonly {
  name: string;
  strokeRate: number;
  jumlahData: number;
  stroke: number;
  tidakStroke: number;
}[];

function percentTooltip(value: unknown, name: unknown) {
  return [`${value}%`, String(name)];
}

export function TargetDistributionChart() {
  return (
    <div className="chart-card">
      <div className="section-heading compact">
        <span>Target</span>
        <h2>Distribusi Stroke vs Tidak Stroke</h2>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={dashboardData.targetDistribution}
            dataKey="value"
            nameKey="name"
            innerRadius={62}
            outerRadius={96}
            paddingAngle={4}
          >
            {dashboardData.targetDistribution.map((_, index) => (
              <Cell key={index} fill={palette[index % palette.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value, name) => [`${value} data`, name]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export function StrokeByAgeChart() {
  return (
    <div className="chart-card wide">
      <div className="section-heading compact">
        <span>EDA</span>
        <h2>Persentase Stroke Berdasarkan Kelompok Usia</h2>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <AreaChart
          data={dashboardData.strokeByAgeGroup}
          margin={{ top: 15, right: 25, left: 0, bottom: 0 }}
        >
          <defs>
            <linearGradient id="strokeAgeRate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.7} />
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0.06} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis tickFormatter={(value) => `${value}%`} />
          <Tooltip formatter={(value) => [`${value}%`, "Stroke Rate"]} />
          <Area
            type="monotone"
            dataKey="strokeRate"
            stroke="#2563eb"
            fill="url(#strokeAgeRate)"
            strokeWidth={3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function FactorBarChart({
  title,
  subtitle,
  data,
}: {
  title: string;
  subtitle: string;
  data: FactorData;
}) {
  return (
    <div className="chart-card">
      <div className="section-heading compact">
        <span>{subtitle}</span>
        <h2>{title}</h2>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={[...data]}
          margin={{ top: 10, right: 10, left: -16, bottom: 42 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="name"
            angle={-14}
            textAnchor="end"
            height={72}
            interval={0}
          />
          <YAxis tickFormatter={(value) => `${value}%`} />
          <Tooltip
            formatter={(value, name) => [
              name === "strokeRate" ? `${value}%` : value,
              name === "strokeRate" ? "Stroke Rate" : "Jumlah Data",
            ]}
          />

          <Bar dataKey="strokeRate" radius={[10, 10, 0, 0]}>
            {data.map((_, index) => (
              <Cell key={index} fill={palette[index % palette.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ModelComparisonChart() {
  const data = dashboardData.modelComparison.map((item) => ({
    model: item.model.replace(" - Selalu Tidak Stroke", ""),
    Recall: item.recall,
    Precision: item.precision,
    F2: item.f2,
    "ROC-AUC": item.rocAuc,
    "PR-AUC": item.prAuc,
  }));

  return (
    <div className="chart-card wide">
      <div className="section-heading compact">
        <span>Supervised Learning</span>
        <h2>Perbandingan Model: Baseline, Logistic Regression, dan Naive Bayes</h2>
      </div>

      <ResponsiveContainer width="100%" height={340}>
        <BarChart data={data} margin={{ top: 10, right: 15, left: 0, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="model" />
          <YAxis tickFormatter={(value) => `${value}%`} />
          <Tooltip formatter={percentTooltip} />
          <Legend />
          <Bar dataKey="Recall" fill="#2563eb" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Precision" fill="#06b6d4" radius={[8, 8, 0, 0]} />
          <Bar dataKey="F2" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
          <Bar dataKey="ROC-AUC" fill="#f97316" radius={[8, 8, 0, 0]} />
          <Bar dataKey="PR-AUC" fill="#14b8a6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ConfusionMatrixChart() {
  const logistic = dashboardData.modelComparison.find(
    (item) => item.model === "Logistic Regression"
  );
  const matrix = logistic?.confusionMatrix ?? [
    [0, 0],
    [0, 0],
  ];

  const data = [
    { name: "TN", label: "Tidak Stroke → Tidak Stroke", value: matrix[0][0] },
    { name: "FP", label: "Tidak Stroke → Stroke", value: matrix[0][1] },
    { name: "FN", label: "Stroke → Tidak Stroke", value: matrix[1][0] },
    { name: "TP", label: "Stroke → Stroke", value: matrix[1][1] },
  ];

  return (
    <div className="chart-card">
      <div className="section-heading compact">
        <span>Evaluation</span>
        <h2>Confusion Matrix Logistic Regression</h2>
      </div>

      <div className="matrix-grid">
        {data.map((item) => (
          <div className="matrix-cell" key={item.name}>
            <span>{item.name}</span>
            <strong>
              <AnimatedNumber value={item.value} />
            </strong>
            <small>{item.label}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

export function KMeansScoreChart() {
  return (
    <div className="chart-card">
      <div className="section-heading compact">
        <span>K-Means</span>
        <h2>Elbow & Silhouette Score</h2>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart
          data={dashboardData.kmeans.kScores}
          margin={{ top: 10, right: 18, left: -8, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="k"
            label={{ value: "Jumlah Cluster", position: "insideBottom", offset: -4 }}
          />
          <YAxis
            yAxisId="left"
            tickFormatter={(value) => `${Math.round(Number(value) / 1000)}k`}
          />
          <YAxis yAxisId="right" orientation="right" tickFormatter={(value) => `${value}`} />
          <Tooltip />
          <Legend />
          <Line
            yAxisId="left"
            type="monotone"
            dataKey="inertia"
            name="Inertia"
            stroke="#2563eb"
            strokeWidth={3}
            dot
          />
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="silhouette"
            name="Silhouette"
            stroke="#f97316"
            strokeWidth={3}
            dot
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ClusterScatterChart() {
  return (
    <div className="chart-card wide">
      <div className="section-heading compact">
        <span>Unsupervised Learning</span>
        <h2>Visualisasi Cluster K-Means dengan PCA</h2>
      </div>

      <ResponsiveContainer width="100%" height={360}>
        <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" dataKey="x" name="PCA 1" />
          <YAxis type="number" dataKey="y" name="PCA 2" />
          <ZAxis range={[60, 60]} />
          <Tooltip cursor={{ strokeDasharray: "3 3" }} />
          <Legend />

          {dashboardData.kmeans.clusterScatter.map((cluster, index) => (
            <Scatter
              key={cluster.name}
              name={cluster.name}
              data={[...cluster.data]}
              fill={palette[index % palette.length]}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>

      <p className="chart-note">
        Grafik ini menampilkan sampel titik PCA dari hasil K-Means agar dashboard
        tetap ringan saat dibuka di browser.
      </p>
    </div>
  );
}

export function FeatureImportanceChart() {
  const data = dashboardData.featureImportance.map((item) => ({
    ...item,
    absoluteCoefficient: Math.abs(item.coefficient),
  }));

  return (
    <div className="chart-card wide">
      <div className="section-heading compact">
        <span>Model Insight</span>
        <h2>Fitur Paling Berpengaruh pada Logistic Regression</h2>
      </div>

      <ResponsiveContainer width="100%" height={360}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 10, right: 25, left: 110, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis type="category" dataKey="feature" width={150} />
          <Tooltip
            formatter={(value, name) => [
              value,
              name === "absoluteCoefficient" ? "|Koefisien|" : name,
            ]}
          />
          <Bar dataKey="absoluteCoefficient" radius={[0, 10, 10, 0]}>
            {data.map((item) => (
              <Cell
                key={item.feature}
                fill={item.coefficient >= 0 ? "#ef4444" : "#2563eb"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function DemoPredictionChart() {
  return (
    <div className="chart-card">
      <div className="section-heading compact">
        <span>Deployment Output</span>
        <h2>Contoh Hasil Prediksi dari Model</h2>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={dashboardData.demoPredictions}
          layout="vertical"
          margin={{ top: 10, right: 20, left: 25, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" tickFormatter={(value) => `${value}%`} />
          <YAxis type="category" dataKey="name" />
          <Tooltip formatter={(value) => [`${value}%`, "Probabilitas Stroke"]} />
          <Bar dataKey="strokeProbability" fill="#ef4444" radius={[0, 10, 10, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}