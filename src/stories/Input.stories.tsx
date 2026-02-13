import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Input } from "../components/Input/Input";

const meta: Meta<typeof Input> = {
  title: "Input",
  component: Input,
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState("");

    return (
      <Input
        value={value}
        onChange={setValue}
        placeholder="Type something..."
      />
    );
  },
};

export const Password: Story = {
  render: () => {
    const [value, setValue] = useState("");

    return (
      <Input
        type="password"
        value={value}
        onChange={setValue}
        placeholder="Type something..."
      />
    );
  },
};

export const Clearable: Story = {
  render: () => {
    const [value, setValue] = useState("Hello");

    return <Input value={value} onChange={setValue} clearable />;
  },
};

export const Number: Story = {
  render: () => {
    const [value, setValue] = useState("");

    return <Input type="number" value={value} onChange={setValue} />;
  },
};
