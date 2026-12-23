import pymupdf

pdf = pymupdf.open("public/images/harshitha.pdf")
page = pdf[0]

images = page.get_images(full=True)

if not images:
    raise Exception("No embedded photo found in the PDF.")

best_image = None
best_area = 0

for item in images:
    xref = item[0]
    extracted = pdf.extract_image(xref)
    area = extracted["width"] * extracted["height"]

    if area > best_area:
        best_area = area
        best_image = extracted

with open("public/images/harshitha-profile.jpg", "wb") as f:
    f.write(best_image["image"])

print("Portrait extracted successfully!")
print("Image dimensions:", best_image["width"], "x", best_image["height"])
