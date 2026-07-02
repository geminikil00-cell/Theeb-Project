import os
import shutil

project_dir = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
dist_dir = os.path.join(project_dir, 'dist')
parts = ['part1.js', 'part2.js', 'part3.js']

print(f"Project directory: {project_dir}")
print(f"Dist directory: {dist_dir}")

combined = ''
for part in parts:
    part_path = os.path.join(dist_dir, part)
    if os.path.exists(part_path):
        with open(part_path, 'r', encoding='utf-8') as f:
            combined += f.read() + '\n\n'
    else:
        print(f"Warning: {part} not found in {dist_dir}")

app_js_path = os.path.join(dist_dir, 'app.js')
with open(app_js_path, 'w', encoding='utf-8') as f:
    f.write(combined)
print(f"Combined app.js: {len(combined)} chars written.")

# Sync files to android-app/www if it exists
android_www_dir = os.path.join(project_dir, 'android-app', 'www')
if os.path.exists(android_www_dir):
    files_to_copy = [
        'app.js', 'api.js', 'boot.js', 'env.js', 'index.html', 'login.html',
        'part1.js', 'part2.js', 'part3.js', 'styles.css', 'favicon.svg', 'step fitness gym logo.png'
    ]
    for file in files_to_copy:
        src = os.path.join(dist_dir, file)
        dest = os.path.join(android_www_dir, file)
        if os.path.exists(src):
            shutil.copy2(src, dest)
    print("Synced files to android-app/www successfully!")
else:
    print("android-app/www directory not found. Skipping sync.")
