import {Link} from 'react-router-dom';
import {
  Phone,
  TrendingUp,
  PhoneOff,
  Zap,
  PhoneIncoming,
  CircleCheck,
  User,
  Download,
  ArrowRight,
} from 'lucide-react';
import Layout from '../components/Layout';
import {dashboardMetrics, recentActivityLog} from '../data/mockData';

const Dashboard = () => {
  return (
    <Layout title="Dashboard">
      <div className="data-stage p-10">
        <header className="mb-8">
          <h2 className="font-h1 text-[32px] text-on-background">
            Clinical Performance Overview
          </h2>
          <p className="font-body-lg text-on-surface-variant">
            Real-time call analytics and patient lead management for Today, Oct
            24 2024.
          </p>
        </header>

        <div className="grid grid-cols-12 gap-6">
          {/* 1. Number of All Calls */}
          <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm metric-card-accent border-t-secondary relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-surface-container-low rounded-lg text-secondary">
                <Phone className="w-5 h-5" />
              </div>
              <div className="text-on-tertiary-container flex items-center text-caption font-bold">
                <TrendingUp className="w-4 h-4 mr-1" />
                {dashboardMetrics.totalCalls.trend}
              </div>
            </div>
            <h3 className="font-label-caps text-outline mb-1 uppercase tracking-widest">
              Number of All Calls
            </h3>
            <div className="flex items-end gap-4">
              <div>
                <p className="font-h1 text-on-surface">
                  {dashboardMetrics.totalCalls.total.toLocaleString()}
                </p>
                <p className="font-caption text-on-surface-variant">
                  Total Calls
                </p>
              </div>
              <div className="border-l border-outline-variant pl-4">
                <p className="font-h3 text-on-surface">
                  {dashboardMetrics.totalCalls.unique.toLocaleString()}
                </p>
                <p className="font-caption text-on-surface-variant">
                  Unique Calls
                </p>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-secondary opacity-10"></div>
          </div>

          {/* 2. Missed Calls */}
          <div className="col-span-12 md:col-span-4 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm metric-card-accent border-t-error relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-error-container rounded-lg text-error">
                <PhoneOff className="w-5 h-5" />
              </div>
              <div className="text-error flex items-center text-caption font-bold">
                <TrendingUp className="w-4 h-4 mr-1" />
                {dashboardMetrics.missedCalls.status}
              </div>
            </div>
            <h3 className="font-label-caps text-outline mb-1 uppercase tracking-widest">
              Missed Calls
            </h3>
            <div className="flex items-end gap-4">
              <div>
                <p className="font-h1 text-error">
                  {dashboardMetrics.missedCalls.total}
                </p>
                <p className="font-caption text-on-surface-variant">
                  Total Missed
                </p>
              </div>
              <div className="border-l border-outline-variant pl-4">
                <p className="font-h3 text-on-surface">
                  {dashboardMetrics.missedCalls.unique}
                </p>
                <p className="font-caption text-on-surface-variant">
                  Unique Missed
                </p>
              </div>
            </div>
          </div>

          {/* 3. Action to be Taken */}
          <div className="col-span-12 md:col-span-4 bg-primary-container border border-outline-variant rounded-xl p-6 shadow-sm metric-card-accent border-t-secondary relative">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-secondary rounded-lg text-white">
                <Zap className="w-5 h-5" />
              </div>
              <span className="px-2 py-1 bg-on-tertiary-container/20 text-on-tertiary-container rounded-full text-caption font-bold">
                {dashboardMetrics.actionRequired.label}
              </span>
            </div>
            <h3 className="font-label-caps text-on-primary-container mb-1 uppercase tracking-widest">
              Action to be Taken
            </h3>
            <div className="flex flex-col">
              <p className="font-h1 text-surface-bright">
                {dashboardMetrics.actionRequired.count}
              </p>
              <p className="font-body-md text-on-primary-container">
                Unique Leads needing attention
              </p>
              <Link
                to="/lead-box"
                className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-surface-container-lowest text-secondary font-bold rounded-lg hover:bg-surface-container-high transition-all">
                View Lead Box
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 4. Answered */}
          <div className="col-span-12 md:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm metric-card-accent border-t-on-tertiary-container">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-surface-container-low rounded-xl text-on-tertiary-container">
                <PhoneIncoming className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-label-caps text-outline uppercase tracking-widest">
                  Answered Efficiency
                </h3>
                <p className="font-body-md text-on-surface-variant">
                  Clinical response rate within 15s
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-surface p-4 rounded-lg border border-outline-variant/30">
                <p className="font-h1 text-on-surface">
                  {dashboardMetrics.answered.total.toLocaleString()}
                </p>
                <p className="font-body-md font-bold text-on-tertiary-container flex items-center">
                  <CircleCheck className="mr-1 w-4 h-4" />
                  Total Answered
                </p>
              </div>
              <div className="bg-surface p-4 rounded-lg border border-outline-variant/30">
                <p className="font-h1 text-on-surface">
                  {dashboardMetrics.answered.unique.toLocaleString()}
                </p>
                <p className="font-body-md font-bold text-secondary flex items-center">
                  <User className="mr-1 w-4 h-4" />
                  Unique Answered
                </p>
              </div>
            </div>
          </div>

          {/* 5. Unanswered */}
          <div className="col-span-12 md:col-span-6 bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm metric-card-accent border-t-outline">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-surface-container-low rounded-xl text-on-surface-variant">
                <PhoneIncoming
                  className="w-5 h-5"
                  style={{transform: 'rotate(180deg)'}}
                />
              </div>
              <div>
                <h3 className="font-label-caps text-outline uppercase tracking-widest">
                  Unanswered Tracker
                </h3>
                <p className="font-body-md text-on-surface-variant">
                  Calls with zero pickup
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-h1 text-on-surface">
                  {dashboardMetrics.unanswered.count}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-32 h-2 bg-surface-container-high rounded-full overflow-hidden">
                    <div className="bg-outline h-full w-[8%]"></div>
                  </div>
                  <span className="font-caption text-outline">
                    {dashboardMetrics.unanswered.percentage}% of total volume
                  </span>
                </div>
              </div>
              <div className="text-right">
                <Phone className="w-12 h-12 text-outline opacity-20" />
              </div>
            </div>
          </div>

          {/* Data Table Section */}
          <div className="col-span-12 mt-8">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
              <div className="px-6 py-4 bg-surface-container-low border-b border-outline-variant flex justify-between items-center">
                <h3 className="font-h3 text-on-surface">Recent Activity Log</h3>
                <button className="text-secondary font-bold font-body-md flex items-center gap-1 hover:underline">
                  Export CSV
                  <Download className="w-4 h-4" />
                </button>
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface">
                    <th className="font-label-caps text-outline px-6 py-4">
                      Patient Name
                    </th>
                    <th className="font-label-caps text-outline px-6 py-4">
                      Call Type
                    </th>
                    <th className="font-label-caps text-outline px-6 py-4">
                      Time
                    </th>
                    <th className="font-label-caps text-outline px-6 py-4">
                      Status
                    </th>
                    <th className="font-label-caps text-outline px-6 py-4">
                      Duration
                    </th>
                  </tr>
                </thead>
                <tbody className="font-data-tabular text-data-tabular">
                  {recentActivityLog.map((row, index) => (
                    <tr
                      key={row.id}
                      className={`border-b border-outline-variant/30 hover:bg-surface-container-low transition-colors ${index % 2 === 1 ? 'bg-surface-container-lowest/30' : ''}`}>
                      <td className="px-6 py-4 text-on-surface font-bold">
                        {row.patientName}
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant">
                        {row.callType}
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant">
                        {row.time}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-4 py-1 rounded-full text-caption font-bold border ${
                            row.status === 'Answered'
                              ? 'bg-surface-container-high text-on-tertiary-container border-on-tertiary-container/20'
                              : 'bg-error-container text-error border-error/20'
                          }`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant">
                        {row.duration}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
