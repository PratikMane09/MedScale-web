'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Users,
  BedDouble,
  CalendarDays,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Building2,
  ShieldCheck,
  Clock,
  XOctagon,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Activity,
} from 'lucide-react';
import adminService from '@/lib/api/adminService';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from 'recharts';

// ── Mock data (replace with real API when endpoints exist) ────────────────────
const ADMISSION_DATA = {
  Today: [
    { time: '08:00', admissions: 4 }, { time: '10:00', admissions: 9 },
    { time: '12:00', admissions: 14 }, { time: '14:00', admissions: 11 },
    { time: '16:00', admissions: 18 }, { time: '18:00', admissions: 7 },
    { time: '20:00', admissions: 5 },
  ],
  Week: [
    { time: 'Mon', admissions: 32 }, { time: 'Tue', admissions: 47 },
    { time: 'Wed', admissions: 41 }, { time: 'Thu', admissions: 58 },
    { time: 'Fri', admissions: 62 }, { time: 'Sat', admissions: 38 },
    { time: 'Sun', admissions: 24 },
  ],
  Month: [
    { time: 'Wk 1', admissions: 214 }, { time: 'Wk 2', admissions: 189 },
    { time: 'Wk 3', admissions: 247 }, { time: 'Wk 4', admissions: 231 },
  ],
};

const DEPARTMENT_DATA = [
  { dept: 'ICU', occupied: 92, color: '#E84040' },
  { dept: 'Emergency', occupied: 78, color: '#F59E0B' },
  { dept: 'General Ward', occupied: 64, color: '#1A6EBD' },
  { dept: 'Pediatrics', occupied: 51, color: '#22A06B' },
  { dept: 'OT', occupied: 38, color: '#8B5CF6' },
];

const RECENT_APPOINTMENTS = [
  { id: 'APT-0021', patient: 'Arjun Sharma', doctor: 'Dr. Mehta', dept: 'Cardiology', time: '09:30', status: 'Confirmed' },
  { id: 'APT-0022', patient: 'Priya Nair', doctor: 'Dr. Sinha', dept: 'Neurology', time: '10:15', status: 'Pending' },
  { id: 'APT-0023', patient: 'Ravi Kumar', doctor: 'Dr. Patel', dept: 'Orthopedics', time: '11:00', status: 'Confirmed' },
  { id: 'APT-0024', patient: 'Sneha Iyer', doctor: 'Dr. Kapoor', dept: 'Pediatrics', time: '13:00', status: 'Cancelled' },
  { id: 'APT-0025', patient: 'Mohan Das', doctor: 'Dr. Rao', dept: 'Oncology', time: '14:30', status: 'Confirmed' },
  { id: 'APT-0026', patient: 'Kavya Reddy', doctor: 'Dr. Joshi', dept: 'Gynecology', time: '15:45', status: 'Pending' },
];

const DOCTORS_TODAY = [
  { name: 'Dr. Anil Mehta', specialty: 'Cardiology', status: 'Available', initials: 'AM' },
  { name: 'Dr. Preet Sinha', specialty: 'Neurology', status: 'In Surgery', initials: 'PS' },
  { name: 'Dr. Suresh Patel', specialty: 'Orthopedics', status: 'Available', initials: 'SP' },
  { name: 'Dr. Ritu Kapoor', specialty: 'Pediatrics', status: 'On Leave', initials: 'RK' },
  { name: 'Dr. Vinay Rao', specialty: 'Oncology', status: 'Available', initials: 'VR' },
  { name: 'Dr. Anita Joshi', specialty: 'Gynecology', status: 'In Surgery', initials: 'AJ' },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function KpiCard({ icon: Icon, iconBg, label, value, delta, deltaPositive, suffix }) {
  return (
    <div className="bg-white border border-[#E4E9EF] rounded-[10px] p-4 shadow-sm hover:shadow-md transition-shadow duration-150 flex items-start gap-4">
      <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ${iconBg}`}>
        <Icon size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-[28px] font-bold text-[#0F2A47] leading-tight font-mono">
          {value}{suffix && <span className="text-base text-[#94A3B8] font-semibold ml-0.5">{suffix}</span>}
        </p>
        {delta && (
          <div className={`inline-flex items-center gap-0.5 text-xs font-semibold mt-1 ${deltaPositive ? 'text-[#22A06B]' : 'text-[#E84040]'}`}>
            {deltaPositive ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
            {delta}
          </div>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Confirmed: 'bg-[#E8F5E9] text-[#22A06B]',
    Pending: 'bg-[#FFF8E1] text-[#F59E0B]',
    Cancelled: 'bg-[#FFEBEE] text-[#E84040]',
  };
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${styles[status] || 'bg-gray-100 text-gray-500'}`}>
      {status}
    </span>
  );
}

function DoctorStatus({ status }) {
  const styles = {
    'Available': 'bg-[#E8F5E9] text-[#22A06B]',
    'In Surgery': 'bg-[#FFF8E1] text-[#F59E0B]',
    'On Leave': 'bg-[#FFEBEE] text-[#E84040]',
  };
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${styles[status] || 'bg-gray-100 text-gray-500'}`}>
      {status}
    </span>
  );
}

function DoctorInitialsCircle({ initials, status }) {
  const bg = status === 'Available' ? 'bg-[#1A6EBD]' : status === 'On Leave' ? 'bg-[#94A3B8]' : 'bg-[#F59E0B]';
  return (
    <div className={`w-9 h-9 rounded-full ${bg} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
      {initials}
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white border border-[#E4E9EF] rounded-[10px] shadow-md px-4 py-2.5">
        <p className="text-xs text-[#64748B] font-semibold mb-1">{label}</p>
        <p className="text-base font-bold text-[#1A6EBD] font-mono">{payload[0].value} admissions</p>
      </div>
    );
  }
  return null;
};

const DeptTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-white border border-[#E4E9EF] rounded-[10px] shadow-md px-4 py-2.5">
        <p className="text-xs text-[#64748B] font-semibold">{payload[0].payload.dept}</p>
        <p className="text-base font-bold font-mono" style={{ color: payload[0].payload.color }}>{payload[0].value}% occupied</p>
      </div>
    );
  }
  return null;
};

// ── Main Dashboard ─────────────────────────────────────────────────────────────
export default function AdminDashboardPage() {
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [chartView, setChartView] = useState('Week');

  useEffect(() => {
    try {
      const stored = localStorage.getItem('medscale_admin');
      if (!stored) { router.replace('/admin/login'); return; }
      setAdmin(JSON.parse(stored));
    } catch {
      router.replace('/admin/login');
    }
  }, [router]);

  useEffect(() => {
    if (!admin) return;
    setLoading(true);
    adminService.listHospitals({})
      .then(res => setHospitals(res.data?.hospitals || []))
      .catch(() => setHospitals([]))
      .finally(() => setLoading(false));
  }, [admin]);

  const stats = useMemo(() => {
    const total = hospitals.length;
    const pending = hospitals.filter(h => h.status === 'pending').length;
    const approved = hospitals.filter(h => h.status === 'approved').length;
    const rejected = hospitals.filter(h => h.status === 'rejected').length;
    const totalBeds = hospitals.reduce((s, h) => s + (Number(h.beds) || 0), 0);
    return { total, pending, approved, rejected, totalBeds };
  }, [hospitals]);

  if (!admin) {
    return (
      <div className="min-h-screen bg-[#F8FAFB] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-[#E4E9EF] border-t-[#1A6EBD] animate-spin" />
      </div>
    );
  }

  const now = new Date();
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="p-6 space-y-6">

      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[22px] font-bold text-[#0F2A47] tracking-tight">Platform Dashboard</h1>
          <p className="text-sm text-[#64748B] mt-0.5">{dateStr}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/dashboard/hospitals"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[6px] bg-[#1A6EBD] hover:bg-[#134F8A] text-white text-sm font-semibold transition-colors"
          >
            <Building2 size={15} />
            Manage Hospitals
          </Link>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <KpiCard
          icon={Building2}
          iconBg="bg-[#EBF4FF] text-[#1A6EBD]"
          label="Registered Hospitals"
          value={loading ? '—' : stats.total}
          delta={stats.total > 0 ? `${stats.approved} approved` : null}
          deltaPositive={true}
        />
        <KpiCard
          icon={BedDouble}
          iconBg="bg-[#E8F5E9] text-[#22A06B]"
          label="Total Beds (Platform)"
          value={loading ? '—' : stats.totalBeds}
          delta={stats.totalBeds > 0 ? 'Across all hospitals' : null}
          deltaPositive={true}
        />
        <KpiCard
          icon={Clock}
          iconBg="bg-[#FFF8E1] text-[#F59E0B]"
          label="Pending Review"
          value={loading ? '—' : stats.pending}
          delta={stats.pending > 0 ? 'Needs action' : 'All clear'}
          deltaPositive={stats.pending === 0}
        />
        <KpiCard
          icon={AlertTriangle}
          iconBg="bg-[#FFEBEE] text-[#E84040]"
          label="Rejected Hospitals"
          value={loading ? '—' : stats.rejected}
          delta={stats.rejected > 0 ? `${stats.rejected} rejected` : 'None rejected'}
          deltaPositive={stats.rejected === 0}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">

        {/* Admissions Area Chart */}
        <div className="xl:col-span-3 bg-white border border-[#E4E9EF] rounded-[10px] shadow-sm p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="text-[15px] font-bold text-[#0F2A47]">Patient Admissions (Sample Preview)</h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">Illustrative trend layout pending live booking API</p>
            </div>
            <div className="flex items-center gap-1 bg-[#F8FAFB] border border-[#E4E9EF] rounded-[6px] p-0.5">
              {['Today', 'Week', 'Month'].map((v) => (
                <button
                  key={v}
                  onClick={() => setChartView(v)}
                  className={`px-3 py-1.5 rounded-[4px] text-xs font-semibold transition-all ${
                    chartView === v
                      ? 'bg-[#1A6EBD] text-white shadow-sm'
                      : 'text-[#64748B] hover:text-[#0F2A47]'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={ADMISSION_DATA[chartView]} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1A6EBD" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#1A6EBD" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#94A3B8', fontFamily: 'inherit' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#94A3B8', fontFamily: 'inherit' }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#E4E9EF', strokeWidth: 1 }} />
              <Area
                type="monotone"
                dataKey="admissions"
                stroke="#1A6EBD"
                strokeWidth={2.5}
                fill="url(#admGrad)"
                dot={{ r: 3, fill: '#1A6EBD', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#1A6EBD', stroke: '#fff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Department Occupancy */}
        <div className="xl:col-span-2 bg-white border border-[#E4E9EF] rounded-[10px] shadow-sm p-5">
          <div className="mb-5">
            <h2 className="text-[15px] font-bold text-[#0F2A47]">Department Occupancy</h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">Live bed occupancy by unit</p>
          </div>

          <div className="space-y-4">
            {DEPARTMENT_DATA.map((d) => (
              <div key={d.dept}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold text-[#475569]">{d.dept}</span>
                  <span className="text-xs font-bold font-mono" style={{ color: d.color }}>{d.occupied}%</span>
                </div>
                <div className="h-2 rounded-full bg-[#F1F5F9] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${d.occupied}%`, backgroundColor: d.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center gap-2 text-xs text-[#94A3B8]">
            <Activity size={13} className="text-[#1A6EBD]" />
            <span>Updated every 5 minutes</span>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">

        {/* Recent Appointments */}
        <div className="xl:col-span-3 bg-white border border-[#E4E9EF] rounded-[10px] shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#F1F5F9]">
            <div>
              <h2 className="text-[15px] font-bold text-[#0F2A47]">Recent Appointments (Sample Preview)</h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">Illustrative schedule layout</p>
            </div>
            <Link
              href="/admin/dashboard/hospitals"
              className="text-[12px] font-semibold text-[#1A6EBD] hover:text-[#134F8A] flex items-center gap-0.5 transition-colors"
            >
              Hospitals <ChevronRight size={13} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#F8FAFB] border-b border-[#F1F5F9]">
                  {['Patient', 'Doctor', 'Department', 'Time', 'Status'].map((col) => (
                    <th key={col} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F8FAFB]">
                {RECENT_APPOINTMENTS.map((apt) => (
                  <tr
                    key={apt.id}
                    className="hover:bg-[#F8FAFB] cursor-pointer transition-colors duration-100"
                  >
                    <td className="px-5 py-3.5">
                      <p className="text-[13px] font-semibold text-[#0F2A47]">{apt.patient}</p>
                      <p className="text-[10px] text-[#94A3B8] font-mono">{apt.id}</p>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-[#475569]">{apt.doctor}</td>
                    <td className="px-5 py-3.5 text-[13px] text-[#475569]">{apt.dept}</td>
                    <td className="px-5 py-3.5 text-[13px] font-mono text-[#475569]">{apt.time}</td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={apt.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Doctor Availability */}
        <div className="xl:col-span-2 bg-white border border-[#E4E9EF] rounded-[10px] shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#F1F5F9]">
            <div>
              <h2 className="text-[15px] font-bold text-[#0F2A47]">Doctor Availability</h2>
              <p className="text-xs text-[#94A3B8] mt-0.5">Today's roster status</p>
            </div>
            <Link
              href="/admin/dashboard/doctors"
              className="text-[12px] font-semibold text-[#1A6EBD] hover:text-[#134F8A] flex items-center gap-0.5 transition-colors"
            >
              View All <ChevronRight size={13} />
            </Link>
          </div>
          <div className="divide-y divide-[#F8FAFB]">
            {DOCTORS_TODAY.map((doc) => (
              <div
                key={doc.name}
                className="flex items-center justify-between px-5 py-3.5 hover:bg-[#F8FAFB] transition-colors duration-100 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <DoctorInitialsCircle initials={doc.initials} status={doc.status} />
                  <div>
                    <p className="text-[13px] font-semibold text-[#0F2A47] leading-tight">{doc.name}</p>
                    <p className="text-[11px] text-[#94A3B8]">{doc.specialty}</p>
                  </div>
                </div>
                <DoctorStatus status={doc.status} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hospital Registry (real data) */}
      <div className="bg-white border border-[#E4E9EF] rounded-[10px] shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#F1F5F9]">
          <div>
            <h2 className="text-[15px] font-bold text-[#0F2A47]">Hospital Registry</h2>
            <p className="text-xs text-[#94A3B8] mt-0.5">All registered hospitals on the platform</p>
          </div>
          <Link
            href="/admin/dashboard/hospitals"
            className="text-[12px] font-semibold text-[#1A6EBD] hover:text-[#134F8A] flex items-center gap-0.5 transition-colors"
          >
            Manage <ChevronRight size={13} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F8FAFB] border-b border-[#F1F5F9]">
                {['Hospital', 'Location', 'Beds', 'Success Rate', 'Patients', 'Status'].map((col) => (
                  <th key={col} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-[#94A3B8]">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F8FAFB]">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="px-5 py-4">
                        <div className="h-3.5 rounded bg-[#F1F5F9] animate-pulse" style={{ width: `${60 + Math.random() * 40}%` }} />
                      </td>
                    ))}
                  </tr>
                ))
              ) : hospitals.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <Building2 size={32} className="mx-auto text-[#CBD5E1] mb-2" />
                    <p className="text-sm font-semibold text-[#94A3B8]">No hospitals registered yet</p>
                    <p className="text-xs text-[#CBD5E1] mt-0.5">Hospitals will appear here once they register</p>
                  </td>
                </tr>
              ) : (
                hospitals.slice(0, 8).map((h) => (
                  <tr key={h.id} className="hover:bg-[#F8FAFB] cursor-pointer transition-colors duration-100">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-lg bg-[#EBF4FF] flex items-center justify-center shrink-0">
                          <Building2 size={13} className="text-[#1A6EBD]" />
                        </div>
                        <span className="text-[13px] font-semibold text-[#0F2A47]">{h.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-[13px] text-[#475569]">{h.location || '—'}</td>
                    <td className="px-5 py-3.5 text-[13px] font-mono text-[#475569] font-semibold">{h.beds || 0}</td>
                    <td className="px-5 py-3.5 text-[13px] font-mono text-[#475569]">
                      {h.successRate != null ? `${Number(h.successRate).toFixed(1)}%` : '—'}
                    </td>
                    <td className="px-5 py-3.5 text-[13px] font-mono text-[#475569]">
                      {Number(h.patientCountDomestic || 0) + Number(h.patientCountInternational || 0)}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        h.status === 'approved' ? 'bg-[#E8F5E9] text-[#22A06B]' :
                        h.status === 'rejected' ? 'bg-[#FFEBEE] text-[#E84040]' :
                        'bg-[#FFF8E1] text-[#F59E0B]'
                      }`}>
                        {(h.status || 'pending').charAt(0).toUpperCase() + (h.status || 'pending').slice(1)}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
