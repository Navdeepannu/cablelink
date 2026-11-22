"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@/app/i18n/navigation";
import { Container } from "../container";

const services = ["cabling", "cctv", "fiber", "network", "other"] as const;

type Service = (typeof services)[number];
type Step = 0 | 1 | 2;

type Lead = {
  service: Service | "";
  city: string;
  postalCode: string;
  phone: string;
};

const postalCodePattern =
  /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\s?\d[ABCEGHJ-NPRSTV-Z]\d$/i;

export function QuickQuote() {
  const t = useTranslations("QuickQuote");

  const [step, setStep] = useState<Step>(0);
  const [lead, setLead] = useState<Lead>({
    service: "",
    city: "Montréal",
    postalCode: "",
    phone: "",
  });

  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function updateLead<K extends keyof Lead>(key: K, value: Lead[K]) {
    setLead((previous) => ({
      ...previous,
      [key]: value,
    }));
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    if (step === 0) {
      if (!lead.service) {
        setError(t("errors.service"));
        return;
      }

      setStep(1);
      setError("");
      return;
    }

    if (step === 1) {
      if (
        lead.city !== "Montréal" ||
        !postalCodePattern.test(lead.postalCode.trim())
      ) {
        setError(t("errors.location"));
        return;
      }

      setStep(2);
      setError("");
      return;
    }

    const phoneDigits = lead.phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setError(t("errors.phone"));
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...lead,
          website,
        }),
      });

      if (!response.ok) {
        throw new Error("Lead submission failed");
      }

      setSubmitted(true);
    } catch {
      setError(t("errors.submit"));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="quick-quote"
      aria-labelledby="quick-quote-title"
      className="py-16 sm:py-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl">
          {/* Section heading */}
          <div className="mb-8 text-center">
            <p className="text-primary mb-3 text-xs font-semibold tracking-widest uppercase">
              {t("eyebrow")}
            </p>

            <h2
              id="quick-quote-title"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              {t("title")}
            </h2>

            <p className="text-muted-foreground mx-auto mt-3 max-w-lg text-sm leading-7 sm:text-base">
              {t("description")}
            </p>
            <p className="text-muted-foreground mt-3 text-xs leading-5">
              {t.rich("privacySummary", {
                privacy: (chunks) => (
                  <Link
                    href="/privacy"
                    className="underline underline-offset-4"
                  >
                    {chunks}
                  </Link>
                ),
              })}
            </p>
          </div>

          {/* Form card */}
          <div className="border-border bg-background rounded-3xl border p-5 shadow-sm sm:p-8">
            {submitted ? (
              <div
                role="status"
                className="flex flex-col items-center py-10 text-center"
              >
                <CheckCircle2
                  className="text-primary mb-5 size-12"
                  aria-hidden="true"
                />

                <h3 className="text-2xl font-semibold tracking-tight">
                  {t("success.title")}
                </h3>

                <p className="text-muted-foreground mt-3 max-w-sm text-sm leading-7">
                  {t("success.description")}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Progress */}
                <div className="mb-8">
                  <div className="text-muted-foreground mb-3 flex items-center justify-between text-xs font-medium">
                    <span>{t("progress", { current: step + 1 })}</span>
                    <span>{Math.round(((step + 1) / 3) * 100)}%</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                    {[0, 1, 2].map((index) => (
                      <div
                        key={index}
                        className={`h-1 rounded-full ${
                          index <= step ? "bg-primary" : "bg-muted"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Question 1 */}
                {step === 0 && (
                  <div>
                    <h3
                      className="mb-6 text-xl font-semibold tracking-tight"
                      aria-live="polite"
                    >
                      {t("questions.service")}
                    </h3>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {services.map((service) => {
                        const selected = lead.service === service;

                        return (
                          <button
                            key={service}
                            type="button"
                            aria-pressed={selected}
                            onClick={() => updateLead("service", service)}
                            className={`focus-visible:ring-ring flex min-h-14 items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none ${
                              selected
                                ? "border-primary bg-primary/5 text-foreground"
                                : "border-border hover:border-primary/50 hover:bg-muted/40"
                            }`}
                          >
                            {t(`services.${service}`)}

                            {selected && (
                              <CheckCircle2
                                className="text-primary size-5 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Question 2 */}
                {step === 1 && (
                  <div>
                    <h3
                      className="mb-6 text-xl font-semibold tracking-tight"
                      aria-live="polite"
                    >
                      {t("questions.location")}
                    </h3>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="quick-quote-city"
                          className="text-sm font-medium"
                        >
                          {t("city")}
                        </label>

                        <Input
                          id="quick-quote-city"
                          value={lead.city}
                          readOnly
                          placeholder={t("cityPlaceholder")}
                          autoComplete="address-level2"
                          maxLength={80}
                          className="h-12"
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="quick-quote-postal"
                          className="text-sm font-medium"
                        >
                          {t("postalCode")}
                        </label>

                        <Input
                          id="quick-quote-postal"
                          aria-invalid={error === t("errors.location")}
                          aria-describedby={
                            error ? "quick-quote-error" : undefined
                          }
                          value={lead.postalCode}
                          onChange={(e) =>
                            updateLead("postalCode", e.target.value)
                          }
                          placeholder="H2X 1Y4"
                          autoComplete="postal-code"
                          maxLength={8}
                          className="h-12"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Question 3 */}
                {step === 2 && (
                  <div>
                    <h3
                      className="mb-6 text-xl font-semibold tracking-tight"
                      aria-live="polite"
                    >
                      {t("questions.contact")}
                    </h3>

                    <div className="space-y-2">
                      <label
                        htmlFor="quick-quote-phone"
                        className="text-sm font-medium"
                      >
                        {t("phone")}
                      </label>

                      <Input
                        id="quick-quote-phone"
                        aria-invalid={error === t("errors.phone")}
                        aria-describedby={
                          error ? "quick-quote-error" : undefined
                        }
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={lead.phone}
                        onChange={(e) => updateLead("phone", e.target.value)}
                        placeholder="+1 (514) 555-0123"
                        maxLength={25}
                        className="h-12"
                      />

                      <p className="text-muted-foreground text-xs leading-5">
                        {t.rich("privacy", {
                          privacy: (chunks) => (
                            <Link
                              href="/privacy"
                              className="underline underline-offset-4"
                            >
                              {chunks}
                            </Link>
                          ),
                        })}
                      </p>
                    </div>
                  </div>
                )}

                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                {/* Error */}
                {error && (
                  <p
                    id="quick-quote-error"
                    role="alert"
                    className="text-destructive mt-4 text-sm"
                  >
                    {error}
                  </p>
                )}

                {/* Actions */}
                <div className="border-border mt-8 flex items-center justify-between border-t pt-6">
                  {step > 0 ? (
                    <Button
                      type="button"
                      variant="ghost"
                      disabled={submitting}
                      onClick={() => {
                        setStep((step - 1) as Step);
                        setError("");
                      }}
                    >
                      <ArrowLeft className="size-4" />
                      {t("back")}
                    </Button>
                  ) : (
                    <span className="text-muted-foreground text-xs">
                      {t("time")}
                    </span>
                  )}

                  <Button
                    type="submit"
                    disabled={submitting}
                    className="min-h-11 rounded-full px-6"
                  >
                    {submitting
                      ? t("submitting")
                      : step === 2
                        ? t("submit")
                        : t("continue")}

                    {!submitting && (
                      <ArrowRight className="size-4" aria-hidden="true" />
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
