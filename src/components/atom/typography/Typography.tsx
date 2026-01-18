import React from "react"
import type { TypographyProps } from "./type"


const Typography = ({text,tag,classes,children}:TypographyProps) => {
  return  React.createElement(tag,{className:classes},text,children)
}

export default Typography