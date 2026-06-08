import { modelArtifact } from "./modelArtifact";

export type StrokeInput = {
  gender: "Male" | "Female" | "Other";
  age: number;
  hypertension: 0 | 1;
  heart_disease: 0 | 1;
  ever_married: "Yes" | "No";
  work_type: "Private" | "Self-employed" | "Govt_job" | "children" | "Never_worked";
  Residence_type: "Urban" | "Rural";
  avg_glucose_level: number;
  bmi: number;
  smoking_status: "formerly smoked" | "never smoked" | "smokes" | "Unknown";
};

export type StrokePrediction = {
  strokeProbability: number;
  noStrokeProbability: number;
  strokePercentage: string;
  noStrokePercentage: string;
  label: "Risiko Stroke Tinggi" | "Risiko Stroke Rendah";
  riskLevel: "Rendah" | "Sedang" | "Tinggi";
  explanation: string;
  dominantFactors: string[];
};

function sigmoid(value: number): number {
  if (value >= 0) {
    const z = Math.exp(-value);
    return 1 / (1 + z);
  }
  const z = Math.exp(value);
  return z / (1 + z);
}

function safeNumber(value: number, fallback: number): number {
  if (Number.isFinite(value)) return value;
  return fallback;
}

function getRiskLevel(probability: number): "Rendah" | "Sedang" | "Tinggi" {
  if (probability >= 0.7) return "Tinggi";
  if (probability >= 0.5) return "Sedang";
  return "Rendah";
}

function getDominantFactors(input: StrokeInput): string[] {
  const factors: string[] = [];

  if (input.age >= 60) factors.push("Usia berada di atas 60 tahun");
  if (input.hypertension === 1) factors.push("Memiliki riwayat hipertensi");
  if (input.heart_disease === 1) factors.push("Memiliki riwayat penyakit jantung");
  if (input.avg_glucose_level >= 140) factors.push("Rata-rata kadar glukosa cukup tinggi");
  if (input.bmi >= 30) factors.push("BMI masuk kategori obesitas");
  if (input.smoking_status === "smokes" || input.smoking_status === "formerly smoked") {
    factors.push("Memiliki riwayat merokok");
  }

  if (factors.length === 0) {
    factors.push("Tidak ada faktor risiko dominan dari input yang diberikan");
  }

  return factors;
}

function encodeInput(input: StrokeInput): number[] {
  const encoded: number[] = [];

  modelArtifact.numericFeatures.forEach((feature, index) => {
    const rawValue = safeNumber(input[feature as keyof StrokeInput] as number, modelArtifact.numericImputerValues[index]);
    const scaled = (rawValue - modelArtifact.numericMeans[index]) / modelArtifact.numericScales[index];
    encoded.push(scaled);
  });

  modelArtifact.categoricalFeatures.forEach((feature, featureIndex) => {
    const rawValue = String(input[feature as keyof StrokeInput] ?? modelArtifact.categoricalImputerValues[featureIndex]);
    const categories = modelArtifact.categories[featureIndex];

    categories.forEach((category) => {
      encoded.push(rawValue === category ? 1 : 0);
    });
  });

  return encoded;
}

export function predictStrokeRisk(input: StrokeInput): StrokePrediction {
  const features = encodeInput(input);
  const logit = features.reduce((sum, value, index) => {
    return sum + value * modelArtifact.coefficients[index];
  }, modelArtifact.intercept);

  const strokeProbability = sigmoid(logit);
  const noStrokeProbability = 1 - strokeProbability;
  const label = strokeProbability >= modelArtifact.threshold ? "Risiko Stroke Tinggi" : "Risiko Stroke Rendah";
  const riskLevel = getRiskLevel(strokeProbability);

  return {
    strokeProbability,
    noStrokeProbability,
    strokePercentage: `${(strokeProbability * 100).toFixed(2)}%`,
    noStrokePercentage: `${(noStrokeProbability * 100).toFixed(2)}%`,
    label,
    riskLevel,
    dominantFactors: getDominantFactors(input),
    explanation:
      "Prediksi ini dibuat dari model Logistic Regression yang sudah dilatih pada dataset stroke. Hasil ini bukan diagnosis medis, tetapi estimasi risiko berdasarkan pola data.",
  };
}

export function getDefaultInput(): StrokeInput {
  return {
    gender: "Female",
    age: 45,
    hypertension: 0,
    heart_disease: 0,
    ever_married: "Yes",
    work_type: "Private",
    Residence_type: "Urban",
    avg_glucose_level: 100,
    bmi: 25,
    smoking_status: "never smoked",
  };
}
