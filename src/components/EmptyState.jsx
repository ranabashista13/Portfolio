/**
 * Composed fallback for content lists that have nothing to show yet. The
 * portfolio data is populated, so this appears only when a list is emptied in
 * content.js or a future CMS returns zero items.
 */
export default function EmptyState({ icon: Icon, eyebrow, title, body, action }) {
  return (
    <div className="empty-state">
      {Icon ? (
        <span className="empty-state-icon" aria-hidden="true">
          <Icon size={24} />
        </span>
      ) : null}
      <p className="eyebrow caption-3">{eyebrow}</p>
      <h3 className="heading-5">{title}</h3>
      <p className="body-3 subtle empty-state-body">{body}</p>
      {action ? <div className="empty-state-action">{action}</div> : null}
    </div>
  );
}
