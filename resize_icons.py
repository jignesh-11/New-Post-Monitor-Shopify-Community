from PIL import Image

# Open the 128px icon
icon_128 = Image.open('/var/www/html/test-app/fun-thing/chrome-extension/icons/icon128.png')

# Resize to 48x48
icon_48 = icon_128.resize((48, 48), Image.LANCZOS)
icon_48.save('/var/www/html/test-app/fun-thing/chrome-extension/icons/icon48.png')

# Resize to 16x16
icon_16 = icon_128.resize((16, 16), Image.LANCZOS)
icon_16.save('/var/www/html/test-app/fun-thing/chrome-extension/icons/icon16.png')

print("Icons created successfully!")
print("- icon128.png (128x128)")
print("- icon48.png (48x48)")
print("- icon16.png (16x16)")
