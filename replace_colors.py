import os
import re

def replace_in_file(filepath, replacements):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = content
    for old, new in replacements:
        new_content = new_content.replace(old, new)
        
    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {filepath}")

# Color mappings
replacements = [
    # constants/colors.js specific
    ('bg: "#0f0a1e"', 'bg: "#FFF8B0"'),
    ('card: "#1a1030"', 'card: "#FFF299"'),
    ('cardHover: "#231545"', 'cardHover: "#FFEB85"'),
    ('accent: "#f7c948"', 'accent: "#D2042D"'),
    ('accent2: "#ff6b6b"', 'accent2: "#ff4d6d"'),
    ('accent3: "#a78bfa"', 'accent3: "#b00325"'),
    ('text: "#f0e6ff"', 'text: "#3a050c"'),
    ('muted: "#8b7aa0"', 'muted: "#804047"'),
    ('border: "rgba(167,139,250,0.18)"', 'border: "rgba(210,4,45,0.2)"'),
    
    # globalStyles.js & other files hardcoded colors
    ('#1a0a3e', '#FFF299'), # header / badge bg
    ('#2d1060', '#FFEB85'), # header gradient
    ('rgba(167,139,250,', 'rgba(210,4,45,'),
    ('rgba(247,201,72,', 'rgba(210,4,45,'),
    ('#f7c948', '#D2042D'),
    ('#ff6b6b', '#ff4d6d'),
    ('#a78bfa', '#b00325'),
    ('#1a1030', '#FFF299'),
    ('rgba(26,16,48,', 'rgba(255,242,153,'), # onboard card bg
    ('rgba(255,255,255,', 'rgba(210,4,45,'), # border colors / hover effects
    ('color: #fff', 'color: #3a050c'), # text color in dark elements to dark text
    ('color: "#fff"', 'color: "#3a050c"'),
    ('color: #ffffff', 'color: #3a050c'),
    ('#7c3aed', '#D2042D'), # floating cart bar
    ('rgba(124,58,237,', 'rgba(210,4,45,'), # shadow for floating cart
    ('rgba(80,0,200,', 'rgba(210,4,45,'), # shadow in globalStyles
    ('color: rgba(255,255,255,', 'color: rgba(58,5,12,'), # text shadow/rgba
]

src_dir = 'src'
for root, dirs, files in os.walk(src_dir):
    for file in files:
        if file.endswith('.js') or file.endswith('.jsx') or file.endswith('.css'):
            filepath = os.path.join(root, file)
            replace_in_file(filepath, replacements)

print("Done")
