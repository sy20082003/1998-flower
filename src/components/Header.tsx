"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { navGroups } from "@/data/categories";
import type { Product } from "@/data/products";
import { searchWithNearby } from "@/lib/search";
import Image from "next/image";

export default function Header() {
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const outcome = useMemo(() => searchWithNearby(query, 6), [query]);
  const suggestions = outcome.results;
  const nearby = outcome.nearby.slice(0, 4);

  const renderSuggestion = (p: Product) => (
    <Link
      href={`/san-pham/${p.slug}`}
      key={p.slug}
      className="suggestionItem"
      onClick={handleSuggestionClick}
    >
      <Image src={p.image} alt={p.name} width={44} height={44} sizes="44px" className="suggestionImg" />
      <div className="suggestionInfo">
        <span className="suggestionName">{p.name}</span>
        <span className="suggestionPrice">{p.price}</span>
      </div>
    </Link>
  );

  // Khoá cuộn trang khi menu mobile đang mở
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Đóng gợi ý tìm kiếm khi bấm ra ngoài ô search
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setOpenGroup(null);
  };

  const toggleGroup = (slug: string) => {
    setOpenGroup((prev) => (prev === slug ? null : slug));
  };

  const goToSearchPage = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setShowSuggestions(false);
    router.push(`/tim-kiem?q=${encodeURIComponent(trimmed)}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToSearchPage(query);
  };

  const handleSuggestionClick = () => {
    setShowSuggestions(false);
    setQuery("");
  };

  return (
    <>
      <div className="topbar">
        🌸 1998 Flower — Giao hoa trong <strong>60 phút</strong> tại TP HCM &nbsp;|&nbsp;
        Hotline: <a href="tel:0976848744">0976 848 744</a>
      </div>

      <header className="siteHeader">
        <div className="headerInner">
          <button
            className="hamburgerBtn"
            aria-label="Mở menu danh mục"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>

          <Link href="/" className="logo" onClick={closeMenu}>
            <Image
              src="/logoweb.png"
              alt="1998 Flower"
              width={108}
              height={40}
              priority
              style={{ height: "40px", width: "auto", objectFit: "contain" }}
            />
          </Link>

          <div className="searchBar" ref={searchWrapRef}>
            <form onSubmit={handleSearchSubmit} className="searchForm" role="search">
              <input
                type="text"
                placeholder="Tìm mẫu hoa hoặc giá (500k)..."
                id="search-input"
                autoComplete="off"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => {
                  if (query.trim()) setShowSuggestions(true);
                }}
              />
              <button type="submit" aria-label="Tìm kiếm">🔍</button>
            </form>

            {showSuggestions && query.trim() && (
              <div className="searchSuggestions">
                {suggestions.length > 0 ? (
                  <>
                    {suggestions.map(renderSuggestion)}
                    <button
                      type="button"
                      className="suggestionSeeAll"
                      onClick={() => goToSearchPage(query)}
                    >
                      Xem tất cả kết quả cho “{query.trim()}”
                    </button>
                  </>
                ) : nearby.length > 0 ? (
                  <>
                    <div className="suggestionNote">{outcome.note}</div>
                    {nearby.map(renderSuggestion)}
                    <button
                      type="button"
                      className="suggestionSeeAll"
                      onClick={() => goToSearchPage(query)}
                    >
                      Xem tất cả mẫu có giá gần nhất
                    </button>
                  </>
                ) : (
                  <div className="suggestionEmpty">
                    Không tìm thấy mẫu hoa phù hợp.<br />
                    Gọi <a href="tel:0976848744">0976 848 744</a> để được tư vấn trực tiếp!
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="headerContact">
            <strong>Hotline: 0976 848 744</strong>
          </div>
        </div>
      </header>

      {/* ── NAV DESKTOP (ẩn trên mobile qua CSS) ── */}
      <nav className="siteNav">
        <div className="navInner">
          {navGroups.map((group) => (
            <div className="navItem" key={group.slug}>
              <Link href={`/danh-muc/${group.slug}`}>
                {group.label}
                {group.children && group.children.length > 0 ? " ▾" : ""}
              </Link>
              {group.children && group.children.length > 0 && (
                <div className="dropdown">
                  {group.children.map((child) => (
                    <Link href={`/danh-muc/${child.slug}`} key={child.slug}>
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="navItem navSale">
            <a href="tel:0976848744">🔥 Freeship toàn TP.HCM!</a>
          </div>
        </div>
      </nav>

      {/* ── OVERLAY + DRAWER MENU (MOBILE) ── */}
      <div
        className={`mobileOverlay ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
      />

      <aside
        className={`mobileDrawer ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobileDrawerHeader">
          <span className="mobileDrawerTitle">Danh mục hoa</span>
          <button className="mobileCloseBtn" aria-label="Đóng menu" onClick={closeMenu}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        <div className="mobileDrawerBody">
          {navGroups.map((group) => {
            const children = group.children ?? [];
            const isOpen = openGroup === group.slug;
            const inner = (
              <>
                <span className="mobileGroupLabel">{group.label}</span>
                <svg className="mobileGroupChevron" viewBox="0 0 24 24" aria-hidden="true">
                  <path d={children.length ? "M6 9l6 6 6-6" : "M9 6l6 6-6 6"} />
                </svg>
              </>
            );

            // Nhóm không có danh mục con -> bấm là đi thẳng tới trang danh mục
            if (!children.length) {
              return (
                <div className="mobileGroup" key={group.slug}>
                  <Link href={`/danh-muc/${group.slug}`} className="mobileGroupRow" onClick={closeMenu}>{inner}</Link>
                </div>
              );
            }

            return (
              <div className={`mobileGroup ${isOpen ? "open" : ""}`} key={group.slug}>
                <button type="button" className="mobileGroupRow" aria-expanded={isOpen} onClick={() => toggleGroup(group.slug)}>
                  {inner}
                </button>
                <div className={`mobileSubList ${isOpen ? "open" : ""}`}>
                  <div className="mobileSubInner">
                    {children.map((child) => (
                      <Link href={`/danh-muc/${child.slug}`} key={child.slug} className="mobileSubLink" onClick={closeMenu}>
                        {child.label}
                      </Link>
                    ))}
                    <Link href={`/danh-muc/${group.slug}`} className="mobileSubLink mobileSubLinkAll" aria-label={`Xem tất cả ${group.label}`} onClick={closeMenu}>
                      Xem tất cả
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mobileDrawerFoot">
          <p>Giao hoa miễn phí toàn TP.HCM</p>
          <div>
            <a href="tel:0976848744" className="footCall" onClick={closeMenu}>Gọi 0976 848 744</a>
            <a href="https://zalo.me/0976848744" className="footZalo" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Nhắn Zalo</a>
          </div>
        </div>
      </aside>
    </>
  );
}
