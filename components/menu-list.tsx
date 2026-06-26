import { getAllMenuItems } from "@/lib/menu-utils";
import { MenuListClient } from "@/components/menu-list-client";
import { SectionHeading } from "@/components/section-heading";

export function MenuList() {
  const items = getAllMenuItems();

  return (
    <div className="space-y-20">
      <SectionHeading
        eyebrow="Order Online"
        eyebrowJa="オンライン注文"
        title="Build your order"
        description="Add items to your cart, adjust quantities, and proceed to checkout. Payment is simulated — no real charges."
      />
      <MenuListClient items={items} />
    </div>
  );
}
