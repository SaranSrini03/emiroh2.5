"use client";


import { tableData, allStatsSets } from "@/data";
import { HubSidebar, AnimatedTable, useState, StatsCards, BarChart3, usePathname } from "@/lib/imports";


export default function UserAnalyticsPage() {
  const pathname = usePathname() || "";
  const username = pathname.split("/").pop() || "guest";

  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 8;
  const totalPages = Math.ceil(tableData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentData = tableData.slice(startIndex, startIndex + rowsPerPage);

  return (
    <div className="min-h-screen bg-white flex">
      {/* Sidebar */}
      <HubSidebar activeItem="Analytics" />

      {/* Main content */}
      <div className="flex-1 p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <BarChart3 className="text-blue-600" size={28} />
            <h1 className="text-xl font-bold text-gray-800">{username}'s Analytics</h1>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="flex flex-wrap gap-6">
          {allStatsSets.map((statsSet, index) => (
            <div key={index} className="flex-1 min-w-[300px]">
              <StatsCards stats={statsSet} />
            </div>
          ))}
        </div>

        {/* Animated Table */}
        <div className="bg-white border border-gray-100 shadow-sm rounded-xl p-6 mt-10">
          <AnimatedTable
            currentData={currentData as any}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
            type="dashboard"
            showActiveButton={false}
          />
        </div>
      </div>
    </div>
  );
}
