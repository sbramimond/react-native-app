import React, {useState, useRef} from 'react';

import { View, Dimensions } from "react-native";
import { WebView } from 'react-native-webview';


let { height, width } = Dimensions.get('window');
export default function Index() {

  const webViewRef = useRef(null);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <WebView
          ref={webViewRef}
          allowFileAccess={true}
          originWhitelist={["*"]}
          style={{ width, height }}
          nativeConfig={{ props: {webContentsDebuggingEnabled: true} }}

          allowFileAccessFromFileURLs={true}
          allowUniversalAccessFromFileURLs={true}
          allowsInlineMediaPlayback={true}
          source={{ uri: 'https://www.baidu.com/' }}
          // source={{ uri: 'file:///android_asset/Static.bundle/index.html' }}
          // source={{ uri: 'http://10.0.2.15:8899' }}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          mixedContentMode="compatibility"
          webviewDebuggingEnabled={true}
          androidLayerType="hardware"
          androidHardwareAccelerationDisabled={false}
          setAllowUniversalAccessFromFileURLs={true}
          setAllowFileAccess={true}
          setAllowFileAccessFromFileURLs={true}
          onError={(error) => {
              console.log(error);
        }}
      />
    </View>
  );
}
