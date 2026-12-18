import { useEffect, useId, useRef, useState } from "react";
import { Search, X, History } from "lucide-react";
import "./SmartSearch.css";

export function SmartSearch({
  value,
  onChange,
  suggestions,
  placeholder = "Kërko...",
  headerLabel = "Sugjerime",
  size = "md",
  className = "",
}) {
  const [open, setOpen] = useState(false);
  const [filtered, setFiltered] = useState(suggestions);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapRef = useRef(null);
  const debounceRef = useRef(null);
  const listId = useId();
  const optionId = (i) => `${listId}-option-${i}`;

  useEffect(() => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      const q = value.trim().toLowerCase();
      if (!q) setFiltered(suggestions);
      else
        setFiltered(
          suggestions.filter((s) => s.label.toLowerCase().includes(q))
        );
    }, 300);
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
  }, [value, suggestions]);

  // Kur ndryshon lista e filtruar, hiqe zgjedhjen aktive
  useEffect(() => {
    setActiveIndex(-1);
  }, [filtered]);

  // Mbaje elementin aktiv brenda pjesës së dukshme të listës
  useEffect(() => {
    if (!open || activeIndex < 0) return;
    document
      .getElementById(optionId(activeIndex))
      ?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, open]);

  useEffect(() => {
    const onDocClick = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const handleKeyDown = (e) => {
    const len = filtered.length;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault(); // mos e leviz kursorin në input
        setOpen(true);
        if (len > 0) setActiveIndex((i) => (i + 1) % len);
        break;
      case "ArrowUp":
        e.preventDefault();
        setOpen(true);
        if (len > 0)
          setActiveIndex((i) => (i < 0 ? len - 1 : (i - 1 + len) % len));
        break;
      case "Enter":
        if (open && activeIndex >= 0 && filtered[activeIndex]) {
          e.preventDefault();
          onChange(filtered[activeIndex].label);
          setOpen(false);
        }
        break;
      case "Escape":
        setOpen(false);
        setActiveIndex(-1);
        break;
      default:
        break;
    }
  };

  const h = size === "sm" ? "smart-search-h" : "smart-search-h-2";
  const textSize = size === "sm" ? "smart-search-text-size" : "smart-search-text-size-2";
  const iconSize = size === "sm" ? 14 : 16;

  return (
    <div ref={wrapRef} className={`smart-search-box ${className}`}>
      <div
        className={`smart-search-card ${h} ${
          open ? "smart-search-box-2" : "smart-search-box-3"
        }`}
      >
        <Search size={iconSize} className="smart-search-icon" />
        <input
          value={value}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            onChange(e.target.value);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className={`smart-search-input ${textSize}`}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={
            open && activeIndex >= 0 ? optionId(activeIndex) : undefined
          }
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="smart-search-btn"
            aria-label="Pastro"
          >
            <X size={iconSize} />
          </button>
        )}
      </div>

      {open && (
        <div className="smart-search-popup">
          <div className="smart-search-box-4">
            {value.trim() ? "Rezultate" : headerLabel}
          </div>
          <div
            id={listId}
            role={filtered.length > 0 ? "listbox" : undefined}
            className="smart-search-scroll"
          >
            {filtered.length === 0 ? (
              <div className="smart-search-box-5">
                Nuk u gjet asnjë sugjerim
              </div>
            ) : (
              filtered.map((s, i) => {
                const Icon = s.icon ?? History;
                const active = i === activeIndex;
                return (
                  <button
                    key={s.label}
                    id={optionId(i)}
                    type="button"
                    role="option"
                    aria-selected={active}
                    tabIndex={-1}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      onChange(s.label);
                      setOpen(false);
                    }}
                    className={`smart-search-btn-2${
                      active ? " smart-search-btn-2--active" : ""
                    }`}
                  >
                    <Icon size={15} className="smart-search-icon" />
                    <span className="smart-search-text">{s.label}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}