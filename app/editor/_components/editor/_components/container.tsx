"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { addElement, changeClickedElement, deleteElement } from "@/redux/slice/builderSlice";
import { v4 } from "uuid";

import clsx from "clsx";
import Recursive from "./recursive";
import { Trash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { defaultStyles } from "@/lib/constants";

type Props = {
  element: EditorElement;
};

const Container = ({ element }: Props) => {
  const { id, content, name, styles, type } = element;

  const dispatch = useDispatch();
  const state = useSelector((state: RootState) => state.builder);

  const handleOnDrop = (e: React.DragEvent, type: string) => {
    e.stopPropagation();
    const componentType = e.dataTransfer.getData("componentType") as EditorBtns;

    switch (componentType) {
      case "text":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "Text Element" },
              id: v4(),
              name: "Text",
              styles: {
                color: "black",
                ...defaultStyles,
              },
              type: "text",
            },
          })
        );
        break;
      case "link":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "Link Element", href: "#" },
              id: v4(),
              name: "Link",
              styles: {
                color: "black",
                ...defaultStyles,
              },
              type: "link",
            },
          })
        );
        break;
      case "video":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { src: "https://www.youtube.com/embed/A3l6YYkXzzg?si=zbcCeWcpq7Cwf8W1" },
              id: v4(),
              name: "Video",
              styles: {},
              type: "video",
            },
          })
        );
        break;
      case "container":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: [],
              id: v4(),
              name: "Container",
              styles: { ...defaultStyles },
              type: "container",
            },
          })
        );
        break;
      case "contactForm":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: [],
              id: v4(),
              name: "Contact Form",
              styles: {},
              type: "contactForm",
            },
          })
        );
        break;
      case "paymentForm":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: [],
              id: v4(),
              name: "Contact Form",
              styles: {},
              type: "paymentForm",
            },
          })
        );
        break;
      case "2Col":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: [
                {
                  content: [],
                  id: v4(),
                  name: "Container",
                  styles: { ...defaultStyles, width: "100%" },
                  type: "container",
                },
                {
                  content: [],
                  id: v4(),
                  name: "Container",
                  styles: { ...defaultStyles, width: "100%" },
                  type: "container",
                },
              ],
              id: v4(),
              name: "Two Columns",
              styles: { ...defaultStyles, display: "flex" },
              type: "2Col",
            },
          })
        );
        break;
      case "3Col":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: [
                {
                  content: [],
                  id: v4(),
                  name: "Container",
                  styles: { ...defaultStyles, width: "100%" },
                  type: "container",
                },
                {
                  content: [],
                  id: v4(),
                  name: "Container",
                  styles: { ...defaultStyles, width: "100%" },
                  type: "container",
                },
                {
                  content: [],
                  id: v4(),
                  name: "Container",
                  styles: { ...defaultStyles, width: "100%" },
                  type: "container",
                },
              ],
              id: v4(),
              name: "Three Columns",
              styles: { ...defaultStyles, display: "flex" },
              type: "3Col",
            },
          })
        );
        break;
      case "4Col":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: Array.from({ length: 4 }, () => ({
                content: [],
                id: v4(),
                name: "Container",
                styles: { ...defaultStyles, width: "100%" },
                type: "container",
              })),
              id: v4(),
              name: "Four Columns",
              styles: { ...defaultStyles, display: "flex" },
              type: "4Col",
            },
          })
        );
        break;
      case "5Col":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: Array.from({ length: 5 }, () => ({
                content: [],
                id: v4(),
                name: "Container",
                styles: { ...defaultStyles, width: "100%" },
                type: "container",
              })),
              id: v4(),
              name: "Five Columns",
              styles: { ...defaultStyles, display: "flex" },
              type: "5Col",
            },
          })
        );
        break;
      case "6Col":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: Array.from({ length: 6 }, () => ({
                content: [],
                id: v4(),
                name: "Container",
                styles: { ...defaultStyles, width: "100%" },
                type: "container",
              })),
              id: v4(),
              name: "Six Columns",
              styles: { ...defaultStyles, display: "flex" },
              type: "6Col",
            },
          })
        );
        break;
      case "7Col":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: Array.from({ length: 7 }, () => ({
                content: [],
                id: v4(),
                name: "Container",
                styles: { ...defaultStyles, width: "100%" },
                type: "container",
              })),
              id: v4(),
              name: "Seven Columns",
              styles: { ...defaultStyles, display: "flex" },
              type: "7Col",
            },
          })
        );
        break;
      case "image":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { src: "", alt: "Image" },
              id: v4(),
              name: "Image",
              styles: { ...defaultStyles },
              type: "image",
            },
          })
        );
        break;
      case "divider":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "" },
              id: v4(),
              name: "Divider",
              styles: { 
                ...defaultStyles, 
                width: "100%", 
                height: "1px", 
                backgroundColor: "#e5e7eb",
                margin: "10px 0"
              },
              type: "divider",
            },
          })
        );
        break;
      case "spacer":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "" },
              id: v4(),
              name: "Spacer",
              styles: { 
                ...defaultStyles, 
                width: "100%", 
                height: "50px"
              },
              type: "spacer",
            },
          })
        );
        break;
      case "pageBreak":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "Page Break" },
              id: v4(),
              name: "Page Break",
              styles: { 
                ...defaultStyles, 
                width: "100%", 
                height: "20px",
                borderTop: "2px dashed #ccc",
                textAlign: "center",
                fontSize: "12px",
                color: "#666"
              },
              type: "pageBreak",
            },
          })
        );
        break;
      case "table":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "Table" },
              id: v4(),
              name: "Table",
              styles: { 
                ...defaultStyles, 
                border: "1px solid #ccc",
                width: "100%"
              },
              type: "table",
            },
          })
        );
        break;
      case "barcode":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "1234567890" },
              id: v4(),
              name: "Barcode",
              styles: { 
                ...defaultStyles, 
                fontFamily: "monospace",
                fontSize: "12px",
                textAlign: "center"
              },
              type: "barcode",
            },
          })
        );
        break;
      case "qrCode":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "QR Code" },
              id: v4(),
              name: "QR Code",
              styles: { 
                ...defaultStyles, 
                width: "100px",
                height: "100px",
                border: "1px solid #ccc",
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              type: "qrCode",
            },
          })
        );
        break;
      case "signature":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "Signature" },
              id: v4(),
              name: "Signature",
              styles: { 
                ...defaultStyles, 
                width: "200px",
                height: "100px",
                border: "1px solid #ccc",
                textAlign: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              type: "signature",
            },
          })
        );
        break;
      case "rotateText":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { innerText: "Rotated Text" },
              id: v4(),
              name: "Rotate Text",
              styles: { 
                ...defaultStyles, 
                transform: "rotate(-90deg)",
                transformOrigin: "center"
              },
              type: "rotateText",
            },
          })
        );
        break;
      case "textInput":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { placeholder: "Enter text..." },
              id: v4(),
              name: "Text Input",
              styles: { 
                ...defaultStyles, 
                width: "100%",
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px"
              },
              type: "textInput",
            },
          })
        );
        break;
      case "select":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { options: ["Option 1", "Option 2", "Option 3"] },
              id: v4(),
              name: "Select",
              styles: { 
                ...defaultStyles, 
                width: "100%",
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px"
              },
              type: "select",
            },
          })
        );
        break;
      case "checkbox":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { label: "Checkbox", checked: false },
              id: v4(),
              name: "Checkbox",
              styles: { 
                ...defaultStyles, 
                display: "flex",
                alignItems: "center",
                gap: "8px"
              },
              type: "checkbox",
            },
          })
        );
        break;
      case "radio":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { label: "Radio Option", name: "radio-group", value: "option1" },
              id: v4(),
              name: "Radio",
              styles: { 
                ...defaultStyles, 
                display: "flex",
                alignItems: "center",
                gap: "8px"
              },
              type: "radio",
            },
          })
        );
        break;
      case "textarea":
        dispatch(
          addElement({
            containerId: id,
            elementDetails: {
              content: { placeholder: "Enter text..." },
              id: v4(),
              name: "Textarea",
              styles: { 
                ...defaultStyles, 
                width: "100%",
                minHeight: "100px",
                padding: "8px",
                border: "1px solid #ccc",
                borderRadius: "4px",
                resize: "vertical"
              },
              type: "textarea",
            },
          })
        );
        break;
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDragStart = (e: React.DragEvent, type: string) => {
    if (type === "__body") return;
    e.dataTransfer.setData("componentType", type);
  };

  const handleOnClickBody = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(changeClickedElement({ elementDetails: element }));
  };

  const handleDeleteElement = () => {
    dispatch(deleteElement({ elementDetails: element }));
  };

  return (
    <div
      style={styles}
      className={clsx("relative transition-all group", {
        "max-w-full w-full": type === "container" || type === "2Col" || type === "3Col" || type === "4Col" || type === "5Col" || type === "6Col" || type === "7Col",
        "h-fit": type === "container",
        "h-full overflow-y-scroll overflow-x-hidden": type === "__body",
        "flex flex-col md:!flex-row": type === "2Col" || type === "3Col" || type === "4Col" || type === "5Col" || type === "6Col" || type === "7Col",
        "!border-blue-500": state.editor.selectedElement.id === id && !state.editor.liveMode && state.editor.selectedElement.type !== "__body",
        "!border-yellow-400 !border-4": state.editor.selectedElement.id === id && !state.editor.liveMode && state.editor.selectedElement.type === "__body",
        "!border-solid": state.editor.selectedElement.id === id && !state.editor.liveMode,
        "border-dashed border-[1px] border-slate-300 p-3": !state.editor.liveMode,
      })}
      onDrop={(e) => handleOnDrop(e, id)}
      onDragOver={handleDragOver}
      draggable={type !== "__body"}
      onClick={handleOnClickBody}
      onDragStart={(e) => handleDragStart(e, "container")}
    >
      <Badge
        className={clsx("absolute -top-[23px] -left-[1px] rounded-none rounded-t-lg hidden", {
          block: state.editor.selectedElement.id === element.id && !state.editor.liveMode,
        })}
      >
        {element.name}
      </Badge>

      {Array.isArray(content) && content.map((childElement) => <Recursive key={childElement.id} element={childElement} />)}

      {state.editor.selectedElement.id === element.id && !state.editor.liveMode && state.editor.selectedElement.type !== "__body" && (
        <div className="absolute bg-primary px-2.5 py-1 text-xs font-bold -top-[25px] -right-[1px] rounded-none rounded-t-lg !text-white">
          <Trash className="cursor-pointer" size={16} onClick={handleDeleteElement} />
        </div>
      )}
    </div>
  );
};

export default Container;
