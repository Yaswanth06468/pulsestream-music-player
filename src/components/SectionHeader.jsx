import './SectionHeader.css';

function SectionHeader({ title, actionLabel = 'Show all' }) {
  return (
    <div className="section-header">
      <h2 className="section-header__title">{title}</h2>
      {actionLabel && (
        <button type="button" className="section-header__action">
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default SectionHeader;
