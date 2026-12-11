export default function Win({ id, path, children, className = '', label }: { id?: string; path: string; children: React.ReactNode; className?: string; label?: string }) {
 return <section id={id} className={`win ${className}`} aria-label={label||path}><div className="win-t"><span className="window-mark">▰</span><span>{path}</span><span className="win-spacer"/><span className="win-deco" aria-hidden="true">● &nbsp; WINDOW</span></div><div className="win-b">{children}</div></section>;
}
