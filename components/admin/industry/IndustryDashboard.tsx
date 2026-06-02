'use client';

import { useState, useEffect, useRef } from "react";

// --- TypeScript Interfaces ---
interface InquiryItem {
  id: string;
  school: string;
  location: string;
  typeText: "SMK" | "VOC" | "UNI";
  logoColorClass: string;
  programType: string;
  dateReceived: string;
  status: "Pending" | "Reviewing" | "Negotiation" | "Approved" | "Declined";
}

interface TrainingInsight {
  id: string;
  title: string;
  progress: number;
  students: number;
  timeLeft: string;
}

export default function IndustryDashboard() {
  // --- Active States ---
  const [inquiries, setInquiries] = useState<InquiryItem[]>([
    {
      id: "inq-1",
      school: "SMK Negeri 1 Jakarta",
      location: "Jakarta Pusat",
      typeText: "SMK",
      logoColorClass: "bg-primary-fixed text-primary",
      programType: "IoT Smart City Bootcamp",
      dateReceived: "Oct 24, 2024",
      status: "Pending"
    },
    {
      id: "inq-2",
      school: "Vocational Center Bandung",
      location: "West Java",
      typeText: "VOC",
      logoColorClass: "bg-tertiary-fixed text-on-tertiary-container",
      programType: "Advanced Robotics Lab",
      dateReceived: "Oct 22, 2024",
      status: "Reviewing"
    },
    {
      id: "inq-3",
      school: "SMK Telkom Malang",
      location: "East Java",
      typeText: "SMK",
      logoColorClass: "bg-primary-fixed text-primary",
      programType: "Cybersecurity Internship",
      dateReceived: "Oct 20, 2024",
      status: "Pending"
    },
    {
      id: "inq-4",
      school: "Polytechnic of Jakarta",
      location: "Depok",
      typeText: "UNI",
      logoColorClass: "bg-secondary-fixed text-on-secondary-fixed-variant",
      programType: "Cloud Architecture Course",
      dateReceived: "Oct 18, 2024",
      status: "Negotiation"
    }
  ]);

  const [trainingInsights, setTrainingInsights] = useState<TrainingInsight[]>([
    { id: "tr-1", title: "IoT Hardware Design", progress: 75, students: 42, timeLeft: "2 Weeks Left" },
    { id: "tr-2", title: "Fullstack Web Dev", progress: 40, students: 58, timeLeft: "5 Weeks Left" },
    { id: "tr-3", title: "Industrial Automation", progress: 90, students: 30, timeLeft: "3 Days Left" }
  ]);

  const [internshipSlots, setInternshipSlots] = useState(20);
  const [activePrograms, setActivePrograms] = useState(5);
  const [engagement, setEngagement] = useState(150);
  const [searchQuery, setSearchQuery] = useState("");
  const [actionMenuOpenId, setActionMenuOpenId] = useState<string | null>(null);

  // Toast feedback state
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // --- Dynamic Search from TopBar & Simulation Listeners ---
  useEffect(() => {
    const handleSearch = (e: Event) => {
      const query = (e as CustomEvent).detail;
      setSearchQuery(query || "");
    };

    const handleSimulate = () => {
      simulateNewInquiry();
    };

    window.addEventListener("topbar-search", handleSearch);
    window.addEventListener("simulate-new-inquiry", handleSimulate);

    // Click outside handler for actions dropdown
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActionMenuOpenId(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("topbar-search", handleSearch);
      window.removeEventListener("simulate-new-inquiry", handleSimulate);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // --- Actions & Workflows ---
  const simulateNewInquiry = () => {
    const schools = [
      { name: "SMK Negeri 4 Bandung", loc: "West Java", type: "SMK" as const, color: "bg-primary-fixed text-primary" },
      { name: "SMK Negeri 2 Surabaya", loc: "East Java", type: "SMK" as const, color: "bg-primary-fixed text-primary" },
      { name: "Politeknik Manufaktur", loc: "Jawa Barat", type: "VOC" as const, color: "bg-tertiary-fixed text-on-tertiary-container" },
      { name: "SMK Telkom Sandhy Putra", loc: "Medan", type: "SMK" as const, color: "bg-primary-fixed text-primary" }
    ];
    const programs = [
      "AI in Production Bootcamp", 
      "Embedded Systems Workshop", 
      "PLC Automation Course", 
      "Cloud Infrastructure Internship"
    ];

    const randomSchool = schools[Math.floor(Math.random() * schools.length)];
    const randomProgram = programs[Math.floor(Math.random() * programs.length)];

    const newInq: InquiryItem = {
      id: `inq-${Date.now()}`,
      school: randomSchool.name,
      location: randomSchool.loc,
      typeText: randomSchool.type,
      logoColorClass: randomSchool.color,
      programType: randomProgram,
      dateReceived: new Date().toLocaleDateString("en-US", { month: 'short', day: '2-digit', year: 'numeric' }),
      status: "Pending"
    };

    setInquiries(prev => [newInq, ...prev]);
    showToast(`Proposal baru masuk dari ${newInq.school}!`, "success");
  };

  const updateInquiryStatus = (id: string, schoolName: string, nextStatus: InquiryItem["status"]) => {
    setInquiries(prev => prev.map(inq => 
      inq.id === id ? { ...inq, status: nextStatus } : inq
    ));
    setActionMenuOpenId(null);
    
    if (nextStatus === "Approved") {
      // Auto increment active programs
      setActivePrograms(p => p + 1);
      showToast(`Kerja sama dengan ${schoolName} berhasil DISETUJUI!`, "success");
    } else if (nextStatus === "Declined") {
      showToast(`Permintaan kolaborasi dari ${schoolName} ditolak.`, "error");
    } else {
      showToast(`Status proposal ${schoolName} diubah ke ${nextStatus}.`, "info");
    }
  };

  const incrementProgress = (id: string, title: string, currentVal: number) => {
    if (currentVal >= 100) {
      showToast(`Program "${title}" sudah selesai 100%!`, "info");
      return;
    }
    const nextVal = Math.min(100, currentVal + 5);
    setTrainingInsights(prev => prev.map(tr => 
      tr.id === id ? { ...tr, progress: nextVal } : tr
    ));
    showToast(`Progres "${title}" dinaikkan ke ${nextVal}%!`, "success");
  };

  // --- Filtering Logic ---
  const filteredInquiries = inquiries.filter(inq => 
    inq.school.toLowerCase().includes(searchQuery.toLowerCase()) || 
    inq.programType.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inq.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-stack-lg animate-fadeIn relative">
      {/* Toast Feedbacks Overlay */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[110] flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-lg animate-scaleIn transition-all duration-300 ${
          toast.type === "success" 
            ? "bg-[#e8f5e9] border-[#a5d6a7] text-[#2e7d32]" 
            : toast.type === "error" 
              ? "bg-[#ffebee] border-[#ffcdd2] text-[#c62828]" 
              : "bg-surface-container-high border-outline text-primary"
        }`}>
          <span className="material-symbols-outlined text-[20px]">
            {toast.type === "success" ? "check_circle" : toast.type === "error" ? "error" : "info"}
          </span>
          <div className="text-sm font-semibold">{toast.message}</div>
        </div>
      )}

      {/* Header Title Section */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h2 className="text-headline-lg font-headline-lg text-primary font-black tracking-tight">Industry Dashboard</h2>
          <p className="text-body-lg text-on-surface-variant font-medium">Overview of vocational partnerships and program engagement for PT Tech Solution Indonesia.</p>
        </div>
        <button 
          onClick={simulateNewInquiry}
          className="bg-primary text-on-primary px-5 py-2.5 rounded-xl font-label-md text-sm font-bold flex items-center gap-2 hover:bg-secondary transition-all active:scale-[0.98] cursor-pointer shadow-xs self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">add_circle</span>
          Simulate Proposal
        </button>
      </div>

      {/* Bento Grid Stats Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {/* Card 1: Active Programs */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-primary-fixed rounded-lg text-primary">
              <span className="material-symbols-outlined block text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>assignment_turned_in</span>
            </div>
            <span className="text-xs font-bold text-secondary bg-secondary-fixed/50 px-2 py-0.5 rounded-full">+2 this month</span>
          </div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Active Programs</p>
          <div className="flex items-center gap-4 mt-1.5">
            <h3 className="text-display-lg font-display-lg text-primary font-black">{activePrograms}</h3>
            <div className="flex gap-1">
              <button 
                onClick={() => setActivePrograms(p => Math.max(0, p - 1))}
                className="w-7 h-7 rounded border border-outline-variant flex items-center justify-center font-bold hover:bg-surface-container-high active:scale-90 cursor-pointer text-xs"
              >
                -
              </button>
              <button 
                onClick={() => setActivePrograms(p => p + 1)}
                className="w-7 h-7 rounded border border-outline-variant flex items-center justify-center font-bold hover:bg-surface-container-high active:scale-90 cursor-pointer text-xs"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Card 2: Internship Slots */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-secondary-fixed rounded-lg text-secondary">
              <span className="material-symbols-outlined block text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>work</span>
            </div>
            <span className="text-xs font-bold text-on-surface-variant">85% occupied</span>
          </div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Internship Slots</p>
          <div className="flex items-center gap-4 mt-1.5">
            <h3 className="text-display-lg font-display-lg text-primary font-black">{internshipSlots}</h3>
            <div className="flex gap-1">
              <button 
                onClick={() => {
                  setInternshipSlots(s => Math.max(0, s - 1));
                  showToast("Slot magang dikurangi.", "info");
                }}
                className="w-7 h-7 rounded border border-outline-variant flex items-center justify-center font-bold hover:bg-surface-container-high active:scale-90 cursor-pointer text-xs"
              >
                -
              </button>
              <button 
                onClick={() => {
                  setInternshipSlots(s => s + 1);
                  showToast("Slot magang ditambahkan!", "success");
                }}
                className="w-7 h-7 rounded border border-outline-variant flex items-center justify-center font-bold hover:bg-surface-container-high active:scale-90 cursor-pointer text-xs"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Card 3: Collaboration Requests */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-tertiary-fixed rounded-lg text-on-tertiary-fixed-variant">
              <span className="material-symbols-outlined block text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>handshake</span>
            </div>
            <span className="px-2 py-0.5 bg-error-container text-on-error-container text-[9px] font-black rounded uppercase animate-pulse">Urgent</span>
          </div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Collaboration Requests</p>
          <h3 className="text-display-lg font-display-lg text-primary font-black mt-1.5">{filteredInquiries.length + 4}</h3>
        </div>

        {/* Card 4: Program Engagement */}
        <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2.5 bg-surface-container-high rounded-lg text-on-surface-variant">
              <span className="material-symbols-outlined block text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
            </div>
            <span className="text-xs font-bold text-green-600">↑ 12%</span>
          </div>
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Program Engagement</p>
          <div className="flex items-center gap-4 mt-1.5">
            <h3 className="text-display-lg font-display-lg text-primary font-black">{engagement}</h3>
            <div className="flex gap-1">
              <button 
                onClick={() => setEngagement(e => Math.max(0, e - 10))}
                className="w-7 h-7 rounded border border-outline-variant flex items-center justify-center font-bold hover:bg-surface-container-high active:scale-90 cursor-pointer text-xs"
              >
                -
              </button>
              <button 
                onClick={() => setEngagement(e => e + 10)}
                className="w-7 h-7 rounded border border-outline-variant flex items-center justify-center font-bold hover:bg-surface-container-high active:scale-90 cursor-pointer text-xs"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Col: Collaboration Inquiries Table */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="p-6 border-b border-outline-variant flex justify-between items-center">
              <h3 className="text-headline-md font-headline-md text-primary font-black">Collaboration Inquiries</h3>
              <button 
                onClick={() => showToast("Membuka rute manajemen seluruh proposal kerja sama...", "info")}
                className="text-label-md font-label-md text-secondary hover:underline font-bold text-sm cursor-pointer"
              >
                View All Inquiries
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-surface-container-low border-b border-outline-variant">
                  <tr className="text-on-surface-variant font-label-md text-xs uppercase tracking-wider font-bold">
                    <th className="px-6 py-4">School / Institution</th>
                    <th className="px-6 py-4">Program Type</th>
                    <th className="px-6 py-4">Date Received</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant text-sm font-semibold">
                  {filteredInquiries.length > 0 ? (
                    filteredInquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-surface transition-colors duration-150">
                        {/* School */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded flex items-center justify-center font-extrabold text-[10px] shadow-xs ${inq.logoColorClass}`}>
                              {inq.typeText}
                            </div>
                            <div>
                              <p className="text-primary font-bold text-sm leading-snug">{inq.school}</p>
                              <p className="text-caption text-on-surface-variant text-xs mt-0.5">{inq.location}</p>
                            </div>
                          </div>
                        </td>

                        {/* Program */}
                        <td className="px-6 py-4 text-on-surface text-sm font-medium">{inq.programType}</td>

                        {/* Date */}
                        <td className="px-6 py-4 text-on-surface-variant text-sm font-medium">{inq.dateReceived}</td>

                        {/* Status badge */}
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider border ${
                            inq.status === "Approved"
                              ? "bg-green-100 text-green-700 border-green-200"
                              : inq.status === "Declined"
                                ? "bg-red-100 text-red-700 border-red-200"
                                : inq.status === "Reviewing" || inq.status === "Negotiation"
                                  ? "bg-secondary-fixed text-on-secondary-fixed-variant border-[#c6e7ff]/30"
                                  : "bg-surface-container-high text-on-surface-variant border-outline-variant"
                          }`}>
                            {inq.status}
                          </span>
                        </td>

                        {/* Dropdown Action Menu */}
                        <td className="px-6 py-4 text-center relative" onClick={(e) => e.stopPropagation()}>
                          <button 
                            onClick={() => setActionMenuOpenId(actionMenuOpenId === inq.id ? null : inq.id)}
                            className="text-secondary hover:text-on-secondary-fixed-variant transition-colors p-1 rounded-full hover:bg-surface-container-high cursor-pointer"
                          >
                            <span className="material-symbols-outlined block text-[20px]">more_vert</span>
                          </button>

                          {/* Floating menu */}
                          {actionMenuOpenId === inq.id && (
                            <div 
                              ref={dropdownRef}
                              className="absolute right-6 top-12 w-40 bg-surface rounded-xl border border-outline-variant shadow-lg z-[60] py-1.5 animate-scaleIn text-left text-xs font-bold text-primary font-body-md"
                            >
                              <button 
                                onClick={() => updateInquiryStatus(inq.id, inq.school, "Reviewing")}
                                className="w-full px-4 py-2 hover:bg-surface-container-high text-left cursor-pointer transition-colors"
                              >
                                Mark Reviewing
                              </button>
                              <button 
                                onClick={() => updateInquiryStatus(inq.id, inq.school, "Negotiation")}
                                className="w-full px-4 py-2 hover:bg-surface-container-high text-left cursor-pointer transition-colors"
                              >
                                Mark Negotiation
                              </button>
                              <div className="h-[1px] bg-outline-variant/40 my-1"></div>
                              <button 
                                onClick={() => updateInquiryStatus(inq.id, inq.school, "Approved")}
                                className="w-full px-4 py-2 hover:bg-green-50 text-green-700 text-left cursor-pointer transition-colors"
                              >
                                Approve Proposal
                              </button>
                              <button 
                                onClick={() => updateInquiryStatus(inq.id, inq.school, "Declined")}
                                className="w-full px-4 py-2 hover:bg-red-50 text-error text-left cursor-pointer transition-colors"
                              >
                                Decline Proposal
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant font-medium text-sm">
                        <div className="flex flex-col items-center gap-2">
                          <span className="material-symbols-outlined text-4xl text-outline-variant">school</span>
                          <span>No inquiries match the search criteria.</span>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Simple search indicator footer */}
          {searchQuery && (
            <div className="px-6 py-3.5 bg-surface-container text-xs text-on-surface-variant font-bold border-t border-outline-variant flex justify-between items-center">
              <span>Filtering for &quot;{searchQuery}&quot;</span>
              <button 
                onClick={() => {
                  setSearchQuery("");
                  showToast("Pencarian direset", "info");
                }}
                className="text-secondary hover:underline cursor-pointer"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>

        {/* Right Col: Training Insights */}
        <div className="bg-white rounded-xl border border-outline-variant shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-headline-md font-headline-md text-primary font-black mb-6">Training Insights</h3>
            
            <div className="space-y-8">
              {trainingInsights.map((insight) => (
                <div 
                  key={insight.id} 
                  className="group cursor-pointer"
                  onClick={() => incrementProgress(insight.id, insight.title, insight.progress)}
                  title="Klik untuk menaikkan progres program (+5%)"
                >
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-body-md font-bold text-on-surface group-hover:text-secondary transition-colors text-sm">{insight.title}</p>
                    <span className="text-label-md text-secondary font-bold text-xs">{insight.progress}% Complete</span>
                  </div>
                  
                  {/* Progress bar container */}
                  <div className="w-full bg-surface-container-low h-2.5 rounded-full overflow-hidden border border-outline-variant/10">
                    <div 
                      className="bg-secondary h-full rounded-full transition-all duration-300 group-hover:brightness-95" 
                      style={{ width: `${insight.progress}%` }}
                    ></div>
                  </div>
                  
                  <p className="mt-2 text-caption text-on-surface-variant text-xs font-semibold flex justify-between">
                    <span>{insight.students} Students Enrolled</span>
                    <span className="text-secondary font-bold">{insight.timeLeft}</span>
                  </p>
                </div>
              ))}

              {/* Upcoming Milestones */}
              <div className="pt-6 border-t border-outline-variant">
                <h4 className="text-xs font-bold text-on-surface-variant mb-4 uppercase tracking-wider">Upcoming Milestones</h4>
                <div className="flex gap-4 items-start bg-surface-container-low/40 p-3 rounded-lg border border-outline-variant/30 hover:bg-surface transition-colors cursor-pointer">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed-variant">
                    <span className="material-symbols-outlined block text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>event</span>
                  </div>
                  <div>
                    <p className="text-body-md font-bold text-on-surface text-sm">Certification Exam</p>
                    <p className="text-caption text-on-surface-variant text-xs mt-0.5 font-semibold">Oct 30 - Industrial Automation Batch 4</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => showToast("Membuka laporan analitik program training lengkap...", "success")}
            className="mt-10 w-full py-3 border-2 border-secondary text-secondary rounded-lg font-bold hover:bg-secondary-container transition-all active:scale-[0.98] cursor-pointer text-sm shadow-2xs"
          >
            View Full Report
          </button>
        </div>
      </div>
    </div>
  );
}
