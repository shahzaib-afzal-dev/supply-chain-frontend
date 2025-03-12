"use client"

import { useState } from "react"
import { X, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"

export default function RequirementsFAQ() {
  const [activeTab, setActiveTab] = useState<"myFinance" | "creditCard">("creditCard")
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className="max-w-7xl mx-auto p-4 bg-[#f8fafc]">
      <div className="space-y-1 mb-4">
        <h1 className="text-lg font-medium text-[#0a3d62]">Requirements</h1>
        <p className="text-[#0a3d62] text-sm">Step by step guides to get started using our digital services.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-3">
          <div className="rounded-lg overflow-hidden shipmentTransportSummaryContainer p-4 shadow-sm">
            {isExpanded && (
              <div className="p-5 space-y-4">
                <div className="flex justify-between items-start">
                  <h2 className="text-[#0a3d62] font-medium text-base">
                    What are the mandatory requirements in making online card payment via My Finance?
                  </h2>
                  <button onClick={() => setIsExpanded(false)} className="text-gray-500 hover:text-gray-700">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setActiveTab("myFinance")}
                    className={`px-4 py-1.5 rounded-full text-sm ${
                      activeTab === "myFinance" ? "bg-white text-[#0a3d62]" : "bg-white text-[#0a3d62]"
                    }`}
                  >
                    My Finance
                  </button>
                  <button
                    onClick={() => setActiveTab("creditCard")}
                    className={`px-4 py-1.5 rounded-full text-sm ${
                      activeTab === "creditCard" ? "bg-[#0a3d62] text-white" : "bg-transparent text-[#0a3d62]"
                    }`}
                  >
                    Credit Card Payment
                  </button>
                </div>

                <div>
                  <h3 className="text-[#0a3d62] font-medium text-sm mb-1">The following are required:</h3>
                  <ul className="list-disc pl-6 text-sm text-[#0a3d62] space-y-0.5">
                    <li>Valid credit card that has not expired</li>
                    <li>Card verification code CVV</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-[#0a3d62] font-medium text-sm mb-1">Related FAQs</h3>
                  <ul className="text-sm text-[#0a3d62] space-y-1">
                    <li>Do I need to enter my card details at every payment? (For Non 3DS Countries)</li>
                    <li>
                      Can I use the same stored card across other brands such as safmarine.com? (For Non 3DS Countries)
                    </li>
                    <li>Can I make a payment through My Finance?</li>
                    <li>How can I see whether a dispute has been updated?</li>
                    <li>How do I make a payment?</li>
                    <li>How do I cancel my order and get a refund?</li>
                    <li>Why can I not select Incorrect Payer when I dispute during a partial payment?</li>
                    <li>Do I need to wait until verification is over time I request a refund?</li>
                    <li>Can I request a refund of my Credit Note on My Finance?</li>
                    <li>Can I pay my freight invoice in a different currency than that of the invoice?</li>
                    <li>
                      Is there a limit to the number of invoice documents that can be searched for or downloaded at one
                      time?
                    </li>
                    <li>How do I cancel my order and get a refund of my Credit Note?</li>
                  </ul>
                </div>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white rounded-lg p-5 shadow-sm">
              <div className="flex flex-col h-full">
                <div className="mb-3">
                  <div className="h-10 w-10 rounded-full bg-[#e6f7ff] flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0a3d62"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </div>
                </div>
                <h3 className="text-[#0a3d62] font-medium text-sm mb-2">Chat online</h3>
                <p className="text-xs text-[#0a3d62] mb-4 flex-grow">
                  Register online to chat with a member of our support team and get immediate answers during official
                  office hours.
                </p>
                <Button
                  variant="outline"
                  className="text-xs bg-[#0a3d62] text-white hover:bg-[#0a3d62]/90 border-none rounded-sm px-4 py-1 h-7 self-start"
                >
                  Chat Online
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 shadow-sm">
              <div className="flex flex-col h-full">
                <div className="mb-3">
                  <div className="h-10 w-10 rounded-full bg-[#e6f7ff] flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0a3d62"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                    </svg>
                  </div>
                </div>
                <h3 className="text-[#0a3d62] font-medium text-sm mb-2">Case management</h3>
                <p className="text-xs text-[#0a3d62] mb-4 flex-grow">
                  Our Customer Service Agents will handle your case as quickly as possible.
                </p>
                <Button
                  variant="outline"
                  className="text-xs bg-[#0a3d62] text-white hover:bg-[#0a3d62]/90 border-none rounded-sm px-4 py-1 h-7 self-start"
                >
                  Case Management
                </Button>
              </div>
            </div>

            <div className="bg-white rounded-lg p-5 shadow-sm">
              <div className="flex flex-col h-full">
                <div className="mb-3">
                  <div className="h-10 w-10 rounded-full bg-[#e6f7ff] flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0a3d62"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="10" r="3"></circle>
                      <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 6.9 8 11.7z"></path>
                    </svg>
                  </div>
                </div>
                <h3 className="text-[#0a3d62] font-medium text-sm mb-2">Find your local office</h3>
                <div className="mb-4 flex-grow">
                  <input placeholder="Enter Country/Name/Region" className="border-[#e2e8f0] text-xs h-8 border w-full px-2 rounded-lg shadow-sm" />
                </div>
                <Button
                  variant="outline"
                  className="text-xs bg-[#0a3d62] text-white hover:bg-[#0a3d62]/90 border-none rounded-sm px-4 py-1 h-7 self-start"
                >
                  Find
                </Button>
              </div>
            </div>
          </div>
          </div>

          
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-[#0a3d62] font-medium text-sm">FAQ topics</h3>
              <button className="text-gray-500 hover:text-gray-700">
                <X className="h-5 w-5" />
              </button>
            </div>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-xs text-[#0a3d62]">
                <div className="h-6 w-6 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a3d62"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </div>
                Logistics Solutions
              </li>
              <li className="flex items-center gap-3 text-xs text-[#0a3d62]">
                <div className="h-6 w-6 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a3d62"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </div>
                Prior to booking
              </li>
              <li className="flex items-center gap-3 text-xs text-[#0a3d62]">
                <div className="h-6 w-6 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a3d62"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
                    <line x1="4" y1="22" x2="4" y2="15" />
                  </svg>
                </div>
                Booking
              </li>
              <li className="flex items-center gap-3 text-xs text-[#0a3d62]">
                <div className="h-6 w-6 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a3d62"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                </div>
                Documentation
              </li>
              <li className="flex items-center gap-3 text-xs text-[#0a3d62]">
                <div className="h-6 w-6 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a3d62"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="1" y="3" width="15" height="13" rx="2" ry="2" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                </div>
                Cargo
              </li>
              <li className="flex items-center gap-3 text-xs text-[#0a3d62]">
                <div className="h-6 w-6 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0a3d62"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="1" x2="12" y2="23" />
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </div>
                Finance
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-5 shadow-sm">
            <h3 className="text-[#0a3d62] font-medium text-sm mb-4">Shipping glossaries</h3>
            <div className="relative">
              <input placeholder="Search" className="border-[#e2e8f0] text-xs pl-8 h-8 w-full rounded-lg shadow-sm border px-2" />
              <div className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Search className="h-4 w-4" />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button className="text-xs text-[#0a3d62] font-medium">View All</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 border-t border-gray-200"></div>
    </div>
  )
}

