import React, { useState, useEffect } from "react";
import Checkbox from "../Checkbox/Checkbox";
import Button from "../Button/Button";
import "./PageSelector.css";

/**
 * Props:
 *  - title: string
 *  - pages: [{id, name}]
 */
export default function PageSelector({ title = "All pages", pages = [] }) {
  const [checkedMap, setCheckedMap] = useState({});
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    const initial = pages.reduce((acc, p) => ({ ...acc, [p.id]: false }), {});
    setCheckedMap(initial);
    setSelectAll(false);
  }, [pages]);

  const toggleItem = (id) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      setSelectAll(Object.values(next).every(Boolean));
      return next;
    });
  };

  const toggleSelectAll = (nextVal) => {
    const next = typeof nextVal === "boolean" ? nextVal : !selectAll;
    setSelectAll(next);
    setCheckedMap(pages.reduce((acc, p) => ({ ...acc, [p.id]: next }), {}));
  };

  const onDone = () => {
    const selected = pages.filter((p) => checkedMap[p.id]);
    alert(
      selected.length
        ? `Selected: ${selected.map((s) => s.name).join(", ")}`
        : "No pages selected"
    );
  };

  return (
    <div className="selector-card" role="dialog" aria-label="Page selector">
      <div className="selector-body">
        <div className="selector-row select-all">
          <div className="label">{title}</div>
          <div className="checkbox-wrap">
            <Checkbox
              checked={selectAll}
              onChange={toggleSelectAll}
              ariaLabel="select all"
            />
          </div>
        </div>

        <div className="divider" />

        <div className="pages-list">
          {pages.map((p) => (
            <div className="selector-row page-row" key={p.id}>
              <div className="label">{p.name}</div>
              <div className="checkbox-wrap">
                <Checkbox
                  checked={!!checkedMap[p.id]}
                  onChange={() => toggleItem(p.id)}
                  ariaLabel={`select ${p.name}`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="divider" />

        <div className="action-row">
          <Button onClick={onDone}>Done</Button>
        </div>
      </div>
    </div>
  );
}
