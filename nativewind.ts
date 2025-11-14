import { cssInterop } from 'nativewind';
import { Image as ExpoImage } from 'expo-image';

// Enable Tailwind `className` on expo-image by mapping it to the `style` prop
cssInterop(ExpoImage, {
  className: 'style',
});
