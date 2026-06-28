"use client";

import { useRef, useState } from "react";
import axios from "axios";
import { UploadCloud, FileAudio, CheckCircle } from "lucide-react";

export default function UploadPage() {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFile(e.target.files[0]);
      setSuccess(false);
    }
  };

  const upload = async () => {
    if (!file) return;

    const form = new FormData();
    form.append("file", file);

    setUploading(true);

    try {
      await axios.post("http://127.0.0.1:8000/upload", form, {
        headers: {
          "Content-Type": "multipart/form-data",
        },

        onUploadProgress(progressEvent) {
          const percent = Math.round(
            (progressEvent.loaded * 100) /
              (progressEvent.total || 1)
          );

          setProgress(percent);
        },
      });

      setUploading(false);
      setSuccess(true);
    } catch (err) {
      console.log(err);
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-8">

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-10">

        <h1 className="text-3xl font-bold mb-8">
          Upload Meeting
        </h1>

        <div
          onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-blue-400 rounded-xl h-72 flex flex-col justify-center items-center cursor-pointer hover:bg-blue-50 transition"
        >

          <UploadCloud
            size={70}
            className="text-blue-600 mb-4"
          />

          <p className="text-lg font-semibold">
            Drag & Drop Audio / Video
          </p>

          <p className="text-gray-500">
            or click to browse
          </p>

          <input
            hidden
            type="file"
            ref={inputRef}
            onChange={handleSelect}
          />
        </div>

        {file && (
          <div className="mt-8 flex items-center gap-3">

            <FileAudio className="text-blue-600" />

            <div>

              <p className="font-semibold">
                {file.name}
              </p>

              <p className="text-gray-500 text-sm">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>

            </div>

          </div>
        )}

        {uploading && (

          <div className="mt-8">

            <div className="flex justify-between">

              <span>Uploading...</span>

              <span>{progress}%</span>

            </div>

            <div className="bg-gray-200 rounded-full h-3 mt-2">

              <div
                style={{ width: `${progress}%` }}
                className="bg-blue-600 h-3 rounded-full"
              />

            </div>

          </div>

        )}

        {success && (

          <div className="mt-6 flex items-center gap-2 text-green-600">

            <CheckCircle />

            Upload Successful

          </div>

        )}

        <button
          onClick={upload}
          disabled={!file || uploading}
          className="mt-8 w-full bg-blue-600 text-white py-4 rounded-xl hover:bg-blue-700 disabled:bg-gray-400"
        >
          Upload Recording
        </button>

      </div>

    </div>
  );
}