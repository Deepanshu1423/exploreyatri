import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "./blog-content.module.css";

export function BlogContent({ content }: { content: string }) {
  return (
    <div className={styles.content}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        components={{
          table: ({ children }) => (
            <div
              className={styles.tableScroll}
              role="region"
              aria-label="Travel experience and best time comparison"
              tabIndex={0}
            >
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
