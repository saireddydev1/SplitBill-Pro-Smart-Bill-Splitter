"use client"

import { useMemo, useState } from "react"
import { Copy, IndianRupee, ReceiptText, Share2, Users } from "lucide-react"

const upiPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z][a-zA-Z0-9.-]*$/

function rupees(cents: number) {
  return `₹${(cents / 100).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export default function Home() {
  const [billName, setBillName] = useState("Monthly Electricity")
  const [amount, setAmount] = useState("2400")
  const [people, setPeople] = useState("4")
  const [upiId, setUpiId] = useState("rahul@upi")
  const [copied, setCopied] = useState(false)

  const amountNumber = Number(amount)
  const peopleNumber = Number(people)
  const amountValid = Number.isFinite(amountNumber) && amountNumber > 0
  const peopleValid =
    Number.isInteger(peopleNumber) && peopleNumber > 0
  const upiValid = upiPattern.test(upiId.trim())

  const split = useMemo(() => {
    if (!amountValid || !peopleValid) return null

    const totalCents = Math.round(amountNumber * 100)
    const baseCents = Math.floor(totalCents / peopleNumber)
    const remainder = totalCents - baseCents * peopleNumber

    return { totalCents, baseCents, remainder }
  }, [amountNumber, peopleNumber, amountValid, peopleValid])

  const perPersonCents =
    split && split.remainder > 0 ? split.baseCents + 1 : split?.baseCents ?? 0

  const upiLink = useMemo(() => {
    if (!split || !upiValid) return ""
    const params = new URLSearchParams({
      pa: upiId.trim(),
      pn: "SplitBill Pro",
      am: (perPersonCents / 100).toFixed(2),
      cu: "INR",
    })
    if (billName.trim()) params.set("tn", billName.trim())
    return `upi://pay?${params.toString()}`
  }, [billName, perPersonCents, split, upiId, upiValid])

  async function shareBill() {
    if (!split) return
    const text = `${billName || "Shared bill"}: ${rupees(split.totalCents)} split among ${peopleNumber} people — ${rupees(perPersonCents)} per person. Pay: ${upiLink}`

    try {
      if (navigator.share) {
        await navigator.share({ title: "SplitBill Pro", text })
      } else {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
      }
    } catch {
      // User cancelled sharing or the browser blocked it.
    }
  }

  async function copyDetails() {
    if (!split) return
    const text = `${billName || "Shared bill"}\nTotal: ${rupees(split.totalCents)}\nPeople: ${peopleNumber}\nPer person: ${rupees(perPersonCents)}\nUPI: ${upiId}`
    await navigator.clipboard.writeText(text)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <ReceiptText size={21} strokeWidth={2.4} />
          </div>
          <span>SplitBill Pro</span>
        </div>
        <span className="privacy-label">No sign-up · Private</span>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">SMART BILL SPLITTER</p>
          <h1>Split bills,<br /><span>not friendships.</span></h1>
          <p className="subtitle">
            Calculate fair shares and create UPI payment links in seconds.
          </p>
        </div>

        <div className="workspace">
          <form
            className="bill-card"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="card-heading">
              <span>Bill details</span>
              <div className="heading-icon" aria-hidden="true">
                <ReceiptText size={18} />
              </div>
            </div>

            <label className="field">
              <span>Bill name <small>Optional</small></span>
              <input
                value={billName}
                onChange={(event) => setBillName(event.target.value)}
                maxLength={60}
                placeholder="e.g. Monthly Electricity"
              />
            </label>

            <div className="field-row">
              <label className="field">
                <span>Total amount</span>
                <div className="input-with-icon">
                  <IndianRupee size={17} aria-hidden="true" />
                  <input
                    value={amount}
                    onChange={(event) => setAmount(event.target.value)}
                    inputMode="decimal"
                    type="number"
                    min="0.01"
                    step="0.01"
                    placeholder="2400"
                    aria-invalid={amount.length > 0 && !amountValid}
                  />
                </div>
                {amount.length > 0 && !amountValid && (
                  <em>Enter an amount greater than zero</em>
                )}
              </label>

              <label className="field">
                <span>People</span>
                <div className="input-with-icon">
                  <Users size={17} aria-hidden="true" />
                  <input
                    value={people}
                    onChange={(event) => setPeople(event.target.value)}
                    inputMode="numeric"
                    type="number"
                    min="1"
                    step="1"
                    placeholder="4"
                    aria-invalid={people.length > 0 && !peopleValid}
                  />
                </div>
                {people.length > 0 && !peopleValid && (
                  <em>Enter a whole number</em>
                )}
              </label>
            </div>

            <label className="field">
              <span>UPI ID</span>
              <input
                value={upiId}
                onChange={(event) => setUpiId(event.target.value)}
                placeholder="yourname@upi"
                aria-invalid={upiId.length > 0 && !upiValid}
              />
              {upiId.length > 0 && !upiValid && (
                <em>Use a valid UPI ID, for example name@bank</em>
              )}
            </label>
          </form>

          <aside className="result-card" aria-live="polite">
            <div className="result-heading">
              <span>Each person pays</span>
              <span className="people-pill">
                <Users size={14} /> {peopleValid ? people : "—"}
              </span>
            </div>

            {split ? (
              <>
                <div className="per-person">{rupees(perPersonCents)}</div>
                <p className="result-note">
                  {billName.trim() || "Shared bill"} · of {rupees(split.totalCents)}
                </p>

                {split.remainder > 0 && (
                  <p className="rounding-note">
                    Rounded fairly: {split.remainder} {split.remainder === 1 ? "person pays" : "people pay"} {rupees(split.baseCents + 1)}; the rest pay {rupees(split.baseCents)}.
                  </p>
                )}

                <a
                  className={`pay-button ${!upiValid ? "disabled" : ""}`}
                  href={upiValid ? upiLink : undefined}
                  aria-disabled={!upiValid}
                >
                  <span>Pay now</span>
                  <span aria-hidden="true">→</span>
                </a>

                <div className="action-row">
                  <button type="button" onClick={shareBill}>
                    <Share2 size={16} />
                    <span>Share bill</span>
                  </button>
                  <button type="button" onClick={copyDetails}>
                    <Copy size={16} />
                    <span>{copied ? "Copied!" : "Copy details"}</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="empty-result">
                <span>Enter valid bill details</span>
                <p>Your split will appear here.</p>
              </div>
            )}
          </aside>
        </div>
      </section>
    </main>
  )
}
