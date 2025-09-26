"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { changeClickedElement, deleteElement, updateElement } from "@/redux/slice/builderSlice";
import clsx from "clsx";
import { Badge } from "@/components/ui/badge";
import { Trash } from "lucide-react";

type Props = {
  element: EditorElement;
};

const FormInputComponent = (props: Props) => {
  const dispatch = useDispatch();
  const state = useSelector((state: RootState) => state.builder);

  const styles = props.element.styles;

  const handleDeleteElement = () => {
    dispatch(deleteElement({ elementDetails: props.element }));
  };

  const handleOnClickBody = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(changeClickedElement({ elementDetails: props.element }));
  };

  const renderFormElement = () => {
    const content = !Array.isArray(props.element.content) ? props.element.content : {};

    switch (props.element.type) {
      case 'textInput':
        return (
          <input
            type="text"
            placeholder={content.placeholder || "Enter text..."}
            style={styles}
            className="w-full p-2 border border-gray-300 rounded"
            disabled={!state.editor.liveMode}
          />
        );
      case 'textarea':
        return (
          <textarea
            placeholder={content.placeholder || "Enter text..."}
            style={styles}
            className="w-full p-2 border border-gray-300 rounded resize-vertical"
            rows={4}
            disabled={!state.editor.liveMode}
          />
        );
      case 'select':
        return (
          <select
            style={styles}
            className="w-full p-2 border border-gray-300 rounded"
            disabled={!state.editor.liveMode}
          >
            {Array.isArray(content.options) ? content.options.map((option: string, index: number) => (
              <option key={index} value={option}>
                {option}
              </option>
            )) : (
              <>
                <option value="option1">Option 1</option>
                <option value="option2">Option 2</option>
                <option value="option3">Option 3</option>
              </>
            )}
          </select>
        );
      case 'checkbox':
        return (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked={content.checked || false}
              disabled={!state.editor.liveMode}
              className="w-4 h-4"
            />
            <span>{content.label || "Checkbox"}</span>
          </label>
        );
      case 'radio':
        return (
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name={content.name || "radio-group"}
              value={content.value || "option1"}
              disabled={!state.editor.liveMode}
              className="w-4 h-4"
            />
            <span>{content.label || "Radio Option"}</span>
          </label>
        );
      default:
        return <div>Unknown form element</div>;
    }
  };

  return (
    <div
      className={clsx("p-[2px] w-full relative transition-all", {
        "!border-blue-500": state.editor.selectedElement.id === props.element.id,
        "!border-solid": state.editor.selectedElement.id === props.element.id,
        "border-dashed border-[1px] border-slate-300 m-[3px]": !state.editor.liveMode,
      })}
      onClick={handleOnClickBody}
    >
      {state.editor.selectedElement.id === props.element.id && !state.editor.liveMode && (
        <Badge className="absolute -top-[23px] -left-[1px] rounded-none rounded-t-lg">{state.editor.selectedElement.name}</Badge>
      )}
      
      {renderFormElement()}
      
      {state.editor.selectedElement.id === props.element.id && !state.editor.liveMode && (
        <div className="absolute bg-primary px-2.5 py-1 text-xs font-bold -top-[25px] -right-[1px] rounded-none rounded-t-lg !text-white">
          <Trash className="cursor-pointer" size={16} onClick={handleDeleteElement} />
        </div>
      )}
    </div>
  );
};

export default FormInputComponent;
