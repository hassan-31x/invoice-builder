
type Props = {}

const TwoColumnsPlaceholder = (props: Props) => {
  const handleDragStart = (e: React.DragEvent, type: EditorBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }
  return (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, '2Col')}
      className="h-12 w-12 bg-slate-700 rounded-lg p-2 flex flex-row gap-[1px] cursor-grab hover:bg-slate-600 transition-colors border border-slate-600"
    >
      <div className="border-dashed border-[1px] h-full rounded-sm bg-slate-600 border-slate-400 w-full"></div>
      <div className="border-dashed border-[1px] h-full rounded-sm bg-slate-600 border-slate-400 w-full"></div>
    </div>
  )
}

export default TwoColumnsPlaceholder