import {type ReactNode, useId} from "react";
import classes from "./SegmentedRadioButton.module.css";

type Option<T extends string = string> = { value: T, label: ReactNode };

type Props<T extends string = string> = {
    label: string;
    name?: string;

    value: T;
    onChange: (value: T) => void;

    options: readonly Option<T>[];
}

export function SegmentedRadioButton<T extends string = string>(props: Props<T>) {
    const name = props.name ?? useId();

    return (
        <fieldset className={classes.segmentedRadioGroup}>
            {props.label && <legend>{props.label}</legend>}

            {props.options.map(opt => (
                <label key={opt.value}>
                    <input type={"radio"}
                           name={name}
                           value={opt.value}
                           checked={props.value === opt.value}
                           onChange={() => props.onChange(opt.value)}
                    />

                    {opt.label}
                </label>))}
        </fieldset>);
}
