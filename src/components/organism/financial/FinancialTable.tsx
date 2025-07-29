/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useState, useMemo } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { MoreVertical, Filter, Edit } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image"
import TaskDetailModal from "../product-development/boardView/TaskDetailModal"
import MenuPopover from "../MenuPopover"

interface Task {
  id: string
  title: string
  description: string
  status: string
  priority: string
  assignee: string
  dueDate: string
  tags: string[]
  vendor?: {
    name: string
    avatar: string
    company: string
  }
  recipient?: {
    primary: string
    secondary: string
  }
  paymentTerm?: string
  transferredAmount?: string
  originalAmount?: string
  dueAmount?: string
  depositAmount?: string
  balanceAmount?: string
  reference1?: string
  reference2?: string
  maturityDate?: string
  completionPercentage?: string
}

interface FinancialTableProps {
  searchTerm: string
  filters: any
  transactions: any[]
  setTransactions: (transactions: any[]) => void
}

export default function FinancialTable({ searchTerm, filters, transactions, setTransactions }: FinancialTableProps) {
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [isExpanded, setIsExpanded] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  const toggleRow = (id: string) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((rowId) => rowId !== id))
    } else {
      setSelectedRows([...selectedRows, id])
    }
  }

  const toggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  // Filter and search transactions
  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions]

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (transaction) =>
          transaction.vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          transaction.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
          transaction.paymentTerm.toLowerCase().includes(searchTerm.toLowerCase()) ||
          transaction.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
          transaction.to.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Apply filters
    if (filters.vendor) {
      filtered = filtered.filter((transaction) =>
        transaction.vendor.name.toLowerCase().includes(filters.vendor.toLowerCase()),
      )
    }

    if (filters.reference1) {
      filtered = filtered.filter((transaction) =>
        transaction.reference.toLowerCase().includes(filters.reference1.toLowerCase()),
      )
    }

    if (filters.paymentTerm) {
      filtered = filtered.filter((transaction) =>
        transaction.paymentTerm.toLowerCase().includes(filters.paymentTerm.toLowerCase()),
      )
    }

    return filtered
  }, [transactions, searchTerm, filters])

  // Handle delete transaction
  const handleDeleteTransaction = (transactionId: string) => {
    console.log("Deleting transaction:", transactionId)
    const newTransactions = transactions.filter((transaction) => transaction.id !== transactionId)
    setTransactions(newTransactions)

    // If the deleted transaction was selected in modal, close the modal
    if (selectedTask && selectedTask.id === transactionId) {
      setIsModalOpen(false)
      setSelectedTask(null)
    }

    // Remove from selected rows if it was selected
    setSelectedRows((prevSelected) => prevSelected.filter((id) => id !== transactionId))
  }

  // Handle edit transaction
  const handleEditTransaction = (transactionId: string) => {
    console.log("Editing transaction:", transactionId)
    const transaction = transactions.find((t) => t.id === transactionId)
    if (transaction) {
      const task = convertTransactionToTask(transaction)
      setSelectedTask(task)
      setIsModalOpen(true)
    }
  }

  // Convert transaction data to task format for the modal
  const convertTransactionToTask = (transaction: any): Task => {
    return {
      id: transaction.id,
      title: `${transaction.vendor.name} Transaction`,
      description: `Financial transaction from ${transaction.from} to ${transaction.to}`,
      status: transaction.transferredAmount.status === "completed" ? "Completed" : "In Progress",
      priority: "Medium",
      assignee: transaction.vendor.name,
      dueDate: new Date().toISOString().split("T")[0],
      tags: [transaction.paymentTerm, transaction.from, transaction.to],
      vendor: {
        name: transaction.vendor.name,
        avatar: transaction.vendor.image,
        company: "Ocean Electronic",
      },
      recipient: {
        primary: transaction.from,
        secondary: transaction.to,
      },
      paymentTerm: transaction.paymentTerm,
      transferredAmount: transaction.transferredAmount.value,
      originalAmount: transaction.originalAmount,
      dueAmount: transaction.dueAmount.value,
      depositAmount: transaction.depositAmount,
      balanceAmount: transaction.balanceAmount,
      reference1: transaction.reference,
      reference2: `${transaction.reference2}${transaction.reference3}`,
      maturityDate: transaction.maturityDate,
      completionPercentage:
        transaction.transferredAmount.status === "completed" ? "100 out of 100 Completed" : "50 out of 100 Completed",
    }
  }

  // Convert task back to transaction format
  const convertTaskToTransaction = (task: Task): any => {
    const originalTransaction = transactions.find((t) => t.id === task.id)
    if (!originalTransaction) return null

    return {
      ...originalTransaction,
      vendor: {
        ...originalTransaction.vendor,
        name: task.assignee || originalTransaction.vendor.name,
      },
      paymentTerm: task.paymentTerm || originalTransaction.paymentTerm,
      originalAmount: task.originalAmount || originalTransaction.originalAmount,
      depositAmount: task.depositAmount || originalTransaction.depositAmount,
      transferredAmount: {
        ...originalTransaction.transferredAmount,
        value: task.transferredAmount || originalTransaction.transferredAmount.value,
      },
      dueAmount: {
        ...originalTransaction.dueAmount,
        value: task.dueAmount || originalTransaction.dueAmount.value,
      },
      balanceAmount: task.balanceAmount || originalTransaction.balanceAmount,
      reference: task.reference1 || originalTransaction.reference,
      maturityDate: task.maturityDate || originalTransaction.maturityDate,
    }
  }

  // Handle double-click on table row
  const handleRowDoubleClick = (transaction: any) => {
    const task = convertTransactionToTask(transaction)
    setSelectedTask(task)
    setIsModalOpen(true)
  }

  // Handle task save from modal
  const handleTaskSave = (updatedTask: Task) => {
    const updatedTransaction = convertTaskToTransaction(updatedTask)
    if (updatedTransaction) {
      const newTransactions = transactions.map((transaction) =>
        transaction.id === updatedTask.id ? updatedTransaction : transaction,
      )
      setTransactions(newTransactions)
    }
    setIsModalOpen(false)
    setSelectedTask(null)
  }

  // Handle modal close
  const handleModalClose = () => {
    setIsModalOpen(false)
    setSelectedTask(null)
  }

  return (
    <div className="w-full">
      <div className="overflow-hidden rounded-lg border-0">
        <Table>
          <TableHeader className="sideBar text-white">
            <TableRow className="border-0">
              <TableHead className="w-[40px] rounded-l-xl py-5 font-medium text-white">
                <Edit className="h-4 w-4 text-white" />
              </TableHead>
              <TableHead className="font-medium text-white">Vendor</TableHead>
              <TableHead className="whitespace-nowrap font-medium text-white">
                Recipient
                <span className="ml-2 text-red-500">↑</span>
              </TableHead>
              <TableHead className="whitespace-nowrap font-medium text-white">Reference 1</TableHead>
              <TableHead className="whitespace-nowrap font-medium text-white">Reference 2</TableHead>
              <TableHead className="font-medium text-white">
                Payment <br /> term
              </TableHead>
              <TableHead className="font-medium text-white">Original Amount</TableHead>
              <TableHead className="font-medium text-white">Deposit Amount</TableHead>
              <TableHead className="font-medium text-white">Transferred Amount</TableHead>
              <TableHead className="font-medium text-white">Due Amount</TableHead>
              <TableHead className="font-medium text-white">Balance Amount</TableHead>
              <TableHead className="font-medium text-white">Maturity Date</TableHead>
              <TableHead className="w-[40px] rounded-r-xl font-medium text-white">
                <Filter className="h-4 w-4" />
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTransactions.slice(0, isExpanded ? filteredTransactions.length : 7).map((transaction) => (
              <TableRow
                key={transaction.id}
                className="border-b hover:cursor-pointer hover:bg-blue-50"
                onDoubleClick={() => handleRowDoubleClick(transaction)}
              >
                <TableCell className="p-2 pl-4">
                  <Checkbox
                    checked={selectedRows.includes(transaction.id)}
                    onCheckedChange={() => toggleRow(transaction.id)}
                  />
                </TableCell>
                <TableCell className="">
                  <div className="w-18 flex h-8 items-center gap-2 overflow-visible rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={transaction.vendor.image || "/placeholder.svg"} alt="avatar" />
                      <AvatarFallback>{transaction.vendor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span>{transaction.vendor.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Image
                        src={transaction.fromFlag || "/placeholder.svg"}
                        width={24}
                        height={16}
                        alt={`${transaction.from} flag`}
                        className="rounded"
                      />
                      <span className="text-gray-600">{transaction.from}</span>
                    </div>
                    <span className="mx-2 text-gray-400">→</span>
                    <div className="-ml-3 flex items-center gap-1">
                      <Image
                        src={transaction.toFlag || "/placeholder.svg"}
                        width={24}
                        height={16}
                        alt={`${transaction.to} flag`}
                        className="rounded"
                      />
                      <span className="text-gray-600">{transaction.to}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">{transaction.reference}</TableCell>
                <TableCell className="whitespace-nowrap text-gray-600">
                  <div>{transaction.reference2}</div>
                  <div>{transaction.reference3}</div>
                </TableCell>
                <TableCell>
                  <div className="whitespace-nowrap text-xs text-gray-600">
                    <div>{transaction.paymentTerm}</div>
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap text-center">
                  <div className="rounded-full bg-[#9A9A9A36] px-2">{transaction.originalAmount}</div>
                </TableCell>
                <TableCell className="whitespace-nowrap text-center">
                  <div className="rounded-full bg-[#62CBFF36] px-2 text-blue-800">{transaction.depositAmount}</div>
                </TableCell>
                <TableCell className={`whitespace-nowrap text-center`}>
                  <div className="rounded-full bg-[#00FF1561] px-2 text-green-800">
                    {transaction.transferredAmount.value}
                  </div>
                </TableCell>
                <TableCell className={`whitespace-nowrap text-center`}>
                  <div className="whitespace-nowrap rounded-full bg-[#FF000036] px-2 text-red-800">
                    {transaction.dueAmount.value}
                  </div>
                </TableCell>
                <TableCell className="whitespace-nowrap font-bold">{transaction.balanceAmount}</TableCell>
                <TableCell>{transaction.maturityDate}</TableCell>
                <TableCell>
                  <MenuPopover
                    trigger={<MoreVertical className="h-5 w-5 text-gray-500" />}
                    onDelete={() => handleDeleteTransaction(transaction.id)}
                    onEdit={() => handleEditTransaction(transaction.id)}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filteredTransactions.length > 7 && (
          <div className="mb-4 mt-2 flex justify-center">
            <button
              onClick={toggleExpand}
              className="FinancialExpand flex items-center gap-2 rounded-full px-4 py-2 text-white transition-colors hover:bg-blue-700"
            >
              {isExpanded ? "Contract it" : "Expand it"}
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={`transform transition-transform ${isExpanded ? "rotate-180" : ""}`}
              >
                <path d="M8 12L2 6L3.4 4.6L8 9.2L12.6 4.6L14 6L8 12Z" fill="currentColor" />
              </svg>
            </button>
          </div>
        )}
      </div>
      {/* Task Detail Modal */}
      <TaskDetailModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        task={selectedTask}
        onTaskUpdate={handleTaskSave}
      />
    </div>
  )
}
