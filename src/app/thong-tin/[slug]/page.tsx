import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { INFO_PAGES, infoPageBySlug } from "@/data/infoPages";
import { SITE, clip } from "@/lib/site";

interface Props {
  params: { slug: string };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return INFO_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = infoPageBySlug[params.slug];
  if (!page) return { title: "Không tìm thấy — 1998 Flower", robots: { index: false } };
  const title = clip(`${page.title} | ${SITE.name}`, 60);
  const description = clip(page.description, 155);
  const path = `/thong-tin/${page.slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", locale: "vi_VN", siteName: SITE.name },
  };
}

export default function InfoPageView({ params }: Props) {
  const page = infoPageBySlug[params.slug];
  if (!page) notFound();

  return (
    <>
      <Header />

      <div className="breadcrumbBar">
        <div className="breadcrumbInner">
          <Link href="/">Trang chủ</Link> <span>/</span> <span>{page.title}</span>
        </div>
      </div>

      <article className="infoPage">
        <h1 className="infoTitle">{page.title}</h1>
        {page.sections.map((s, i) => (
          <section key={i} className="infoSection">
            {s.heading && <h2 className="infoHeading">{s.heading}</h2>}
            {s.paragraphs?.map((p, j) => <p key={j}>{p}</p>)}
            {s.bullets && (
              <ul>
                {s.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            )}
          </section>
        ))}

        <div className="infoCta">
          <a href={`tel:${SITE.phone}`} className="btnPrimary">☎ Gọi {SITE.phoneDisplay}</a>
          <a href={SITE.social.zalo} target="_blank" rel="noopener noreferrer" className="btnZalo">💬 Nhắn Zalo</a>
        </div>

        <nav className="infoNav" aria-label="Thông tin khác">
          {INFO_PAGES.filter((p) => p.slug !== page.slug).map((p) => (
            <Link key={p.slug} href={`/thong-tin/${p.slug}`}>{p.label}</Link>
          ))}
        </nav>
      </article>

      <Footer />
    </>
  );
}
