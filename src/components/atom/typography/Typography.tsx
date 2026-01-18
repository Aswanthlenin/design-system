
import type { TypographyProps } from "./type"


const Typography = ({text,tag,classes,children}:TypographyProps) => {
//   return  React.createElement(tag,{className:classes},text,children)
const Tag =tag;
return <Tag className={classes}>{text}{children}</Tag>
}
export default Typography