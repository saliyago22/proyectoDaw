import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UsersService } from "../../../services/usersService";

type Step = 1 | 2;

export default function NewDealBuilder() {
    const [step, setStep] = useState<Step>(1);
    const navigate = useNavigate();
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
    const isFormValid = () => {
        return (
            form.title.trim() !== "" &&
            form.description.trim() !== "" &&
            form.category.trim() !== "" &&
            form.productUrl.trim() !== "" &&
            form.priceCurrent !== "" &&
            Number(form.priceCurrent) > 0
        );
    };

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

    const handlePublish = async () => {
        if (!isFormValid() || !form.image) {
            alert("Please complete all required fields and select an image");
            return;
        }

        const token = localStorage.getItem("access_token");
        if (!token) {
            alert("You must be logged in");
            return;
        }

        const formData = new FormData();

        formData.append("title", form.title);
        formData.append("description", form.description);
        formData.append("category", form.category);
        formData.append("product_url", form.productUrl);
        formData.append("priceCurrent", String(form.priceCurrent));

        if (form.priceOld) {
            formData.append("priceOld", String(form.priceOld));
        }

        if (form.highlights) {
            formData.append("highlights", form.highlights);
        }

        if (form.overview) {
            formData.append("overview", form.overview);
        }

        // IMAGEN PRINCIPAL
        formData.append("image", form.image);

        // IMÁGENES EXTRA
        form.previewImages.forEach((file) => {
            formData.append("previewImages", file);
        });

        try {
            const res = await fetch("http://127.0.0.1:8000/deals/", {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            if (!res.ok) {
                const err = await res.json();
                console.error(err);
                alert("Error creating deal");
                return;
            }

            alert("Deal created successfully");
             const me = await UsersService.getCurrentUser();
            navigate(`/dashboard/perfil/${me.username}`);
        } catch (error) {
            console.error(error);
            alert("Network error");
        }
    };

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "1.2fr 1fr",
                gap: 32,
                alignItems: "flex-start",
            }}
        >
            <div
                style={{
                    background: "#ffffff",
                    borderRadius: 28,
                    padding: 36,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
                    width: 720,
                    margin: "0 auto",

                    maxHeight: "80vh",
                    overflowY: "auto",
                }}
            >
                <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
                    <StepIndicator active={step === 1}>1. Info</StepIndicator>
                    <StepIndicator active={step === 2}>2. Details</StepIndicator>
                </div>

                <style>{`
                    input,
                    textarea,
                    select {
                        border: none !important;
                        outline: none !important;
                        box-shadow: none !important;
                        background: transparent;
                        font-size: 15px;
                        font-family: inherit;
                        width: 100%;
                        color: #111827;
                    }

                    input:focus,
                    textarea:focus,
                    select:focus {
                        outline: none !important;
                        box-shadow: none !important;
                    }

                    .field-wrapper:focus-within {
                        border-color: #2563eb;
                        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
                    }
                    `}</style>
                {/* STEP 1 */}
                {step === 1 && (
                    <>
                        <Section title="Basic information">
                            <Field label="Title">
                                <input
                                    name="title"
                                    placeholder="Sony WH-1000XM5 Headphones"
                                    value={form.title}
                                    onChange={handleChange}
                                />
                            </Field>

                            <Field label="Description">
                                <textarea
                                    name="description"
                                    rows={4}
                                    placeholder="Why is this deal worth it?"
                                    value={form.description}
                                    onChange={handleChange}
                                />
                            </Field>

                            <Field label="Category">
                                <select
                                    name="category"
                                    value={form.category}
                                    onChange={handleChange}
                                    style={{
                                        width: "100%",
                                        border: "none",
                                        outline: "none",
                                        fontSize: 15,
                                        background: "transparent",
                                        fontFamily: "inherit",
                                    }}
                                >
                                    <option value="">Select a category</option>
                                    {DEAL_CATEGORIES.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </Field>
                        </Section>

                        <div style={{ display: "flex", justifyContent: "flex-end" }}>
                            <button
                                onClick={() => setStep(2)}
                                style={{
                                    ...primaryButton,
                                    opacity:
                                        form.title && form.description && form.category ? 1 : 0.5,
                                    cursor:
                                        form.title && form.description && form.category
                                            ? "pointer"
                                            : "not-allowed",
                                }}
                                disabled={!form.title || !form.description || !form.category}
                            >
                                Next
                            </button>
                        </div>
                    </>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                    <>
                        <Section title="Pricing & Link">
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: 16,
                                }}
                            >
                                <Field label="Current price (€)">
                                    <input
                                        name="priceCurrent"
                                        type="number"
                                        placeholder="199"
                                        value={form.priceCurrent}
                                        onChange={handleChange}
                                    />
                                </Field>

                                <Field label="Old price (€)">
                                    <input
                                        name="priceOld"
                                        type="number"
                                        placeholder="299"
                                        value={form.priceOld}
                                        onChange={handleChange}
                                    />
                                </Field>
                            </div>

                            <Field label="Product URL">
                                <input
                                    name="productUrl"
                                    placeholder="https://amazon.com/..."
                                    value={form.productUrl}
                                    onChange={handleChange}
                                />
                            </Field>

                            <Field label="Highlights">
                                <textarea
                                    name="highlights"
                                    rows={3}
                                    placeholder="144Hz, IPS, 1ms..."
                                    value={form.highlights}
                                    onChange={handleChange}
                                />
                            </Field>

                            <Field label="Overview">
                                <textarea
                                    name="overview"
                                    rows={3}
                                    placeholder="General overview of the product"
                                    value={form.overview}
                                    onChange={handleChange}
                                />
                            </Field>

                            <Field label="Main image">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            image: e.target.files?.[0] || null,
                                        })
                                    }
                                />
                            </Field>

                            <Field label="Extra images">
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            previewImages: e.target.files
                                                ? Array.from(e.target.files)
                                                : [],
                                        })
                                    }
                                />
                            </Field>

                            {form.previewImages.map((img, i) => (
                                <img
                                    key={i}
                                    src={URL.createObjectURL(img)}
                                    alt={`Preview ${i}`}
                                    style={{
                                        width: "100%",
                                        marginTop: 8,
                                        borderRadius: 12,
                                        maxHeight: 120,
                                        objectFit: "cover",
                                    }}
                                />
                            ))}
                        </Section>

                        <div
                            style={{
                                display: "flex",
                                justifyContent: "space-between",
                                marginTop: 24,
                            }}
                        >
                            <button onClick={() => setStep(1)} style={backButton}>
                                ← Back
                            </button>

                            <button
                                onClick={handlePublish}
                                style={{
                                    ...publishButton,
                                    opacity: isFormValid() ? 1 : 0.5,
                                    cursor: isFormValid() ? "pointer" : "not-allowed",
                                }}
                                disabled={!isFormValid()}
                            >
                                Publish deal
                            </button>

                            {!isFormValid() && (
                                <p
                                    style={{
                                        color: "#ef4444",
                                        fontSize: 13,
                                        marginTop: 8,
                                        textAlign: "right",
                                    }}
                                >
                                    Please fill in all required fields to publish the deal.
                                </p>
                            )}
                        </div>
                    </>
                )}
            </div>

            <DealPreview form={form} />
        </div>

    );
}

const primaryButton = {
    padding: "12px 26px",
    borderRadius: 999,
    background: "#2563eb",
    color: "#fff",
    fontWeight: 700,
    border: "none",
    cursor: "pointer",
};

const backButton = {
    background: "transparent",
    border: "none",
    color: "#2563eb",
    fontWeight: 600,
    cursor: "pointer",
};

const publishButton = {
    padding: "14px 36px",
    borderRadius: 999,
    background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
    color: "#fff",
    fontWeight: 800,
    border: "none",
    cursor: "pointer",
};


function Section({ title, children }: any) {
    return (
        <div style={{ marginBottom: 36 }}>
            <h3>{title}</h3>
            {children}
        </div>
    );
}

function Field({
    label,
    value,
    onClear,
    children,
}: {
    label: string;
    value?: string;
    onClear?: () => void;
    children: React.ReactNode;
}) {
    return (
        <div style={{ marginBottom: 22 }}>
            <label
                style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#6b7280",
                    marginBottom: 6,
                    display: "block",
                }}
            >
                {label}
            </label>

            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    background: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: 16,
                    padding: "12px 14px",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                }}
            >
                <div style={{ flex: 1 }}>{children}</div>

                {value && onClear && (
                    <button
                        type="button"
                        onClick={onClear}
                        style={{
                            border: "none",
                            background: "transparent",
                            cursor: "pointer",
                            fontSize: 18,
                            color: "#9ca3af",
                        }}
                    >
                        ×
                    </button>
                )}
            </div>
        </div>
    );
}



function DealPreview({ form }: { form: any }) {
    const discount =
        form.priceOld && form.priceCurrent
            ? Math.round(
                ((Number(form.priceOld) - Number(form.priceCurrent)) /
                    Number(form.priceOld)) *
                100
            )
            : null;

    return (
        <div
            style={{
                background: "#0f0f0f",
                borderRadius: 24,
                padding: 24,
                color: "#fff",
                boxShadow: "0 30px 60px rgba(0,0,0,0.4)",
            }}
        >
            <div
                style={{
                    height: 160,
                    borderRadius: 16,
                    background: "#1f2933",
                    marginBottom: 16,
                }}
            />

            {discount && (
                <span
                    style={{
                        display: "inline-block",
                        background: "#2563eb",
                        padding: "6px 12px",
                        borderRadius: 999,
                        fontSize: 12,
                        fontWeight: 700,
                        marginBottom: 10,
                    }}
                >
                    -{discount}%
                </span>
            )}

            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
                {form.title || "Deal title preview"}
            </h3>

            <p style={{ fontSize: 14, color: "#9ca3af", marginBottom: 16 }}>
                {form.description || "Your deal description will appear here."}
            </p>

            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ fontSize: 20, fontWeight: 800 }}>
                    €{form.priceCurrent || "--"}
                </span>

                {form.priceOld && (
                    <span
                        style={{
                            textDecoration: "line-through",
                            color: "#6b7280",
                        }}
                    >
                        €{form.priceOld}
                    </span>
                )}
            </div>
        </div>
    );
}

function StepIndicator({
    active,
    children,
}: {
    active: boolean;
    children: React.ReactNode;
}) {
    return (
        <div
            style={{
                padding: "6px 14px",
                borderRadius: 999,
                background: active ? "#2563eb" : "#e5e7eb",
                color: active ? "#fff" : "#555",
                fontWeight: 600,
                fontSize: 13,
            }}
        >
            {children}
        </div>
    );
}
