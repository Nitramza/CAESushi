"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type TouchEvent } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  type Variants,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Menu, Minus, Plus, X } from "lucide-react";
import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";
import { getWhatsAppUrl, siteData, withBasePath } from "@/data/siteData";

const navItems = [
  { label: "Inicio", href: "#inicio" },
  { label: "Menú", href: "#menu" },
  { label: "Promos", href: "#promocion" },
  { label: "Quiénes somos", href: "#quienes-somos" },
  { label: "Ubicación", href: "#ubicacion" },
] as const;

type SlideId = (typeof navItems)[number]["href"];

function SiteNavigation({
  activeSlide,
  onNavigate,
}: {
  activeSlide: SlideId;
  onNavigate: (slide: SlideId) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  function navigate(event: React.MouseEvent<HTMLAnchorElement>, slide: SlideId) {
    event.preventDefault();
    onNavigate(slide);
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a className="header-logo" href="#inicio" onClick={(event) => navigate(event, "#inicio")} aria-label="CAE Sushi, inicio">
          <Image
            src={withBasePath(siteData.logo)}
            alt="CAE Sushi"
            width={1643}
            height={892}
            priority
          />
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSlide === item.href ? "active" : undefined}
              aria-current={activeSlide === item.href ? "page" : undefined}
              onClick={(event) => navigate(event, item.href)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Navegación móvil"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={activeSlide === item.href ? "active" : undefined}
                aria-current={activeSlide === item.href ? "page" : undefined}
                onClick={(event) => navigate(event, item.href)}
              >
                {item.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function SlideFooter({ showSocials = false }: { showSocials?: boolean }) {
  return (
    <footer className={showSocials ? "slide-footer slide-footer-social" : "slide-footer"}>
      {showSocials && (
        <div className="social-links">
          <span>Nuestras redes sociales</span>
          <a href={siteData.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="CAE Sushi en Facebook">
            <SiFacebook size={18} aria-hidden="true" />
          </a>
          <a href={siteData.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="CAE Sushi en Instagram">
            <SiInstagram size={19} aria-hidden="true" />
          </a>
        </div>
      )}
      <span className="footer-copy">© 2026 CAE Sushi</span>
    </footer>
  );
}

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<(typeof siteData.menuCategories)[number]>(
    "Entradas",
  );
  const [expandedCategory, setExpandedCategory] = useState(false);
  const [compactItemCount, setCompactItemCount] = useState(3);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [orderOpen, setOrderOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<(typeof siteData.menuItems)[number] | null>(null);
  const [previewDirection, setPreviewDirection] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduceMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const updateCompactCount = () => {
      setCompactItemCount(window.innerWidth >= 1800 ? 5 : window.innerWidth >= 1400 ? 4 : 3);
    };
    updateCompactCount();
    window.addEventListener("resize", updateCompactCount);
    return () => window.removeEventListener("resize", updateCompactCount);
  }, []);

  const listVariants: Variants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.08 },
    },
  };
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 25 },
    },
  };

  useEffect(() => {
    if (!previewItem && !orderOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [previewItem, orderOpen]);

  const menuPriority: Partial<Record<(typeof siteData.menuCategories)[number], readonly string[]>> = {
    "Rollos naturales": ["Dragón", "777", "California"],
    "Rollos empanizados": ["Aguachile", "Tokio", "Flaka"],
    "Rollos horneados": ["To-Te", "Salmoncito Especial", "Acá y Allá"],
  };
  const priority = menuPriority[activeCategory] || [];
  const categoryItems = siteData.menuItems
    .filter((item) => item.category === activeCategory)
    .sort((first, second) => {
      const firstIndex = priority.indexOf(first.name);
      const secondIndex = priority.indexOf(second.name);
      const firstRank = firstIndex === -1 ? Number.MAX_SAFE_INTEGER : firstIndex;
      const secondRank = secondIndex === -1 ? Number.MAX_SAFE_INTEGER : secondIndex;
      return firstRank - secondRank;
    });
  const visibleItems = expandedCategory ? categoryItems : categoryItems.slice(0, compactItemCount);

  function getItemId(item: (typeof siteData.menuItems)[number]) {
    return `${item.category}-${item.name}`;
  }

  const selectedItems = siteData.menuItems.filter((item) => quantities[getItemId(item)] > 0);
  const orderCount = selectedItems.reduce((total, item) => total + quantities[getItemId(item)], 0);
  const getUnitPrice = (item: (typeof siteData.menuItems)[number]) =>
    Number(item.price.replace(/[^0-9]/g, ""));
  const orderTotal = selectedItems.reduce(
    (total, item) => total + getUnitPrice(item) * quantities[getItemId(item)],
    0,
  );
  useEffect(() => {
    if (selectedItems.length === 0) return;

    const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "Tu selección se perderá si actualizas o sales de la página.";
    };

    window.addEventListener("beforeunload", warnBeforeLeaving);
    return () => window.removeEventListener("beforeunload", warnBeforeLeaving);
  }, [selectedItems.length]);

  const orderMessage = selectedItems.length
    ? [
        "Hola, CAE. Quiero pedir para recoger:",
        "",
        ...selectedItems.map((item) => {
          const quantity = quantities[getItemId(item)];
          const subtotal = getUnitPrice(item) * quantity;
          return `• ${quantity} × ${item.name} (${item.price} MXN c/u) — $${subtotal} MXN`;
        }),
        "",
        `Total estimado: $${orderTotal} MXN`,
        "¿Me confirman el total y a qué hora puedo pasar?",
      ].join("\n")
    : "";

  function toggleItem(item: (typeof siteData.menuItems)[number]) {
    const itemId = getItemId(item);
    setQuantities((current) => {
      const next = { ...current };
      if (next[itemId]) delete next[itemId];
      else next[itemId] = 1;
      return next;
    });
  }

  function changeQuantity(item: (typeof siteData.menuItems)[number], amount: number) {
    const itemId = getItemId(item);
    if (orderOpen && amount < 0 && selectedItems.length === 1 && quantities[itemId] === 1) {
      setOrderOpen(false);
    }
    setQuantities((current) => {
      const nextQuantity = Math.max(0, Math.min(20, (current[itemId] || 0) + amount));
      const next = { ...current };
      if (nextQuantity === 0) delete next[itemId];
      else next[itemId] = nextQuantity;
      return next;
    });
  }

  function getItemSummary(item: (typeof siteData.menuItems)[number]) {
    return item.description || item.topping || [item.inside, item.outside].filter(Boolean).join(" · ");
  }

  const previewItems = siteData.menuItems.filter((item) => item.category === activeCategory);
  const previewIndex = previewItem
    ? previewItems.findIndex((item) => getItemId(item) === getItemId(previewItem))
    : -1;

  function movePreview(direction: number) {
    if (!previewItem || previewItems.length < 2) return;
    const nextIndex = (previewIndex + direction + previewItems.length) % previewItems.length;
    setPreviewDirection(direction);
    setPreviewItem(previewItems[nextIndex]);
  }

  function setSpotlight(event: MouseEvent<HTMLElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    const style = event.currentTarget.style as CSSStyleDeclaration & {
      [key: `--${string}`]: string;
    };
    style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <section className="menu-section section-space" id="menu">
      <div className="container">
        <div className="section-heading menu-heading">
          <div className="menu-title-lockup" aria-label="Menú">
            <span className="menu-title-primary" aria-hidden="true">MENU</span>
            <span className="menu-title-script" aria-hidden="true">menu</span>
          </div>
          <p className="section-intro">
            Elige una categoría y elige el que más se te antoje
          </p>
        </div>

        <div className="menu-browser">
        <div className="menu-toolbar">
          <div className="category-tabs" role="tablist" aria-label="Filtrar menú por categoría">
            {siteData.menuCategories.map((category) => (
              <button
                key={category}
                className={activeCategory === category ? "category-tab active" : "category-tab"}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => {
                  setActiveCategory(category);
                  setExpandedCategory(false);
                }}
              >
                {category}
                {activeCategory === category && <span className="tab-indicator" />}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            className="menu-groups"
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            key={activeCategory}
          >
            <motion.section className="menu-group" key={`${activeCategory}-${expandedCategory}`} variants={cardVariants}>
              <div className="menu-group-heading">
                <h3>{activeCategory}</h3>
                <span>{categoryItems.length} productos</span>
              </div>
              <div className="menu-grid">
                {visibleItems.map((item) => {
                      const itemId = getItemId(item);
                      const quantity = quantities[itemId] || 0;
                      const isSelected = quantity > 0;
                      return (
                      <motion.article
                        key={itemId}
                        className={isSelected ? "menu-card selected" : "menu-card"}
                        variants={cardVariants}
                        whileHover={reduceMotion ? undefined : { y: -3 }}
                        onMouseMove={setSpotlight}
                        onClick={(event) => {
                          if ((event.target as HTMLElement).closest("button, label, input")) return;
                          setPreviewDirection(0);
                          setPreviewItem(item);
                        }}
                        style={{ "--card-image": `url("${withBasePath(item.image)}")` } as CSSProperties}
                      >
                        <label className="menu-select" title={`Seleccionar ${item.name}`}>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => toggleItem(item)}
                            aria-label={`Agregar ${item.name} al pedido`}
                          />
                          <span aria-hidden="true" />
                        </label>
                        <button
                          className="menu-image"
                          type="button"
                          onClick={() => {
                            setPreviewDirection(0);
                            setPreviewItem(item);
                          }}
                          aria-label={`Ver detalles de ${item.name}`}
                          style={{ "--card-image": `url("${withBasePath(item.image)}")` } as CSSProperties}
                        />
                        <div className="menu-card-copy">
                          <div className="menu-card-title-row">
                            <h4>{item.name}</h4>
                          </div>
                          <p className="menu-summary">{getItemSummary(item)}</p>
                          <div className="menu-card-meta">
                            {isSelected ? (
                              <span className="menu-selected-copy">{quantity} en tu pedido</span>
                            ) : item.tag ? <span className="menu-tag">{item.tag}</span> : <span />}
                            <span className="menu-price">{item.price} MXN</span>
                          </div>
                        </div>
                      </motion.article>
                      );
                })}
              </div>
              {categoryItems.length > compactItemCount && (
                <div className="menu-pagination">
                  <button
                    type="button"
                    className="menu-more-button"
                    onClick={() => setExpandedCategory((expanded) => !expanded)}
                    aria-expanded={expandedCategory}
                  >
                    {expandedCategory ? "Ver menos" : "Ver más"}
                  </button>
                </div>
              )}
            </motion.section>
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
      {selectedItems.length > 0 && !previewItem && !orderOpen && createPortal(
          <motion.button
            className="order-fab button button-primary"
            type="button"
            onClick={() => setOrderOpen(true)}
            initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
            transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 25 }}
          >
            <SiWhatsapp size={19} aria-hidden="true" />
            <span className="order-fab-label">Revisar pedido</span>
            <span className="order-count" aria-label={`${orderCount} productos seleccionados`}>
              {orderCount}
            </span>
          </motion.button>,
          document.body
        )}
        {previewItem && createPortal(
          <motion.div
            key="product-preview-modal"
            className="product-preview-backdrop"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setPreviewItem(null);
            }}
          >
            <motion.div
              className="product-preview"
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-preview-title"
              onKeyDown={(event) => {
                if (event.key === "Escape") setPreviewItem(null);
              }}
              tabIndex={-1}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 25 }}
            >
              <button
                className="product-preview-close"
                type="button"
                onClick={() => setPreviewItem(null)}
                aria-label="Cerrar vista del producto"
              >
                <X size={21} aria-hidden="true" />
              </button>
              <button
                className="product-preview-nav product-preview-nav-previous"
                type="button"
                onClick={() => movePreview(-1)}
                aria-label="Ver producto anterior"
              >
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button
                className="product-preview-nav product-preview-nav-next"
                type="button"
                onClick={() => movePreview(1)}
                aria-label="Ver producto siguiente"
              >
                <ArrowRight size={20} aria-hidden="true" />
              </button>
              {selectedItems.length > 0 && (
                <button
                  className="preview-order-fab"
                  type="button"
                  onClick={() => {
                    setPreviewItem(null);
                    setOrderOpen(true);
                  }}
                  aria-label={`Revisar pedido con ${orderCount} productos`}
                >
                  <SiWhatsapp size={21} aria-hidden="true" />
                  <span>{orderCount}</span>
                </button>
              )}
              <AnimatePresence mode="wait" custom={previewDirection}>
                <motion.div
                  className="product-preview-slide"
                  key={getItemId(previewItem)}
                  custom={previewDirection}
                  variants={{
                    enter: (direction: number) => ({ opacity: 0, x: direction === 0 ? 0 : direction * 72 }),
                    center: { opacity: 1, x: 0 },
                    exit: (direction: number) => ({ opacity: 0, x: direction === 0 ? 0 : direction * -72 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 28 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.16}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) movePreview(1);
                    else if (info.offset.x > 60) movePreview(-1);
                  }}
                >
                  <div className="product-preview-stage">
                    <div
                      className="product-preview-image"
                      role="img"
                      aria-label={previewItem.imageAlt}
                      style={{ "--preview-image": `url("${withBasePath(previewItem.image)}")` } as CSSProperties}
                    />
                  </div>
                  <div className="product-preview-copy">
                    <span className="product-preview-category">{previewItem.category}</span>
                    <div className="product-preview-title-row">
                      <h2 id="product-preview-title">{previewItem.name}</h2>
                      <strong>{previewItem.price} MXN</strong>
                    </div>
                    {previewItem.description && <p className="product-preview-description">{previewItem.description}</p>}
                    <div className="product-preview-details">
                      {previewItem.inside && <p><strong>Por dentro</strong><span>{previewItem.inside}</span></p>}
                      {previewItem.outside && <p><strong>Por fuera</strong><span>{previewItem.outside}</span></p>}
                      {previewItem.topping && <p><strong>Topping / terminado</strong><span>{previewItem.topping}</span></p>}
                    </div>
                    {previewItem.tag && <span className="product-preview-tag">{previewItem.tag}</span>}
                    <div className="product-preview-order">
                      {quantities[getItemId(previewItem)] > 0 ? (
                        <>
                          <span>Cantidad en tu pedido</span>
                          <div className="quantity-control quantity-control-large">
                            <button
                              type="button"
                              onClick={() => changeQuantity(previewItem, -1)}
                              aria-label={`Quitar uno de ${previewItem.name}`}
                            >
                              <Minus size={17} aria-hidden="true" />
                            </button>
                            <span aria-live="polite">{quantities[getItemId(previewItem)]}</span>
                            <button
                              type="button"
                              onClick={() => changeQuantity(previewItem, 1)}
                              aria-label={`Agregar uno más de ${previewItem.name}`}
                            >
                              <Plus size={17} aria-hidden="true" />
                            </button>
                          </div>
                        </>
                      ) : (
                        <button className="button button-primary" type="button" onClick={() => toggleItem(previewItem)}>
                          Agregar a mi pedido
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>,
          document.body,
        )}
        {orderOpen && selectedItems.length > 0 && createPortal(
          <motion.div
            key="order-review-modal"
            className="order-modal-backdrop"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setOrderOpen(false);
            }}
          >
            <motion.div
              className="order-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="order-modal-title"
              onKeyDown={(event) => {
                if (event.key === "Escape") setOrderOpen(false);
              }}
              tabIndex={-1}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: 24, scale: 0.98 }}
              transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 300, damping: 25 }}
            >
              <div className="order-modal-heading">
                <div>
                  <span>Pedido para recoger</span>
                  <h2 id="order-modal-title">Revisa tu pedido</h2>
                </div>
                <button type="button" onClick={() => setOrderOpen(false)} aria-label="Cerrar resumen del pedido">
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <div className="order-lines">
                {selectedItems.map((item) => {
                  const itemId = getItemId(item);
                  const quantity = quantities[itemId];
                  return (
                    <div className="order-line" key={itemId}>
                      <div>
                        <strong>{item.name}</strong>
                        <span>{item.price} MXN c/u</span>
                      </div>
                      <div className="order-line-controls">
                        <div className="quantity-control">
                          <button type="button" onClick={() => changeQuantity(item, -1)} aria-label={`Quitar uno de ${item.name}`}>
                            <Minus size={14} aria-hidden="true" />
                          </button>
                          <span>{quantity}</span>
                          <button type="button" onClick={() => changeQuantity(item, 1)} aria-label={`Agregar uno más de ${item.name}`}>
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>
                        <strong>${getUnitPrice(item) * quantity}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="order-total">
                <span>Total estimado</span>
                <strong>${orderTotal} MXN</strong>
              </div>
              <p className="order-note">El restaurante confirmará disponibilidad y total final.</p>
              <a
                className="button button-primary order-confirm"
                href={getWhatsAppUrl(orderMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiWhatsapp size={19} aria-hidden="true" />
                Confirmar por WhatsApp
              </a>
            </motion.div>
          </motion.div>,
          document.body,
        )}
    </section>
  );
}

function PromotionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = siteData.promotions.length;

  function goTo(index: number) {
    setActiveIndex((index + total) % total);
  }

  return (
    <section className="promotion-section section-space" id="promocion">
      <div className="container">
        <div className="promo-carousel">
          <div className="promo-viewport">
            <div className="promo-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>
              {siteData.promotions.map((promo) => (
                <div className="promo-slide" key={promo.label}>
                  <div className="promotion-panel">
                    <div
                      className="promotion-art"
                      aria-hidden="true"
                      style={{ "--promotion-image": `url("${withBasePath(siteData.promotionImage)}")` } as CSSProperties}
                    >
                      <div className="promotion-photo" />
                    </div>
                    <div className="promotion-copy">
                      <p className="eyebrow"><span /> {promo.label}</p>
                      <h2>{promo.title}</h2>
                      {promo.offer && (
                        <strong className="promotion-offer"><span>{promo.offer}</span> MXN</strong>
                      )}
                      <p>{promo.description}</p>
                      {promo.cta && (
                        <a
                          className="button button-whatsapp"
                          href={getWhatsAppUrl(promo.cta.message)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <SiWhatsapp size={18} aria-hidden="true" />
                          {promo.cta.label}
                        </a>
                      )}
                      <span className="promotion-footnote">{promo.footnote}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="promo-arrow promo-arrow-prev"
            aria-label="Promoción anterior"
            onClick={() => goTo(activeIndex - 1)}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="promo-arrow promo-arrow-next"
            aria-label="Promoción siguiente"
            onClick={() => goTo(activeIndex + 1)}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>

          <div className="promo-dots" role="tablist" aria-label="Promociones">
            {siteData.promotions.map((promo, index) => (
              <button
                key={promo.label}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                aria-label={`Ver promoción ${index + 1}: ${promo.label}`}
                className={`promo-dot${index === activeIndex ? " is-active" : ""}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about-section section-space" id="quienes-somos">
      <div className="container">
        <div className="about-panel">
          <div className="about-heading">
            <h2>Quiénes somos</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <h3>Más de ocho años<br />preparando sushi</h3>
              <p>Llevamos más de 8 años preparando sushi. En CAE nacimos con un sabor y un estilo culichi, cada rollo tiene su propia sazón y queremos que cada visita se sienta como estar entre amigos.</p>
              <p className="about-copy-full">Los hacemos al momento y los servimos bien. Nuestro objetivo es que pruebes algo diferente, con sabor, con cariño y con el toque de CAE. Puedes venir solo, con tu familia o con amigos; siempre hay un rollo esperando para ti.</p>
              <p className="about-copy-mobile">Rollo por rollo, servimos sushi al momento con sazón culichi, ingredientes frescos y la atención de casa.</p>
              <a className="button button-primary" href="#menu">Ver menú</a>
            </div>
            <div
              className="about-photo"
              role="img"
              aria-label="Restaurante y equipo de CAE Sushi"
              style={{ "--about-image": `url("${withBasePath(siteData.aboutImage)}")` } as CSSProperties}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(siteData.address)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteData.address)}`;

  return (
    <section className="location-section section-space" id="ubicacion">
      <div className="container">
        <div className="location-panel">
          <div className="location-copy">
            <h2>Ubicación y horarios</h2>
            <address className="location-address">{siteData.address}</address>
            <div className="hours-block">
              <h3>Horarios</h3>
              <div className="hours-list">
                <p><span>Lunes</span><strong>2:00 p. m. a 10:00 p. m.</strong></p>
                <p><span>Martes</span><strong>2:00 p. m. a 10:00 p. m.</strong></p>
                <p className="closed"><span>Miércoles</span><strong>Cerrado</strong></p>
                <p><span>Jueves</span><strong>2:00 p. m. a 10:00 p. m.</strong></p>
                <p><span>Viernes</span><strong>2:00 p. m. a 10:00 p. m.</strong></p>
                <p><span>Sábado</span><strong>2:00 p. m. a 10:00 p. m.</strong></p>
                <p><span>Domingo</span><strong>1:00 p. m. a 8:00 p. m.</strong></p>
              </div>
            </div>
            <h3 className="contact-heading">Contacto</h3>
            <a className="location-phone" href={`tel:${siteData.phone.replace(/\s/g, "")}`}>
              {siteData.phoneDisplay}
            </a>
            <div className="location-socials" aria-label="Redes sociales">
              <a href={siteData.facebookUrl} target="_blank" rel="noopener noreferrer" aria-label="CAE Sushi en Facebook">
                <SiFacebook size={18} aria-hidden="true" />
              </a>
              <a href={siteData.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="CAE Sushi en Instagram">
                <SiInstagram size={19} aria-hidden="true" />
              </a>
            </div>
            <a className="button button-primary" href={directionsUrl} target="_blank" rel="noopener noreferrer">
              Abrir en Google Maps
            </a>
          </div>
          <div className="map-frame">
          <iframe
            title="Ubicación de CAE Sushi en San Andrés Cholula"
            src={mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SiteExperience() {
  const [activeSlide, setActiveSlide] = useState<SlideId>("#inicio");
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash as SlideId;
      if (navItems.some((item) => item.href === hash)) setActiveSlide(hash);
    };
    const navigateWithKeyboard = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, button, [role='dialog']")) return;

      const currentIndex = navItems.findIndex((item) => item.href === activeSlide);
      const offset = event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
      if (!offset) return;

      event.preventDefault();
      const nextIndex = Math.min(navItems.length - 1, Math.max(0, currentIndex + offset));
      navigateTo(navItems[nextIndex].href);
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("popstate", syncHash);
    window.addEventListener("keydown", navigateWithKeyboard);
    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("popstate", syncHash);
      window.removeEventListener("keydown", navigateWithKeyboard);
    };
  }, [activeSlide]);

  function navigateTo(slide: SlideId) {
    setActiveSlide(slide);
    window.history.pushState(null, "", slide);
  }

  function handleInternalNavigation(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented) return;

    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;

    const slide = anchor.hash as SlideId;
    if (navItems.some((item) => item.href === slide)) {
      event.preventDefault();
      navigateTo(slide);
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    if (!window.matchMedia("(max-width: 680px)").matches) return;
    const target = event.target as HTMLElement;
    if (target.closest("button, a, input, textarea, select, iframe, [role='dialog']")) return;

    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (!touchStart.current) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStart.current.x;
    const deltaY = touch.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;

    const currentIndex = navItems.findIndex((item) => item.href === activeSlide);
    const nextIndex = Math.min(
      navItems.length - 1,
      Math.max(0, currentIndex + (deltaX < 0 ? 1 : -1)),
    );
    if (nextIndex !== currentIndex) navigateTo(navItems[nextIndex].href);
  }

  function slideState(slide: SlideId) {
    return {
      "data-active": activeSlide === slide,
      "aria-hidden": activeSlide !== slide,
    };
  }

  return (
    <main
      className="site-content"
      data-active-slide={activeSlide}
      onClick={handleInternalNavigation}
      style={{
        "--navbar-background": `url("${withBasePath(siteData.navbarBackground)}")`,
        "--navbar-menu-background": `url("${withBasePath(siteData.navbarMenuBackground)}")`,
        "--hero-section-background": `url("${withBasePath(siteData.heroBackground)}")`,
        "--menu-background": `url("${withBasePath(siteData.menuBackground)}")`,
      } as CSSProperties}
    >
      <SiteNavigation activeSlide={activeSlide} onNavigate={navigateTo} />
      <div className="slides-stage" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <motion.div className="experience-slide hero-slide" {...slideState("#inicio")}>
          <section className="hero-section" id="inicio">
            <div className="container home-dashboard">
              <div
                className="hero-layout"
                style={{ "--hero-background": `url("${withBasePath(siteData.heroImage)}")` } as CSSProperties}
              >
                <div className="hero-copy">
                  <h1>Rollos de <em>Sushi</em><br />que sí <em>llenan</em>.</h1>
                  <p className="hero-description">Sushi estilo culichi preparado al momento en San Andrés Cholula.</p>
                  <div className="hero-actions">
                    <a className="button button-primary" href="#menu" onClick={(event) => {
                      event.preventDefault();
                      navigateTo("#menu");
                    }}>Ver menú</a>
                    <a
                      className="button button-whatsapp"
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <SiWhatsapp size={18} aria-hidden="true" />
                      Pedir para recoger
                    </a>
                  </div>
                </div>
              </div>

              <div className="home-summary-grid">
                <a className="home-summary home-promotion" href="#promocion">
                  <span className="home-summary-copy">
                    <span className="home-summary-label">Promos</span>
                    <strong>Promos de lunes, martes y eventos</strong>
                    <span className="home-summary-link">Ver promoción</span>
                  </span>
                </a>
                <a className="home-summary" href="#quienes-somos">
                  <span className="home-summary-copy">
                    <span className="home-summary-label">Quiénes somos</span>
                    <p>Más de ocho años preparando sushi con sabor y atención de casa.</p>
                    <span className="home-summary-link">Conócenos</span>
                  </span>
                </a>
                <a className="home-summary home-location" href="#ubicacion">
                  <span className="home-summary-copy">
                    <span className="home-summary-label">Ubicación y horarios</span>
                    <p>{siteData.address}</p>
                    <span className="home-summary-link">Ver ubicación</span>
                  </span>
                </a>
              </div>
            </div>
          </section>
        </motion.div>

        <motion.div className="experience-slide menu-slide" {...slideState("#menu")}>
          <MenuSection />
        </motion.div>
        <motion.div className="experience-slide" {...slideState("#promocion")}>
          <PromotionSection />
        </motion.div>
        <motion.div className="experience-slide" {...slideState("#quienes-somos")}>
          <AboutSection />
        </motion.div>
        <motion.div className="experience-slide location-slide" {...slideState("#ubicacion")}>
          <LocationSection />
        </motion.div>
      </div>
      <SlideFooter />
    </main>
  );
}