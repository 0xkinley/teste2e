"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { useState } from "react";
import { useWizard } from "../WizardContext";
import { Project } from "@/types/portfolio";

export default function Step3Work() {
  const { data, updateData, next, back } = useWizard();
  const [skillInput, setSkillInput] = useState("");
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [newProject, setNewProject] = useState<Project>({
    title: "",
    description: "",
    url: "",
    tags: [],
  });
  const [tagInput, setTagInput] = useState("");

  function addSkill() {
    const s = skillInput.trim();
    if (s && !data.skills.includes(s)) {
      updateData({ skills: [...data.skills, s] });
    }
    setSkillInput("");
  }

  function removeSkill(skill: string) {
    updateData({ skills: data.skills.filter((s) => s !== skill) });
  }

  function addProjectTag() {
    const t = tagInput.trim();
    if (t && !newProject.tags.includes(t)) {
      setNewProject((p) => ({ ...p, tags: [...p.tags, t] }));
    }
    setTagInput("");
  }

  function saveProject() {
    if (!newProject.title.trim()) return;
    updateData({ projects: [...data.projects, { ...newProject }] });
    setNewProject({ title: "", description: "", url: "", tags: [] });
    setShowProjectForm(false);
  }

  function removeProject(i: number) {
    updateData({ projects: data.projects.filter((_, idx) => idx !== i) });
  }

  return (
    <motion.div
      className="flex flex-col gap-6"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Your work & skills</h2>
        <p className="text-gray-500 mt-1">Share what you&apos;re good at. Add as little or as much as you like.</p>
      </div>

      {/* Skills */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-gray-700">Your skills / tools / technologies</label>
        <div className="flex gap-2">
          <input
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition text-sm"
            placeholder="e.g. React, Figma, Python…"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addSkill(); } }}
          />
          <button
            onClick={addSkill}
            className="px-4 py-2.5 rounded-xl bg-indigo-100 text-indigo-700 font-medium text-sm hover:bg-indigo-200 transition"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2 min-h-[32px]">
          <AnimatePresence>
            {data.skills.map((skill) => (
              <motion.span
                key={skill}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-sm font-medium"
              >
                {skill}
                <button onClick={() => removeSkill(skill)}>
                  <X className="w-3 h-3" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Projects */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">Projects / work highlights</label>
          <button
            onClick={() => setShowProjectForm(true)}
            className="flex items-center gap-1 text-sm text-indigo-600 font-medium hover:text-indigo-800 transition"
          >
            <Plus className="w-4 h-4" /> Add project
          </button>
        </div>

        <AnimatePresence>
          {showProjectForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 flex flex-col gap-3 overflow-hidden"
            >
              <input
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Project title *"
                value={newProject.title}
                onChange={(e) => setNewProject((p) => ({ ...p, title: e.target.value }))}
              />
              <textarea
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
                rows={2}
                placeholder="Brief description"
                value={newProject.description}
                onChange={(e) => setNewProject((p) => ({ ...p, description: e.target.value }))}
              />
              <input
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                placeholder="Link (optional)"
                value={newProject.url}
                onChange={(e) => setNewProject((p) => ({ ...p, url: e.target.value }))}
              />
              <div className="flex gap-2">
                <input
                  className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  placeholder="Tags: React, Design…"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addProjectTag(); } }}
                />
                <button onClick={addProjectTag} className="px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm text-gray-600 hover:bg-gray-50">Add</button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {newProject.tags.map((t) => (
                  <span key={t} className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700 text-xs font-medium">
                    {t}
                    <button onClick={() => setNewProject((p) => ({ ...p, tags: p.tags.filter((x) => x !== t) }))} className="ml-1">×</button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={() => setShowProjectForm(false)} className="flex-1 py-2 rounded-xl border border-gray-200 text-gray-600 text-sm hover:bg-gray-50">Cancel</button>
                <button onClick={saveProject} disabled={!newProject.title.trim()} className="flex-1 py-2 rounded-xl bg-indigo-600 text-white text-sm font-medium disabled:opacity-40">Save</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-2">
          {data.projects.map((p, i) => (
            <div key={i} className="flex items-start justify-between p-3 rounded-xl bg-gray-50 border border-gray-200">
              <div>
                <p className="font-medium text-gray-900 text-sm">{p.title}</p>
                {p.description && <p className="text-xs text-gray-500 mt-0.5">{p.description}</p>}
                {p.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-full bg-white border border-gray-200 text-xs text-gray-600">{t}</span>
                    ))}
                  </div>
                )}
              </div>
              <button onClick={() => removeProject(i)} className="text-gray-400 hover:text-red-500 ml-2 mt-0.5">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button onClick={back} className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium hover:bg-gray-50 transition">← Back</button>
        <button onClick={next} className="flex-1 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow hover:scale-[1.02] active:scale-95 transition-transform">Continue →</button>
      </div>
    </motion.div>
  );
}
