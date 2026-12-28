import { useRef, useState, type FormEvent } from "react";

import { Heading, Section } from "@/components/layout/section";
import { siteConfig } from "@/config/site";
import { getUtm, track, utmReference } from "@/lib/tracking";
import { buildWhatsAppUrl, quoteMessage, quoteProducts } from "@/lib/whatsapp";
import { useQuote } from "./quote-context";
import { WhatsAppIcon } from "./whatsapp-link";

type Props = { title: string; text: string };
type Field = "name" | "phone" | "city";

/** Formulário curto que monta a mensagem e abre o WhatsApp. Nada é guardado no site. */
export function QuoteForm({ title, text }: Props) {
  const { product, setProduct, details, setDetails } = useQuote();
  const [values, setValues] = useState({ name: "", phone: "", city: "" });
  const [invalid, setInvalid] = useState<Field[]>([]);
  const formRef = useRef<HTMLFormElement>(null);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const missing = (Object.keys(values) as Field[]).filter(
      (key) =>
        !values[key].trim() || (key === "phone" && values.phone.replace(/\D/g, "").length < 10),
    );
    setInvalid(missing);
    const first = missing[0];
    if (first) {
      formRef.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const message = quoteMessage({ ...values, product, details }) + utmReference(getUtm());
    const url = buildWhatsAppUrl(siteConfig.whatsappNumber, message);
    if (!url) return;
    track("generate_lead", { produto: product });
    // Se o navegador bloquear a nova aba, abre na mesma.
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url;
  }

  const field = (key: Field) => ({
    name: key,
    value: values[key],
    required: true,
    "aria-invalid": invalid.includes(key),
    onChange: (event: { target: { value: string } }) =>
      setValues((current) => ({ ...current, [key]: event.target.value })),
  });

  return (
    <Section tone="dark" id="orcamento">
      <div className="split">
        <div>
          <Heading eyebrow="PEDIDO DE ORÇAMENTO" title={title} text={text} />
          <ol className="depois">
            <li>Você envia o pedido pelo WhatsApp.</li>
            <li>Levantamos as informações do espaço e da operação.</li>
            <li>Definimos a solução e elaboramos a proposta.</li>
          </ol>
        </div>
        <form ref={formRef} className="form" noValidate onSubmit={handleSubmit}>
          <label>
            Nome
            <input {...field("name")} autoComplete="name" />
          </label>
          <label>
            WhatsApp com DDD
            <input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" />
          </label>
          <label>
            Cidade / UF
            <input {...field("city")} autoComplete="address-level2" />
          </label>
          <label>
            Produto
            <select
              name="product"
              value={product}
              onChange={(event) => setProduct(event.target.value)}
            >
              {quoteProducts.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
          <label>
            <span>
              Detalhes <em>(opcional)</em>
            </span>
            <textarea
              name="details"
              rows={3}
              placeholder="O que vai armazenar, medidas do espaço"
              value={details}
              onChange={(event) => setDetails(event.target.value)}
            />
          </label>
          <p className="erro" role="alert">
            {invalid.length > 0 && "Preencha os campos marcados. O WhatsApp precisa do DDD."}
          </p>
          <button className="btn" type="submit">
            <WhatsAppIcon />
            Enviar pelo WhatsApp
          </button>
          <small>Seus dados são usados só para responder a este pedido.</small>
        </form>
      </div>
    </Section>
  );
}
