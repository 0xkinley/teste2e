"use client";

import { motion } from "framer-motion";
import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { FileText, Upload, X, CheckCircle } from "lucide-react";
import { useWizard } from "../WizardContext";
import { parseResumeText } from "@/lib/utils";

export default function Step5Resume() {
  const { data, updateData, next, back } = useWizard();
  const [parsing, setParsing] = useState(false);
  const [parsed, setParsed] = useState(false);

  const onDrop = useCallback(
    async (files: File[]) => {
      const file = files[0];
      if (!file) return;
      setParsing(true);

      try {
        const text = await readFileAsText(file);
        const { skills, experience } = parseResumeText(text);

        updateData({
          resumeFileName: file.name,
          resumeText: text.slice(0, 3000),
          ...(skills.length > 0 && data.skills.length === 0 ? { skills } : {}),
          ...(experience && !data.experience ? { experience } : {}),
        });
        setParsed(true);
      } catch {
        updateData({ resumeFileName: file.name });
      } finally {
        setParsing(false);
      }
    },
    [data.skills.length, data.experience, updateData]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"], "text/plain": [".txt"], "application/msword": [".doc"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] },
    maxFiles: 1,
  });

  function clear() {
    updateData({ resumeFileName: "", resumeText: "" });
    setParsed(false);
  }

  return (
    <motion.div
      className="flex flex-col gap-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Upload your resume</h2>
        <p className="text-gray-500 mt-1 text-sm">
          Optional — but it helps us auto-fill your skills and experience.
        </p>
      </div>

      {!data.resumeFileName ? (
        <div
          {...getRootProps()}
          className={`relative rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-all duration-200 ${
            isDragActive
              ? "border-indigo-400 bg-indigo-50"
              : "border-gray-200 bg-gray-50 hover:border-indigo-300 hover:bg-indigo-50/50"
          }`}
        >
          <input {...getInputProps()} />
          <Upload className={`w-10 h-10 mx-auto mb-3 ${isDragActive ? "text-indigo-500" : "text-gray-300"}`} />
          <p className="font-medium text-gray-700">
            {isDragActive ? "Drop it!" : "Drag & drop your resume"}
          </p>
          <p className="text-sm text-gray-400 mt-1">or click to browse — PDF, DOC, or TXT</p>
          {parsing && <p className="text-indigo-600 text-sm mt-3 animate-pulse">Reading your resume…</p>}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-indigo-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 text-sm truncate">{data.resumeFileName}</p>
            {parsed && (
              <div className="flex items-center gap-1 mt-0.5">
                <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                <p className="text-xs text-green-600">Skills & experience extracted!</p>
              </div>
            )}
          </div>
          <button onClick={clear} className="text-gray-400 hover:text-red-500 transition">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {parsed && (
        <div className="rounded-2xl border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <p className="font-medium mb-1">We picked up from your resume:</p>
          <ul className="text-xs space-y-0.5 text-green-700">
            {data.skills.length > 0 && <li>✓ {data.skills.length} skills added</li>}
            {data.experience && <li>✓ Work experience detected</li>}
          </ul>
          <p className="text-xs text-green-600 mt-2">You can review these in your portfolio.</p>
        </div>
      )}

      <div className="rounded-2xl border border-gray-100 bg-gray-50 p-3 text-xs text-gray-500 leading-relaxed">
        🔒 Your resume is processed locally in your browser and never uploaded to any server.
      </div>

      <div className="flex gap-3">
        <button onClick={back} className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition">← Back</button>
        <button onClick={next} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow hover:scale-[1.02] active:scale-95 transition-transform">
          {data.resumeFileName ? "Build my portfolio →" : "Skip & Build →"}
        </button>
      </div>
    </motion.div>
  );
}

async function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string ?? "");
    reader.onerror = reject;
    reader.readAsText(file);
  });
}
