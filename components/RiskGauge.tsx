import { AnimatedNumber } from "./AnimatedNumber";

type RiskGaugeProps = {
  strokeProbability: number;
  label: string;
};

export function RiskGauge({ strokeProbability, label }: RiskGaugeProps) {
  const percentage = Math.round(strokeProbability * 100);

  return (
    <div className="gauge-card">
      <div className="gauge" style={{ ["--value" as string]: `${percentage}%` }}>
        <div className="gauge-inner">
          <strong>
            <AnimatedNumber value={percentage} suffix="%" />
          </strong>
          <span>Risiko Stroke</span>
        </div>
      </div>

      <h3>{label}</h3>

      <p>
        Nilai ini menunjukkan estimasi risiko berdasarkan input pengguna.
        Semakin besar persentasenya, semakin tinggi indikasi risiko menurut
        model.
      </p>
    </div>
  );
}