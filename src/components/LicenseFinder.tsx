"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CATEGORIES,
  GROUPS,
  TARIFARIO_PDF_URL,
  USMV_VALUE,
  formatQ,
  isPayable,
  priceQ,
  type Category,
} from "@/data/licenses";
import { licenseAction } from "@/data/payments";

function variantsOf(category: Category): string[] {
  const seen: string[] = [];
  for (const t of category.tiers ?? []) if (t.variant && !seen.includes(t.variant)) seen.push(t.variant);
  return seen;
}

export default function LicenseFinder() {
  const [categoryId, setCategoryId] = useState(CATEGORIES[0].id);
  const [variantPick, setVariantPick] = useState<string | undefined>();
  const [tierPick, setTierPick] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);

  const category = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];
  const variants = variantsOf(category);
  const variant = variants.includes(variantPick ?? "") ? variantPick : variants[0];
  const tiers = (category.tiers ?? []).filter((t) => !variants.length || t.variant === variant);
  const tier = tiers.find((t) => t.id === tierPick) ?? tiers[0];
  const qty = tier?.unit ? Math.min(999, Math.max(1, quantity)) : 1;

  function choose(id: string) {
    setCategoryId(id);
    setVariantPick(undefined);
    setTierPick(undefined);
    setQuantity(1);
  }

  const showPrice = Boolean(tier && isPayable(tier));
  const action = licenseAction(category, tier, qty);

  return (
    <div className="finder">
      <fieldset>
        <legend>1. ¿Qué tipo de negocio o uso tienes?</legend>
        <div className="cats">
          {GROUPS.map((g) => {
            const list = CATEGORIES.filter((c) => c.group === g.id);
            if (!list.length) return null;
            return (
              <div key={g.id} style={{ display: "contents" }}>
                <div className="grp">{g.name}</div>
                {list.map((c) => (
                  <button key={c.id} type="button" aria-pressed={c.id === category.id} onClick={() => choose(c.id)}>
                    {c.name}
                  </button>
                ))}
              </div>
            );
          })}
        </div>
      </fieldset>

      <div className="result" aria-live="polite">
        <div className="tag">2. Tu tarifa</div>
        <h2>{category.name}</h2>
        <p className="sum">{category.summary}</p>

        {variants.length > 0 && (
          <div className="field">
            <div className="lab" id="lab-variant">
              Tipo
            </div>
            <div className="opts" role="group" aria-labelledby="lab-variant">
              {variants.map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={v === variant}
                  onClick={() => {
                    setVariantPick(v);
                    setTierPick(undefined);
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        )}

        {tiers.length > 0 && (
          <div className="field">
            <label htmlFor="tier-select">{tiers.some((t) => t.unit) ? "Concepto" : "Tamaño o aforo"}</label>
            <select id="tier-select" value={tier?.id} onChange={(e) => setTierPick(e.target.value)}>
              {tiers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {tier?.unit && (
          <div className="field">
            <label htmlFor="qty">Cantidad ({tier.unit})</label>
            <input
              id="qty"
              type="number"
              inputMode="numeric"
              min={1}
              max={999}
              value={qty}
              onChange={(e) => setQuantity(Number(e.target.value) || 1)}
            />
          </div>
        )}

        {showPrice && tier && (
          <div className="price">
            <div className="amount">{formatQ(priceQ(tier.usmv, qty))}</div>
            <div className="per">
              tarifa máxima {category.period === "sin periodicidad impresa" ? "" : category.period} · {tier.usmv * qty}{" "}
              USMV
            </div>
            <div className="fine">1 USMV = {formatQ(USMV_VALUE)}. Tarifa máxima sujeta a negociación.</div>
          </div>
        )}

        {category.usd && (
          <div className="price">
            <div className="amount">US$ {category.usd.amount.toFixed(2)}</div>
            <div className="per">por {category.usd.per}</div>
          </div>
        )}

        {category.rule && (
          <div className="quote">
            <strong>Cómo se calcula:</strong> {category.rule}
          </div>
        )}

        {tier && !showPrice && (
          <div className="quote">
            <strong>Confirmamos el monto contigo.</strong> Para esta categoría te indicamos la tarifa exacta antes de
            cobrar. Solicítala y te respondemos.
          </div>
        )}

        {category.note && <p className="note-small">{category.note}</p>}

        <div className="actions">
          {action.kind === "pay" ? (
            <a className="btn primary" href={action.href}>
              {action.label} <span aria-hidden="true">→</span>
            </a>
          ) : (
            <Link className="btn primary" href={action.href}>
              {action.label} <span aria-hidden="true">→</span>
            </Link>
          )}
          <a className="btn ghost" href={TARIFARIO_PDF_URL} target="_blank" rel="noopener noreferrer">
            Ver tarifario completo
          </a>
        </div>
        <p className="note-small">
          Las tarifas son las máximas del Tarifario AGINPRO (página {category.page + 1} del PDF) y pueden negociarse con
          la Dirección General. No incluyen descuentos por música en vivo o producción nacional.
        </p>
      </div>
    </div>
  );
}
