import type { Meta, StoryObj } from "@storybook/react";
import { BeeGoodButton } from "./BeeGoodButton";

const meta: Meta<typeof BeeGoodButton> = {
  title: "BeeGood/Button",
  component: BeeGoodButton,
  tags: ["autodocs"],
  // parameters: {
  //   design: {
  //     type: "figma",
  //     url: "https://www.figma.com/design/iOTZR0s5XkQAlWMs3qddoT/BeeGood-ECommerce-UI-Project_Hua?node-id=3274-1532&m=dev", // Figma link
  //   },
  // },
};
export default meta;

type Story = StoryObj<typeof BeeGoodButton>;

export const Filled: Story = {
  args: { children: "Add to cart", variant: "filled" },
};

export const Outline: Story = {
  args: { children: "Learn More", variant: "outline" },
};

export const TextOnly: Story = {
  args: { children: "Cancel", variant: "text-only" },
};

export const Small: Story = {
  args: { children: "Small Button", variant: "filled", size: "small" },
};

export const Medium: Story = {
  args: { children: "Medium Button", variant: "filled", size: "medium" },
};

export const Large: Story = {
  args: { children: "Large Button", variant: "filled", size: "large" },
};

export const Disabled: Story = {
  args: { children: "Disabled", variant: "filled", disabled: true },
};

export const WithAction: Story = {
  args: {
    children: "Click Me",
    variant: "filled",
    onClick: () => alert("Button clicked!"),
  },
};
