"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { storage } from "@/firebase/firebase.config";
import { FaUpload, FaSpinner } from "react-icons/fa";

/**
 * Reusable image field: paste a URL OR upload a PNG/JPG/WebP from the device.
 * Uploads go to Firebase Storage and the resulting download URL is set as the
 * value. Controlled — pass `value` and `onChange(url)`.
 */
const ImageInput = ({ value, onChange, label = "Image" }) => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");

  const handleFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    setProgress(0);

    const storageRef = ref(storage, `uploads/${Date.now()}_${file.name}`);
    const task = uploadBytesResumable(storageRef, file);

    task.on(
      "state_changed",
      (snap) => setProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
      (err) => {
        console.error("Upload error:", err);
        setError("Upload failed. Try again or paste a URL.");
        setUploading(false);
      },
      async () => {
        const url = await getDownloadURL(task.snapshot.ref);
        onChange(url);
        setUploading(false);
      }
    );
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-zinc-300">{label}</label>
      )}
      <div className="flex gap-2">
        <input
          type="url"
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Paste an image URL…"
          className="input input-bordered flex-1"
        />
        <label className="btn btn-secondary cursor-pointer shrink-0" title="Upload from device">
          {uploading ? <FaSpinner className="animate-spin" /> : <FaUpload />}
          <span className="hidden sm:inline">{uploading ? `${progress}%` : "Upload"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            className="hidden"
            onChange={handleFile}
          />
        </label>
      </div>

      {uploading && (
        <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
          <div className="h-full bg-[#a3e635] transition-all" style={{ width: `${progress}%` }} />
        </div>
      )}
      {error && <p className="text-xs text-red-400">{error}</p>}

      {value && !uploading && (
        <div className="relative h-28 w-full">
          <Image
            src={value}
            alt="Preview"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover rounded-lg border border-white/10"
          />
        </div>
      )}
    </div>
  );
};

export default ImageInput;
