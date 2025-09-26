import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import TextPlaceholder from "./text-placeholder";
import OneColumnPlaceholder from "./one-column-placeholder";
import TwoColumnsPlaceholder from "./two-columns-placeholder";
import ThreeColumnsPlaceholder from "./three-columns-placeholder";
import FourColumnsPlaceholder from "./four-columns-placeholder";
import FiveColumnsPlaceholder from "./five-columns-placeholder";
import SixColumnsPlaceholder from "./six-columns-placeholder";
import SevenColumnsPlaceholder from "./seven-columns-placeholder";
import ImagePlaceholder from "./image-placeholder";
import DividerPlaceholder from "./divider-placeholder";
import SpacerPlaceholder from "./spacer-placeholder";
import PageBreakPlaceholder from "./page-break-placeholder";
import TablePlaceholder from "./table-placeholder";
import BarcodePlaceholder from "./barcode-placeholder";
import QRCodePlaceholder from "./qrcode-placeholder";
import SignaturePlaceholder from "./signature-placeholder";
import RotateTextPlaceholder from "./rotate-text-placeholder";
import TextInputPlaceholder from "./text-input-placeholder";
import SelectPlaceholder from "./select-placeholder";
import CheckboxPlaceholder from "./checkbox-placeholder";
import RadioPlaceholder from "./radio-placeholder";
import TextareaPlaceholder from "./textarea-placeholder";

type ElementsType = {
  Component: React.ReactNode;
  label: string;
  id: EditorBtns;
  group: "general" | "columns" | "forms";
};

const ComponentsTab = () => {
  const elements: ElementsType[] = [
    // General Elements
    {
      Component: <TextPlaceholder />,
      label: "Text/HTML",
      id: "text",
      group: "general",
    },
    {
      Component: <ImagePlaceholder />,
      label: "Image",
      id: "image",
      group: "general",
    },
    {
      Component: <DividerPlaceholder />,
      label: "Divider",
      id: "divider",
      group: "general",
    },
    {
      Component: <SpacerPlaceholder />,
      label: "Spacer",
      id: "spacer",
      group: "general",
    },
    {
      Component: <RotateTextPlaceholder />,
      label: "Rotate Text",
      id: "rotateText",
      group: "general",
    },
    {
      Component: <PageBreakPlaceholder />,
      label: "Page Break",
      id: "pageBreak",
      group: "general",
    },
    {
      Component: <TablePlaceholder />,
      label: "Table",
      id: "table",
      group: "general",
    },
    {
      Component: <BarcodePlaceholder />,
      label: "Barcode",
      id: "barcode",
      group: "general",
    },
    {
      Component: <QRCodePlaceholder />,
      label: "QR Code",
      id: "qrCode",
      group: "general",
    },
    {
      Component: <SignaturePlaceholder />,
      label: "Signature",
      id: "signature",
      group: "general",
    },
    
    // Column Elements
    {
      Component: <OneColumnPlaceholder />,
      label: "1 Column",
      id: "container",
      group: "columns",
    },
    {
      Component: <TwoColumnsPlaceholder />,
      label: "2 Columns",
      id: "2Col",
      group: "columns",
    },
    {
      Component: <ThreeColumnsPlaceholder />,
      label: "3 Columns",
      id: "3Col",
      group: "columns",
    },
    {
      Component: <FourColumnsPlaceholder />,
      label: "4 Columns",
      id: "4Col",
      group: "columns",
    },
    {
      Component: <FiveColumnsPlaceholder />,
      label: "5 Columns",
      id: "5Col",
      group: "columns",
    },
    {
      Component: <SixColumnsPlaceholder />,
      label: "6 Columns",
      id: "6Col",
      group: "columns",
    },
    {
      Component: <SevenColumnsPlaceholder />,
      label: "7 Columns",
      id: "7Col",
      group: "columns",
    },
    
    // Form Elements
    {
      Component: <TextInputPlaceholder />,
      label: "Text Input",
      id: "textInput",
      group: "forms",
    },
    {
      Component: <SelectPlaceholder />,
      label: "Select",
      id: "select",
      group: "forms",
    },
    {
      Component: <CheckboxPlaceholder />,
      label: "Checkbox",
      id: "checkbox",
      group: "forms",
    },
    {
      Component: <RadioPlaceholder />,
      label: "Radio",
      id: "radio",
      group: "forms",
    },
    {
      Component: <TextareaPlaceholder />,
      label: "Textarea",
      id: "textarea",
      group: "forms",
    },
  ];

  return (
    <div className="bg-slate-900 h-full">
      <Accordion type="multiple" className="w-full" defaultValue={["General", "Columns", "Forms"]}>
        <AccordionItem value="General" className="px-4 py-0 border-slate-700 border-b">
          <AccordionTrigger className="!no-underline text-white hover:text-slate-300 py-4">
            <span className="font-semibold">General</span>
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <div className="grid grid-cols-2 gap-2">
              {elements
                .filter((element) => element.group === "general")
                .map((element) => (
                  <div key={element.id} className="flex-col items-center justify-center flex gap-1">
                    {element.Component}
                    <span className="text-slate-400 text-[10px] text-center leading-tight">{element.label}</span>
                  </div>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="Columns" className="px-4 py-0 border-slate-700 border-b">
          <AccordionTrigger className="!no-underline text-white hover:text-slate-300 py-4">
            <span className="font-semibold">Columns</span>
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <div className="grid grid-cols-2 gap-2">
              {elements
                .filter((element) => element.group === "columns")
                .map((element) => (
                  <div key={element.id} className="flex-col items-center justify-center flex gap-1">
                    {element.Component}
                    <span className="text-slate-400 text-[10px] text-center leading-tight">{element.label}</span>
                  </div>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>
        
        <AccordionItem value="Forms" className="px-4 py-0">
          <AccordionTrigger className="!no-underline text-white hover:text-slate-300 py-4">
            <span className="font-semibold">Forms</span>
          </AccordionTrigger>
          <AccordionContent className="pb-4">
            <div className="grid grid-cols-2 gap-2">
              {elements
                .filter((element) => element.group === "forms")
                .map((element) => (
                  <div key={element.id} className="flex-col items-center justify-center flex gap-1">
                    {element.Component}
                    <span className="text-slate-400 text-[10px] text-center leading-tight">{element.label}</span>
                  </div>
                ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
};

export default ComponentsTab;
