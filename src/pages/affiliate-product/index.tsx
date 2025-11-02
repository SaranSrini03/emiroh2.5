// app/page.tsx
"use client";
import DownNavBar from "@/components/layout/DownNavBar";
import CampaignCard, { Campaign } from "@/components/cards/CampaignCard";
import GradientButton from "@/components/buttons/GradientButton";
import Pagination from "@/components/misc/Pagination";
import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import MatchBanner from "@/components/misc/MatchBanner";
import CreateCampaignPopup from "@/components/popup/CreateCampaignPopup";

export default function AffiliateDashboard() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [campaign, setCampaign] = useState<string[]>([]);

  const handleCreateCampaign = (value: string) => {
    setCampaign([...campaign, value]);
    console.log("New campaign created:", value);
    setIsPopupOpen(false); // close popup after submit
  };

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16;

  const campaigns: Campaign[] = Array(20)
    .fill(0)
    .map((_, i) => ({
      id: i + 1,
      product: "4G Jeans",
      campaignName: `Men’s Wear Collection ${i + 1}`,
      budget: "₹40,000",
      startDate: "25 Aug 2024",
      endDate: "25 Sep 2024",
      keyInsight: "High engagement in urban areas 18-25",
      influencers: 10,
      postedOn: "2024-08-20",
    }));

  // Pagination logic
  const totalPages = Math.ceil(campaigns.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const currentCampaigns = campaigns.slice(startIdx, startIdx + itemsPerPage);

  return (
    <div className="min-h-screen bg-white">
      {/* Top Nav */}
      <DownNavBar />

      {/* Header */}
      <div className="p-6">
        <div className="flex justify-between items-center mt-10">
          <h1 className="text-xl font-semibold text-black">Affiliate Product</h1>
          <div className="flex gap-2">
            {/* Popup button */}
            <GradientButton
              label="Create Affiliate Campaign"
              onClick={() => setIsPopupOpen(true)}
            />

            <GradientButton label="Dashboard" href="/hub/dashboard" />
          </div>
        </div>

        {/* Popup */}
        {isPopupOpen && (
          <CreateCampaignPopup
            onClose={() => setIsPopupOpen(false)}
            onSubmit={handleCreateCampaign}
          />
        )}

        {/* Newly created campaigns */}
        {campaign.length > 0 && (
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Your Created Campaigns:</h3>
            <ul>
              {campaign.map((c, idx) => (
                <li key={idx} className="border p-2 rounded mb-1">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Match Banner */}
        <MatchBanner
          name="Natal Craig"
          matchPercent="82%"
          description="Strong male audience in Mumbai (65%), high engagement in Men’s Fashion niche."
          onView={() => alert("Viewing details for Natal Craig")}
        />

        {/* Recent Campaigns */}
        <div className="flex items-center justify-between mt-6 mb-10">
          <h2 className="text-lg md:text-2xl font-semibold text-gray-700">
            Recent Campaign
          </h2>

          <GradientButton
            label={
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={16} className="text-black" />
                <span className="text-black font-medium">Filters</span>
              </div>
            }
            width="w-auto"
            colors="bg-white hover:bg-gray-100"
            className="text-sm px-4 py-2 border border-gray-300 rounded-md transition-colors"
            onClick={() => console.log("Open filters")}
          />
        </div>

        {/* Campaign Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {currentCampaigns.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </div>

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      </div>
    </div>
  );
}
