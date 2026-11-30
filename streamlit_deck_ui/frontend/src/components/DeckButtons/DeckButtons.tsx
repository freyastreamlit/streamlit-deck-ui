import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

import "./DeckButtons.css";

type DeckButtonsMode = | "checkbox" | "radio";
type DeckButtonsOrientation = | "horizontal" | "vertical";

type DeckButtonsProps = {
  labels: string[];
  value?: Record<string, boolean>;
  mode?: DeckButtonsMode;
  orientation?: DeckButtonsOrientation;
  fontSize?: number;
  shell?: boolean;
  padding?: number;
  wrap?: boolean;
  maxWidth?: number | string | null;
  onChange?: ( value: Record<string, boolean> ) => void;
};

export function DeckButtons({
      labels,
      value = {},
      mode = "checkbox",
      orientation = "horizontal",
      fontSize = 14,
      shell = true,
      padding = 12,
      wrap = false,
      maxWidth = null,
      onChange,
    }: DeckButtonsProps) {

  const [state, setState] = useState<Record<string, boolean>>({});

  useEffect(() => {

    const initialState: Record<string, boolean> = {};

    labels.forEach((label) => { initialState[label] = value[label] ?? false });

    setState(initialState);

  }, [labels, value]);

  function toggleButton( label: string ) {

    let nextState: Record<string, boolean> = {};

    if (mode === "radio") { labels.forEach( (item) => { nextState[item] = item === label } ) }
    else { nextState = { ...state, [label]: !state[label] } } // toggle the clicked button

    setState(nextState);

    onChange?.(nextState);
  }

  const responsive = orientation === "horizontal" && wrap;
  const constrained = maxWidth != null;
  const shellStyle = {
    ...(shell ? { "--deck-padding": `${padding}px` } : {}),
    ...(constrained ? { "--deck-max-width": typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth } : {}),
  } as CSSProperties;

  return (
    <div
      className={`${shell ? "deck-buttons-shell" : "deck-buttons-shell-none"}${responsive ? " deck-buttons-wrap" : ""}${constrained ? " deck-buttons-constrained" : ""}`}
      style={shellStyle} >

      <div className={`deck-buttons-row ${orientation}`}>

        {labels.map((label) => {

          const active = state[label];

          return (

            <button
              key={label}
              type="button"
              className={ `deck-button ${ active ? "active" : "inactive" }` }
              onClick={() => toggleButton(label) }
            >

              <div className="deck-button-inner">

                <div className="deck-button-label" style={{ "--deck-font-size": `${fontSize}px` } as CSSProperties}> {label} </div>

              </div>

            </button>

          );
        })}

      </div>

    </div>
  );
}
