import os
from PIL import Image

def make_logo_transparent():
    # Source image path
    source_path = r"C:\Users\Atharva\.gemini\antigravity\brain\07818f9a-38cb-42a8-8c29-c34535ab169b\media__1782118466656.png"
    dest_dir = r"C:\Users\Atharva\.gemini\antigravity\scratch\growvan-realty\assets"
    dest_path = os.path.join(dest_dir, "logo_transparent.png")
    
    # Ensure destination directory exists
    os.makedirs(dest_dir, exist_ok=True)
    
    if not os.path.exists(source_path):
        print(f"Source file not found at {source_path}")
        return
        
    print(f"Loading image from {source_path}")
    img = Image.open(source_path)
    img = img.convert("RGBA")
    
    datas = img.getdata()
    new_data = []
    
    # Replace white/near-white pixels with transparent
    for item in datas:
        r, g, b, a = item
        # If r, g, b are all above 240, make it transparent
        if r > 240 and g > 240 and b > 240:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    
    # Crop the image to the bounding box of non-transparent pixels
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
        # Add some padding around the cropped logo
        padding = 20
        new_width = img.width + (padding * 2)
        new_height = img.height + (padding * 2)
        padded_img = Image.new("RGBA", (new_width, new_height), (255, 255, 255, 0))
        padded_img.paste(img, (padding, padding))
        img = padded_img
        
    img.save(dest_path, "PNG")
    print(f"Successfully processed logo and saved to {dest_path}")

if __name__ == "__main__":
    make_logo_transparent()
