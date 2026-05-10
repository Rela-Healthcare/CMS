export const dashboardMetrics = {
  totalCalls: { total: 1284, unique: 942, trend: '+12.4%' },
  missedCalls: { total: 42, unique: 18, status: 'High Volume' },
  actionRequired: { count: 24, label: 'Urgent' },
  answered: { total: 1120, unique: 892 },
  unanswered: { count: 122, percentage: 8 },
};

export const recentActivityLog = [
  {
    id: 1,
    patientName: 'Julianne Moore',
    callType: 'Inbound Inquiry',
    time: '10:45 AM',
    status: 'Answered',
    duration: '04:22',
  },
  {
    id: 2,
    patientName: 'Samuel L. Jackson',
    callType: 'Appointment Follow-up',
    time: '10:30 AM',
    status: 'Missed',
    duration: '--:--',
  },
  {
    id: 3,
    patientName: 'Emily Blunt',
    callType: 'General Support',
    time: '10:15 AM',
    status: 'Answered',
    duration: '12:05',
  },
];

export const leadData = [
  {
    id: 1,
    name: 'James Anderson',
    initials: 'JA',
    uhcId: 'UHC-98231-L',
    lastCallDate: 'Oct 24, 2024',
    status: 'New',
    leadSource: 'Website Referral',
  },
  {
    id: 2,
    name: 'Sarah Mitchell',
    initials: 'SM',
    uhcId: 'UHC-11405-M',
    lastCallDate: 'Oct 23, 2024',
    status: 'Follow-up',
    leadSource: 'In-Clinic Inquiry',
  },
  {
    id: 3,
    name: 'Robert Lewis',
    initials: 'RL',
    uhcId: 'UHC-44029-K',
    lastCallDate: 'Oct 20, 2024',
    status: 'Closed',
    leadSource: 'Insurance Provider',
  },
  {
    id: 4,
    name: 'Emily Knight',
    initials: 'EK',
    uhcId: 'UHC-00512-X',
    lastCallDate: 'Oct 24, 2024',
    status: 'New',
    leadSource: 'Emergency Dept',
  },
  {
    id: 5,
    name: 'David Vance',
    initials: 'DV',
    uhcId: 'UHC-22941-O',
    lastCallDate: 'Oct 22, 2024',
    status: 'Follow-up',
    leadSource: 'Website Referral',
  },
];

export const leadBoxMetrics = {
  newLeadsToday: { count: 42, trend: '+12%' },
  pendingFollowups: 18,
  conversionRate: '64%',
  overdueResponses: 5,
};

export const appointmentData = {
  todayOverview: {
    scheduled: 18,
    completed: 12,
  },
  upcomingAppointments: [
    {
      id: 1,
      name: 'James Wilson',
      initials: null,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbG1dMku1FlGU0JyGXdk1TugXwUPBnWDDdopEw5W7C51WREBbK-yoYY0Qp9AlRSVcwgPo6G_xHiF6G6clLcBnViw3Zw2CgLtwoEBYslOWcH3bW_mdcyYPyld_QO4za2IIhFYOO4hQKKh8C6NeZ_XNa04XHsNB_jsNYJVSd8Bci_kTTyaQb7G_q9NhePyzqS-OQAw4hEVx6s5UMIohLgd_ISeydtn2gwmUHFVPQUPzADVmjJkkqEBhwzmPsB77eYTK9_y1K0EIYocU',
      time: '14:00',
      department: 'Cardiology Follow-up',
      status: 'Scheduled',
    },
    {
      id: 2,
      name: 'Sarah Parker',
      initials: 'SP',
      image: null,
      time: '15:30',
      department: 'General Consultation',
      status: 'Completed',
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      initials: null,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnO6wyosdOh2vtSAwN89ol3_bI2ThvKplrW2fzvW-mktSfecPnJbQ5bHwMbA8ANtE75-oyIDPsti9HDuWuXKijam66A3DYfdtqofDM3D3PS-fWDA9m7cwQruKWWeOjS9r0Il7G4cjkrd1E4FbXfPJ0YoZg7PqCZBQ4p-dmbVsUlmiEzm_c0PjFlccVHphod5BxJQ6mL_RgQUvQo2idkHbsyF_d6HnuLMpmHr0RmPE3kO0BKQOVMuXtF31Tny-N8fysX8Nk0FezHno',
      time: 'CANCELLED',
      department: 'Lab Results Review',
      status: 'Cancelled',
    },
  ],
  recentActivity: [
    {
      id: 1,
      patient: 'Robert Fox',
      provider: 'Dr. Alan Turing',
      department: 'Neurology',
      dateTime: 'Oct 07, 2024 • 14:00',
      status: 'Scheduled',
    },
    {
      id: 2,
      patient: 'Jane Cooper',
      provider: 'Dr. Maria Montessori',
      department: 'Pediatrics',
      dateTime: 'Oct 07, 2024 • 09:15',
      status: 'Completed',
    },
  ],
};

export const calendarDays = [
  { day: 29, otherMonth: true },
  { day: 30, otherMonth: true },
  { day: 1 },
  { day: 2 },
  { day: 3, hasEvent: true, eventTime: '9:00 AM', eventName: 'James Wilson' },
  { day: 4 },
  { day: 5 },
  { day: 6 },
  { day: 7, isToday: true, hasEvents: true, events: [
    { time: '10:30 AM', name: 'Sarah Parker', type: 'completed' },
    { time: '2:00 PM', name: 'Robert Fox', type: 'scheduled' }
  ]},
  { day: 8 },
  { day: 9 },
  { day: 10 },
  { day: 11 },
  { day: 12 },
];

export const currentUser = {
  name: 'Dr. Sarah Jenkins',
  role: 'Chief Surgeon',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOJVgByGPGQAOvoTcNGQV_NX_OMcIg3eU1cLQ2-Mj8k8dIjUoTX4t8hAn1ZLFAP-3YgTba0ky7z0LQ9BvsxS7EmBSACsHotr4mDK82M9UUAKdUJd6Ekf43be78zUYxNv8cH8NyZV7MvHbi4dBAVPh2uioqGLFT6av3FaqeybGP8hmIW_3R24NOv5UkC6vijgNoMzXXTKwXlqs2jKUgTHokMdOxv4CTLigSbZLChZ24Q61c0iQMy5VEiu4-MzYjoVjeEEFmCeZcQiE',
};

export const patientDatabase = [
  { phone: '+1 (555) 123-4567', uhcId: 'UHC-98231-L', name: 'James Anderson', dob: '1992-05-15', address: { pincode: '10001', city: 'New York', state: 'NY', country: 'United States' }, email: 'james.anderson@email.com' },
  { phone: '+1 (555) 234-5678', uhcId: 'UHC-11405-M', name: 'Sarah Mitchell', dob: '1988-08-22', address: { pincode: '10002', city: 'New York', state: 'NY', country: 'United States' }, email: 'sarah.m@email.com' },
  { phone: '+1 (555) 345-6789', uhcId: 'UHC-44029-K', name: 'Robert Lewis', dob: '1975-12-10', address: { pincode: '90210', city: 'Los Angeles', state: 'CA', country: 'United States' }, email: 'r.lewis@email.com' },
];

export const leadSources = [
  'Referral',
  'Walk-in',
  'Online Portal',
  'Emergency Services',
  'Insurance Provider',
  'Website Referral',
  'In-Clinic Inquiry',
];

export const pincodeData = {
  '10001': { city: 'New York', state: 'NY', country: 'United States' },
  '10002': { city: 'New York', state: 'NY', country: 'United States' },
  '90210': { city: 'Los Angeles', state: 'CA', country: 'United States' },
  '60601': { city: 'Chicago', state: 'IL', country: 'United States' },
  '33101': { city: 'Miami', state: 'FL', country: 'United States' },
};