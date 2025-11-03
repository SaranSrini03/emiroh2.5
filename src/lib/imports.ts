// ─── React ──────────────────────────────────────────────
export { default as React } from "react";
export { useState, useEffect, useRef, useMemo } from "react";
export type { ReactNode, ChangeEvent, FormEvent } from "react";

// ─── Next.js ────────────────────────────────────────────
export { default as Image } from "next/image";
export { default as Link } from "next/link";
export { usePathname } from "next/navigation";
export { useRouter } from "next/router";
export { Html, Head, Main, NextScript } from "next/document";

// ─── Next.js Types ─────────────────────────────────────
export type { AppProps } from "next/app";
export type { StaticImport } from "next/dist/shared/lib/get-img-props";

// ─── Framer Motion ─────────────────────────────────────
export { motion } from "framer-motion";
export type { Variants } from "framer-motion";

// ─── Chart.js / React-ChartJS-2 ──────────────────────────
export {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
export { Line } from "react-chartjs-2";


// ─── MUI Components ────────────────────────────────────
export {
  Table,
  TableRow,
  TableContainer,
  TableHead,
  Paper,
  TableCell,
  Button,
  Checkbox,
} from "@mui/material";

// ─── Lucide Icons ──────────────────────────────────────
export {
  Edit2,
  Trash2,
  Twitter,
  Linkedin,
  Globe,
  Search,
  Bell,
  Mail,
  UserCircle,
  Menu,
  X,
  BarChart3,
  Filter,
  ChevronDown,
  ChevronRight,
  Home,
  FileText,
  CreditCard,
  ArrowDown,
  ArrowUp,
  MoreVertical,
  Info,
  SlidersHorizontal,
  Upload,
  Send,
} from "lucide-react";

// ─── React Icons ───────────────────────────────────────
export { FaInstagram, FaUsers, FaBoxOpen, FaMoneyBillWave, FaCode } from "react-icons/fa";
export { MdOutlineAttachMoney } from "react-icons/md";
export { AiOutlineFileText } from "react-icons/ai";
export { AiOutlineClose } from "react-icons/ai";
export { BsClipboardData } from "react-icons/bs";
export { CheckCircledIcon } from "@radix-ui/react-icons";
export { FiMenu, FiX } from "react-icons/fi";
// ─── Custom Components (via components barrel) ──────────

export * from "@/components";

// ─── Data ──────────────────────────────────────────────
export { default as data } from "@/data/influencer";

// ─── Utils / Libraries ─────────────────────────────────
export { default as toast } from "react-hot-toast";
export { Toaster } from "react-hot-toast";

// ─── latest ──────────────────────────────────────
export { default as Hero } from "../components/Hero";
export { default as AffiliateBanner } from "../components/AffiliateBanner";
export { default as Features } from "../components/Features";
export { default as Features2 } from "../components/Features2"; 
export { default as Partners } from "../components/Partners";
export { default as SocialGallery } from "../components/SocialGallery";
export { default as CTABanner } from "../components/CTABanner";
export { default as ContactForm } from "../components/ContactForm";
export { default as SiteFooter } from "../components/SiteFooter";

// ─── Join Flow Components ─────────────────────────
export { default as BrandDetails } from "../components/join/BrandDetails";
export { default as InfluencerDetails } from "../components/join/InfluencerDetails";
