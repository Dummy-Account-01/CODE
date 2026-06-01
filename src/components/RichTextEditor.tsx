// src/components/RichTextEditor.tsx

import { Box } from "@mui/material";
import JoditEditor from "jodit-react";
import { useRef, useMemo } from "react";

interface RichTextEditorProps {
  value: string;
  onChange: (content: string) => void;
  placeholder?: string;
  height?: string | number;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Write your content here...",
  height = 350,
}: RichTextEditorProps) {
  const editor = useRef(null);

  // Memoizing the config prevents the editor from re-rendering and losing cursor focus
  const config = useMemo(
    () => ({
      readonly: false,
      placeholder: placeholder,
      height: height,
      toolbarSticky: false,
      // This configures the massive, classic MS-Word style toolbar
      buttons: [
        "source", "|",
        "bold", "italic", "underline", "strikethrough", "|",
        "superscript", "subscript", "|",
        "ul", "ol", "|",
        "outdent", "indent", "|",
        "font", "fontsize", "brush", "paragraph", "|",
        "image", "video", "table", "link", "|",
        "align", "undo", "redo", "\n", // '\n' forces a new row in the toolbar!
        "cut", "copy", "paste", "eraser", "copyformat", "|",
        "hr", "symbol", "fullsize", "print"
      ],
    }),
    [placeholder, height]
  );

  return (
    <Box 
      sx={{ 
        width: "100%",
        // Slight tweak to make Jodit blend perfectly with MUI textfields
        ".jodit-container": {
          borderColor: "#c4c4c4 !important",
          borderRadius: "4px !important",
        }
      }}
    >
      <JoditEditor
        ref={editor}
        value={value}
        config={config}
        // Using onBlur is highly recommended for Jodit so it doesn't cause lag on every keystroke
        onBlur={(newContent) => onChange(newContent)}
        // We leave onChange empty to satisfy the types without triggering constant re-renders
        onChange={() => {}}
      />
    </Box>
  );
}