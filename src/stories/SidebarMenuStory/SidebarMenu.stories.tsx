import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import {
  SidebarMenu,
  type MenuItem,
} from "../../components/SidebarMenu/SidebarMenu";
import "./SidebarMenuStory.css";

const meta: Meta<typeof SidebarMenu> = {
  title: "Navigation/SidebarMenu",
  component: SidebarMenu,
};

export default meta;

type Story = StoryObj<typeof SidebarMenu>;

const oneLevelItems: MenuItem[] = [
  { id: "1", label: "Dashboard" },
  { id: "2", label: "Profile" },
  { id: "3", label: "Settings" },
];

const twoLevelItems: MenuItem[] = [
  { id: "1", label: "Dashboard" },
  {
    id: "2",
    label: "Settings",
    children: [
      { id: "2-1", label: "Profile" },
      { id: "2-2", label: "Security" },
    ],
  },
];

export const OneLevel: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button className="menu-open-button" onClick={() => setOpen(true)}>
          Open Menu
        </button>

        <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    items: oneLevelItems,
  },
};

export const TwoLevel: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button className="menu-open-button" onClick={() => setOpen(true)}>
          Open Menu
        </button>

        <SidebarMenu {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    items: twoLevelItems,
  },
};

export const Closed: Story = {
  args: {
    isOpen: false,
    items: oneLevelItems,
    onClose: () => {},
  },
};
