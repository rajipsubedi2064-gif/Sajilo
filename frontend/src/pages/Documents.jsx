import { useCallback, useEffect, useState } from "react";
import { FileText, Trash2, Upload } from "lucide-react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Alert from "../components/ui/Alert";
import Spinner from "../components/ui/Spinner";
import PageHeader from "../components/ui/PageHeader";
import { getUploadUrl } from "../api/client";
import {
  deleteDocument,
  getDocuments,
  uploadDocument,
} from "../api/documents";

const DOC_CATEGORIES = [
  { value: "job_photo", label: "Job photo" },
  { value: "license", label: "Skill license / ID" },
  { value: "quote_pdf", label: "Quote / invoice PDF" },
  { value: "other", label: "Other document" },
];

function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function Documents() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("job_photo");
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const refreshDocuments = useCallback(async () => {
    try {
      const data = await getDocuments();
      setDocuments(data.documents || []);
    } catch (err) {
      setError(err.message || "Failed to load uploaded files");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    getDocuments()
      .then((data) => {
        if (!cancelled) setDocuments(data.documents || []);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Failed to load uploaded files");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleUpload(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!file) {
      setError("Please select a JPG, PNG, WEBP, or PDF file.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("title", title.trim() || file.name);
      formData.append("category", category);
      formData.append("file", file);
      await uploadDocument(formData);
      setTitle("");
      setFile(null);
      setSuccess("File uploaded successfully.");
      await refreshDocuments();
    } catch (err) {
      setError(err.message || "Failed to upload file");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id) {
    setError("");
    setSuccess("");
    try {
      await deleteDocument(id);
      setSuccess("File deleted.");
      await refreshDocuments();
    } catch (err) {
      setError(err.message || "Failed to delete file");
    }
  }

  return (
    <Container className="py-8 sm:py-10">
      <PageHeader
        eyebrow="Sipalu uploads"
        title="Documents & job photos"
        subtitle="Upload problem photos, licenses, or PDF quotes securely (JPG, PNG, WEBP, PDF up to 10 MB)."
      />

      {error && (
        <div className="mb-4">
          <Alert type="error">{error}</Alert>
        </div>
      )}
      {success && (
        <div className="mb-4">
          <Alert type="success">{success}</Alert>
        </div>
      )}

      <Card className="mb-8 p-6">
        <h2 className="mb-4 text-base font-bold text-slate-900">
          Upload a new file
        </h2>
        <form onSubmit={handleUpload} className="grid gap-4 md:grid-cols-4">
          <Input
            id="doc-title"
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Kitchen sink leak photo"
          />
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="doc-category"
              className="text-sm font-medium text-slate-700"
            >
              Category
            </label>
            <select
              id="doc-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none focus:border-brand-600"
            >
              {DOC_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="doc-file"
              className="text-sm font-medium text-slate-700"
            >
              File
            </label>
            <input
              id="doc-file"
              type="file"
              accept="image/jpeg,image/png,image/webp,application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="block h-11 w-full rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs text-slate-600 file:mr-2.5 file:cursor-pointer file:rounded-md file:border-0 file:bg-brand-50 file:px-2.5 file:py-1 file:text-xs file:font-semibold file:text-brand-700"
            />
          </div>
          <div className="flex items-end">
            <Button type="submit" disabled={uploading} className="h-11 w-full">
              <Upload className="h-4 w-4" />
              {uploading ? "Uploading..." : "Upload file"}
            </Button>
          </div>
        </form>
      </Card>

      {loading ? (
        <Spinner label="Loading uploaded files..." />
      ) : documents.length === 0 ? (
        <Card className="p-8 text-center text-sm text-slate-600">
          No files uploaded yet. Use the form above to add job photos or
          documents.
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => {
            const url = getUploadUrl(doc.file_path);
            const isImage = doc.mime_type?.startsWith("image/");
            return (
              <Card key={doc.id} className="overflow-hidden">
                <div className="flex aspect-[16/10] items-center justify-center bg-cream-50">
                  {isImage ? (
                    <img
                      src={url}
                      alt={doc.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <FileText className="h-10 w-10 text-brand-600" />
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-slate-900">
                        {doc.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {doc.file_name} · {formatBytes(doc.file_size)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(doc.id)}
                      aria-label={`Delete ${doc.title}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 font-semibold text-brand-700">
                      {doc.category.replace("_", " ")}
                    </span>
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-brand-600 hover:underline"
                    >
                      Open
                    </a>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </Container>
  );
}
