"use client";

import { useLocale, useTranslations } from "next-intl";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  quoteServices as services,
  propertyTypes,
  type QuoteField,
} from "@/lib/quote-options";
import { Link } from "@/app/i18n/navigation";
import { ArrowUpRight, LoaderCircle, Mail, MapPin, Phone } from "lucide-react";

import { Container } from "../container";
import { SectionHeader } from "../section-header";

import {
  submitQuoteRequest,
  type QuoteState,
} from "@/app/[locale]/actions/submit-quote-request";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const initialQuoteState: QuoteState = {
  status: "idle",
  message: "",
};

const emptyValues = {
  name: "",
  email: "",
  phone: "",
  city: "",
  service: "",
  propertyType: "",
  details: "",
};

function SubmitButton({ pending }: { pending: boolean }) {
  const t = useTranslations("Contact");
  return (
    <Button
      type="submit"
      disabled={pending}
      className="bg-brand hover:bg-brand/90 h-auto min-h-12 w-full cursor-pointer rounded-full px-6 py-3 text-sm font-medium text-white disabled:cursor-not-allowed sm:w-auto"
    >
      {pending ? (
        <>
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
          {t("sending")}
        </>
      ) : (
        <>
          <span className="min-w-0 whitespace-normal">{t("send")}</span>{" "}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </>
      )}
    </Button>
  );
}

function QuoteForm() {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const [values, setValues] = useState(emptyValues);
  const [fieldErrors, setFieldErrors] = useState<QuoteState["fieldErrors"]>({});
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [state, formAction, pending] = useActionState(
    async (previous: QuoteState, data: FormData) => {
      const result = await submitQuoteRequest(locale, previous, data);
      setFieldErrors(result.fieldErrors ?? {});
      if (result.status === "success") setValues(emptyValues);
      return result;
    },
    initialQuoteState,
  );

  function update(field: QuoteField, value: string | null) {
    const control = formRef.current?.elements.namedItem(field);
    if (
      control instanceof HTMLInputElement ||
      control instanceof HTMLSelectElement ||
      control instanceof HTMLTextAreaElement
    )
      control.setCustomValidity("");
    setValues((previous) => ({ ...previous, [field]: value ?? "" }));
    setFieldErrors((previous) => ({ ...previous, [field]: undefined }));
  }

  useEffect(() => {
    if (state.status !== "idle") resultRef.current?.focus();
  }, [state]);

  function error(field: QuoteField) {
    const message = fieldErrors?.[field];
    return message ? (
      <p id={`quote-${field}-error`} className="text-destructive text-sm">
        {t(message)}
      </p>
    ) : null;
  }

  return (
    <div className="relative flex min-w-0 flex-col gap-7 rounded-3xl border bg-[#f5f5f5] p-5 sm:p-7 lg:p-8">
      <div className="flex flex-col gap-2">
        <h3
          id="quote-form-heading"
          className="text-xl font-semibold tracking-tight"
        >
          {t("quote")}
        </h3>

        <p className="text-muted-foreground text-sm">{t("intro")} </p>
      </div>

      <form
        ref={formRef}
        action={formAction}
        onInvalid={(event) => {
          const field = event.target;
          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement ||
            field instanceof HTMLSelectElement
          ) {
            field.setCustomValidity(
              t(field.validity.typeMismatch ? "invalidEmail" : "invalid"),
            );
          }
        }}
        onInput={(event) => {
          const field = event.target;
          if (
            field instanceof HTMLInputElement ||
            field instanceof HTMLTextAreaElement ||
            field instanceof HTMLSelectElement
          )
            field.setCustomValidity("");
        }}
        aria-labelledby="quote-form-heading"
        aria-busy={pending}
        className="flex flex-col gap-6"
      >
        <fieldset disabled={pending} className="min-w-0">
          {/* Honeypot: invisible, without causing overflow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 size-px overflow-hidden opacity-0"
          >
            <Input
              name="companyWebsite"
              type="text"
              autoComplete="off"
              tabIndex={-1}
              aria-label={t("website")}
            />
          </div>

          {/* Contact information */}
          <FieldGroup className="grid gap-6 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="quote-name">{t("name")} </FieldLabel>

              <Input
                id="quote-name"
                name="name"
                value={values.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={!!fieldErrors?.name}
                aria-describedby={
                  fieldErrors?.name ? "quote-name-error" : undefined
                }
                type="text"
                placeholder={t("namePlaceholder")}
                autoComplete="name"
                maxLength={100}
                required
                className="min-h-11 bg-white"
              />
              {error("name")}
            </Field>

            <Field>
              <FieldLabel htmlFor="quote-email">{t("email")} </FieldLabel>

              <Input
                id="quote-email"
                name="email"
                value={values.email}
                onChange={(event) => update("email", event.target.value)}
                aria-invalid={!!fieldErrors?.email}
                aria-describedby={
                  fieldErrors?.email ? "quote-email-error" : undefined
                }
                type="email"
                placeholder={t("emailPlaceholder")}
                autoComplete="email"
                inputMode="email"
                maxLength={254}
                required
                className="min-h-11 bg-white"
              />
              {error("email")}
            </Field>

            <Field>
              <FieldLabel htmlFor="quote-phone">{t("phone")} </FieldLabel>

              <Input
                id="quote-phone"
                name="phone"
                value={values.phone}
                onChange={(event) => update("phone", event.target.value)}
                aria-invalid={!!fieldErrors?.phone}
                aria-describedby={
                  fieldErrors?.phone ? "quote-phone-error" : undefined
                }
                type="tel"
                placeholder="+1 (096) 988-1234"
                autoComplete="tel"
                inputMode="tel"
                maxLength={30}
                className="min-h-11 bg-white"
              />
              {error("phone")}
            </Field>

            <Field>
              <FieldLabel htmlFor="quote-city">{t("location")} </FieldLabel>

              <Select
                name="city"
                required
                value={values.city || null}
                onValueChange={(value) => update("city", value)}
                items={[
                  { value: "Montréal", label: "Montréal" },
                  { value: "Toronto (GTA)", label: t("toronto") },
                  { value: "Other", label: t("otherLocation") },
                ]}
              >
                <SelectTrigger
                  id="quote-city"
                  aria-invalid={!!fieldErrors?.city}
                  aria-describedby={
                    fieldErrors?.city ? "quote-city-error" : undefined
                  }
                  className="h-auto! min-h-11 w-full bg-white py-2 **:data-[slot=select-value]:line-clamp-none **:data-[slot=select-value]:whitespace-normal"
                >
                  <SelectValue placeholder={t("areaPlaceholder")} />
                </SelectTrigger>

                <SelectContent className="p-1.5">
                  <SelectGroup>
                    <SelectItem value="Montréal">Montréal</SelectItem>

                    <SelectItem value="Toronto (GTA)">
                      {t("toronto")}
                    </SelectItem>

                    <SelectItem value="Other">{t("otherLocation")} </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {error("city")}
            </Field>

            {/* Service */}
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="quote-service">{t("service")} </FieldLabel>

              <Select
                name="service"
                required
                value={values.service || null}
                onValueChange={(value) => update("service", value)}
                items={services.map((value, index) => ({
                  value,
                  label: t(`serviceOptions.${index}`),
                }))}
              >
                <SelectTrigger
                  id="quote-service"
                  aria-invalid={!!fieldErrors?.service}
                  aria-describedby={
                    fieldErrors?.service ? "quote-service-error" : undefined
                  }
                  className="h-auto! min-h-11 w-full bg-white py-2 **:data-[slot=select-value]:line-clamp-none **:data-[slot=select-value]:whitespace-normal"
                >
                  <SelectValue placeholder={t("servicePlaceholder")} />
                </SelectTrigger>

                <SelectContent className="p-1.5">
                  <SelectGroup>
                    {services.map((service, index) => (
                      <SelectItem key={service} value={service}>
                        {t(`serviceOptions.${index}`)}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              {error("service")}
            </Field>

            {/* Property type */}
            <FieldSet className="gap-2 sm:col-span-2">
              <FieldLegend variant="label">{t("property")} </FieldLegend>

              <RadioGroup
                name="propertyType"
                value={values.propertyType}
                onValueChange={(value) => update("propertyType", value)}
                className="grid gap-3 sm:grid-cols-3"
              >
                {propertyTypes.map((type, index) => {
                  const id = `property-${type.toLowerCase()}`;

                  return (
                    <Field key={type} orientation="horizontal">
                      <RadioGroupItem
                        id={id}
                        value={type}
                        className="bg-white"
                      />

                      <FieldLabel
                        htmlFor={id}
                        className="min-h-8 cursor-pointer"
                      >
                        {t(`propertyOptions.${index}`)}
                      </FieldLabel>
                    </Field>
                  );
                })}
              </RadioGroup>
            </FieldSet>

            {/* Project description */}
            <Field className="sm:col-span-2">
              <FieldLabel htmlFor="quote-details">{t("details")} </FieldLabel>

              <Textarea
                id="quote-details"
                name="details"
                value={values.details}
                onChange={(event) => update("details", event.target.value)}
                aria-invalid={!!fieldErrors?.details}
                aria-describedby={
                  fieldErrors?.details ? "quote-details-error" : undefined
                }
                rows={4}
                maxLength={2000}
                placeholder={t("detailsPlaceholder")}
                className="min-h-28 bg-white"
              />
              {error("details")}
            </Field>

            {/* Submit button */}
            <Field className="items-start sm:col-span-2">
              <SubmitButton pending={pending} />
            </Field>
          </FieldGroup>
        </fieldset>
        {/* Server response */}
        {state.status !== "idle" && (
          <div
            ref={resultRef}
            tabIndex={-1}
            role={state.status === "error" ? "alert" : "status"}
          >
            {state.status === "success" && (
              <p className="text-sm text-green-700">
                {t(state.message || "success")}
              </p>
            )}

            {state.status === "error" && (
              <p className="text-destructive text-sm">{t(state.message)}</p>
            )}
          </div>
        )}
        <p className="text-muted-foreground text-start text-xs leading-5">
          {t("consent")}
        </p>
      </form>
    </div>
  );
}

export function ContactSection() {
  const t = useTranslations("Contact");
  return (
    <section
      id="contact"
      aria-label={t("ariaLabel")}
      className="scroll-mt-24 py-20 md:py-28 lg:py-32"
    >
      <Container>
        <div className="grid min-w-0 items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          {/* Contact information */}
          <div className="min-w-0 lg:sticky lg:top-32">
            <SectionHeader
              eyebrow={t("eyebrow")}
              subheading={t("title")}
              className="mb-0 md:mb-0"
              layout="stacked"
            />

            <p className="text-muted-foreground max-w-md text-base leading-relaxed sm:text-lg md:pt-4">
              {t("description")}
            </p>

            {/* Contact methods */}
            <div className="divide-border/70 border-border/70 mt-10 max-w-md divide-y border-y">
              {/* Phone */}
              <Link
                href="tel:+19059654088"
                className="group flex items-center gap-4 py-5"
              >
                <span className="border-border flex size-11 shrink-0 items-center justify-center rounded-xl border bg-[#fafafa]">
                  <Phone
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.7}
                  />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="text-muted-foreground block text-xs">
                    {t("call")}
                  </span>

                  <span className="mt-1 block text-sm font-medium sm:text-base">
                    +1 (905) 965-4088
                  </span>
                </span>

                <ArrowUpRight
                  aria-hidden="true"
                  className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              {/* Email */}
              <Link
                href="mailto:info@cablelinksolutions.ca"
                className="group flex items-center gap-4 py-5"
              >
                <span className="border-border flex size-11 shrink-0 items-center justify-center rounded-xl border bg-[#fafafa]">
                  <Mail
                    aria-hidden="true"
                    className="size-5"
                    strokeWidth={1.7}
                  />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="text-muted-foreground block text-xs">
                    {t("emailUs")}
                  </span>

                  <span className="mt-1 block text-sm font-medium break-all sm:text-base">
                    info@cablelinksolutions.ca
                  </span>
                </span>

                <ArrowUpRight
                  aria-hidden="true"
                  className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>

            {/* Service area */}
            <div className="text-muted-foreground mt-7 flex items-center gap-2 text-sm">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              <span>{t("serving")} </span>
            </div>
          </div>

          {/* Quote form */}
          <QuoteForm />
        </div>
      </Container>
    </section>
  );
}

export default ContactSection;
