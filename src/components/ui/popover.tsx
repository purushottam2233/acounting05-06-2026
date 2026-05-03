import * as React from "react";
import { cn } from "./utils";

interface PopoverContextValue {
  open: boolean;
  setOpen: (value: boolean) => void;
}

const PopoverContext = React.createContext<PopoverContextValue | null>(null);

export function Popover({
  children,
  open: controlledOpen,
  onOpenChange,
}: {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [open, setOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const value = {
    open: isControlled ? controlledOpen! : open,
    setOpen: (next: boolean) => {
      if (!isControlled) setOpen((prev) => prev && next ? prev : next);
      onOpenChange?.(next);
    },
  };

  return (
    <PopoverContext.Provider value={value}>{children}</PopoverContext.Provider>
  );
}

export function PopoverTrigger({
  asChild,
  children,
}: {
  asChild?: boolean;
  children: React.ReactNode;
}) {
  const context = React.useContext(PopoverContext);
  if (!context) return null;

  const handleClick = () => context.setOpen(!context.open);

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      onClick: (...args: any[]) => {
        handleClick();
        const childOnClick = (children.props as any).onClick;
        childOnClick?.(...args);
      },
    });
  }

  return (
    <button type="button" onClick={handleClick}>
      {children}
    </button>
  );
}

export function PopoverContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const context = React.useContext(PopoverContext);
  if (!context || !context.open) return null;

  return (
    <div className={cn("rounded-md border border-slate-200 bg-white shadow-lg", className)}>
      {children}
    </div>
  );
}
