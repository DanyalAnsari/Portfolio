"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { GlowCard } from "@/components/ui/glow-card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface SectionData {
  id: string;
  key: string;
  title: string;
  content: Record<string, unknown>;
}

interface SectionEditorProps {
  sections: SectionData[];
}

const inputStyles = cn(
  "bg-[var(--color-deep)] border-border",
  "placeholder:text-[var(--color-text-muted)]",
  "focus:border-[var(--color-glow-violet)]",
  "focus:ring-1 focus:ring-[oklch(0.54_0.22_292/0.3)]",
  "transition-all duration-300 text-sm"
);

const labelStyles = "text-xs font-mono uppercase tracking-wider";

export function SectionEditor({ sections }: SectionEditorProps) {
  return (
    <Tabs defaultValue={sections[0]?.key ?? "hero"} className="space-y-6">
      <TabsList
        className="h-auto p-1 flex flex-wrap gap-1"
        style={{
          background: "var(--color-surface)",
          border: "1px solid var(--color-border-default)",
        }}
      >
        {sections.map((section) => (
          <TabsTrigger
            key={section.key}
            value={section.key}
            className={cn(
              "text-xs font-mono capitalize px-4 py-2 rounded-md",
              "data-[state=active]:bg-[oklch(0.54_0.22_292/0.1)]",
              "data-[state=active]:text-[var(--color-glow-violet-light)]",
              "transition-all duration-300"
            )}
          >
            {section.key}
          </TabsTrigger>
        ))}
      </TabsList>

      {sections.map((section) => (
        <TabsContent key={section.key} value={section.key}>
          <SectionForm section={section} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function SectionForm({ section }: { section: SectionData }) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [content, setContent] = useState<Record<string, string>>(
    (section.content as Record<string, string>) ?? {}
  );

  const updateField = (key: string, value: string) => {
    setContent((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      const res = await fetch(`/api/sections/${section.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!res.ok) throw new Error("Save failed");

      toast.success(`${section.key} section updated`);
      router.refresh();
    } catch {
      toast.error("Failed to save section");
    } finally {
      setIsSaving(false);
    }
  };

  const renderFields = () => {
    switch (section.key) {
      case "hero":
        return (
          <>
            <Field label="Heading" field="heading" value={content.heading ?? ""} onChange={updateField} />
            <Field label="Subheading" field="subheading" value={content.subheading ?? ""} onChange={updateField} />
            <Field label="Description" field="description" value={content.description ?? ""} onChange={updateField} textarea />
            <Field label="Status Text" field="statusText" value={content.statusText ?? ""} onChange={updateField} />
          </>
        );

      case "about":
        return (
          <>
            <Field label="Paragraph 1" field="paragraph1" value={content.paragraph1 ?? ""} onChange={updateField} textarea />
            <Field label="Paragraph 2" field="paragraph2" value={content.paragraph2 ?? ""} onChange={updateField} textarea />
            <Field label="Paragraph 3" field="paragraph3" value={content.paragraph3 ?? ""} onChange={updateField} textarea />
          </>
        );

      case "skills":
        return (
          <>
            <Field label="Heading" field="heading" value={content.heading ?? ""} onChange={updateField} />
            <Field label="Description" field="description" value={content.description ?? ""} onChange={updateField} textarea />
          </>
        );

      case "contact":
        return (
          <>
            <Field label="Heading" field="heading" value={content.heading ?? ""} onChange={updateField} />
            <Field label="Description" field="description" value={content.description ?? ""} onChange={updateField} textarea />
            <Field label="Email" field="email" value={content.email ?? ""} onChange={updateField} />
          </>
        );

      default:
        return (
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            No editable fields defined for this section.
          </p>
        );
    }
  };

  return (
    <GlowCard hoverable={false} className="p-6 border border-border space-y-6">
      <div className="flex items-center justify-between">
        <h3
          className="text-base font-semibold capitalize"
          style={{ color: "var(--color-text-primary)" }}
        >
          {section.key} Section
        </h3>
      </div>

      {renderFields()}

      <div className="flex justify-end pt-4 border-t" style={{ borderColor: "var(--color-border-default)" }}>
        <Button
          onClick={handleSave}
          disabled={isSaving}
          className={cn(
            "text-sm border-0 rounded-lg flex items-center gap-2",
            "transition-all duration-300",
            "hover:shadow-[0_0_20px_oklch(0.54_0.22_292/0.2)]"
          )}
          style={{
            background: "linear-gradient(135deg, var(--color-glow-violet), var(--color-glow-indigo))",
            color: "white",
          }}
        >
          {isSaving ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save size={14} />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </GlowCard>
  );
}

function Field({
  label,
  field,
  value,
  onChange,
  textarea = false,
}: {
  label: string;
  field: string;
  value: string;
  onChange: (key: string, value: string) => void;
  textarea?: boolean;
}) {
  return (
    <div className="space-y-2">
      <Label className={labelStyles} style={{ color: "var(--color-text-muted)" }}>
        {label}
      </Label>
      {textarea ? (
        <Textarea
          value={value}
          onChange={(e) => onChange(field, e.target.value)}
          rows={4}
          className={cn(inputStyles, "resize-y")}
        />
      ) : (
        <Input
          value={value}
          onChange={(e) => onChange(field, e.target.value)}
          className={inputStyles}
        />
      )}
    </div>
  );
}