import { Image } from "react-native"

export function ImageComponent({ data, style, resizeMode, onAnimationEnd, key }) {
    if (data) {
        const _dataUri = data.dataUri ? data.dataUri : data.src
        return <Image
            source={_dataUri}
            style={style}
            resizeMode={resizeMode || "contain"}
            alt={data.alt}
        />
    }
}