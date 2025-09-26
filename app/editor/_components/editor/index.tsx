"use client";

import { Button } from "@/components/ui/button";
import { changeClickedElement, toggleLiveMode, togglePreviewMode } from "@/redux/slice/builderSlice";
import { RootState } from "@/redux/store";
import { EyeOff } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Recursive from "./_components/recursive";
import clsx from "clsx";

type Props = {
  liveMode: boolean;
};

const Editor = ({ liveMode }: Props) => {
  const dispatch = useDispatch();
  const state = useSelector((state: RootState) => state.builder);

  useEffect(() => {
    if (liveMode) {
      dispatch(toggleLiveMode({ value: true }));
    }
  }, [liveMode]);

  // useEffect(() => {
  //     if (liveMode) {
  //       dispatch({
  //         type: 'TOGGLE_LIVE_MODE',
  //         payload: { value: true },
  //       })
  //     }
  //   }, [liveMode])

  //   //CHALLENGE: make this more performant
  //   useEffect(() => {
  //     const fetchData = async () => {
  //       const response = await getFunnelPageDetails(funnelPageId)
  //       if (!response) return

  //       dispatch({
  //         type: 'LOAD_DATA',
  //         payload: {
  //           elements: response.content ? JSON.parse(response?.content) : '',
  //           withLive: !!liveMode,
  //         },
  //       })
  //     }
  //     fetchData()
  //   }, [funnelPageId])

  const handleClick = () => {
    dispatch(changeClickedElement({ elementDetails: {} }));
  };

  const handleUnpreview = () => {
    dispatch(togglePreviewMode());
    //@ts-ignore
    dispatch(toggleLiveMode());
  };

  return (
    <div
      className={clsx("h-full overflow-scroll ml-[385px] bg-gray-100 transition-all no-scrollbar flex justify-center py-8", {
        "!p-0 !mr-0 !bg-white": state.editor.previewMode === true || state.editor.liveMode === true,
      })}
    >
      {state.editor.previewMode && state.editor.liveMode && (
        <Button variant={"ghost"} size={"icon"} className="w-6 h-6 bg-slate-600 p-[2px] fixed top-4 left-4 z-[100]" onClick={handleUnpreview}>
          <EyeOff />
        </Button>
      )}
      
      {/* A4 Invoice Container */}
      <div 
        className={clsx("a4-container bg-white shadow-lg border border-gray-200 relative", {
          "shadow-none border-none": state.editor.previewMode === true || state.editor.liveMode === true,
        })}
        onClick={handleClick}
        style={{
          width: '210mm', // A4 width
          minHeight: '297mm', // A4 height
          maxWidth: '794px', // A4 width in pixels at 96 DPI
          padding: '20mm', // Standard margin
          boxSizing: 'border-box',
          position: 'relative',
        }}
      >
        {/* Page indicators */}
        {!state.editor.previewMode && !state.editor.liveMode && (
          <>
            <div className="absolute -top-4 left-0 text-xs text-gray-500 bg-white px-2 py-1 rounded shadow-sm border">
              A4 Invoice - 210mm × 297mm
            </div>
            <div className="absolute -top-4 right-0 text-xs text-gray-500 bg-white px-2 py-1 rounded shadow-sm border">
              Page 1
            </div>
          </>
        )}

        {/* Page content */}
        <div className="invoice-content min-h-full">
          {Array.isArray(state.editor.elements) && state.editor.elements.map((childElement) => (
            <Recursive key={childElement.id} element={childElement} />
          ))}
        </div>
        
        {/* Page margins visualization (only in edit mode) */}
        {!state.editor.previewMode && !state.editor.liveMode && (
          <div className="absolute inset-0 pointer-events-none">
            {/* Top margin line */}
            <div className="absolute top-5 left-0 right-0 h-px bg-blue-200 opacity-30"></div>
            {/* Bottom margin line */}
            <div className="absolute bottom-5 left-0 right-0 h-px bg-blue-200 opacity-30"></div>
            {/* Left margin line */}
            <div className="absolute top-0 bottom-0 left-5 w-px bg-blue-200 opacity-30"></div>
            {/* Right margin line */}
            <div className="absolute top-0 bottom-0 right-5 w-px bg-blue-200 opacity-30"></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Editor;
