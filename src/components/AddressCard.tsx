import type { Address } from "../types";

/** One address as it would sit on an envelope: cream paper, monospace ink. */
export function AddressCard({ address }: { address: Address }) {
  return (
    <div className="address-card">
      <span className="stamp" aria-hidden="true" />
      {address.lines.map((line) => (
        <p className="address-line" key={line}>
          {line}
        </p>
      ))}
    </div>
  );
}
