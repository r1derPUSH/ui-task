export interface MenuItem {
  id: string;
  label: string;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  isOpen: boolean;
  items: MenuItem[];
  onClose: () => void;
}

import { useState } from "react";

import "./SidebarMenu.css";

export const SidebarMenu = ({ isOpen, items, onClose }: SidebarMenuProps) => {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <div className={`sidebar ${isOpen ? "sidebar--open" : ""}`}>
        <ul>
          {items.map((item) => (
            <SidebarItem key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </>
  );
};

const SidebarItem = ({ item }: { item: MenuItem }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasChildren = !!item.children?.length;

  return (
    <li>
      <div
        style={{ cursor: hasChildren ? "pointer" : "default" }}
        onClick={() => hasChildren && setIsExpanded((prev) => !prev)}
      >
        {item.label}
      </div>

      {hasChildren && isExpanded && (
        <ul>
          {item.children!.map((child) => (
            <SidebarItem key={child.id} item={child} />
          ))}
        </ul>
      )}
    </li>
  );
};
