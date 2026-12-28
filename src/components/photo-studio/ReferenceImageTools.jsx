
import { useEffect, useRef, useState } from "react";
import { Check, Copy, ImageSquare, UploadSimple } from "@phosphor-icons/react";

export function ReferenceImageUpload({
  file,
  onChange,
  description = "Upload an optional image to guide the generated photograph.",
}) {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState("");

  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return undefined;
    }

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  const chooseImage = () => inputRef.current?.click();

  return (
    <section className="form-section">
      <div className="form-section-heading">
        <span className="section-index">REF</span>

        <div>
          <h2>
            Reference image{" "}
            <span style={{ color: "#888", fontSize: "11px", fontWeight: 400 }}>
              OPTIONAL
            </span>
          </h2>
          <p>{description}</p>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        hidden
        onChange={(event) => {
          const selected = event.target.files?.[0];

          if (selected && selected.type.startsWith("image/")) {
            onChange(selected);
          }

          event.target.value = "";
        }}
      />

      {file ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            padding: "14px",
            border: "1px solid #deded8",
            borderRadius: "12px",
            background: "#fff",
          }}
        >
          <img
            src={previewUrl}
            alt="Uploaded reference"
            style={{
              width: "110px",
              height: "82px",
              objectFit: "cover",
              borderRadius: "8px",
              background: "#f1f1ed",
            }}
          />

          <div style={{ flex: 1, minWidth: 0 }}>
            <strong
              style={{
                display: "block",
                fontSize: "12px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {file.name}
            </strong>

            <span style={{ fontSize: "11px", color: "#85857e" }}>
              {(file.size / 1024 / 1024).toFixed(1)} MB
            </span>

            <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
              <button
                type="button"
                className="reset-button"
                onClick={chooseImage}
              >
                Replace
              </button>

              <button
                type="button"
                className="reset-button"
                onClick={() => onChange(null)}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "14px",
            padding: "18px",
            border: "1px dashed #cecec6",
            borderRadius: "12px",
            background: "#fafaf8",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <ImageSquare size={25} color="#888" />

            <div>
              <strong style={{ display: "block", fontSize: "12px" }}>
                No reference image uploaded
              </strong>

              <span style={{ fontSize: "11px", color: "#85857e" }}>
                PNG, JPG or WEBP
              </span>
            </div>
          </div>

          <button
            type="button"
            className="reset-button"
            onClick={chooseImage}
          >
            <UploadSimple size={15} />
            Upload image
          </button>
        </div>
      )}
    </section>
  );
}

async function convertToPng(file) {
  const url = URL.createObjectURL(file);

  try {
    const image = new Image();

    const loaded = new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = () => reject(new Error("Unable to read this image."));
    });

    image.src = url;
    await loaded;

    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Unable to prepare the image for copying.");
    }

    context.drawImage(image, 0, 0);

    return await new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Unable to convert the image."));
        }
      }, "image/png");
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function CopyImageButton({ file }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setCopied(false);
    setError("");
  }, [file]);

  const copyImage = async () => {
    if (!file) return;

    setError("");
    setCopied(false);

    try {
      if (
        !window.isSecureContext ||
        !navigator.clipboard?.write ||
        typeof ClipboardItem === "undefined"
      ) {
        throw new Error(
          "Image copying requires a supported browser on HTTPS or localhost."
        );
      }

      const pngBlob = await convertToPng(file);

      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": pngBlob }),
      ]);

      setCopied(true);
    } catch (err) {
      setError(
        err.message || "Unable to copy this image. Please try another image."
      );
    }
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <button
        type="button"
        className="copy-prompt-button"
        onClick={copyImage}
        disabled={!file}
        style={{ width: "100%" }}
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? "Image copied" : "Copy image"}
      </button>

      {error && (
        <p style={{ fontSize: "11px", color: "#b34b40", marginTop: "8px" }}>
          {error}
        </p>
      )}
    </div>
  );
}
