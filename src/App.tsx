import React, { useState } from 'react';
import { 
  LayoutDashboard, CalendarDays, Users, CheckSquare, BarChart3, Settings, 
  Bell, Search, Plus, ArrowLeft, Share, Bookmark, MapPin, Clock, Info, 
  Zap, ChevronRight, ChevronLeft, MoreVertical, Camera, Image as ImageIcon,
  CheckCircle2, Timer, FileText, Construction, Utensils
} from 'lucide-react';

// --- Mock Data & Constants ---
const AVATARS = {
  alex: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXIeFI-jTKLsf33HLu4wce5qW--kamP2nLGcYkTmdB3AlK-Aj_YomHyb9Io_ZRxrTQcmd3Zq6eUsb63_SLTNyq5g1VZ8Bw5gGWKIsyyBoctukPrFkQmUQGcXmHernRVekfH5t_5qrAZsQIGWJEmQ0SNnmtP7kL2QIc-egH_T_XdVdKdhNb1mSRKaLX4ig2xzAMPCxgwqWNoJAmdgprJml0_hzeQWjvpnyKRoLfh6vqb1eNemUvLDOlpGunxn_7F8HjQZD9FuZ3FaUv",
  sarah: "https://lh3.googleusercontent.com/aida-public/AB6AXuAfcCKO4H53Zza2b0KiHNRp4apY08tBxLidqmrwsFSQv0uZw6PiIe5AYicg1_AyMhz49u3VGCcBaEe42Y6u9AyEAb_USDT2eNKo04TeCaawUm4J3cwOtSDBmQn_kiFUUZAZ0B1exVApZ1qro7Hw9dR5P3Qrr15f_nNm9XYsK07i4rYIBYt96LKGgjtDckzAZR1-6s-gIwHRdR3D1dr_7kamRXJa7x2LWIWEyaN5NS8j5-rjyvpG7fF0I0DqWmlX4mJPk6DcYhM1MWql",
  marcus: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkM0T6zDZFaXg-erqzHubcO_tPju3W9x6FP-cehRFqQxh_QBVXXviHUUPlz2Jz8pGfHYkEAZZQ0qiltte9lcIPnKzD08WruiVlCYtFvEzuDEhe-4VssQA5Vx6tJE0ZjCpiKjjBP-OQa7bAuReSqwMP6mV2xeq_Z939KIys9RPFxxhuX0osPN60zC4I7S9VGxoJMF2XCDA16TkJPGZS-yIM0gamljXOq4YznFK5EtMjNrxRCYgAWCRsCntl4eQUtvg7R43ZBZIBiJ8R",
  map: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-cZWo6qkko5lIYbAlzjehvnI7FvmA1z2e8dQLW_oueZV4hDVReIdnPSlvWVS0hitLms7qMToQI9AvpjS_a0A4nR8egxP-gA3DgW8g56AfJZg1bs_sOcmr6l7z9u8MBthS3n4ozpGWH6ljFMohJK7wxVEFe5wWawI7UGUA526kTU1f8zIp3q-ts66cgVZd62K3T7FH12spueBSwreyem-1Z1P0MLILxRV_tje09qMBgkvvMD9eqv3BrWYa2z_8pM6v9C9pgATx9GMR",
  taskImg: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5AQokY5Si8c56Rm9XoO4Zlwero7PBWwjUxiPb3iaTgFaa1tEcvzaXUv6EEmhsVg7QjCXcEDYfFn9XOic0kgR71ZEDHPTzL3dNzbDkrZYHtjznRkvFAlCRkK2D1-KtxuO30tdZiTUfnB9wkvVrobBpxc9qTcxMeXXWNXegiP1K0JPAkXN4h0YjOsVhPzbNpOkAlhKC5lPs7fMytTnjYS8PhpQVcxu2gp2-SsCXn_b68smU4cc6uxZ-Or5g5FoZKH4alathUZA1qVIu"
};

// --- Sub-Components ---

const AdminDashboard = () => (
  <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline">Enterprise Dashboard</h1>
        <p className="text-slate-500 mt-1 font-medium">Real-time operational overview for <span className="text-indigo-600 font-bold">Main Branch Office</span></p>
      </div>
      <div className="flex items-center gap-3">
        <div className="bg-slate-100 px-4 py-2 rounded-lg flex items-center gap-2">
          <CalendarDays className="text-indigo-600 w-4 h-4" />
          <span className="text-sm font-bold text-slate-900">Oct 24 - Oct 30, 2023</span>
        </div>
        <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors flex items-center gap-2">
          Export Report
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {[
        { title: "Active Shifts", value: "42", badge: "+12%", badgeColor: "text-emerald-600 bg-emerald-50", icon: <Clock className="w-5 h-5" />, iconBg: "bg-indigo-50 text-indigo-600" },
        { title: "Total Staff On-Site", value: "128", badge: "Stable", badgeColor: "text-slate-500 bg-slate-100", icon: <Users className="w-5 h-5" />, iconBg: "bg-indigo-50 text-indigo-600" },
        { title: "Pending Requests", value: "15", badge: "Urgent", badgeColor: "text-rose-600 bg-rose-50", icon: <FileText className="w-5 h-5" />, iconBg: "bg-fuchsia-50 text-fuchsia-600" },
        { title: "Projected Labor Cost", value: "$12,450", badge: "Forecast", badgeColor: "text-indigo-600 bg-indigo-50", icon: <BarChart3 className="w-5 h-5" />, iconBg: "bg-indigo-50 text-indigo-600" },
      ].map((stat, i) => (
        <div key={i} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow group">
          <div className="flex items-start justify-between">
            <div className={`p-2 rounded-lg group-hover:scale-110 transition-transform ${stat.iconBg}`}>
              {stat.icon}
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.badgeColor}`}>{stat.badge}</span>
          </div>
          <div className="mt-4">
            <h3 className="text-slate-500 text-sm font-semibold">{stat.title}</h3>
            <p className="text-3xl font-extrabold mt-1 text-slate-900">{stat.value}</p>
          </div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <CalendarDays className="text-indigo-600 w-5 h-5" />
              Weekly Schedule Highlights
            </h2>
            <button className="text-indigo-600 text-sm font-bold hover:underline">View Full Calendar</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="border-b border-slate-100">
                <tr>
                  <th className="pb-4 font-headline text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Shift Detail</th>
                  <th className="pb-4 font-headline text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Assigned To</th>
                  <th className="pb-4 font-headline text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Time Slot</th>
                  <th className="pb-4 font-headline text-xs font-bold text-slate-500 uppercase tracking-widest px-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                <tr className="hover:bg-slate-50 transition-colors group">
                  <td className="py-5 px-2">
                    <p className="font-bold text-slate-900 text-sm">Main Front Desk</p>
                    <p className="text-xs text-slate-500">Admin HQ</p>
                  </td>
                  <td className="py-5 px-2">
                    <div className="flex items-center gap-2">
                      <img src={AVATARS.sarah} alt="Sarah" className="w-6 h-6 rounded-full" />
                      <span className="text-sm font-medium text-slate-900">Sarah Miller</span>
                    </div>
                  </td>
                  <td className="py-5 px-2">
                    <span className="text-sm text-slate-900 font-medium">08:00 AM - 04:00 PM</span>
                  </td>
                  <td className="py-5 px-2">
                    <span className="bg-indigo-50 text-indigo-600 text-[10px] font-bold px-2 py-1 rounded-full">UPCOMING</span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors group">
                  <td className="py-5 px-2">
                    <p className="font-bold text-slate-900 text-sm">Logistics Supervisor</p>
                    <p className="text-xs text-slate-500">Warehouse B</p>
                  </td>
                  <td className="py-5 px-2">
                    <div className="flex items-center gap-2">
                      <img src={AVATARS.marcus} alt="Marcus" className="w-6 h-6 rounded-full" />
                      <span className="text-sm font-medium text-slate-900">Marcus Chen</span>
                    </div>
                  </td>
                  <td className="py-5 px-2">
                    <span className="text-sm text-slate-900 font-medium">10:00 PM - 06:00 AM</span>
                  </td>
                  <td className="py-5 px-2">
                    <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded-full">ONGOING</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-slate-50 border-2 border-dashed border-fuchsia-200 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-full bg-fuchsia-100 flex items-center justify-center text-fuchsia-600 shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="font-headline font-extrabold text-fuchsia-900">Smart Scheduling Optimization</h3>
            <p className="text-sm text-fuchsia-800/80 mt-1">OptiShift AI detected a potential 2-hour gap in the North Wing for Saturday. We've identified 3 available staff members with matching skills.</p>
          </div>
          <button className="bg-fuchsia-600 text-white px-6 py-2 rounded-lg font-bold text-sm shadow-sm hover:bg-fuchsia-700 active:scale-95 transition-all">Review Suggestions</button>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Bell className="text-rose-500 w-5 h-5" />
              System Alerts
            </h2>
            <span className="w-6 h-6 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center text-xs font-bold">3</span>
          </div>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-rose-50 border-l-4 border-rose-500">
              <div className="flex gap-3">
                <Info className="text-rose-500 w-5 h-5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-rose-900">Shift Gap Detected</h4>
                  <p className="text-xs text-rose-800/80 mt-1">Main Hall lacks coverage for the 02:00 PM shift today.</p>
                  <div className="flex gap-3 mt-3">
                    <button className="text-xs font-bold text-rose-600 hover:underline">Assign Now</button>
                    <button className="text-xs font-bold text-slate-500 hover:underline">Dismiss</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-slate-50">
              <div className="flex gap-3">
                <Users className="text-indigo-600 w-5 h-5 shrink-0" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Pending Leave Approval</h4>
                  <p className="text-xs text-slate-500 mt-1">Sarah Miller requested 2 days off starting Oct 28.</p>
                  <div className="flex gap-3 mt-3">
                    <button className="text-xs font-bold text-indigo-600 hover:underline">Review Request</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button className="w-full mt-6 py-3 bg-slate-50 text-slate-600 text-sm font-bold rounded-lg hover:bg-slate-100 transition-colors">
            View All Notifications
          </button>
        </div>
      </div>
    </div>
  </div>
);

const Planner = () => (
  <div className="flex-1 p-8 flex gap-8 overflow-hidden h-full">
    <div className="flex-1 flex flex-col gap-6 overflow-hidden">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button className="px-4 py-1.5 text-xs font-bold bg-white shadow-sm rounded-md text-indigo-600">7 Days</button>
            <button className="px-4 py-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors">Month</button>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors"><ChevronLeft className="w-4 h-4" /></button>
            <span className="text-sm font-bold font-headline text-slate-900">Oct 23 - Oct 29, 2023</span>
            <button className="p-1.5 hover:bg-slate-200 rounded-lg transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
        <button className="px-6 py-2.5 bg-gradient-to-br from-indigo-600 to-indigo-400 text-white rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-2 font-bold tracking-tight active:scale-95 transition-transform">
          <Zap className="w-5 h-5" /> Generate AI Schedule
        </button>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col overflow-hidden relative">
        <div className="flex border-b border-slate-100 bg-slate-50/50">
          <div className="w-48 p-4 shrink-0 text-xs font-bold uppercase tracking-widest text-slate-400">Team Member</div>
          <div className="flex-1 flex">
            {['MON 23', 'TUE 24', 'WED 25', 'THU 26', 'FRI 27', 'SAT 28', 'SUN 29'].map((day, i) => (
              <div key={i} className={`flex-1 p-4 text-center border-l border-slate-100 ${i === 3 ? 'text-indigo-600' : 'text-slate-900'}`}>
                <p className="text-[10px] font-bold text-slate-400">{day.split(' ')[0]}</p>
                <p className="text-sm font-extrabold">{day.split(' ')[1]}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {/* Row 1 */}
          <div className="flex min-h-[100px] border-b border-slate-100 group">
            <div className="w-48 p-4 flex items-center gap-3 shrink-0 bg-white sticky left-0 z-10 group-hover:bg-slate-50 transition-colors">
              <img src={AVATARS.marcus} alt="Marcus" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-sm font-bold leading-none text-slate-900">Marcus Chen</p>
                <p className="text-[10px] font-medium text-slate-500 mt-1">Lead Developer</p>
              </div>
            </div>
            <div className="flex-1 flex relative items-center border-l border-slate-100">
              <div className="absolute left-[5%] w-[18%] h-16 bg-white border border-slate-100 rounded-xl shadow-md p-3 flex flex-col justify-between cursor-grab hover:-translate-y-0.5 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-indigo-600">09:00 - 17:00</span>
                  <MoreVertical className="w-3 h-3 text-slate-300" />
                </div>
                <div className="px-1.5 py-0.5 bg-indigo-50 text-indigo-600 text-[9px] font-bold rounded uppercase w-fit">Dev</div>
              </div>
            </div>
          </div>
          {/* Row 2 */}
          <div className="flex min-h-[100px] border-b border-slate-100 group bg-slate-50/50">
            <div className="w-48 p-4 flex items-center gap-3 shrink-0 bg-slate-50/50 sticky left-0 z-10 group-hover:bg-slate-100 transition-colors">
              <img src={AVATARS.sarah} alt="Elena" className="w-10 h-10 rounded-full object-cover" />
              <div>
                <p className="text-sm font-bold leading-none text-slate-900">Elena Rodriguez</p>
                <p className="text-[10px] font-medium text-slate-500 mt-1">UX Designer</p>
              </div>
            </div>
            <div className="flex-1 flex relative items-center border-l border-slate-100">
              <div className="absolute left-[32%] w-[25%] h-16 bg-fuchsia-50/50 border border-fuchsia-200 border-dashed rounded-xl p-3 flex flex-col justify-between cursor-pointer hover:bg-fuchsia-50 transition-all">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-1 text-fuchsia-600">
                    <Zap className="w-3 h-3" />
                    <span className="text-[10px] font-bold">AI Recommended</span>
                  </div>
                  <span className="text-[10px] font-bold text-fuchsia-600">10:00 - 18:00</span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="text-[9px] font-bold text-fuchsia-600 bg-white px-2 py-0.5 rounded shadow-sm hover:bg-fuchsia-600 hover:text-white transition-colors">Accept</button>
                  <button className="text-[9px] font-bold text-slate-400 hover:text-rose-500 transition-colors">Dismiss</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <aside className="w-80 flex flex-col gap-6">
      <div className="bg-slate-50 rounded-2xl p-6 flex flex-col gap-4">
        <h3 className="font-headline font-bold text-sm flex items-center gap-2 text-slate-900">
          <Settings className="text-indigo-600 w-5 h-5" /> Smart Filters
        </h3>
        <div className="space-y-4">
          <div>
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-2">Required Skills</label>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-full cursor-pointer">React</span>
              <span className="px-3 py-1.5 bg-white text-slate-600 text-xs font-bold rounded-full hover:bg-indigo-50 transition-colors cursor-pointer shadow-sm">UI Design</span>
              <span className="px-3 py-1.5 bg-white text-slate-600 text-xs font-bold rounded-full hover:bg-indigo-50 transition-colors cursor-pointer shadow-sm">AWS</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1 bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-6 pb-4 flex justify-between items-center">
          <h3 className="font-headline font-bold text-sm text-slate-900">Available Staff</h3>
          <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-50 rounded text-indigo-600">12 Ready</span>
        </div>
        <div className="flex-1 overflow-y-auto p-6 pt-0 space-y-4">
          {[
            { name: "Liam Wilson", hours: "40h", img: AVATARS.alex, status: "bg-green-500" },
            { name: "Sarah Oh", hours: "20h", img: AVATARS.sarah, status: "bg-green-500" },
            { name: "David Bek", hours: "32h", img: AVATARS.marcus, status: "bg-amber-400" },
          ].map((staff, i) => (
            <div key={i} className="group flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-grab">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img src={staff.img} alt={staff.name} className="w-10 h-10 rounded-full object-cover" />
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 ${staff.status} border-2 border-white rounded-full`}></div>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{staff.name}</p>
                  <p className="text-[10px] text-slate-500">{staff.hours} / week</p>
                </div>
              </div>
              <Plus className="w-5 h-5 text-slate-300 group-hover:text-indigo-600 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </aside>
  </div>
);

const EmployeeHome = () => (
  <div className="pt-6 px-4 space-y-6 max-w-md mx-auto">
    <section className="flex flex-col gap-4">
      <div>
        <h1 className="font-headline text-2xl font-bold tracking-tight text-slate-900">Hello, Jordan</h1>
        <p className="text-slate-500 text-sm">Wednesday, Oct 25</p>
      </div>
      <button className="bg-gradient-to-br from-indigo-600 to-indigo-400 w-full py-5 rounded-xl flex items-center justify-center gap-3 text-white shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-transform">
        <Timer className="w-6 h-6" />
        <span className="font-headline font-bold text-lg tracking-wide">Clock In</span>
      </button>
    </section>

    <section className="bg-white p-5 rounded-xl shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <span className="text-xs font-bold font-headline text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2 py-1 rounded">Next Shift</span>
        <div className="flex items-center text-fuchsia-600 gap-1">
          <Zap className="w-3 h-3" />
          <span className="text-[10px] font-bold uppercase">AI Confirmed</span>
        </div>
      </div>
      <div className="flex gap-4 items-center mb-5">
        <div className="bg-slate-50 w-14 h-14 rounded-lg flex flex-col items-center justify-center border-l-4 border-indigo-600">
          <span className="text-sm font-bold text-slate-900">14</span>
          <span className="text-[10px] uppercase font-bold text-slate-500">Oct</span>
        </div>
        <div>
          <h3 className="font-bold text-lg text-slate-900">09:00 AM - 05:30 PM</h3>
          <p className="text-slate-500 text-sm font-medium">Senior Shift Supervisor</p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg mb-4">
        <MapPin className="text-indigo-600 w-5 h-5" />
        <div className="flex-1">
          <p className="text-xs text-slate-500 leading-none mb-1">Location</p>
          <p className="text-sm font-semibold text-slate-900">North Warehouse - Gate 4</p>
        </div>
        <button className="bg-white px-4 py-2 rounded-lg text-xs font-bold text-indigo-600 shadow-sm active:bg-slate-100 transition-colors">
          Navigate
        </button>
      </div>
    </section>

    <section className="grid grid-cols-2 gap-4">
      <div className="bg-slate-50 p-4 rounded-xl flex flex-col justify-between aspect-square">
        <CheckSquare className="text-fuchsia-600 w-6 h-6" />
        <div>
          <p className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Today's Tasks</p>
          <h4 className="text-2xl font-bold font-headline text-slate-900">3 <span className="text-sm text-slate-500 font-medium">of 5</span></h4>
        </div>
      </div>
      <div className="bg-indigo-50/50 p-4 rounded-xl flex flex-col justify-between aspect-square">
        <BarChart3 className="text-indigo-600 w-6 h-6" />
        <div>
          <p className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Earned This Week</p>
          <h4 className="text-2xl font-bold font-headline text-slate-900">$842</h4>
        </div>
      </div>
    </section>
  </div>
);

const Marketplace = () => (
  <div className="pt-6 px-4 space-y-6 max-w-2xl mx-auto">
    <header className="mb-8">
      <div className="flex justify-between items-end mb-6">
        <div>
          <p className="font-headline text-slate-500 font-semibold text-sm tracking-wider mb-1">MARKETPLACE</p>
          <h2 className="font-headline text-3xl font-extrabold text-slate-900 leading-tight">Open Shifts</h2>
        </div>
        <button className="flex items-center gap-2 bg-slate-100 text-indigo-600 font-semibold px-4 py-2 rounded-xl active:scale-95 transition-transform hover:bg-slate-200">
          <Settings className="w-5 h-5" />
          <span className="text-sm font-label">Filters</span>
        </button>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        <div className="flex-shrink-0 bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" /> All Types
        </div>
        <div className="flex-shrink-0 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-full text-sm font-semibold">Hospitality</div>
        <div className="flex-shrink-0 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-full text-sm font-semibold">Construction</div>
      </div>
    </header>

    <section className="space-y-6">
      <article className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 relative overflow-hidden group">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-fuchsia-50 flex items-center justify-center text-fuchsia-600">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-slate-900 text-lg">Senior Bartender</h3>
              <p className="text-xs font-label text-slate-500 font-medium">The Glass House • 4.8★</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-indigo-600 font-headline font-extrabold text-xl">$32.50<span className="text-xs font-medium text-slate-500">/hr</span></p>
            <p className="text-[10px] text-fuchsia-600 font-bold tracking-widest">+ BONUSES</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-slate-500">
            <CalendarDays className="w-4 h-4" />
            <span className="text-xs font-medium">Fri, Oct 24</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-medium">18:00 - 02:00</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500 col-span-2">
            <MapPin className="w-4 h-4" />
            <span className="text-xs font-medium">Downtown Arts District, NY</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex -space-x-2">
            <img src={AVATARS.alex} alt="" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
            <img src={AVATARS.sarah} alt="" className="w-7 h-7 rounded-full border-2 border-white object-cover" />
            <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">12+</div>
          </div>
          <button className="bg-gradient-to-br from-indigo-600 to-indigo-400 text-white px-6 py-2.5 rounded-xl font-headline font-bold text-sm active:scale-95 transition-all shadow-md">
            Bid Now
          </button>
        </div>
      </article>

      <article className="bg-indigo-50/30 rounded-2xl p-5 shadow-sm border border-indigo-100 relative overflow-hidden group">
        <div className="absolute top-0 right-0 px-3 py-1 bg-rose-100 text-rose-700 rounded-bl-xl text-[10px] font-black uppercase tracking-widest">
          Urgent Need
        </div>
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
              <Construction className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-headline font-bold text-slate-900 text-lg">Stuccoist</h3>
              <p className="text-xs font-label text-slate-500 font-medium">Skyline Developers</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-indigo-600 font-headline font-extrabold text-xl">$45.00<span className="text-xs font-medium text-slate-500">/hr</span></p>
            <p className="text-[10px] text-rose-600 font-bold tracking-widest">BOOSTED RATE</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-slate-500">
            <CalendarDays className="w-4 h-4" />
            <span className="text-xs font-medium">Sat, Oct 25</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-medium">07:00 - 15:30</span>
          </div>
          <div className="flex items-center gap-2 text-slate-500 col-span-2">
            <MapPin className="w-4 h-4" />
            <span className="text-xs font-medium">Port Waterfront Site, Block B</span>
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-indigo-100/50">
          <div className="flex items-center gap-2">
            <Info className="text-fuchsia-600 w-4 h-4" />
            <span className="text-[10px] font-semibold text-fuchsia-700 uppercase">Safety Cert Required</span>
          </div>
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-headline font-bold text-sm active:scale-95 transition-all">
            Apply
          </button>
        </div>
      </article>
    </section>
  </div>
);

const TaskExecution = () => (
  <div className="pt-6 px-4 space-y-8 max-w-md mx-auto">
    <section className="relative overflow-hidden bg-white rounded-xl p-5 shadow-sm border border-slate-100">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16"></div>
      <div className="flex justify-between items-start relative z-10">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">Current Task</p>
          <h2 className="font-headline text-xl font-bold text-slate-900">Floor Surface Prep</h2>
        </div>
        <div className="bg-fuchsia-50 text-fuchsia-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight">
          Smart Suggestion: AI
        </div>
      </div>
      <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
        <div className="flex items-center gap-1.5">
          <MapPin className="w-4 h-4" />
          <span>Zone B-12</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-4 h-4" />
          <span>Est. 45m</span>
        </div>
      </div>
    </section>

    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-headline text-sm font-extrabold uppercase tracking-widest text-slate-500">Execution Checklist</h3>
        <span className="text-xs font-bold text-indigo-600">2 / 5 Complete</span>
      </div>
      
      <div className="group bg-white rounded-xl p-1 transition-all shadow-sm">
        <div className="flex items-center gap-4 p-4 border-2 border-indigo-600 rounded-xl bg-white shadow-md">
          <div className="relative flex-shrink-0">
            <input type="checkbox" className="w-6 h-6 rounded-md border-slate-300 text-indigo-600 focus:ring-indigo-600 focus:ring-offset-0" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">Step 3: Apply industrial bonding agent</p>
            <p className="text-xs text-slate-500 mt-0.5">Required for warranty compliance</p>
          </div>
          <button className="flex flex-col items-center gap-1 text-indigo-600 active:scale-90 transition-transform">
            <Camera className="w-8 h-8 p-1.5 bg-indigo-50 rounded-lg" />
            <span className="text-[9px] font-bold uppercase">Proof</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
          <div className="flex-shrink-0">
            <div className="w-6 h-6 rounded-md border-2 border-slate-300"></div>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-900">Step 4: Layout primary aggregate tiles</p>
          </div>
          <Camera className="w-5 h-5 text-slate-400" />
        </div>
      </div>

      <div className="pt-4 pb-2">
        <div className="h-px bg-slate-200 w-full mb-4"></div>
        <h3 className="font-headline text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Completed Steps</h3>
      </div>

      <div className="space-y-3 opacity-60">
        <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-xl">
          <div className="flex-shrink-0">
            <CheckCircle2 className="w-6 h-6 text-indigo-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-slate-900 line-through">Step 1: Prep surface and debris removal</p>
          </div>
          <div className="w-8 h-8 rounded-md overflow-hidden bg-slate-200">
            <img src={AVATARS.taskImg} alt="Task" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>

    <section className="space-y-3 pb-8">
      <label className="text-[10px] font-extrabold uppercase tracking-widest text-slate-500 ml-1">Field Notes & Comments</label>
      <textarea 
        className="w-full h-32 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-indigo-600/20 text-sm p-4 placeholder:text-slate-400 resize-none" 
        placeholder="Observation about site conditions or material shortages..."
      ></textarea>
      <button className="w-full py-5 bg-gradient-to-br from-indigo-600 to-indigo-400 text-white font-headline font-bold text-lg rounded-xl shadow-lg shadow-indigo-600/20 active:scale-[0.98] transition-all mt-6">
        Finalize All Tasks
      </button>
    </section>
  </div>
);

const ShiftDetails = () => (
  <div className="pt-6 px-4 space-y-6 max-w-2xl mx-auto">
    <section className="space-y-4">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 bg-fuchsia-100 text-fuchsia-700 font-semibold text-xs rounded-full uppercase tracking-wider">High Demand</span>
            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 font-semibold text-xs rounded-full uppercase tracking-wider">Urgent</span>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight leading-tight font-headline">Lead Logistics Coordinator</h2>
          <p className="text-slate-500 font-medium">Northwest Distribution Center • Warehouse A</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-extrabold text-indigo-600">$42.50</div>
          <div className="text-xs font-bold text-slate-500 tracking-widest uppercase">Per Hour</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Date</p>
            <p className="text-sm font-bold text-slate-900">Oct 24, 2023</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">Time</p>
            <p className="text-sm font-bold text-slate-900">08:00 - 17:00</p>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-white rounded-2xl overflow-hidden shadow-sm">
      <div className="h-40 w-full relative">
        <img src={AVATARS.map} alt="Map" className="w-full h-full object-cover grayscale opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-lg shadow-sm border border-white/20">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
              <MapPin className="w-4 h-4 text-indigo-600" />
              1420 Industrial Way, Seattle, WA
            </div>
          </div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/20 active:scale-95 transition-transform">
            Navigate
          </button>
        </div>
      </div>
    </section>

    <section className="space-y-6">
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Required Skills</h3>
        <div className="flex flex-wrap gap-2">
          <div className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-700">Forklift Certified</div>
          <div className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-700">WMS Expert</div>
          <div className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-700">Safety Leadership</div>
          <div className="px-4 py-2 bg-fuchsia-50 border border-fuchsia-100 rounded-xl text-xs font-bold text-fuchsia-600 flex items-center gap-1">
            <Zap className="w-3 h-3" />
            AI Recommended
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Work Description</h3>
        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-sm text-slate-900 leading-relaxed font-medium">
            Oversee the morning intake of dry goods and coordinate with the outbound freight team. This shift requires high attention to detail and the ability to manage a team of four floor staff. 
          </p>
        </div>
      </div>

      <div className="bg-indigo-50/50 p-5 rounded-2xl border-l-4 border-indigo-600 space-y-2">
        <div className="flex items-center gap-2 text-indigo-600">
          <FileText className="w-5 h-5" />
          <h3 className="text-sm font-bold uppercase tracking-widest">Manager's Note</h3>
        </div>
        <p className="text-sm italic text-slate-700">
          "Please arrive 15 minutes early for the safety briefing in Conference Room B. High-vis vest is required."
        </p>
        <div className="flex items-center gap-2 pt-2">
          <div className="w-6 h-6 rounded-full overflow-hidden bg-slate-200">
            <img src={AVATARS.sarah} alt="Sarah" className="w-full h-full object-cover" />
          </div>
          <span className="text-[10px] font-bold text-slate-500">Sarah Jenkins • Warehouse Director</span>
        </div>
      </div>

      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Interest Pool</h3>
        <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm">
          <div className="flex -space-x-3">
            <img src={AVATARS.alex} alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
            <img src={AVATARS.sarah} alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
            <img src={AVATARS.marcus} alt="User" className="w-10 h-10 rounded-full border-2 border-white object-cover" />
            <div className="w-10 h-10 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-700">
              +12
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-slate-900">15 Expressed Interest</p>
            <p className="text-[10px] text-slate-500 font-medium">Bidding closes in 4h 22m</p>
          </div>
        </div>
      </div>
    </section>

    <div className="pt-6 pb-8 flex gap-4">
      <button className="w-14 h-14 flex items-center justify-center bg-white text-slate-900 rounded-2xl active:scale-95 transition-transform shadow-sm">
        <Info className="w-6 h-6" />
      </button>
      <button className="flex-1 h-14 bg-gradient-to-br from-indigo-600 to-indigo-400 text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/30 active:scale-95 transition-transform">
        Place Bid
      </button>
    </div>
  </div>
);

// --- Main App Component ---

export default function App() {
  const [view, setView] = useState('dashboard');

  const navItems = [
    { id: 'dashboard', icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard' },
    { id: 'planner', icon: <CalendarDays className="w-5 h-5" />, label: 'Planner' },
    { id: 'home', icon: <Users className="w-5 h-5" />, label: 'Employee' },
    { id: 'marketplace', icon: <Search className="w-5 h-5" />, label: 'Marketplace' },
    { id: 'shiftdetails', icon: <FileText className="w-5 h-5" />, label: 'Shift Details' },
    { id: 'tasks', icon: <CheckSquare className="w-5 h-5" />, label: 'Tasks' },
  ];

  return (
    <div className="min-h-screen bg-[#f4f6ff] font-sans text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex flex-col h-screen p-4 gap-2 bg-white w-64 fixed left-0 top-0 border-r border-slate-100 z-50">
        <div className="flex items-center gap-3 px-4 py-6">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg">
            <LayoutDashboard className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 leading-tight">OptiShift</h2>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Enterprise Plan</p>
          </div>
        </div>
        <nav className="flex-1 flex flex-col gap-1 mt-4">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${
                view === item.id 
                  ? 'text-indigo-700 bg-indigo-50' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {item.icon} {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:ml-64 min-h-screen">
        {/* Top Nav */}
        <header className="sticky top-0 right-0 left-0 flex justify-between items-center px-6 h-16 bg-white/80 backdrop-blur-xl shadow-sm z-40">
          <div className="flex items-center gap-4 lg:hidden">
            <div className="text-xl font-extrabold tracking-tighter text-indigo-600 font-headline">OptiShift</div>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <h1 className="text-xl font-extrabold tracking-tighter text-slate-900 font-headline capitalize">{view}</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden hidden sm:block">
              <img src={AVATARS.alex} alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>

        {/* View Content */}
        <main className="flex-1 pb-24 lg:pb-0 overflow-x-hidden">
          {view === 'dashboard' && <AdminDashboard />}
          {view === 'planner' && <Planner />}
          {view === 'home' && <EmployeeHome />}
          {view === 'marketplace' && <Marketplace />}
          {view === 'shiftdetails' && <ShiftDetails />}
          {view === 'tasks' && <TaskExecution />}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 pb-safe z-50 bg-white/90 backdrop-blur-lg shadow-[0_-4px_20px_rgba(0,0,0,0.05)] rounded-t-2xl border-t border-slate-100">
        {navItems.slice(0, 4).map(item => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`flex flex-col items-center justify-center rounded-xl px-4 py-1 transition-transform ${
              view === item.id ? 'text-indigo-600 bg-indigo-50/50' : 'text-slate-400'
            }`}
          >
            {item.icon}
            <span className="font-sans text-[10px] font-bold uppercase tracking-wider mt-1">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
