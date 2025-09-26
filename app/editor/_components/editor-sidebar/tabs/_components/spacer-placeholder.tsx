type Props = {}

const SpacerPlaceholder = (props: Props) => {
  const handleDragState = (e: React.DragEvent, type: EditorBtns) => {
    if (type === null) return
    e.dataTransfer.setData('componentType', type)
  }

  return (
    <div
      draggable
      onDragStart={(e) => {
        handleDragState(e, 'spacer')
      }}
      className="h-14 w-14 bg-muted rounded-lg flex items-center justify-center cursor-grab hover:bg-muted/80 transition-colors"
    >
      <div className="flex flex-col items-center justify-center gap-1">
        <div className="w-6 h-1 bg-muted-foreground/60 rounded"></div>
        <div className="w-6 h-1 bg-muted-foreground/60 rounded"></div>
      </div>
    </div>
  )
}

export default SpacerPlaceholder
