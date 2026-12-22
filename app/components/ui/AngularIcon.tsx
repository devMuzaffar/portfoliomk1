import Image from "next/image"

const AngularIcon = ({size = 16}: {size?: number | `${number}` | undefined}) => {
  return (
    <Image className="object-cover p-[2px] scale-125" width={size} height={size} src={'/assets/projects/icons/angular.svg'} alt=""/>
  )
}

export default AngularIcon
