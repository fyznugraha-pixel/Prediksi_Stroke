"use client";

import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { dashboardData } from "../lib/dashboardData";

type HistoryItem = {
  id: string;
  waktu: string;
  label: string;
  strokeProbability: number;
  noStrokeProbability: number;
  age: number;
};

const STORAGE_KEY = "stroke_prediction_history";

export function PredictionHistoryChart() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as HistoryItem[];
      setHistory(parsed.slice(-8));
    } catch {
      setHistory([]);
    }
  }, []);

  const data = history.length
    ? history.map((item, index) => ({
        name: `Output ${index + 1}`,
        strokeProbability: Number((item.strokeProbability * 100).toFixed(2)),
        label: item.label,
        age: item.age,
      }))
    : dashboardData.demoPredictions.map((item) => ({
        name: item.name,
        strokeProbability: item.strokeProbability,
        label: item.label,
        age: 0,
      }));

  return (
    <div className="chart-card wide">
      <div className="section-heading compact">
        <span>Saved Output</span>
        <h2>{history.length ? "Visualisasi Riwayat Hasil Prediksi Kamu" : "Contoh Output Prediksi"}</h2>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis tickFormatter={(value) => `${value}%`} />
          <Tooltip formatter={(value, name) => [name === "strokeProbability" ? `${value}%` : value, "Probabilitas Stroke"]} />
          <Bar dataKey="strokeProbability" fill="#ef4444" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p className="note">
        Data ini berasal dari tombol “Simpan ke Visualisasi” di halaman prediksi. Kalau belum ada data tersimpan, grafik menampilkan contoh output.
      </p>
    </div>
  );
}
