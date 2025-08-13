# Unity AR/VR Integration Guide

## WebXR Communication Bridge

### From React to Unity
```javascript
// In your React component
function sendToUnity(message) {
  if (window.unityInstance) {
    window.unityInstance.SendMessage(
      'ARVRController', 
      'LoadIQTest', 
      message
    );
  }
}
```

### From Unity to React
```csharp
// In your Unity C# script
public void SendToReact(string message) {
  Application.ExternalEval(
    $"window.ReactBridge?.handleUnityMessage({message})"
  );
}
```

## Setup Steps

1. Build Unity WebXR project:
   - Target: WebGL
   - Compression: Brotli
   - Enable WebXR Export

2. Copy build files to React public folder:
   ```bash
   cp -r unity/Build/WebXR public/unity/
   ```

3. Add React component wrapper:
```tsx
// UnityWrapper.tsx
import { useEffect, useRef } from 'react';

export function UnityWrapper() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data.type === 'UNITY_READY') {
        window.unityInstance = iframeRef.current?.contentWindow;
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <iframe 
      ref={iframeRef}
      src="/unity/index.html" 
      style={{ width: '100%', height: '100%', border: 'none' }}
    />
  );
}
```

## Best Practices
- Keep messages between Unity and React minimal
- Use JSON for complex data transfer
- Handle WebXR availability checks
- Implement fallback for non-AR/VR devices
