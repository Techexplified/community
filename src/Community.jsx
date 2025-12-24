import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  User,
  Search,
  MessageSquare,
  Check,
  Menu,
  PieChart,
  TrendingUp,
  Users,
  Settings,
  Zap,
  Instagram,
  Linkedin,
  Youtube,
  Twitter,
} from "lucide-react";
import logo  from  "./logo.png";
// --- Design Constants ---
const BRAND_NAME = "Explified";
const PRIMARY = "#23b5b5";
const PRIMARY_DARK = "#167676";
const ACCENT_PURPLE = "#d9a0d8";
const TEXT_LIGHT = "#e5e7eb";
const FOOTER_DARK = "#020617";
const DUMMY_AVATAR =
  "https://placehold.co/40x40/111827/ffffff?text=U";

// --- SVG Icons for Integrations ---
const platformSvgs = {
  Discord: {
    path: "M20.25 0H3.75C1.68 0 0 1.68 0 3.75V15.75c0 2.07 1.68 3.75 3.75 3.75H16.88l1.32 2.11c.2.32.55.5.93.5.09 0 .18-.01.27-.04.45-.15.73-.58.73-1.05V19.5h1.12C22.32 19.5 24 17.82 24 15.75V3.75C24 1.68 22.32 0 20.25 0zm-5.62 13.5c-1.39 0-2.51-1.12-2.51-2.51s1.12-2.51 2.51-2.51 2.51 1.12 2.51 2.51-1.12 2.51-2.51 2.51zM8.37 13.5c-1.39 0-2.51-1.12-2.51-2.51s1.12-2.51 2.51-2.51 2.51 1.12 2.51 2.51-1.12 2.51-2.51 2.51z",
    viewBox: "0 0 24 24",
    color: "#5865F2",
  },
  Dribbble: {
    path: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.18 16.71c-1.28.67-2.6.98-3.95.98-2.61 0-4.9-.84-6.66-2.5-1.76-1.66-2.64-3.87-2.64-6.5C3.93 6.94 4.81 4.73 6.57 3.07c1.76-1.66 4.05-2.5 6.66-2.5 1.35 0 2.67.31 3.95.98 1.28.67 2.29 1.69 3.01 3.01.72 1.32 1.08 2.8 1.08 4.45 0 1.65-.36 3.13-1.08 4.45-.72 1.32-1.73 2.34-3.01 3.01z",
    viewBox: "0 0 24 24",
    color: "#EA4C89",
  },
  Spotify: {
    path: "M12 0C5.373 0 0 5.373 0 12c0 6.627 5.373 12 12 12s12-5.373 12-12C24 5.373 18.627 0 12 0zm5.95 17.5c-.244.39-1.29.5-2.09.25-1.2-.38-2.7-.91-4.75-.91-2.05 0-3.55.53-4.75.91-.8.25-1.844.14-2.088-.25-.244-.39-.14-1.29.25-2.09.39-.79.91-1.7 1.57-2.78 1.83-2.98 4.25-4.25 6.45-4.25 2.2 0 4.62 1.27 6.45 4.25.66 1.08 1.18 1.99 1.57 2.78.39.8.5 1.7.25 2.09z",
    viewBox: "0 0 24 24",
    color: "#1DB954",
  },
  Reddit: {
    path: "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-1.07 16.5c-.71.71-1.78 1.12-2.88 1.12-1.1 0-2.17-.41-2.88-1.12-.7-.7-.7-1.84 0-2.54.71-.7 1.78-1.12 2.88-1.12 1.1 0 2.17.42 2.88 1.12.7.7.7 1.84 0 2.54zM16.95 16.5c-.7.7-1.77 1.12-2.87 1.12-1.1 0-2.17-.41-2.88-1.12-.7-.7-.7-1.84 0-2.54.71-.7 1.78-1.12 2.88-1.12 1.1 0 2.17.42 2.87 1.12.7.7.7 1.84 0 2.54z",
    viewBox: "0 0 24 24",
    color: "#FF4500",
  },
  Twitter: {
    path: "M24 4.55c-.83.37-1.74.62-2.69.73.96-.57 1.7-1.48 2.04-2.55-.9.53-1.89.92-2.95 1.13C20.61 3.56 19.5 3 18.23 3c-2.45 0-4.45 2-4.45 4.45 0 .35.04.68.11 1-.37-.02-.74-.03-1.11-.03-3.08 0-5.81-1.63-7.6-3.88-.32.55-.5 1.19-.5 1.87 0 1.54.79 2.9 2 3.7C4.83 8.35 4.14 8.16 3.5 7.8v.05c0 2.16 1.54 3.96 3.58 4.37-.37.1-.76.15-1.17.15-.29 0-.57-.03-.84-.08.57 1.78 2.22 3.08 4.18 3.12-1.52 1.19-3.44 1.9-5.54 1.9-.36 0-.71-.02-1.06-.06 1.97 1.27 4.3 2.02 6.78 2.02 8.13 0 12.58-6.73 12.58-12.58 0-.2-.01-.4-.01-.6.87-.63 1.62-1.42 2.22-2.32",
    viewBox: "0 0 24 24",
    color: "#1DA1F2",
  },
  LinkedIn: {
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.024-1.843-3.024-1.845 0-2.122 1.445-2.122 2.939v5.654H9.351V9h3.414v1.561h.046c.477-.9 1.649-1.842 3.393-1.842 3.614 0 4.28 2.37 4.28 5.438v6.294zM5.133 7.502c-1.144 0-2.071-.927-2.071-2.071 0-1.144.927-2.072 2.071-2.072s2.07 1.144 2.07 2.072c0 1.144-.926 2.071-2.07 2.071zm1.728 12.95h-3.46v-10.99H6.86v10.99zM22.213 0H1.781C.797 0 0 .786 0 1.758v20.485C0 23.214.797 24 1.781 24h20.43c.983 0 1.78-.786 1.78-1.757V1.758c0-.972-.797-1.758-1.78-1.758z",
    viewBox: "0 0 24 24",
    color: "#0A66C2",
  },
  Google: {
    path: "M12 2.3c2.9 0 4.8 1.2 5.9 2.3l-2.4 2.4c-.6-.5-1.5-.9-2.6-.9-2.1 0-3.8 1.7-3.8 3.8s1.7 3.8 3.8 3.8c1.3 0 2.2-.5 2.7-.9.5-.4.7-.9.7-1.5H12V9.3h6.4c.1.4.1.8.1 1.2 0 4.1-2.8 7-6.5 7-4.1 0-7.3-3.2-7.3-7.3s3.2-7.3 7.3-7.3z",
    viewBox: "0 0 24 24",
    color: "#4285F4",
  },
};

// Data for the floating avatars
const avatarsData = [
  {
    x: "15%",
    y: "10%",
    name: "Avatar 1",
    delay: 0.5,
    size: 48,
    color: "#4293f5",
    shadow: "0 0 15px rgba(66, 147, 245, 0.5)",
  },
  {
    x: "25%",
    y: "45%",
    name: "Avatar 2",
    delay: 1.0,
    size: 40,
    color: "#f5c942",
    shadow: "0 0 15px rgba(245, 201, 66, 0.5)",
  },
  {
    x: "85%",
    y: "15%",
    name: "Avatar 3",
    delay: 0.7,
    size: 48,
    color: "#d9a0d8",
    shadow: "0 0 15px rgba(217, 160, 216, 0.5)",
  },
  {
    x: "75%",
    y: "60%",
    name: "Avatar 4",
    delay: 1.2,
    size: 36,
    color: PRIMARY,
    shadow: `0 0 15px ${PRIMARY}80`,
  },
];

// Data for the 6-grid section
const gridFeatures = [
  { title: "Brands & Startups", color: PRIMARY_DARK, isDark: true, bgImage: "" },
  {
    title: "Customer Communities",
    color: "linear-gradient(135deg, #1fa383 0%, #0c4b40 100%)",
    isDark: true,
    bgImage:
      "https://placehold.co/600x400/1fa383/ffffff?text=Customer+Communities",
  },
  {
    title: "Internal Communities",
    color: "linear-gradient(135deg, #7b58e2 0%, #4a2c85 100%)",
    isDark: true,
    bgImage:
      "https://placehold.co/600x400/7b58e2/ffffff?text=Internal+Communities",
  },
  {
    title: "Coaching Communities",
    color: "linear-gradient(135deg, #4274e3 0%, #153a8f 100%)",
    isDark: true,
    bgImage:
      "https://placehold.co/600x400/4274e3/ffffff?text=Coaching+Communities",
  },
  {
    title: "Memberships & Course Creators",
    color: "linear-gradient(135deg, #e39d42 0%, #a1641b 100%)",
    isDark: true,
    bgImage: "https://placehold.co/600x400/e39d42/ffffff?text=Memberships",
  },
  {
    title: "Clubs & Organizations",
    color: "linear-gradient(135deg, #8f42e3 0%, #5815a1 100%)",
    isDark: true,
    bgImage:
      "https://placehold.co/600x400/8f42e3/ffffff?text=Clubs+%26+Orgs",
  },
];

// --- Helper Components for FeatureVisual ---

const LeaderboardItem = ({ rank, name, points, color }) => (
  <div className="flex items-center justify-between rounded-lg p-2 transition-all hover:bg-slate-800/60">
    <div className="flex items-center">
      <span
        className="w-6 text-center font-bold"
        style={{ color: color === "gray" ? TEXT_LIGHT : color }}
      >
        #{rank}
      </span>
      <span className="ml-3 text-slate-100">{name}</span>
    </div>
    <div className="flex items-center space-x-2">
      <span className="text-sm font-medium text-slate-400">{points}</span>
    </div>
  </div>
);

const ModerationItem = ({ status, content, user, time }) => (
  <div className="space-y-1 border-b border-slate-800 py-3">
    <div className="flex items-center justify-between">
      <span
        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
          status === "High Priority"
            ? "bg-red-500/20 text-red-300"
            : "bg-yellow-500/20 text-yellow-200"
        }`}
      >
        {status}
      </span>
      <span className="text-xs text-slate-500">{time}</span>
    </div>
    <p className="text-sm font-medium text-slate-100">{content}</p>
    <p className="text-xs text-slate-400">Reported by: {user}</p>
  </div>
);

const StatBox = ({ title, value, change }) => (
  <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-3">
    <p className="text-sm text-slate-400">{title}</p>
    <div className="flex items-end justify-between">
      <p className="text-2xl font-bold text-slate-50">{value}</p>
      <p
        className={`text-sm font-semibold ${
          change.startsWith("+") ? "text-emerald-400" : "text-red-400"
        }`}
      >
        {change}
      </p>
    </div>
  </div>
);

const Bar = ({ height, label, color }) => (
  <div className="flex flex-col items-center">
    <div
      className="w-4 rounded-t-sm transition-all duration-500"
      style={{
        height: `${height}px`,
        backgroundColor: color,
        boxShadow: "0 -2px 5px rgba(0, 0, 0, 0.5)",
      }}
    />
    <span className="mt-1 text-xs text-slate-400">{label}</span>
  </div>
);

const RoleItem = ({ role, count, permissions, color }) => (
  <div className="border-b border-slate-800 py-2.5">
    <div className="flex items-center justify-between">
      <div className="flex items-center">
        <div
          className="mr-2 h-2 w-2 rounded-full"
          style={{ backgroundColor: color }}
        ></div>
        <p className="text-sm font-semibold text-slate-100">{role}</p>
        <span className="ml-2 text-xs text-slate-500">({count} users)</span>
      </div>
      <button
        className="rounded-md px-2 py-1 text-xs text-white"
        style={{ backgroundColor: color + "A0" }}
      >
        Edit
      </button>
    </div>
    <p className="ml-4 mt-0.5 text-xs text-slate-400">
      Permissions: {permissions.join(", ")}
    </p>
  </div>
);

// --- Dynamic Feature Visual Component ---
const FeatureVisual = ({ activeTab, isInView }) => {
  const commonStyles =
    "relative h-[550px] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950/80 p-4 shadow-2xl flex flex-col";

  const baseTransition = { duration: 0.5, delay: 0.2 };

  const renderVisual = () => {
    switch (activeTab) {
      case "engage":
        return (
          <motion.div
            key="engage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={baseTransition}
            className={commonStyles + " justify-between"}
          >
            <h4
              className="mb-3 text-xl font-bold"
              style={{ color: PRIMARY }}
            >
              Gamification Leaderboard
            </h4>
            <div className="flex-grow space-y-2">
              <LeaderboardItem
                rank={1}
                name="Anya T."
                points="5,120"
                color="#FFD700"
              />
              <LeaderboardItem
                rank={2}
                name="Ben C."
                points="4,800"
                color="#C0C0C0"
              />
              <LeaderboardItem
                rank={3}
                name="Chloe D."
                points="4,250"
                color="#CD7F32"
              />
              <LeaderboardItem
                rank={4}
                name="David E."
                points="3,900"
                color="gray"
              />
              <LeaderboardItem
                rank={5}
                name="Eva F."
                points="3,500"
                color="gray"
              />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-lg bg-slate-900/80 p-3 text-sm">
              <span className="text-slate-300">Your Rank: 12th</span>
              <span className="font-semibold text-slate-50">
                2,100 Points
              </span>
            </div>
            <div className="absolute right-0 top-0 p-4">
              <div className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-medium text-white shadow-md">
                Badge Unlocked!
              </div>
            </div>
          </motion.div>
        );
      case "moderate":
        return (
          <motion.div
            key="moderate"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={baseTransition}
            className={commonStyles}
          >
            <h4 className="mb-4 text-xl font-bold text-red-300">
              Moderation Queue (5 Pending)
            </h4>
            <ModerationItem
              status="High Priority"
              content="Hate Speech detected in #general"
              user="User-9821"
              time="2m ago"
            />
            <ModerationItem
              status="Medium Priority"
              content="Spamming product links"
              user="Bot_Trader"
              time="15m ago"
            />
            <ModerationItem
              status="Low Priority"
              content="Image flagged as inappropriate"
              user="Jane Doe"
              time="45m ago"
            />
            <ModerationItem
              status="Review"
              content="Excessive use of CAPS in discussion"
              user="LoudGuy"
              time="1h ago"
            />
            <div className="mt-auto flex justify-between border-t border-slate-800 pt-4">
              <button className="rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-100">
                View All
              </button>
              <button
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-950"
                style={{ backgroundColor: PRIMARY }}
              >
                Automate Rule
              </button>
            </div>
          </motion.div>
        );
      case "analyze":
        return (
          <motion.div
            key="analyze"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={baseTransition}
            className={commonStyles}
          >
            <h4 className="mb-4 text-xl font-bold text-sky-300">
              Growth & Retention Analytics
            </h4>
            <div className="mb-4 grid grid-cols-2 gap-4">
              <StatBox
                title="New Members"
                value="1,200"
                change="+15%"
              />
              <StatBox title="Retention" value="78%" change="-2%" />
            </div>
            <div className="flex h-48 w-full items-end justify-around rounded-lg bg-slate-900 p-2">
              <Bar height={80} label="Jan" color="#38bdf8" />
              <Bar height={120} label="Feb" color="#38bdf8" />
              <Bar height={100} label="Mar" color="#38bdf8" />
              <Bar height={150} label="Apr" color={PRIMARY} />
              <Bar height={90} label="May" color="#38bdf8" />
              <Bar height={130} label="Jun" color="#38bdf8" />
              <Bar height={170} label="Jul" color="#38bdf8" />
            </div>
            <p className="mt-2 text-center text-xs text-slate-500">
              Monthly Active Users (MAU) Trend
            </p>
          </motion.div>
        );
      case "manage":
        return (
          <motion.div
            key="manage"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={baseTransition}
            className={commonStyles}
          >
            <h4 className="mb-4 text-xl font-bold text-purple-300">
              User Role Management
            </h4>
            <RoleItem
              role="Admin"
              count={3}
              permissions={["Read", "Write", "Moderate", "Manage"]}
              color="#a855f7"
            />
            <RoleItem
              role="Moderator"
              count={12}
              permissions={["Read", "Write", "Moderate"]}
              color="#6366f1"
            />
            <RoleItem
              role="Verified Creator"
              count={45}
              permissions={["Read", "Write"]}
              color="#f97316"
            />
            <RoleItem
              role="Standard Member"
              count={12345}
              permissions={["Read", "Write (Self)"]}
              color="#6b7280"
            />
            <div className="mt-auto flex justify-end border-t border-slate-800 pt-4">
              <button
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-950"
                style={{ backgroundColor: ACCENT_PURPLE }}
              >
                Add New Role
              </button>
            </div>
          </motion.div>
        );
      default:
        return (
          <div
            key="default"
            className={
              commonStyles +
              " items-center justify-center bg-slate-900/80"
            }
          >
            <Zap
              size={100}
              className="animate-pulse text-slate-700"
            />
          </div>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="relative rounded-3xl p-4"
    >
      {renderVisual()}
    </motion.div>
  );
};

// --- Reusable Components ---
const FloatingAvatar = ({ x, y, size, color, delay, name, shadow }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -10, 0, 10, 0],
        rotate: [0, 1, 0, -1, 0],
      }}
      transition={{
        duration: 10 + Math.random() * 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
      className="absolute flex cursor-pointer items-center justify-center rounded-full border-2 border-slate-900"
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        backgroundColor: color,
        boxShadow: shadow,
      }}
    >
      <User size={size * 0.5} className="text-white opacity-90" />
      {name === "Avatar 3" && (
        <div className="absolute right-full top-10 mr-2 whitespace-nowrap rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-100 shadow-xl">
          Good meeting Jack! 👋
        </div>
      )}
    </motion.div>
  );
};

// --- Sleek Dashboard Preview Component ---
const DashboardPreview = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 1.2 }}
      className="relative mx-auto mb-0 mt-12 w-full max-w-5xl rounded-2xl border border-slate-800 bg-slate-950/60 p-1 shadow-2xl backdrop-blur-md"
    >
      {/* Mock Dashboard Frame */}
      <div className="h-96 w-full overflow-hidden rounded-xl bg-slate-950 shadow-inner">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-3 py-3">
          <div className="flex items-center space-x-2">
            <Menu
              size={20}
              className="cursor-pointer text-slate-400"
            />
            <span className="text-sm font-semibold text-slate-100">
              Community Overview
            </span>
          </div>
          <div className="flex items-center space-x-3">
            <Search
              size={18}
              className="cursor-pointer text-slate-400"
            />
            <Settings
              size={18}
              className="cursor-pointer text-slate-400"
            />
            <img
              src={DUMMY_AVATAR}
              alt="User"
              className="h-8 w-8 rounded-full border-2 border-slate-700"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="grid h-[calc(100%-52px)] grid-cols-1 gap-4 p-4 md:grid-cols-3">
          {/* Metrics Panel */}
          <div className="col-span-1 rounded-lg bg-slate-900 p-4 shadow-sm">
            <h4 className="mb-3 text-lg font-bold text-slate-50">
              Key Metrics
            </h4>
            <div className="space-y-3">
              <StatCard
                icon={Users}
                label="Total Members"
                value="12,450"
                color="#4293f5"
              />
              <StatCard
                icon={MessageSquare}
                label="Monthly Posts"
                value="7,890"
                color={PRIMARY}
              />
              <StatCard
                icon={TrendingUp}
                label="Engagement Rate"
                value="32.5%"
                color={ACCENT_PURPLE}
              />
            </div>
          </div>

          {/* Activity Feed Panel */}
          <div className="col-span-2 overflow-y-auto rounded-lg bg-slate-900 p-4 shadow-sm">
            <h4 className="mb-3 text-lg font-bold text-slate-50">
              Latest Activity
            </h4>
            <ActivityItem
              user="Alex P."
              action="posted a new topic"
              target="Marketing Strategy"
              time="5m ago"
            />
            <ActivityItem
              user="Sarah J."
              action="welcomed a new member"
              target="Jane Doe"
              time="15m ago"
            />
            <ActivityItem
              user="Gvoice Bot"
              action="flagged content in"
              target="General Chat"
              time="30m ago"
              isFlagged={true}
            />
            <ActivityItem
              user="Mark L."
              action="commented on the post"
              target="Q3 Roadmap"
              time="1h ago"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="flex items-center rounded-lg bg-slate-800 p-3">
    <div
      className="mr-3 rounded-full p-2"
      style={{ backgroundColor: color + "20" }}
    >
      <Icon size={18} style={{ color }} />
    </div>
    <div>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="font-semibold text-slate-50">{value}</p>
    </div>
  </div>
);

const ActivityItem = ({
  user,
  action,
  target,
  time,
  isFlagged = false,
}) => (
  <div
    className={`flex items-center justify-between border-b border-slate-800 py-2 last:border-b-0 ${
      isFlagged ? "bg-red-500/10" : ""
    }`}
  >
    <p className="text-sm text-slate-100">
      <span className="font-medium text-slate-50">{user}</span>{" "}
      {action} in{" "}
      <span className="font-medium" style={{ color: PRIMARY }}>
        {target}
      </span>
    </p>
    <p className="text-xs text-slate-500">{time}</p>
  </div>
);

// --- Navbar Component ---
const Navbar = () => {
  const [open, setOpen] = useState(false)
  const navItems = ["Platform", "Solutions", "Community", "Pricing"]

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-800 bg-[#020617]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <div className="flex items-baseline gap-2">
          <span className="flex items-center gap-1 text-[20px] font-extrabold text-white">
             <a
      href="https://explified.com"

      rel="noopener noreferrer"
      className="text-[13px] font-medium tracking-wide"
      style={{ color: "#1B8F8F" }}
    ><img
                src={logo} // or imported logo variable
                alt="Logo"
                className="w-6 h-6 object-contain"
              /></a>
            Community
          </span>
                    <a
      href="https://explified.com"

      rel="noopener noreferrer"
      className="text-[13px] font-medium tracking-wide"
      style={{ color: "#1B8F8F" }}
    ><span className="text-xs font-semibold text-[#23b5b5]">
            by Explified
          </span></a>
        </div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex gap-8 text-sm text-slate-300">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-white transition"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button
          className="hidden lg:flex items-center gap-2 rounded-lg bg-[#23b5b5] px-4 py-2 text-xs font-bold text-black"
        >
          Coming soon <ArrowRight size={14} />
        </button>

        {/* Mobile Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-slate-300"
        >
          <Menu />
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t border-slate-800 bg-[#020617] px-4 py-4 space-y-4">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block text-slate-300 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}


// --- Hero Section ---
const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative h-auto min-h-[90vh] overflow-hidden bg-[#020617] pb-4 pt-32"
    >
      <motion.header
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container relative z-10 mx-auto px-4 text-center sm:px-6 lg:px-8"
      >
        <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-extrabold leading-tight text-slate-50 md:text-6xl">
          Give your{" "}
          <span className="relative inline-block">
            customers a voice
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.8, duration: 0.4 }}
              className="absolute bottom-1 left-0 h-[3px]"
              style={{ backgroundColor: PRIMARY }}
            />
          </span>{" "}
          with{" "}
          <span className="text-slate-100">{BRAND_NAME} Community</span>
        </h1>

        <p className="mx-auto mb-8 max-w-2xl text-lg text-slate-400 md:text-xl">
          Creators and brands use Explified to build thriving communities,
          amplifying engagement and culture — now evolving into a full
          community platform.
        </p>

        <motion.button
          className="inline-flex items-center space-x-2 rounded-xl px-8 py-3 font-bold text-slate-950 shadow-xl transition-all"
          style={{ backgroundColor: PRIMARY }}
          whileHover={{
            scale: 1.05,
            boxShadow: `0 10px 20px ${PRIMARY}60`,
          }}
          whileTap={{ scale: 0.95 }}
        >
          <span>Coming soon</span>
          <ArrowRight size={20} />
        </motion.button>
        <p className="mt-3 text-sm text-slate-500">
          Launching soon on Explified. Stay tuned.
        </p>
      </motion.header>

      {/* Dashboard Preview */}
      <DashboardPreview />

      {/* Floating Avatars & Paths */}
      <div className="pointer-events-none absolute inset-0 h-full w-full">
        <svg
          className="absolute h-full w-full"
          style={{ left: 0, top: 0 }}
          viewBox="0 0 1000 700"
        >
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 5,
              delay: 0.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "linear",
            }}
            d="M 150 100 C 350 50, 650 150, 800 120"
            stroke={ACCENT_PURPLE}
            strokeWidth="2"
            fill="none"
            strokeDasharray="4 8"
            strokeLinecap="round"
          />
          <motion.path
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: 6,
              delay: 1,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "linear",
            }}
            d="M 250 350 Q 500 500, 750 450"
            stroke={ACCENT_PURPLE}
            strokeWidth="2"
            fill="none"
            strokeDasharray="4 8"
            strokeLinecap="round"
          />
        </svg>

        {avatarsData.map((avatar, index) => (
          <FloatingAvatar key={index} {...avatar} />
        ))}
      </div>
    </section>
  );
};

// --- Feature Detail Section ---
const DashboardFeatureSection = () => {
  const [activeTab, setActiveTab] = useState("engage");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const tabs = ["Engage", "Moderate", "Analyze", "Manage"];

  const content = {
    engage: {
      title:
        "Foster deeper connections with features designed to encourage participation, host events, and reward your most loyal members.",
      features: [
        "Gamified progression with leaderboards and badges.",
        "Integrated event scheduling and live streams.",
        "Dedicated private and public chat channels.",
        "Member directories and personalized profiles.",
      ],
      buttonText: "Coming soon",
    },
    moderate: {
      title:
        "Give community managers the tools they need to keep conversations healthy — while encouraging positive discussions.",
      features: [
        "Spend less time on pre- and post- moderation.",
        "Prevent toxic content including hate speech, spam, violence, and abuse.",
        "Instant notifications and enforcement across all communities.",
        "Let members flag inappropriate content for faster moderation.",
      ],
      buttonText: "Coming soon",
    },
    analyze: {
      title:
        "Understand member behavior, track growth, and measure the ROI of your community with powerful, visual analytics.",
      features: [
        "Visualize active users, retention, and churn rates.",
        "Track content performance and popular topics.",
        "Audience insights to better understand members.",
        "Exportable reports for stakeholders.",
      ],
      buttonText: "Coming soon",
    },
    manage: {
      title:
        "Simplify administration, manage roles and permissions, and connect with your existing tools using integrations and APIs.",
      features: [
        "Granular role and permission controls for all users.",
        "SSO / OAuth for seamless member access.",
        "Automated welcome and onboarding sequences.",
        "API access for custom integrations and sync.",
      ],
      buttonText: "Coming soon",
    },
  };

  const activeContent = content[activeTab] || content.moderate;

  return (
    <section
      ref={ref}
      className="bg-slate-950 py-20"
      id="platform"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center text-3xl font-extrabold text-slate-50 md:text-4xl"
        >
          Everything you need to build an engaging community.
        </motion.h2>

        <div className="mb-16 flex justify-center space-x-6">
          {tabs.map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab.toLowerCase())}
              className="relative px-4 py-2 text-lg font-semibold transition-colors"
              style={{
                color:
                  activeTab === tab.toLowerCase()
                    ? TEXT_LIGHT
                    : "rgb(148 163 184)",
              }}
              whileHover={{ scale: 1.05 }}
            >
              {tab}
              {activeTab === tab.toLowerCase() && (
                <motion.span
                  layoutId="underline"
                  className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-lg"
                  style={{ backgroundColor: PRIMARY }}
                />
              )}
            </motion.button>
          ))}
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: Dynamic Feature Visual */}
          <FeatureVisual
            activeTab={activeTab}
            isInView={isInView}
          />

          {/* Right: Content */}
          <motion.div
            key={activeTab + "-content"}
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="mb-8 text-lg text-slate-300">
              {activeContent.title}
            </p>
            <ul className="space-y-4">
              {activeContent.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-start text-slate-200"
                >
                  <Check
                    size={20}
                    className="mt-1 mr-3 flex-shrink-0"
                    style={{ color: PRIMARY }}
                  />
                  <p className="text-slate-300">{feature}</p>
                </li>
              ))}
            </ul>
            <motion.button
              className="mt-8 inline-flex items-center space-x-2 rounded-xl px-6 py-3 font-bold text-slate-950 shadow-lg"
              style={{ backgroundColor: PRIMARY }}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 8px 16px ${PRIMARY}60`,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{activeContent.buttonText}</span>
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Support Clients 6-Grid Section ---
const ClientsSupportSection = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.25 })

  const GridBlock = ({
    title,
    color,
    isDark,
    bgImage,
    delay,
  }) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay }}
        whileHover={{ scale: 1.02 }}
        className="group relative flex min-h-[220px] sm:min-h-[250px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 shadow-xl"
      >
        {/* BACKGROUND IMAGE */}
     {bgImage && (
  <div
    className="absolute inset-0 bg-cover transition-transform duration-700 group-hover:scale-105"
    style={{
      backgroundImage: `url(${bgImage})`,
      transform: "translateY(20px)",
    }}
  />
)}


        {/* COLOR / OVERLAY */}
        <div
          className="absolute inset-0 transition-colors duration-500"
          style={{
            background: isDark
              ? `linear-gradient(
                  to bottom,
                  rgba(0,0,0,0.35),
                  rgba(0,0,0,0.75)
                )`
              : color,
          }}
        />

        {/* CONTENT */}
        <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8 text-left">
          <div>
            <h3 className="mb-3 text-lg sm:text-xl font-bold text-white">
              {title}
            </h3>
            <p className="text-sm text-slate-200/90">
              Connect customers directly with your community and team
              for faster feedback and deeper relationships.
            </p>
          </div>

          <div className="mt-6">
            <span className="inline-flex items-center text-sm font-semibold text-white transition-transform group-hover:translate-x-1">
              Login
              <ArrowRight size={16} className="ml-2" />
            </span>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <section
      ref={ref}
      id="solutions"
      className="bg-slate-950 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center text-2xl font-extrabold text-slate-50 sm:text-3xl md:text-4xl"
        >
          Support communities of all shapes and sizes.
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gridFeatures.map((feature, index) => (
            <GridBlock
              key={index}
              title={feature.title}
              color={feature.color}
              isDark={feature.isDark}
              bgImage={feature.bgImage}
              delay={index * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  )
}


// --- Custom SVG Icon Component ---
const PlatformIcon = ({ path, viewBox, color, size = 24 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox={viewBox}
    width={size}
    height={size}
    className="block"
    fill={color}
  >
    <path d={path} />
  </svg>
);

// --- Community without Limits Section (Moving Logos) ---
const LimitlessCommunitySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const socialLogos = [
    { name: "Discord", svg: platformSvgs.Discord, x: 0, y: -150 },
    { name: "Spotify", svg: platformSvgs.Spotify, x: 75, y: -130 },
    { name: "Reddit", svg: platformSvgs.Reddit, x: 130, y: -75 },
    { name: "Dribbble", svg: platformSvgs.Dribbble, x: 150, y: 0 },
    { name: "Google", svg: platformSvgs.Google, x: 130, y: 75 },
    { name: "Twitter", svg: platformSvgs.Twitter, x: 75, y: 130 },
    { name: "LinkedIn", svg: platformSvgs.LinkedIn, x: 0, y: 150 },
    { name: "Placeholder 1", color: ACCENT_PURPLE, icon: "A", x: -75, y: 130 },
    { name: "Placeholder 2", color: PRIMARY, icon: "B", x: -130, y: 75 },
    { name: "Placeholder 3", color: "#4293f5", icon: "C", x: -150, y: 0 },
    { name: "Placeholder 4", color: "#f5c942", icon: "D", x: -130, y: -75 },
    { name: "Placeholder 5", color: "#7b58e2", icon: "E", x: -75, y: -130 },
  ];

  const LogoCircle = ({ children }) => (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      className="relative h-full w-full"
    >
      {children}
    </motion.div>
  );

  const LogoItem = ({ item, x, y, size = 64 }) => {
    const finalSize = size;
    return (
      <div
        className="absolute -translate-x-1/2 -translate-y-1/2 transform cursor-pointer"
        style={{
          top: "50%",
          left: "50%",
          transform: `translate(calc(${x * 1.83}px - 50%), calc(${
            y * 1.83
          }px - 50%))`,
        }}
      >
        <motion.div
          className="flex items-center justify-center rounded-full border-4 border-slate-900 shadow-lg"
          style={{
            width: finalSize,
            height: finalSize,
            backgroundColor: item.svg?.color || item.color,
          }}
          whileHover={{
            scale: 1.1,
            boxShadow: `0 0 20px ${
              item.svg?.color || item.color
            }80`,
          }}
          animate={{ rotate: -360 }}
          transition={{
            duration: 40,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {item.svg ? (
            <PlatformIcon
              {...item.svg}
              size={finalSize * 0.5}
              color="white"
            />
          ) : (
            <span className="text-xl font-bold text-white">
              {item.icon}
            </span>
          )}
        </motion.div>
      </div>
    );
  };

  return (
    <section
      ref={ref}
      className="bg-slate-950 py-20"
      id="community"
    >
      <div className="container mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <div className="relative flex h-[500px] w-full items-center justify-center md:h-[600px]">
          {/* Central Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="relative z-20 max-w-sm ml-5"
          >
            <h3 className="mb-4 text-3xl font-extrabold text-slate-50">
              Community, without limits.
            </h3>
            <p className="mb-6 text-slate-400">
              Extend Explified with powerful apps, integrations and
              embeds — all in one place.
            </p>
            <motion.button
              className="inline-flex items-center space-x-2 rounded-xl px-6 py-3 font-bold text-slate-950 shadow-lg"
              style={{ backgroundColor: PRIMARY }}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 8px 16px ${PRIMARY}60`,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Integrations coming soon</span>
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>

          {/* Circles & Logos */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            {/* Outer circle */}
            <div className="absolute h-[500px] w-[500px] rounded-full border border-dashed border-slate-700 md:h-[600px] md:w-[600px]" />
            {/* Inner circle */}
            <div className="absolute h-[300px] w-[300px] rounded-full border border-dashed border-slate-800 md:h-[400px] md:w-[400px]" />
            {/* Logos */}
            <div className="absolute h-[550px] w-[550px]">
              <LogoCircle>
                {socialLogos.map((item, index) => (
                  <LogoItem
                    key={index}
                    item={item}
                    x={item.x}
                    y={item.y}
                  />
                ))}
              </LogoCircle>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Explified Footer (dark, like screenshot) ---
const ExplifiedFooter = () => {
  return (
    <footer className="bg-black pt-16 pb-8 border-t border-white/10 text-sm w-full">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          {/* Top link columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-gray-400">
            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://labs.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Labs
                  </a>
                </li>
                <li>
                  <a
                    href="https://stream.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Stream
                  </a>
                </li>
                <li>
                  <a
                    href="https://developer.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Developer
                  </a>
                </li>
                <li>
                  <a
                    href="https://affiliate.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Affiliate
                  </a>
                </li>
                <li>
                  <a
                    href="https://beacon.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Beacon
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Products</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://notes.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Notes
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/quickshot/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    QuickShot
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/youtube-summarizer/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Youtube Summariser
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/yt-insight-saas/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    YT Insight
                  </a>
                </li>
                <li>
                  <a
                    href="https://expli.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Expli
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://explified.com/blog/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/our-projects/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Our Projects
                  </a>
                </li>
                <li>
                  <a
                    href="https://community.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Community
                  </a>
                </li>
                <li>
                  <a
                    href="https://academy.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Academy
                  </a>
                </li>
                <li>
                  <a
                    href="https://events.explified.com/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Events
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://explified.com/about-us/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/partners/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Partners
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/terms-of-service/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/privacy-policy/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="https://explified.com/refund-terms/"
                    className="hover:text-[#23b5b5] transition-colors"
                  >
                    Refund Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom row */}
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 ] rounded flex items-center justify-center">
                   <img
                src={logo} // or imported logo variable
                alt="Logo"
                className="w-8 h-8 object-contain"
              />
              </div>
              <span className="font-semibold text-white text-base">
                Explified
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-gray-400">
              <a
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span className="text-xs md:text-sm">Instagram</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span className="text-xs md:text-sm">LinkedIn</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Youtube className="w-4 h-4" />
                <span className="text-xs md:text-sm">YouTube</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-2 hover:text-[#23b5b5] transition-colors"
              >
                <Twitter className="w-4 h-4" />
                <span className="text-xs md:text-sm">Twitter / X</span>
              </a>
            </div>

       
          </div>
        </div>
      </footer>
  );
};

// --- Main App Component ---
const Community = () => {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#020617] font-sans text-slate-100">
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <DashboardFeatureSection />
        <ClientsSupportSection />
        <LimitlessCommunitySection />
      </main>

      <ExplifiedFooter />
    </div>
  );
};

export default Community;


