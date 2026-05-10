import Layout from '../components/Layout';

const Reports = () => {
  return (
    <Layout title="Reports">
      <div className="data-stage p-10">
        <header className="mb-8">
          <h2 className="font-h1 text-[32px] text-on-background">Reports</h2>
          <p className="font-body-lg text-on-surface-variant">View and analyze clinical performance data and analytics.</p>
        </header>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-12 shadow-sm">
          <div className="text-center py-16">
            <p className="font-body-lg text-on-surface-variant">Reports module - Under Development</p>
            <p className="font-caption text-on-surface-variant mt-2">Detailed analytics and export features coming soon.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reports;