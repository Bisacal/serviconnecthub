import { useId, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, Wrench } from "lucide-react";

import { Popover, PopoverAnchor, PopoverContent } from "@/components/ui/popover";
import { getCategoryBySlug } from "@/lib/marketplace-data";
import { useServiceCategories } from "@/lib/public-providers";
import { normalizeServiceName } from "@/lib/service-search";

/** Searchable dropdown of the live service categories; typed text is still accepted as a keyword search. */
export function ServiceCategorySelect({ id, value, onChange, fieldClass, inputClass }: { id: string; value: string; onChange: (value: string) => void; fieldClass: string; inputClass: string }) {
  const { categories } = useServiceCategories();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const anchorRef = useRef<HTMLDivElement>(null);
  const listId = `${useId()}-list`;

  const query = normalizeServiceName(value);
  const selected = categories.find((category) => normalizeServiceName(category.name) === query);
  const options = useMemo(() => {
    if (!query || selected) return categories;
    return categories.filter((category) => {
      const extra = getCategoryBySlug(category.slug)?.subcategories.join(" ") ?? "";
      return normalizeServiceName(`${category.name} ${category.description ?? ""} ${extra}`).includes(query);
    });
  }, [categories, query, selected]);

  const choose = (name: string) => { onChange(name); setOpen(false); setActive(-1); };
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) { setOpen(true); return; }
      if (options.length === 0) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((current) => (current + step + options.length) % options.length);
    } else if (event.key === "Enter" && open && active >= 0 && options[active]) {
      event.preventDefault();
      choose(options[active].name);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverAnchor asChild>
        <div ref={anchorRef} className={fieldClass}>
          <Search className="size-4 shrink-0 text-terracotta" aria-hidden="true" />
          <input
            id={id}
            name="service"
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
            autoComplete="off"
            value={value}
            onChange={(event) => { onChange(event.target.value); setOpen(true); setActive(-1); }}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            onKeyDown={onKeyDown}
            className={inputClass}
            placeholder="Choose a service category"
          />
          <button type="button" tabIndex={-1} aria-label={open ? "Close service categories" : "Show service categories"} onClick={() => setOpen((current) => !current)} className="-mr-1 grid size-8 shrink-0 place-items-center rounded-full text-muted-warm hover:text-brand">
            <ChevronDown className={`size-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
          </button>
        </div>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        sideOffset={6}
        collisionPadding={12}
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        onInteractOutside={(event) => { if (anchorRef.current?.contains(event.target as Node)) event.preventDefault(); }}
        className="w-(--radix-popover-trigger-width) max-h-[min(20rem,var(--radix-popover-content-available-height))] overflow-y-auto overscroll-contain rounded-2xl border-sand-deep bg-primary-foreground p-1.5 text-ink shadow-lift"
      >
        <ul id={listId} role="listbox" aria-label="Service categories">
          {options.map((category, index) => {
            const Icon = getCategoryBySlug(category.slug)?.icon ?? Wrench;
            const isSelected = selected?.slug === category.slug;
            return (
              <li
                key={category.slug}
                id={`${listId}-${index}`}
                role="option"
                aria-selected={isSelected}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => choose(category.name)}
                onMouseEnter={() => setActive(index)}
                className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-sm ${index === active ? "bg-sand" : ""} ${isSelected ? "font-semibold text-brand" : ""}`}
              >
                <Icon className="size-4 shrink-0 text-terracotta" aria-hidden="true" />
                <span className="min-w-0 flex-1">{category.name}</span>
                {isSelected && <Check className="size-4 shrink-0 text-accent-green" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
        {options.length === 0 && <p className="px-3 py-3 text-sm text-muted-warm">No category matches “{value.trim()}”. Press Search to look for it by keyword.</p>}
      </PopoverContent>
    </Popover>
  );
}
