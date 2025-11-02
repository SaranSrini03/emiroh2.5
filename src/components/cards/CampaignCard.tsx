"use client";

import { ReactNode } from "react";
import GradientButton from "@/components/buttons/GradientButton";
import { MoreVertical } from "lucide-react";
import { motion } from "framer-motion"; 

export interface Campaign {
  influencers: ReactNode;
  postedOn: ReactNode;
  id: number;
  product: string;
  campaignName: string;
  budget: string;
  startDate: string;
  endDate: string;
  keyInsight: string;
}

export default function CampaignCard({ campaign }: { campaign: Campaign }) {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg border bg-white hover:shadow-2xl duration-300 hover:scale-105 transition-all">
      {/* Top Banner Section */}
      <div
        className="relative h-60 bg-cover bg-center"
        style={{ backgroundImage: `url('/cardBG.jpg')` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />

        {/* Posted Date */}
        <p className="absolute top-3 right-4 text-xs text-gray-700 bg-white/70 px-2 py-[2px] rounded-full backdrop-blur-sm shadow-sm">
          Posted on {campaign.postedOn}
        </p>

        {/* Campaign Info */}
        <div className="relative z-10 p-6 text-sm text-gray-800 space-y-1">
          <p>
            <b>Product:</b> {campaign.product}
          </p>
          <p>
            <b>Campaign Name:</b> {campaign.campaignName}
          </p>
          <p>
            <b>Number of Influencers:</b> {campaign.influencers}
          </p>
          <p>
            <b>Budget:</b> {campaign.budget}
          </p>
          <p>
            <b>Duration:</b> {campaign.startDate} – {campaign.endDate}
          </p>
          <p>
            <b>Key Insight:</b> {campaign.keyInsight}
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex items-center justify-between px-5 py-4 bg-white border-t ">
        {/* View Button */}
        <GradientButton
          label="View"
          width="w-auto"
          colors="bg-blue-900 hover:opacity-90"
          className="px-6 py-2 text-sm"
          onClick={() => console.log(`Viewing campaign ${campaign.id}`)}
        />

        {/* More Options */}
        <button
          className="p-2 text-gray-600 hover:text-gray-800 transition-colors"
          aria-label="More options"
        >
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}
