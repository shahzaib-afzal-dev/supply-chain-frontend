import { Badge } from "@/components/ui/badge"
import { FileText, ImageIcon } from "lucide-react"

export function MessageView() {
  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="mb-4 text-xl font-semibold text-blue-600">Reject Application</h2>
        <p className="mb-2">Hi Annite Katherine,</p>
        <p className="mb-4">
          Thank you for your application. After reviewing your resume and experience, we felt at this time we wont be
          moving forward at this time. We will certainly keep your resume on file and if there is a position that we
          feel as though fits your experience, I hope you dont mind if we reach out to you. We appreciate your interest
          in koddi and wish you success in your job search.
        </p>
        <p className="mb-2">We appreciate your interest in koddi and wish you success in your job search.</p>
        <p className="mb-4">
          Best Wishes,
          <br />
          The IG Recruitment Team
        </p>

        <div className="flex gap-2">
          <Badge variant="outline" className="flex items-center gap-1">
            <ImageIcon className="h-3 w-3" />
            Cover Image.jpeg
          </Badge>
          <Badge variant="outline" className="flex items-center gap-1">
            <FileText className="h-3 w-3" />
            Resume File.pdf
          </Badge>
        </div>
      </div>
    </div>
  )
}

