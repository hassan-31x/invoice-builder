type EditorBtns = 
    | "text"
    | "container"
    | "section"
    | "contactForm"
    | "paymentForm"
    | "link"
    | "2Col"
    | "video"
    | "__body"
    | "image"
    | null
    | "3Col"
    | "4Col"
    | "5Col"
    | "6Col"
    | "7Col"
    | "divider"
    | "spacer"
    | "pageBreak"
    | "table"
    | "barcode"
    | "qrCode"
    | "signature"
    | "textInput"
    | "select"
    | "checkbox"
    | "radio"  
    | "textarea"
    | "rotateText"


type DeviceTypes = "Mobile" | "Tablet" | "Desktop"

type EditorElement = {
    id: string
    styles: React.CSSProperties
    name: string
    type: EditorBtns
    content: EditorElement[] | { 
        href?: string, 
        alt?: string, 
        src?: string, 
        innerText?: string,
        placeholder?: string,
        options?: string[],
        checked?: boolean,
        label?: string,
        name?: string,
        value?: string
    }
}

type Editor = {
    elements: EditorElement[]
    liveMode: boolean
    selectedElement: EditorElement
    device: DeviceTypes
    previewMode: boolean
    pageId?: string
}

type HistoryState = {
    history: Editor[]
    currentIndex: number
}

type EditorState = {
    editor: Editor
    history: HistoryState
}