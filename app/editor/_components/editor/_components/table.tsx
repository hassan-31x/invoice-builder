"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { changeClickedElement, deleteElement, updateElement } from "@/redux/slice/builderSlice";
import clsx from "clsx";
import { Badge } from "@/components/ui/badge";
import { Trash, Plus, Minus } from "lucide-react";
import { useState } from "react";

type Props = {
  element: EditorElement;
};

const TableComponent = (props: Props) => {
  const dispatch = useDispatch();
  const state = useSelector((state: RootState) => state.builder);
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);

  const styles = props.element.styles;

  const handleDeleteElement = () => {
    dispatch(deleteElement({ elementDetails: props.element }));
  };

  const handleOnClickBody = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch(changeClickedElement({ elementDetails: props.element }));
  };

  const addRow = () => {
    setRows(prev => prev + 1);
  };

  const removeRow = () => {
    if (rows > 1) setRows(prev => prev - 1);
  };

  const addColumn = () => {
    setCols(prev => prev + 1);
  };

  const removeColumn = () => {
    if (cols > 1) setCols(prev => prev - 1);
  };

  const renderTable = () => {
    const headers = ['Item', 'Description', 'Qty', 'Price', 'Total'].slice(0, cols);
    const tableRows = Array.from({ length: rows }, (_, rowIndex) => 
      Array.from({ length: cols }, (_, colIndex) => `Row ${rowIndex + 1} Col ${colIndex + 1}`)
    );

    return (
      <table className="invoice-table w-full border-collapse" style={styles}>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th 
                key={index}
                className="border border-gray-300 px-3 py-2 bg-gray-50 font-medium text-left"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableRows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, colIndex) => (
                <td 
                  key={colIndex}
                  className="border border-gray-300 px-3 py-2"
                  contentEditable={state.editor.liveMode}
                  suppressContentEditableWarning={true}
                >
                  {colIndex === 0 ? `Item ${rowIndex + 1}` :
                   colIndex === 1 ? 'Description' :
                   colIndex === 2 ? '1' :
                   colIndex === 3 ? '$0.00' :
                   '$0.00'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <div
      className={clsx("p-[2px] w-full relative transition-all my-4", {
        "!border-blue-500": state.editor.selectedElement.id === props.element.id,
        "!border-solid": state.editor.selectedElement.id === props.element.id,
        "border-dashed border-[1px] border-slate-300 m-[3px]": !state.editor.liveMode,
      })}
      onClick={handleOnClickBody}
    >
      {state.editor.selectedElement.id === props.element.id && !state.editor.liveMode && (
        <Badge className="absolute -top-[23px] -left-[1px] rounded-none rounded-t-lg">{state.editor.selectedElement.name}</Badge>
      )}
      
      {renderTable()}
      
      {/* Table controls (only show when selected and not in live mode) */}
      {state.editor.selectedElement.id === props.element.id && !state.editor.liveMode && (
        <div className="absolute -bottom-12 left-0 flex gap-2 bg-white border border-gray-200 rounded p-2 shadow-md">
          <button 
            onClick={addRow}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            <Plus size={12} /> Row
          </button>
          <button 
            onClick={removeRow}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
            disabled={rows <= 1}
          >
            <Minus size={12} /> Row
          </button>
          <button 
            onClick={addColumn}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
          >
            <Plus size={12} /> Col
          </button>
          <button 
            onClick={removeColumn}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
            disabled={cols <= 1}
          >
            <Minus size={12} /> Col
          </button>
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

export default TableComponent;
