import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { isAdmin } from "../../utils/auth";

type Step = 1 | 2;

type DealFormProps = {
  mode: "create" | "edit";
  dealId?: number;
};

export default function DealForm({ mode, dealId }: DealFormProps) {
  // 🔐 PROTECCIÓN ADMIN
  if (!isAdmin()) {
    return <Navigate to="/" replace />;
  }

  const [step, setStep] = useState<Step>(1);

  const DEAL_CATEGORIES = [
    "Electronics",
    "Gaming",
    "Home",
    "Fashion",
    "Sports",
    "Books",
    "Software",
    "Other",
  ];

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    productUrl: "",
    priceCurrent: "",
    priceOld: "",
    image: null as File | null,
    previewImages: [] as File[],
    highlights: "",
    overview: "",
  });

  // 🟡 CARGAR DEAL SI ES EDIT
  useEffect(() => {
    if (mode === "edit" && dealId) {
      fetch(`http://127.0.0.1:8000/deals/${dealId}`)
        .then(res => res.json())
        .then(data => {
          setForm({
            title: data.title,
            description: data.description,
            category: data.category,
            productUrl: data.product_url,
            priceCurrent: String(data.priceCurrent),
            priceOld: data.priceOld ? String(data.priceOld) : "",
            image: null,
            previewImages: [],
            highlights: data.highlights ?? "",
            overview: data.overview ?? "",
          });
        });
    }
  }, [mode, dealId]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) return alert("No autorizado");

    const formData = new FormData();

    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("category", form.category);
    formData.append("product_url", form.productUrl);
    formData.append("priceCurrent", form.priceCurrent);

    if (form.priceOld) formData.append("priceOld", form.priceOld);
    if (form.highlights) formData.append("highlights", form.highlights);
    if (form.overview) formData.append("overview", form.overview);
    if (form.image) formData.append("image", form.image);

    form.previewImages.forEach(img =>
      formData.append("previewImages", img)
    );

    const url =
      mode === "create"
        ? "http://127.0.0.1:8000/deals/"
        : `http://127.0.0.1:8000/deals/${dealId}`;

    const method = mode === "create" ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!res.ok) {
      alert("Error al guardar el deal");
      return;
    }

    alert(mode === "create" ? "Deal creado correctamente" : "Deal actualizado");
  };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 32 }}>
      <h2 style={{ marginBottom: 24 }}>
        {mode === "create" ? "Create Deal" : "Edit Deal"}
      </h2>

      {/* STEP 1 */}
      {step === 1 && (
        <>
          <Field label="Title">
            <input name="title" value={form.title} onChange={handleChange} />
          </Field>

          <Field label="Description">
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
            />
          </Field>

          <Field label="Category">
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select category</option>
              {DEAL_CATEGORIES.map(cat => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </Field>

          <button onClick={() => setStep(2)}>Next</button>
        </>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <>
          <Field label="Current price">
            <input
              name="priceCurrent"
              type="number"
              value={form.priceCurrent}
              onChange={handleChange}
            />
          </Field>

          <Field label="Old price">
            <input
              name="priceOld"
              type="number"
              value={form.priceOld}
              onChange={handleChange}
            />
          </Field>

          <Field label="Product URL">
            <input
              name="productUrl"
              value={form.productUrl}
              onChange={handleChange}
            />
          </Field>

          <Field label="Highlights">
            <textarea
              name="highlights"
              value={form.highlights}
              onChange={handleChange}
            />
          </Field>

          <Field label="Overview">
            <textarea
              name="overview"
              value={form.overview}
              onChange={handleChange}
            />
          </Field>

          <Field label="Main image">
            <input
              type="file"
              onChange={e =>
                setForm({ ...form, image: e.target.files?.[0] || null })
              }
            />
          </Field>

          <button onClick={() => setStep(1)}>Back</button>
          <button onClick={handleSubmit}>
            {mode === "create" ? "Publish" : "Save changes"}
          </button>
        </>
      )}
    </div>
  );
}

function Field({ label, children }: any) {
  return (
    <div style={{ marginBottom: 18 }}>
      <label style={{ fontSize: 13, fontWeight: 600 }}>{label}</label>
      <div
        style={{
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: 12,
        }}
      >
        {children}
      </div>
    </div>
  );
}
