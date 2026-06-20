import os
import glob
from PIL import Image, ImageEnhance, ImageFilter

def upscale_images():
    frames_dir = "public/frames"
    if not os.path.exists(frames_dir):
        print(f"Directory {frames_dir} does not exist.")
        return

    image_files = glob.glob(os.path.join(frames_dir, "*.jpg"))
    if not image_files:
        print("No images found to upscale.")
        return

    print(f"Found {len(image_files)} images. Starting upscale process...")

    for img_path in image_files:
        try:
            with Image.open(img_path) as img:
                # 1. Upscale by 2x using Lanczos (high quality)
                new_size = (img.width * 2, img.height * 2)
                upscaled = img.resize(new_size, Image.Resampling.LANCZOS)
                
                # 2. Apply a slight Unsharp Mask to enhance details
                sharpened = upscaled.filter(ImageFilter.UnsharpMask(radius=2, percent=150, threshold=3))
                
                # 3. Enhance color/contrast slightly to make it look premium
                enhancer = ImageEnhance.Contrast(sharpened)
                contrasted = enhancer.enhance(1.1)

                color_enhancer = ImageEnhance.Color(contrasted)
                final_img = color_enhancer.enhance(1.1)

                # Overwrite original file with better quality
                final_img.save(img_path, "JPEG", quality=95)
                
            print(f"Successfully upscaled {os.path.basename(img_path)}")
        except Exception as e:
            print(f"Failed to process {img_path}: {e}")

    print("Upscaling complete!")

if __name__ == "__main__":
    upscale_images()
