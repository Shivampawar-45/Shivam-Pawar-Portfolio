import { cn } from '../../utils/cn'

const WIDTHS = {
  default: 'max-w-content',
  narrow: 'max-w-narrow',
  wide: 'max-w-wide',
}

/**
 * Centers content and applies consistent horizontal padding and a max
 * width, both pulled from the container/spacing tokens in index.css.
 * Every section body should be wrapped in a <Container> so page width
 * stays consistent without repeating the same classes everywhere.
 */
function Container({ children, width = 'default', className = '', as: Tag = 'div' }) {
  return (
    <Tag className={cn('mx-auto w-full px-gutter md:px-gutter-lg', WIDTHS[width], className)}>
      {children}
    </Tag>
  )
}

export default Container
