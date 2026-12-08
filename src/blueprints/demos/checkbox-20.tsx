"use client";

import { Fragment, useId } from "react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { CheckboxTree } from "@/blueprints/ui/checkbox-tree";
import { Label } from "@/blueprints/ui/label";

interface TreeNode {
  id: string;
  label: string;
  defaultChecked?: boolean;
  children?: TreeNode[];
}

const initialTree: TreeNode = {
  children: [
    { defaultChecked: true, id: "2", label: "Volcanoes" },
    {
      children: [
        { id: "4", label: "Victoria Falls" },
        { defaultChecked: true, id: "5", label: "Iguazu Falls" },
      ],
      id: "3",
      label: "Cascades",
    },
    { id: "6", label: "Fjordlands" },
  ],
  id: "1",
  label: "Landscapes",
};

export default function Checkbox20() {
  const id = useId();
  return (
    <div className="space-y-3">
      <CheckboxTree
        renderNode={({ node, isChecked, onCheckedChange, children }) => (
          <Fragment key={`${id}-${node.id}`}>
            <div className="flex items-center gap-2">
              <Checkbox
                checked={isChecked}
                id={`${id}-${node.id}`}
                onCheckedChange={onCheckedChange}
              />
              <Label htmlFor={`${id}-${node.id}`}>{node.label}</Label>
            </div>
            {children && <div className="ms-6 space-y-3">{children}</div>}
          </Fragment>
        )}
        tree={initialTree}
      />
    </div>
  );
}
