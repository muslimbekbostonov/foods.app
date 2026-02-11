function SidePanel({ isOpen, onClose, children }) {
  return (
    <>
      {/* Qoraygan fon */}
      <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-500 z-20
          ${isOpen ? "opacity-100 visible" : "opacity-0 invisible"}
        `}
        onClick={onClose}
      />

      {/* O'ngdan chiqadigan panel */}
      <div
        className={`
          fixed top-0 right-0 h-full w-96 bg-[#1F1D2B] z-30
          transition-transform duration-500
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {children}
      </div>
    </>
  )
}

export default SidePanel;
