import { useState, useEffect } from 'react';
import { X, Bolt, UserPlus } from 'lucide-react';
import { patientDatabase, leadSources, pincodeData } from '../data/mockData';

const PatientIntakeForm = ({ isOpen, onClose, prefillPhone }) => {
  const [formData, setFormData] = useState({
    uhcId: '',
    name: '',
    dob: '',
    age: '',
    contactNumber: prefillPhone || '',
    alternateContact: '',
    email: '',
    pincode: '',
    city: '',
    state: '',
    country: '',
    address: '',
    leadSource: '',
    remarks: '',
  });

  useEffect(() => {
    if (prefillPhone) {
      const patient = patientDatabase.find(p => p.phone === prefillPhone);
      if (patient) {
        setFormData(prev => ({
          ...prev,
          uhcId: patient.uhcId,
          name: patient.name,
          dob: patient.dob,
          email: patient.email,
          contactNumber: patient.phone,
          pincode: patient.address.pincode,
          city: patient.address.city,
          state: patient.address.state,
          country: patient.address.country,
        }));
        calculateAge(patient.dob);
      }
    }
  }, [prefillPhone]);

  const calculateAge = (dob) => {
    if (!dob) return;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    setFormData(prev => ({ ...prev, age: age ? `${age} YRS` : '' }));
  };

  const handleDobChange = (e) => {
    const dob = e.target.value;
    setFormData(prev => ({ ...prev, dob }));
    calculateAge(dob);
  };

  const handlePincodeChange = (e) => {
    const pincode = e.target.value;
    setFormData(prev => ({ ...prev, pincode }));
    if (pincodeData[pincode]) {
      setFormData(prev => ({
        ...prev,
        city: pincodeData[pincode].city,
        state: pincodeData[pincode].state,
        country: pincodeData[pincode].country,
      }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-on-background/40 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-surface-container-lowest w-full max-w-4xl max-h-[90vh] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-outline-variant flex flex-col my-auto">
        <div className="flex-none flex justify-between items-center px-8 py-4 border-b border-outline-variant bg-surface">
          <div className="flex items-center gap-2 text-secondary">
            <UserPlus className="w-5 h-5" />
            <h2 className="font-h2 text-[24px] font-bold">Patient Intake Form</h2>
          </div>
          <button
            onClick={onClose}
            className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-all cursor-pointer"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 min-h-0">
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-label-caps text-on-surface-variant block">UHC ID (UNIVERSAL HEALTH CARD)</label>
                <div className="relative">
                  <input
                    name="uhcId"
                    value={formData.uhcId}
                    onChange={handleChange}
                    className="w-full h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface"
                    placeholder="Enter ID for autofill"
                    type="text"
                  />
                  <Bolt className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary/60 w-5 h-5" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label-caps text-on-surface-variant block">PATIENT FULL NAME</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface"
                  placeholder="First, Middle, and Last Name"
                  type="text"
                />
              </div>

              <div className="space-y-2">
                <label className="font-label-caps text-on-surface-variant block">DATE OF BIRTH</label>
                <div className="flex gap-4">
                  <input
                    name="dob"
                    value={formData.dob}
                    onChange={handleDobChange}
                    className="flex-1 h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface"
                    type="date"
                  />
                  <div className="w-32 h-12 border border-outline-variant bg-surface-container rounded-lg flex flex-col items-center justify-center">
                    <span className="text-caption font-label-caps text-on-surface-variant leading-none">CALC. AGE</span>
                    <span className="font-h3 text-secondary">{formData.age || '-- YRS'}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-label-caps text-on-surface-variant block">LEAD SOURCE</label>
                <select
                  name="leadSource"
                  value={formData.leadSource}
                  onChange={handleChange}
                  className="w-full h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface appearance-none"
                >
                  <option value="">Select Lead Source</option>
                  {leadSources.map(source => (
                    <option key={source} value={source}>{source}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-label-caps text-on-surface-variant block">CONTACT NUMBER</label>
                <input
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  className="w-full h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                />
              </div>
              <div className="space-y-2">
                <label className="font-label-caps text-on-surface-variant block">ALTERNATE CONTACT</label>
                <input
                  name="alternateContact"
                  value={formData.alternateContact}
                  onChange={handleChange}
                  className="w-full h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface"
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-label-caps text-on-surface-variant block">EMAIL ADDRESS</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface"
                placeholder="patient@example.com"
                type="email"
              />
            </div>

            <div className="bg-surface-container-low p-6 rounded-xl space-y-6 border border-outline-variant/30">
              <h3 className="font-h3 text-on-surface-variant border-b border-outline-variant/30 pb-2">Address Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <label className="font-label-caps text-on-surface-variant block">PIN CODE</label>
                  <input
                    name="pincode"
                    value={formData.pincode}
                    onChange={handlePincodeChange}
                    className="w-full h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface-container-lowest font-bold"
                    placeholder="10001"
                    type="text"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-on-surface-variant block">CITY</label>
                  <input
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="w-full h-12 px-4 border border-outline-variant rounded-lg bg-surface-container-high text-on-surface-variant cursor-not-allowed"
                    readOnly
                    type="text"
                    placeholder="City"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-on-surface-variant block">STATE</label>
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full h-12 px-4 border border-outline-variant rounded-lg bg-surface-container-high text-on-surface-variant cursor-not-allowed"
                    readOnly
                    type="text"
                    placeholder="State"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-label-caps text-on-surface-variant block">COUNTRY</label>
                  <input
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full h-12 px-4 border border-outline-variant rounded-lg bg-surface-container-high text-on-surface-variant cursor-not-allowed"
                    readOnly
                    type="text"
                    placeholder="Country"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-label-caps text-on-surface-variant block">FULL RESIDENTIAL ADDRESS</label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="w-full h-12 px-4 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface-container-lowest"
                  placeholder="Apartment, Suite, Unit, Street Address"
                  type="text"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="font-label-caps text-on-surface-variant block">CLINICAL REMARKS & NOTES</label>
              <textarea
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface"
                placeholder="Additional observations, allergies, or special instructions..."
                rows="3"
              />
            </div>
          </form>
        </div>

        <div className="flex-none px-8 py-6 border-t border-outline-variant bg-surface flex justify-end items-center gap-4">
          <button
            onClick={onClose}
            className="px-8 h-12 text-on-surface-variant font-bold hover:bg-surface-container-high rounded-lg transition-all"
          >
            Discard Changes
          </button>
          <button
            onClick={handleSubmit}
            className="px-8 h-12 bg-secondary text-white font-bold rounded-lg shadow-sm active:scale-95 transition-all"
          >
            Confirm & Save Intake
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientIntakeForm;