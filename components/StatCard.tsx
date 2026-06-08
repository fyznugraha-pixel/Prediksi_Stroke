import { AnimatedNumber } from "./AnimatedNumber";

type StatCardProps = {
  label: string;
  value: string | number;
  helper?: string;
  suffix?: string;
  prefix?: string;
  decimals?: number;
};

export function StatCard({
  label,
  value,
  helper,
  suffix = "",
  prefix = "",
  decimals = 0,
}: StatCardProps) {
  return (
    <article className="stat-card">
      <p>{label}</p>

      <h3>
        {typeof value === "number" ? (
          <AnimatedNumber
            value={value}
            prefix={prefix}
            suffix={suffix}
            decimals={decimals}
          />
        ) : (
          value
        )}
      </h3>

      {helper ? <span>{helper}</span> : null}
    </article>
  );
}