"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { changeClickedElement, deleteElement } from "@/redux/slice/builderSlice";
import clsx from "clsx";
import { Badge } from "@/components/ui/badge";
import { Trash, FileText } from "lucide-react";

type Props = {
  element: EditorElement;
};

const PageBreakComponent = (props: Props) => {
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
      className={clsx("w-full relative transition-all my-8", {
        "!border-blue-500 border-2 border-dashed rounded": state.editor.selectedElement.id === props.element.id && !state.editor.liveMode,
        "border-dashed border-[1px] border-slate-300 p-2": !state.editor.liveMode,
      })}
      onClick={handleOnClickBody}
    >
      {state.editor.selectedElement.id === props.element.id && !state.editor.liveMode && (
        <Badge className="absolute -top-[23px] -left-[1px] rounded-none rounded-t-lg">{state.editor.selectedElement.name}</Badge>
      )}
      
      {/* Page break visual indicator */}
      <div className="flex items-center justify-center py-4">
        <div className="flex items-center gap-2 text-gray-500">
          <div className="h-px bg-gray-300 flex-1"></div>
          <div className="flex items-center gap-1 px-3 py-1 bg-gray-100 rounded-full text-xs">
            <FileText size={12} />
            <span>Page Break</span>
          </div>
          <div className="h-px bg-gray-300 flex-1"></div>
        </div>
      </div>
      
      {/* Actual page break for print */}
      <div 
        style={styles} 
        className="page-break print:break-before-page"
      />
      
      {state.editor.selectedElement.id === props.element.id && !state.editor.liveMode && (
        <div className="absolute bg-primary px-2.5 py-1 text-xs font-bold -top-[25px] -right-[1px] rounded-none rounded-t-lg !text-white">
          <Trash className="cursor-pointer" size={16} onClick={handleDeleteElement} />
        </div>
      )}
    </div>
  );
};

export default PageBreakComponent;
