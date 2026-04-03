"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { apiFetch, API_BASE } from "@/lib/apiFetch";

interface EventItem {
  id: string;
  title: string;
  date: string;
  venue: string;
  status: string;
}

interface GalleryItem {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  tag: string;
  views: number;
  date: string;
}

export default function GalleryAdmin() {
  const { teacher } = useAuth();
  const isHOD = teacher?.role === "HOD";

  const [events] = useState<EventItem[]>([
    { id: "EV-2024-001", title: "Global Tech Hackathon", date: "Oct 12, 2024", venue: "Engineering Block C", status: "CONFIRMED" },
    { id: "EV-2024-042", title: "Spring Art Exhibition", date: "Oct 15, 2024", venue: "Main Atrium", status: "PENDING" },
    { id: "EV-2024-058", title: "Guest Lecture: AI Ethics", date: "Oct 20, 2024", venue: "Auditorium 2", status: "DRAFT" },
  ]);

  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tag, setTag] = useState("General");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadOk, setUploadOk] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadGallery = useCallback(() => {
    apiFetch<GalleryItem[]>(`${API_BASE}/hod/gallery`).then(({ data, error }) => {
      if (error) console.error(error);
      setGallery(data || []);
    });
  }, []);

  useEffect(() => {
    if (!isHOD) return;
    loadGallery();
  }, [isHOD, loadGallery]);

  const onPickFile = (f: File | null) => {
    setUploadError(null);
    setUploadOk(null);
    if (f && !/^image\//i.test(f.type)) {
      setUploadError("Please choose an image file (JPEG, PNG, WebP, etc.).");
      setFile(null);
      return;
    }
    setFile(f);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    onPickFile(f || null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError(null);
    setUploadOk(null);
    if (!teacher?.employeeId) {
      setUploadError("Missing employee ID. Please log in again.");
      return;
    }
    if (!file) {
      setUploadError("Choose an image to upload.");
      return;
    }
    if (!title.trim()) {
      setUploadError("Title is required.");
      return;
    }

    const fd = new FormData();
    fd.append("image", file);
    fd.append("title", title.trim());
    fd.append("description", description.trim());
    fd.append("tag", tag.trim() || "General");
    fd.append("uploadedBy", teacher.employeeId);

    setUploading(true);
    try {
      const res = await fetch(`${API_BASE}/hod/gallery-upload`, {
        method: "POST",
        body: fd,
      });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        const t = await res.text();
        setUploadError(t.slice(0, 200) || `Server error (${res.status})`);
        return;
      }
      const json = await res.json();
      if (!json.success) {
        setUploadError(json.error || "Upload failed");
        return;
      }
      setUploadOk("Image uploaded successfully.");
      setTitle("");
      setDescription("");
      setTag("General");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      loadGallery();
    } catch (err) {
      console.error(err);
      setUploadError("Network error — is the backend running on port 3000?");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this gallery item?")) return;
    const { error } = await apiFetch(`${API_BASE}/hod/gallery/${id}`, { method: "DELETE" });
    if (error) {
      alert(error);
      return;
    }
    loadGallery();
  };

  if (!isHOD) {
    return <div className="p-10 text-center text-red-500 font-bold">Access Denied. HOD privileges required.</div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline mb-2">Gallery & Events</h2>
        <p className="text-slate-600 font-medium leading-relaxed">Manage campus events, showcase achievements, and curate photo galleries.</p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col border border-slate-100 hover:shadow-md transition-shadow">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Live Events</span>
          <h3 className="text-3xl font-black text-slate-900 font-headline">{events.length}</h3>
          <div className="mt-4 flex items-center text-teal-600 text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
            Demo data
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col border border-slate-100 hover:shadow-md transition-shadow">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Gallery items</span>
          <h3 className="text-3xl font-black text-slate-900 font-headline">{gallery.length}</h3>
          <div className="mt-4 flex items-center text-slate-400 text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>cloud_done</span>
            Stored on server
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col border-l-4 border-amber-500 border-slate-100 hover:shadow-md transition-shadow">
          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest mb-1">New Submissions</span>
          <h3 className="text-3xl font-black text-slate-900 font-headline">—</h3>
          <div className="mt-4 flex items-center text-amber-600 text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>notification_important</span>
            Coming soon
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col border border-slate-100 hover:shadow-md transition-shadow">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Member Reach</span>
          <h3 className="text-3xl font-black text-slate-900 font-headline">—</h3>
          <div className="mt-4 flex items-center text-teal-600 text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>group_add</span>
            Analytics TBD
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section className="bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100">
            <div className="px-8 py-6 flex justify-between items-center border-b border-slate-50">
              <div>
                <h2 className="text-xl font-bold text-slate-900 font-headline">Events Management Hub</h2>
                <p className="text-sm text-slate-500 mt-1 font-medium">Schedule and monitor upcoming campus activities.</p>
              </div>
              <button type="button" className="flex items-center space-x-2 text-amber-600 font-bold text-sm hover:bg-amber-50 px-4 py-2 rounded-lg transition-colors border border-amber-200">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>filter_list</span>
                <span>Filter</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/80">
                  <tr>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Title</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date & Time</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Venue</th>
                    <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {events.map((ev) => (
                    <tr key={ev.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-8 py-5">
                        <p className="text-sm font-bold text-slate-900">{ev.title}</p>
                        <p className="text-xs text-slate-400 font-mono mt-0.5">{ev.id}</p>
                      </td>
                      <td className="px-6 py-5">
                        <p className="text-sm font-medium text-slate-700">{ev.date}</p>
                      </td>
                      <td className="px-6 py-5 text-sm font-medium text-slate-700">{ev.venue}</td>
                      <td className="px-6 py-5">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          ev.status === "CONFIRMED" ? "bg-emerald-100 text-emerald-700" :
                          ev.status === "PENDING" ? "bg-amber-100 text-amber-700" :
                          "bg-slate-100 text-slate-600"
                        }`}>
                          {ev.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right space-x-1">
                        <button type="button" className="p-2 text-slate-400 hover:text-amber-600 transition-colors"><span className="material-symbols-outlined text-lg">edit</span></button>
                        <button type="button" className="p-2 text-slate-400 hover:text-red-600 transition-colors"><span className="material-symbols-outlined text-lg">delete</span></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-sm p-8 border border-slate-100">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900 font-headline">Upload to Gallery</h2>
              <p className="text-sm font-medium text-slate-500 mt-1">Images are saved on the Smart Campus API server (max 20 MB per file).</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div
                className="border-2 border-dashed border-slate-300 rounded-2xl p-10 flex flex-col items-center justify-center bg-slate-50/50 transition-all hover:bg-amber-50/30 hover:border-amber-300 cursor-pointer"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => onPickFile(e.target.files?.[0] || null)}
                />
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 mb-4 shadow-sm">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>cloud_upload</span>
                </div>
                <p className="text-lg font-bold text-slate-900 font-headline">Drag & drop or click to choose</p>
                <p className="text-sm font-medium text-slate-400 mt-2 text-center max-w-xs">
                  {file ? <span className="text-amber-700 font-bold">{file.name}</span> : "PNG, JPEG, WebP, GIF — max 20 MB"}
                </p>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                  className="mt-6 px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-colors shadow-lg"
                >
                  Browse files
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Title *</label>
                  <input
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-amber-500/20 focus:border-amber-400"
                    placeholder="e.g. Annual Tech Fest 2026"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Tag</label>
                  <select
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                    className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-amber-500/20"
                  >
                    <option value="General">General</option>
                    <option value="Academic">Academic</option>
                    <option value="Innovation">Innovation</option>
                    <option value="Event">Event</option>
                    <option value="Sports">Sports</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="mt-1 w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-amber-500/20"
                  placeholder="Short caption for students…"
                />
              </div>

              {uploadError && (
                <p className="text-sm font-bold text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">{uploadError}</p>
              )}
              {uploadOk && (
                <p className="text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3">{uploadOk}</p>
              )}

              <button
                type="submit"
                disabled={uploading}
                className="w-full md:w-auto px-8 py-3 bg-amber-500 text-white font-bold rounded-xl hover:bg-amber-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-500/20"
              >
                {uploading ? "Uploading…" : "Publish to gallery"}
              </button>
            </form>
          </section>
        </div>

        <div className="space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900 font-headline">Gallery</h2>
              <button type="button" onClick={loadGallery} className="text-xs font-bold text-amber-600 hover:underline">Refresh</button>
            </div>
            {gallery.length === 0 ? (
              <p className="text-sm text-slate-500 font-medium py-8 text-center border border-dashed border-slate-200 rounded-2xl">No images yet. Upload on the left.</p>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {gallery.map((item) => (
                  <div key={item.id} className="group bg-white rounded-2xl shadow-sm overflow-hidden border border-slate-100 hover:shadow-md">
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="w-full h-full object-cover"
                        alt={item.title}
                        src={item.imageUrl}
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-amber-500 shadow-md text-white text-[10px] font-black uppercase tracking-widest rounded-full">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="font-extrabold text-slate-900 mb-2 leading-tight font-headline">{item.title}</h4>
                      {item.description && (
                        <p className="text-xs font-medium text-slate-500 line-clamp-2 leading-relaxed">{item.description}</p>
                      )}
                      <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                        <span>{new Date(item.date).toLocaleString()}</span>
                        <span className="flex items-center gap-3">
                          <span className="flex items-center">
                            <span className="material-symbols-outlined text-xs mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
                            {item.views}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="text-red-500 hover:text-red-700 normal-case"
                          >
                            Delete
                          </button>
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="bg-amber-50 p-6 rounded-2xl border-l-4 border-amber-500 shadow-sm shadow-amber-500/5">
            <div className="flex items-start space-x-3">
              <span className="material-symbols-outlined text-amber-600" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
              <div>
                <h4 className="text-sm font-extrabold text-amber-800 mb-1 font-headline">Student app</h4>
                <p className="text-xs text-amber-700/80 font-medium leading-relaxed">
                  Images are served from <code className="bg-amber-100/80 px-1 rounded">/uploads/gallery/</code> on the API host. If photos don’t load from another machine, set{" "}
                  <code className="bg-amber-100/80 px-1 rounded">PUBLIC_BASE_URL</code> in backend <code className="bg-amber-100/80 px-1 rounded">.env</code> to your LAN URL.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
