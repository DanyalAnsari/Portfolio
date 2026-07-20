"use client";

import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import type { PostItem } from "@/data/posts";

export function PostRow({ post, index }: { post: PostItem; index: number }) {
  return (
    <motion.a
      href={post.href}
      className="group border-lo hover:bg-sf relative -mx-4 flex items-start justify-between gap-6 rounded-xl border-t px-4 py-6 transition-all duration-500 md:items-center"
      whileHover={{ x: 4 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex min-w-0 flex-1 items-start gap-6 md:items-center md:gap-10">
        <span className="mono tx-ghost w-14 shrink-0 text-[10px] tabular-nums">
          {post.date}
        </span>
        <h3 className="tx-faint group-hover:tx-hi truncate text-[15px] leading-snug transition-colors duration-400">
          {post.title}
        </h3>
      </div>

      <div className="flex shrink-0 items-center gap-4">
        <span className="mono tx-ghost hidden text-[10px] md:block">
          {post.readTime}
        </span>
        <span className="tag-pill">{post.tag}</span>
        <motion.span
          className="tx-ghost group-hover:tx-signature transition-colors"
          whileHover={{ x: 2, y: -2 }}
        >
          <ExternalLink size={12} />
        </motion.span>
      </div>

      <motion.div
        className="absolute right-4 bottom-0 left-4 h-px origin-left bg-border"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: index * 0.06 }}
      />
    </motion.a>
  );
}
