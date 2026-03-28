"use client";
import Link from "next/link";
import { Template } from "@/lib/templates";

export default function TemplateCard({ template, index }: { template: Template; index: number }) {
  return (
    <Link href={`/template/${template.slug}`} className="group block" style={{ animationDelay: `${index * 50}ms` }}>
      <div className="bg-[#12121a] border border-[#1e1e2e] rounded-2xl overflow-hidden hover:border-cyan-500/20 transition-all duration-300 h-full">
        <div className={`h-36 bg-gradient-to-br ${template.gradient} flex items-center justify-center relative overflow-hidden`}>
          <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{template.icon}</span>
          <div className="absolute top-3 right-3">
            <span className="text-[10px] font-medium px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm text-zinc-300 border border-white/5">{template.category}</span>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-[#12121a] to-transparent" />
        </div>
        <div className="p-5">
          <h3 className="font-semibold text-white text-lg mb-1.5 group-hover:text-cyan-400 transition-colors">{template.name}</h3>
          <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">{template.description}</p>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#1e1e2e]/50">
            <span className="text-xs text-zinc-600">{template.files.length} file{template.files.length > 1 ? "s" : ""}</span>
            <span className="text-xs text-cyan-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              View Code →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
