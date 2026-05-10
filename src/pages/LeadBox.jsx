import { Filter, Download, Eye, Edit, UserPlus, Phone, CircleCheck, AlertTriangle } from 'lucide-react';
import Layout from '../components/Layout';
import { leadData, leadBoxMetrics } from '../data/mockData';

const LeadBox = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'New':
        return 'bg-surface-container-high text-on-secondary-fixed-variant';
      case 'Follow-up':
        return 'bg-tertiary-fixed text-on-tertiary-fixed-variant';
      case 'Closed':
        return 'bg-outline-variant text-on-surface-variant';
      default:
        return 'bg-surface-container-high text-on-surface-variant';
    }
  };

  const getInitialsColor = (status) => {
    switch (status) {
      case 'New':
        return 'bg-secondary-fixed text-secondary';
      case 'Follow-up':
        return 'bg-tertiary-fixed text-on-tertiary-fixed-variant';
      case 'Closed':
        return 'bg-primary-fixed text-on-primary-fixed-variant';
      default:
        return 'bg-surface-container text-on-surface-variant';
    }
  };

  return (
    <Layout title="Lead Box">
      <div className="p-10">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-8 flex justify-between items-end">
            <div>
              <h2 className="font-h1 text-[32px] text-on-background mb-1">Lead Box</h2>
              <p className="font-body-lg text-on-surface-variant">Manage and track incoming patient referrals and inquiries.</p>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-all">
                <Filter className="w-5 h-5" />
                <span className="font-label-caps">Filters</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-all">
                <Download className="w-5 h-5" />
                <span className="font-label-caps">Export</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-surface-container-lowest border border-outline-variant border-t-2 border-t-secondary p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <UserPlus className="text-secondary w-5 h-5" />
                <span className="text-on-tertiary-container bg-tertiary-fixed px-2 py-0.5 rounded text-caption font-bold">{leadBoxMetrics.newLeadsToday.trend}</span>
              </div>
              <h3 className="font-label-caps text-on-surface-variant uppercase">New Leads Today</h3>
              <p className="font-h1 text-on-surface">{leadBoxMetrics.newLeadsToday.count}</p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant border-t-2 border-t-tertiary-fixed-dim p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <Phone className="text-on-tertiary-container w-5 h-5" />
              </div>
              <h3 className="font-label-caps text-on-surface-variant uppercase">Pending Follow-ups</h3>
              <p className="font-h1 text-on-surface">{leadBoxMetrics.pendingFollowups}</p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant border-t-2 border-t-secondary-fixed-dim p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <CircleCheck className="text-on-primary-container w-5 h-5" />
              </div>
              <h3 className="font-label-caps text-on-surface-variant uppercase">Conversion Rate</h3>
              <p className="font-h1 text-on-surface">{leadBoxMetrics.conversionRate}</p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant border-t-2 border-t-error p-6 rounded-xl shadow-sm">
              <div className="flex justify-between items-start mb-2">
                <AlertTriangle className="text-error w-5 h-5" />
              </div>
              <h3 className="font-label-caps text-on-surface-variant uppercase">Overdue Responses</h3>
              <p className="font-h1 text-on-surface">{leadBoxMetrics.overdueResponses}</p>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant">
                    <th className="px-6 py-4 font-label-caps text-on-surface-variant">Patient Name</th>
                    <th className="px-6 py-4 font-label-caps text-on-surface-variant">UHC ID</th>
                    <th className="px-6 py-4 font-label-caps text-on-surface-variant">Last Call Date</th>
                    <th className="px-6 py-4 font-label-caps text-on-surface-variant">Status</th>
                    <th className="px-6 py-4 font-label-caps text-on-surface-variant">Lead Source</th>
                    <th className="px-6 py-4 font-label-caps text-on-surface-variant text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="zebra-striping font-data-tabular text-data-tabular">
                  {leadData.map((lead) => (
                    <tr key={lead.id} className="hover:bg-surface-container transition-colors border-b border-outline-variant">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-caption font-bold ${getInitialsColor(lead.status)}`}>
                            {lead.initials}
                          </div>
                          <span className="font-bold text-on-surface">{lead.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant">{lead.uhcId}</td>
                      <td className="px-6 py-4 text-on-surface-variant">{lead.lastCallDate}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-caption font-bold ${getStatusColor(lead.status)}`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-on-surface-variant">{lead.leadSource}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 hover:bg-surface-container-high rounded-lg text-secondary transition-all">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 hover:bg-surface-container-high rounded-lg text-on-surface-variant transition-all">
                            <Edit className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-6 py-4 border-t border-outline-variant flex justify-between items-center bg-surface-container-lowest">
              <span className="text-caption text-on-surface-variant">Showing 1 to 5 of 128 leads</span>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-all font-body-md disabled:opacity-50" disabled>Previous</button>
                <button className="px-4 py-2 border border-outline-variant rounded-lg hover:bg-surface-container-low transition-all font-body-md">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default LeadBox;