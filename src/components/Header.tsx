import Link from "next/link"
import SectionNav from "./SectionNav"
import BrandLink from "./BrandLink";
import ScrollProgress from "./ScrollProgress";

export default function Header() {
  const readings = false;
  const newsletter = false;
  return (
    <header className="sticky z-50 top-0 bg-background/50 backdrop-blur-sm border-b border-foreground/10">
        <div className="max-w-7xl mx-auto flex items-center px-6 py-3">
            <div className="flex-1">
              <BrandLink />
            </div>
            <div className="flex-1 flex justify-center">
              <SectionNav />
            </div>
            <div className="flex-1 justify-end flex items-center gap-6">
                { newsletter && <Link href="/newsletter" className="btn-secondary">Newsletter</Link> }
                { readings &&  <Link href="/readings" className="btn-secondary">Readings</Link>} 
                < a 
                  href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Resume
                  </a>
            </div>
        </div>
        <ScrollProgress />
    </header>
  );
}