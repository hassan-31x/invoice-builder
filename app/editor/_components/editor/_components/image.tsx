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

const ImageComponent = (props: Props) => {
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

  return (
    <div
      style={styles}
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
      
      {!Array.isArray(props.element.content) && props.element.content.src ? (
        <img 
          src={props.element.content.src} 
          alt={props.element.content.alt || "Image"} 
          className="w-full h-auto"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%236b7280'%3ENo Image%3C/text%3E%3C/svg%3E";
          }}
        />
      ) : (
        <div className="w-full h-32 bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-500">
          Click to add image
        </div>
      )}
      
      {state.editor.selectedElement.id === props.element.id && !state.editor.liveMode && (
        <div className="absolute bg-primary px-2.5 py-1 text-xs font-bold -top-[25px] -right-[1px] rounded-none rounded-t-lg !text-white">
          <Trash className="cursor-pointer" size={16} onClick={handleDeleteElement} />
        </div>
      )}
    </div>
  );
};

export default ImageComponent;
