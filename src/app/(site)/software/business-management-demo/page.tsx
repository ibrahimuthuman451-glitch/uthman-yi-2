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

const methods = ["Cash", "MTN MoMo", "Airtel Money"] as const;
type PaymentMethod = (typeof methods)[number];
type Sale = { productId: string; amount: number; method: PaymentMethod };

const starterSales: Sale[] = [{ productId: "coffee", amount: 4500, method: "Cash" }];
const formatter = new Intl.NumberFormat("en-RW");
const rwf = (amount: number) => `RWF ${formatter.format(amount)}`;

export default function BusinessManagementDemoPage() {
  const [sales, setSales] = useState(starterSales);
  const [message, setMessage] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("Cash");
  const [expenses, setExpenses] = useState(sampleExpenses);
  const [expense, setExpense] = useState("0");
  const salesTotal = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const expensesTotal = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="container-page space-y-8 py-10 sm:py-14">
      <div>
        <Link href="/software" className="text-sm font-semibold text-brand-700 hover:underline">
          ← Back to the software catalog
        </Link>
        <p className="eyebrow mt-6 text-brand-700">Interactive preview · sample data only</p>
        <h1 className="mt-2 text-3xl font-extrabold text-navy-900 sm:text-4xl">Business management demo</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Record a sample sale to update stock and totals by payment method. Add a sample expense, then review the day. Nothing is submitted or saved.
          This is not an accounting, tax filing, or payments system.
        </p>
      </div>
      <dl aria-label="Sample business totals" className="grid gap-3 sm:grid-cols-3">
        {[
          { title: "Sample sales", value: salesTotal },
          { title: "Sample expenses", value: expensesTotal },
          { title: "Sales minus expenses (not profit)", value: salesTotal - expensesTotal },
        ].map((stat) => (
          <div key={stat.title} className="rounded-2xl border border-navy-100 bg-white p-5 shadow-card">
            <dt className="text-sm font-semibold text-muted">{stat.title}</dt>
            <dd className="mt-1 text-2xl font-bold tabular-nums text-navy-900">{rwf(stat.value)}</dd>
          </div>
        ))}
      </dl>
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl border border-navy-100 bg-white p-5 sm:p-6">
          <h2 className="text-xl font-bold text-navy-900">Record a sample sale</h2>
          <label className="mt-4 flex flex-col gap-1 text-sm font-semibold text-navy-900 sm:max-w-xs">
            Payment method to record
            <select
              className="rounded-lg border border-navy-200 bg-white px-3 py-2"
              value={method}
              onChange={(event) => {
                const selected = methods.find((item) => item === event.target.value);
                if (selected) setMethod(selected);
              }}
            >
              {methods.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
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
                        ? [...current, { productId: product.id, amount: product.price, method }]
                        : current);
                      setMessage(`Sample sale recorded: ${product.name} · ${method}.`);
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
                setExpenses(sampleExpenses);
                setMethod("Cash");
                setExpense("0");
                setMessage("Sample data reset.");
              }}
            >
              Reset demo
            </button>
            <p className="text-sm text-muted" role="status">{message}</p>
          </div>
        </section>
        <section className="rounded-2xl border border-navy-100 bg-surface p-5 sm:p-6">
          <h2 className="text-xl font-bold text-navy-900">Day-end sales by method</h2>
          <dl className="mt-4 divide-y divide-navy-100">
            {methods.map((item) => (
              <div key={item} className="flex justify-between gap-3 py-2">
                <dt>{item}</dt>
                <dd className="font-semibold tabular-nums">{rwf(sales.reduce((total, sale) => total + (sale.method === item ? sale.amount : 0), 0))}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-sm text-muted">These are recorded totals, not actual cash or mobile-money balances.</p>
          <h2 className="mt-6 text-xl font-bold text-navy-900">Sample expenses</h2>
          <dl className="mt-4 divide-y divide-navy-100">
            {expenses.map((entry, index) => (
              <div key={`${entry.label}-${index}`} className="flex items-center justify-between gap-3 py-3">
                <dt>{entry.label}</dt>
                <dd className="font-semibold tabular-nums">{rwf(entry.amount)}</dd>
              </div>
            ))}
          </dl>
          <form className="mt-4 space-y-2" onSubmit={(event) => {
            event.preventDefault();
            const example = sampleExpenses[Number(expense)];
            if (!example) return;
            setExpenses((previous) => [...previous, example]);
            setMessage(`Sample expense added: ${example.label}.`);
          }}>
            <label className="flex flex-col gap-1 text-sm font-semibold">
              Sample expense to add
              <select className="rounded-lg border border-navy-200 bg-white px-3 py-2" value={expense} onChange={(event) => setExpense(event.target.value)}>
                {sampleExpenses.map((item, index) => <option value={index} key={item.label}>{item.label} · {rwf(item.amount)}</option>)}
              </select>
            </label>
            <button className={buttonClasses("outline", "md")} type="submit">Add expense</button>
          </form>
        </section>
      </div>
    </div>
  );
}
