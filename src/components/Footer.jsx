const Footer = ({ customText = 'MedCloud Systems' }) => {
  return (
    <footer className="mt-auto flex justify-between items-center px-10 py-4 w-full bg-surface-container-lowest border-t border-outline-variant">
      <div className="flex flex-col">
        <span className="font-label-caps text-on-surface-variant">{customText}</span>
        <p className="font-caption text-on-surface-variant opacity-70">© 2024 MedCloud Systems • Clinical Performance Portal</p>
      </div>
      <div className="flex items-center gap-6">
        <a className="font-caption text-on-surface-variant hover:underline flex items-center gap-1" href="#">
          <span className="w-2 h-2 rounded-full bg-on-tertiary-container"></span>
          System Status: Optimal
        </a>
        <a className="font-caption text-on-surface-variant hover:underline" href="#">Privacy Policy</a>
        <a className="font-caption text-on-surface-variant hover:underline" href="#">Technical Support</a>
      </div>
    </footer>
  );
};

export default Footer;