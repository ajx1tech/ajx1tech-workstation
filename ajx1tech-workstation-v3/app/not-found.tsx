import Link from 'next/link';import Win from '@/components/Win';
export default function NotFound(){return <Win path="~/404.log" className="detail"><div className="eyebrow">ERROR / ENOENT</div><h1>404<span className="heading-period">.</span></h1><p className="detail-summary">This file or route does not exist.</p><Link className="primary-button" href="/">Return to workstation →</Link></Win>}
