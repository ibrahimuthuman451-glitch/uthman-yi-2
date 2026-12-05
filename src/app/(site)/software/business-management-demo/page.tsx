"use client";

import Link from "next/link";
import { useState } from "react";
import { buttonClasses } from "@/components/ui/button";

const sampleProducts = [
  { id: "coffee", name: "Ground coffee (250 g)", price: 4500, stock: 16 },
  { id: "tea", name: "Black tea (100 g)", price: 2200, stock: 24 },
  { id: "honey", name: "Honey (500 g)", price: 8500, stock: 8 },
];

const sampleExpenses = [
  { label: "Packaging", amount: 2500 },
  { label: "Delivery", amount: 1500 },
];

const starterSales = [{ productId: "coffee", amount: 4500 }];
const formatter = new Intl.NumberFormat("en-RW");
const rwf = (amount: number) => `RWF ${formatter.format(amount)}`;

export default function BusinessManagementDemoPage() {
  const [sales, setSales] = useState(starterSales);
  const [message, setMessage] = useState("");
  const salesTotal = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const expensesTotal = sampleExpenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="container-page space-y-8 py-10 sm:py-14">
      <div>
        <Link href="/software" className="text-sm font-semibold text-brand-700 hover:underline">
          ← Back to the software catalog
        </Link>
        <p className="eyebrow mt-6 text-brand-700">Interactive preview · sample data only</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">Business management demo</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Add a sample sale to see stock and totals update. Nothing is submitted or saved after you leave.
          This is not an accounting, tax filing, or payments system.
        </p>
      </div>
      <dl aria-label="Sample business totals" className="grid gap-3 sm:grid-cols-3">
        {[
          { title: "Sample sales", value: salesTotal },
          { title: "Sample expenses", value: expensesTotal },
          { title: "Sales less listed expenses", value: salesTotal - expensesTotal },
        ].map((stat) => (
          <div key={stat.title} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
            <dt className="text-sm font-semibold text-muted">{stat.title}</dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums text-navy-900">{rwf(stat.value)}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl border border-navy-100 bg-white p-5 sm:p-6">
          <h2 className="text-xl font-bold text-navy-900">Sample inventory</h2>
          <ul className="mt-4 divide-y divide-navy-100">
            {sampleProducts.map((product) => {
              const remaining = product.stock - sales.filter((sale) => sale.productId === product.id).length;
              return (
                <li key={product.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="font-semibold text-navy-900">{product.name}</p>
                    <p className="text-sm text-muted">{rwf(product.price)} · {remaining} in stock</p>
                  </div>
                  <button
                    type="button"
                    className={buttonClasses("outline", "md", "disabled:cursor-not-allowed disabled:opacity-50")}
                    aria-label={`Add sample sale: ${product.name}`}
                    disabled={remaining === 0}
                    onClick={() => {
                      setSales((current) => current.filter((sale) => sale.productId === product.id).length < product.stock
                        ? [...current, { productId: product.id, amount: product.price }]
                        : current);
                      setMessage(`Sample sale added: ${product.name}.`);
                    }}
                  >
                    Add sale
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              className={buttonClasses("outline", "md")}
              type="button"
              onClick={() => {
                setSales(starterSales);
                setMessage("Sample data reset.");
              }}
            >
              Reset demo
            </button>
            <p className="text-sm text-muted" role="status">{message}</p>
          </div>
        </section>
        <section className="rounded-2xl border border-navy-100 bg-surface p-5 sm:p-6">
          <h2 className="text-xl font-bold text-navy-900">Sample expense log</h2>
          <dl className="mt-4 divide-y divide-navy-100">
            {sampleExpenses.map((expense) => (
              <div key={expense.label} className="flex items-center justify-between gap-3 py-3">
                <dt>{expense.label}</dt>
                <dd className="font-semibold tabular-nums">{rwf(expense.amount)}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm leading-6 text-muted">
            The demo leaves these two expenses fixed. Production record-keeping, exports and accounts are not part of this preview.
          </p>
        </section>
      </div>
    </div>
  );
}
