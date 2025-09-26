import { FileText } from 'lucide-react'

type Props = {}

const PageBreakPlaceholder = (props: Props) => {
  const handleDragState = (e: React.DragEvent, type: EditorBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  return (
    <div
      draggable
      onDragStart={(e) => {
        handleDragState(e, 'pageBreak')
      }}
      className="h-14 w-14 bg-muted rounded-lg flex items-center justify-center cursor-grab hover:bg-muted/80 transition-colors"
    >
      <FileText
        size={28}
        className="text-muted-foreground"
      />
    </div>
  )
}

export default PageBreakPlaceholder
