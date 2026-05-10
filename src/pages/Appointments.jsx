import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react';
import Layout from '../components/Layout';
import { appointmentData, calendarDays } from '../data/mockData';

const Appointments = () => {
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getStatusStyles = (status) => {
    switch (status) {
      case 'Scheduled':
        return 'bg-surface-container-high text-secondary border border-secondary-fixed';
      case 'Completed':
        return 'bg-on-tertiary-container/10 text-on-tertiary-container border border-on-tertiary-container/20';
      case 'Cancelled':
        return 'bg-error-container text-error border border-error/20';
      default:
        return 'bg-surface-container-high text-on-surface-variant';
    }
  };

  return (
    <Layout title="Appointments">
      <div className="p-10">
        <div className="max-w-[1440px] mx-auto space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="font-h1 text-[32px] text-primary">Appointments Management</h1>
              <p className="font-body-lg text-on-surface-variant mt-1">Manage, track and schedule clinical patient visits.</p>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 border border-outline text-on-surface-variant px-6 py-2.5 rounded-lg font-bold hover:bg-surface-container-low transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19 4h-3V2h-4v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm-8 4H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/></svg>
                Cancel Appointment
              </button>
              <button className="flex items-center gap-2 border border-outline text-on-surface-variant px-6 py-2.5 rounded-lg font-bold hover:bg-surface-container-low transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.11 0-1.99.9-1.99 2L3 20c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11zM9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2z"/></svg>
                Reschedule
              </button>
              <button className="flex items-center gap-2 bg-secondary text-white px-8 py-2.5 rounded-lg font-bold shadow-md hover:bg-secondary-container transition-all">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
                Book Appointment
              </button>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-8 bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-4">
                  <h3 className="font-h3 text-on-surface">October 2024</h3>
                  <div className="flex border border-outline-variant rounded-lg overflow-hidden">
                    <button className="p-2 hover:bg-surface-container-low"><ChevronLeft className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-surface-container-low border-l border-outline-variant"><ChevronRight className="w-4 h-4" /></button>
                  </div>
                </div>
                <div className="flex bg-surface-container rounded-lg p-1">
                  <button className="px-4 py-1.5 rounded-md font-body-md text-on-surface-variant">Day</button>
                  <button className="px-4 py-1.5 rounded-md font-body-md text-on-surface-variant">Week</button>
                  <button className="px-4 py-1.5 rounded-md bg-white shadow-sm font-bold text-secondary">Month</button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-px bg-outline-variant border border-outline-variant rounded-lg overflow-hidden">
                {dayNames.map(day => (
                  <div key={day} className="bg-surface-container-low p-3 text-center font-label-caps text-on-surface-variant">{day}</div>
                ))}
                {calendarDays.map((day, index) => (
                  <div
                    key={index}
                    className={`bg-surface-container-lowest min-h-[120px] p-2 ${day.otherMonth ? 'text-on-surface-variant opacity-40' : 'text-on-surface'} ${day.isToday ? 'font-bold text-secondary bg-surface-container-low' : ''}`}
                  >
                    {day.day}
                    {day.hasEvent && (
                      <div className="mt-2 p-1.5 bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold rounded border-l-4 border-secondary truncate">
                        {day.eventTime} - {day.eventName}
                      </div>
                    )}
                    {day.hasEvents && day.events && (
                      <div className="mt-2 space-y-1">
                        {day.events.map((event, i) => (
                          <div key={i} className={`p-1.5 text-[11px] font-bold rounded border-l-4 truncate ${event.type === 'completed' ? 'bg-tertiary-fixed text-on-tertiary-fixed-variant border-on-tertiary-container' : 'bg-secondary-fixed text-on-secondary-fixed border-secondary'}`}>
                            {event.time} - {event.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-4 space-y-6">
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm">
                <h4 className="font-label-caps text-on-surface-variant mb-4">Today's Overview</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-surface-container rounded-lg border-t-2 border-secondary">
                    <span className="font-h2 text-secondary">{appointmentData.todayOverview.scheduled}</span>
                    <span className="font-body-md text-on-surface-variant block">Scheduled</span>
                  </div>
                  <div className="p-4 bg-surface-container rounded-lg border-t-2 border-on-tertiary-container">
                    <span className="font-h2 text-on-tertiary-container">{appointmentData.todayOverview.completed}</span>
                    <span className="font-body-md text-on-surface-variant block">Completed</span>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col">
                <div className="p-6 border-b border-outline-variant">
                  <h4 className="font-h3 text-on-surface">Upcoming Next</h4>
                </div>
                <div className="divide-y divide-outline-variant">
                  {appointmentData.upcomingAppointments.map((apt) => (
                    <div key={apt.id} className="p-4 flex items-center gap-4 hover:bg-surface-container-low transition-colors group">
                      {apt.image ? (
                        <img className="w-12 h-12 rounded-full object-cover" src={apt.image} alt={apt.name} />
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-tertiary-fixed flex items-center justify-center font-bold text-on-tertiary-fixed-variant">
                          {apt.initials}
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between">
                          <p className="font-body-md font-bold text-on-surface truncate">{apt.name}</p>
                          <span className={`font-caption font-bold ${apt.status === 'Cancelled' ? 'text-error' : 'text-secondary'}`}>
                            {apt.time}
                          </span>
                        </div>
                        <p className="font-caption text-on-surface-variant truncate">{apt.department}</p>
                        <div className="mt-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getStatusStyles(apt.status)}`}>
                            {apt.status}
                          </span>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-surface-container rounded-full transition-all">
                        <MoreHorizontal className="w-4 h-4 text-on-surface-variant" />
                      </button>
                    </div>
                  ))}
                </div>
                <button className="w-full py-4 text-center font-label-caps text-secondary hover:bg-surface-container transition-all">
                  View Full List
                </button>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 flex justify-between items-center border-b border-outline-variant">
              <h3 className="font-h3 text-on-surface">Recent Activity Log</h3>
              <div className="flex gap-2">
                <span className="flex items-center gap-1.5 text-caption text-on-surface-variant bg-surface-container px-3 py-1 rounded-full border border-outline-variant">
                  <div className="w-2 h-2 rounded-full bg-secondary"></div> Scheduled
                </span>
                <span className="flex items-center gap-1.5 text-caption text-on-surface-variant bg-surface-container px-3 py-1 rounded-full border border-outline-variant">
                  <div className="w-2 h-2 rounded-full bg-on-tertiary-container"></div> Completed
                </span>
              </div>
            </div>
            <table className="w-full text-left">
              <thead className="bg-surface-container-low">
                <tr>
                  <th className="px-6 py-3 font-label-caps text-on-surface-variant uppercase">Patient</th>
                  <th className="px-6 py-3 font-label-caps text-on-surface-variant uppercase">Provider</th>
                  <th className="px-6 py-3 font-label-caps text-on-surface-variant uppercase">Department</th>
                  <th className="px-6 py-3 font-label-caps text-on-surface-variant uppercase">Date/Time</th>
                  <th className="px-6 py-3 font-label-caps text-on-surface-variant uppercase text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {appointmentData.recentActivity.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-body-md text-on-surface font-bold">{row.patient}</td>
                    <td className="px-6 py-4 font-body-md text-on-surface-variant">{row.provider}</td>
                    <td className="px-6 py-4 font-body-md text-on-surface-variant">{row.department}</td>
                    <td className="px-6 py-4 font-data-tabular text-on-surface-variant">{row.dateTime}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`px-3 py-1 rounded-full text-[12px] font-bold ${row.status === 'Scheduled' ? 'bg-surface-container-high text-secondary' : 'bg-on-tertiary-container/10 text-on-tertiary-container'}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Appointments;