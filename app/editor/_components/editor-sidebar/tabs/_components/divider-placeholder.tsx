import { Minus } from 'lucide-react'

type Props = {}

const DividerPlaceholder = (props: Props) => {
  const handleDragState = (e: React.DragEvent, type: EditorBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  return (
    <div
      draggable
      onDragStart={(e) => {
        handleDragState(e, 'divider')
      }}
      className="h-12 w-12 bg-slate-700 rounded-lg flex items-center justify-center cursor-grab hover:bg-slate-600 transition-colors border border-slate-600"
    >
      <Minus
        size={24}
        className="text-slate-300"
      />
    </div>
  )
}

export default DividerPlaceholder
