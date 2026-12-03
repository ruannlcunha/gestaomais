import { ImageBackground } from "react-native";

export function BackgroundImage({ children, style, imageStyle, data, source, resizeMode }) {
    return (
        <ImageBackground
            style={style}
            imageStyle={imageStyle || {height: '100%', width: '100%'}}
            source={data?.src || source}
            resizeMode={resizeMode || "cover"}
        >
            {children}
        </ImageBackground>
    )
}