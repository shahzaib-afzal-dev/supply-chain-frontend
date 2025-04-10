"use client"

import {
  AlignLeft,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Code2,
  Table,
  SeparatorHorizontal,
  Smile,
  ImageIcon,
  AtSign,
  Link,
} from "lucide-react"

interface InsertModalProps {
  isOpen: boolean
  onClose: () => void
  onInsert: (type: string, content?: string) => void
}

export default function InsertModal({ isOpen, onClose, onInsert }: InsertModalProps) {
  if (!isOpen) return null

  const options = [
    { id: "paragraph", label: "Paragraph", icon: <AlignLeft className="h-4 w-4" /> },
    { id: "header1", label: "Header 1", icon: <Heading1 className="h-4 w-4" /> },
    { id: "header2", label: "Header 2", icon: <Heading2 className="h-4 w-4" /> },
    { id: "bulletedList", label: "Bulleted list", icon: <List className="h-4 w-4" /> },
    { id: "numberedList", label: "Numbered list", icon: <ListOrdered className="h-4 w-4" /> },
    { id: "quote", label: "Quote", icon: <Quote className="h-4 w-4" /> },
    { id: "codeBlock", label: "Code Block", icon: <Code2 className="h-4 w-4" /> },
    { id: "table", label: "Table", icon: <Table className="h-4 w-4" /> },
    { id: "sectionBreak", label: "Section break", icon: <SeparatorHorizontal className="h-4 w-4" /> },
    { id: "emoji", label: "Emoji", icon: <Smile className="h-4 w-4" /> },
    { id: "image", label: "Image", icon: <ImageIcon className="h-4 w-4" /> },
    { id: "toReport", label: "To report", icon: <AtSign className="h-4 w-4" /> },
    { id: "embedLink", label: "Embed link", icon: <Link className="h-4 w-4" /> },
  ]

  const handleOptionClick = (type: string) => {
    let content = ""

    switch (type) {
      case "paragraph":
        content = "\n"
        break
      case "header1":
        content = "\n# "
        break
      case "header2":
        content = "\n## "
        break
      case "bulletedList":
        content = "\n- "
        break
      case "numberedList":
        content = "\n1. "
        break
      case "quote":
        content = "\n> "
        break
      case "codeBlock":
        content = "\n```\n\n```"
        break
      case "table":
        content = "\n| Header 1 | Header 2 |\n| --- | --- |\n| Cell 1 | Cell 2 |"
        break
      case "sectionBreak":
        content = "\n---\n"
        break
      case "emoji":
        // Will be handled separately
        break
      case "image":
        content = "\n![Image description](image_url)"
        break
      case "toReport":
        content = "\n@"
        break
      case "embedLink":
        content = "[Link text](url)"
        break
    }

    onInsert(type, content)
    onClose()
  }

  return (
    <div
      className="absolute bottom-[100px] left-0 z-50 bg-white rounded-lg shadow-lg border border-gray-200 w-[350px] max-h-[400px] overflow-y-auto"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="p-2 border-b insertModal">
        <h3 className="text-lg font-semibold">Insert</h3>
      </div>
      <div className="p-1">
        {options.map((option) => (
          <button
            key={option.id}
            className="flex items-center gap-3 w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md"
            onClick={() => handleOptionClick(option.id)}
          >
            <span className="text-gray-500">{option.icon}</span>
            <span>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
