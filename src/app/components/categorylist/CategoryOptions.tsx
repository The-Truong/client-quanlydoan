import React from "react";

export interface CategoryNode {
  id: string | number;
  name: string;
  children?: CategoryNode[];
}

interface CategoryOptionsProps {
  list: CategoryNode[];
  level?: number;
}

export function CategoryOptions({ list, level = 0 }: CategoryOptionsProps) {
  const prefix = level > 0 ? `${"--".repeat(level)} ` : "";

  return (
    <>
      {list.map((item) => (
        <React.Fragment key={item.id}>
          <option value={item.id}>
            {prefix}
            {item.name}
          </option>
          {item.children && item.children.length > 0 && (
            <CategoryOptions list={item.children} level={level + 1} />
          )}
        </React.Fragment>
      ))}
    </>
  );
}