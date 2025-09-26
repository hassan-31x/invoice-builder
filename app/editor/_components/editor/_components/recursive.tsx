import TextComponent from './text'
import Container from './container'
import ImageComponent from './image'
import DividerComponent from './divider'
import FormInputComponent from './form-input'
import PageBreakComponent from './page-break'
import TableComponent from './table'
// import VideoComponent from './video'
// import LinkComponent from './link-component'
// import ContactFormComponent from './contact-form-component'
// import Checkout from './checkout'

type Props = {
  element: EditorElement
}

const Recursive = ({ element }: Props) => {
  switch (element.type) {
    case 'text':
    case 'rotateText':
      return <TextComponent element={element} />
    case 'container':
      return <Container element={element} />
    // case 'video':
    //   return <VideoComponent element={element} />
    // case 'contactForm':
    //   return <ContactFormComponent element={element} />
    // case 'paymentForm':
    //   return <Checkout element={element} />
    case '2Col':
    case '3Col':
    case '4Col':
    case '5Col':
    case '6Col':
    case '7Col':
      return <Container element={element} />
    case '__body':
      return <Container element={element} />
    case 'image':
      return <ImageComponent element={element} />
    case 'divider':
      return <DividerComponent element={element} />
    case 'pageBreak':
      return <PageBreakComponent element={element} />
    case 'textInput':
    case 'select':
    case 'checkbox':
    case 'radio':
    case 'textarea':
      return <FormInputComponent element={element} />
    case 'table':
      return <TableComponent element={element} />
    case 'spacer':
    case 'barcode':
    case 'qrCode':
    case 'signature':
      return <TextComponent element={element} />

    // case 'link':
    //   return <LinkComponent element={element} />
    default:
      return null
  }
}

export default Recursive