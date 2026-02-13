import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Toast } from "../../components/Toast/Toast";
import "./ToastStory.css";

const meta: Meta<typeof Toast> = {
  title: "Toast",
  component: Toast,
};

export default meta;

type Story = StoryObj<typeof Toast>;

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button className="toast-button" onClick={() => setOpen(true)}>
          Show Toast
        </button>

        <Toast {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },

  args: {
    message: "This is a toast message",
    type: "info",
    duration: 3000,
    showCloseButton: true,
  },
};

export const Success: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button className="toast-button" onClick={() => setOpen(true)}>
          Show Success
        </button>

        <Toast {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    message: "Operation successful!",
    type: "success",
    duration: 3000,
    showCloseButton: true,
  },
};

export const Error: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button className="toast-button" onClick={() => setOpen(true)}>
          Show Error
        </button>

        <Toast {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    message: "Something went wrong!",
    type: "error",
    duration: 3000,
    showCloseButton: true,
  },
};

export const WithoutManualClose: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button className="toast-button" onClick={() => setOpen(true)}>
          Show Toast
        </button>

        <Toast {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    message: "Auto dismiss only",
    type: "info",
    duration: 3000,
    showCloseButton: false,
  },
};

export const LongDuration: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);

    return (
      <>
        <button className="toast-button" onClick={() => setOpen(true)}>
          Show Long Toast
        </button>
        <Toast {...args} isOpen={open} onClose={() => setOpen(false)} />
      </>
    );
  },
  args: {
    message: "This stays longer",
    type: "info",
    duration: 6000,
    showCloseButton: true,
  },
};
