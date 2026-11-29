function EmailSummary({ subject, preview }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="line-clamp-1 text-[19px] font-semibold leading-snug text-on-surface">
        {subject}
      </h3>
      <p className="line-clamp-2 text-[16px] text-on-surface-variant">{preview}</p>
    </div>
  )
}

export default EmailSummary